const mongoose = require("mongoose");
const axios = require("axios");
const asyncHandler = require("express-async-handler");
const crypto = require("crypto");
const transporter  = require("../config/nodemailer");

const Order = require("../model/Order.model");
const Payment = require("../model/Payment");
const User = require("../model/User.model");

// Constants
const CHAPA_URL = process.env.CHAPA_URL;
const CHAPA_AUTH = process.env.CHAPA_AUTH;
const CHAPA_WEBHOOK_SECRET = process.env.CHAPA_WEBHOOK_SECRET;
const REQUEST_TIMEOUT = parseInt(process.env.REQUEST_TIMEOUT) || 5000;
//========
const generateTxRef = () => 
  `travel-${Date.now()}-${crypto.randomBytes(5).toString("hex")}`;

const verifyWebhookSignature = (req) => {
  const signature = req.headers['x-chapa-signature'];
  if (!signature || !CHAPA_WEBHOOK_SECRET) return false;
  
  const hmac = crypto.createHmac('sha256', CHAPA_WEBHOOK_SECRET);
  const digest = hmac.update(JSON.stringify(req.body)).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(digest));
};

const sendEmailNotification = async (email, subject, text, html) => {
  try {
    await transporter.sendMail({
      from: `"Tour & Travel" <${process.env.EMAIL_FROM}>`,
      to: email,
      subject,
      text,
      html,
    });
  } catch (error) {
    console.error("Email sending failed:", error);
  }
};

// ===============================
// INITIALIZE PAYMENT
// ===============================
const initializePayment = asyncHandler(async (req, res) => {
  const {
    amount,
    phone_number,
    email,
    first_name,
    last_name,
    destinationIds = [],
    packageIds = [],
    orderItems = []
  } = req.body;

  // Basic validation
  if (!amount || amount <= 0) {
    return res.status(400).json({ message: "Invalid amount" });
  }

  if (!destinationIds?.length && !packageIds?.length) {
    return res.status(400).json({ message: "Select at least one destination or package" });
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const tx_ref = generateTxRef();

    // Create payment record with order details (order will be created after successful payment)
    const payment = await Payment.create([{
      tx_ref,
      amount,
      phoneNumber: phone_number,
      currency: "ETB",
      email,
      firstName: first_name,
      lastName: last_name || "",
      payment_type: "travel_booking",
      status: "pending",
      userId: req.user?._id || null,
      destinationIds,
      packageIds,
      orderItems,
      metadata: {
        bookingDetails: {
          destinations: destinationIds,
          packages: packageIds,
          items: orderItems
        }
      }
    }], { session });

    // Initialize payment with Chapa
    const response = await axios.post(
      CHAPA_URL,
      {
        amount,
        currency: "ETB",
        email,
        first_name,
        last_name: last_name || "",
        tx_ref,
        callback_url: `${process.env.SERVER_URL}/api/payments/chapa-webhook`,
        return_url: `${process.env.CLIENT_URL}/booking-success`,
        customization: {
          title: "Tour & Travel Booking",
          description: "Payment for your travel package",
        },
      },
      {
        headers: {
          Authorization: `Bearer ${CHAPA_AUTH}`,
          "Content-Type": "application/json",
        },
        timeout: REQUEST_TIMEOUT,
      }
    );

    await session.commitTransaction();

    res.status(200).json({
      success: true,
      message: "Payment initialized",
      checkout_url: response.data.data.checkout_url,
      tx_ref,
    });
  } catch (error) {
    await session.abortTransaction();
    
    if (error.response) {
      return res.status(502).json({ 
        message: "Payment gateway error",
        details: error.response.data 
      });
    } else if (error.request) {
      return res.status(504).json({ message: "Payment gateway timeout" });
    } else {
      return res.status(500).json({ message: "Internal server error" });
    }
  } finally {
    session.endSession();
  }
});

// ===============================
// HANDLE CHAPA WEBHOOK (CREATES ORDER AFTER PAYMENT)
// ===============================
const handleChapaWebhook = asyncHandler(async (req, res) => {
  if (!verifyWebhookSignature(req)) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  const { tx_ref, status } = req.body;
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // Verify payment with Chapa
    const verifyResponse = await axios.get(
      `https://api.chapa.co/v1/transaction/verify/${tx_ref}`,
      { 
        headers: { Authorization: `Bearer ${CHAPA_AUTH}` },
        timeout: REQUEST_TIMEOUT 
      }
    );

    if (verifyResponse.data.status === "success") {
      // Update payment record
      const payment = await Payment.findOneAndUpdate(
        { tx_ref },
        {
          status: "successful",
          verificationData: verifyResponse.data.data,
          verifiedAt: new Date(),
          $inc: { verificationAttempts: 1 },
        },
        { new: true, session }
      );

      if (payment) {
        // Create the order now that payment is confirmed
        const order = await Order.create([{
          userId: payment.userId,
          destinationIds: payment.destinationIds,
          packageIds: payment.packageIds,
          orderItems: payment.orderItems,
          totalAmount: payment.amount,
          status: "confirmed",
          paymentId: payment._id,
        }], { session });

        // Update payment with order reference
        payment.orderId = order[0]._id;
        await payment.save({ session });

        // Send confirmation email if email exists
        if (payment.email) {
          await sendEmailNotification(
            payment.email,
            "Booking Confirmed",
            `Your travel booking for ETB ${payment.amount} was successful.`,
            `<h2>Booking Confirmed</h2>
             <p>Your payment of <strong>ETB ${payment.amount}</strong> was successful.</p>
             <p>Thank you for booking with us!</p>`
          );
        }
      }
    }

    await session.commitTransaction();
    res.status(200).json({ success: true });
  } catch (error) {
    await session.abortTransaction();
    console.error("Webhook processing error:", error);
    res.status(200).json({ success: false }); // Still return 200 to prevent Chapa retries
  } finally {
    session.endSession();
  }
});

// ===============================
// VERIFY PAYMENT MANUALLY (AND CREATE ORDER)
// ===============================
const verifyPayment = asyncHandler(async (req, res) => {
  const { tx_ref } = req.params;
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const payment = await Payment.findOne({ tx_ref }).session(session);
    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    // Skip if already verified
    if (payment.status === "successful" && payment.orderId) {
      const existingOrder = await Order.findById(payment.orderId).session(session);
      return res.json({ 
        success: true, 
        message: "Payment already verified",
        order: existingOrder 
      });
    }

    // Verify with Chapa
    const response = await axios.get(
      `https://api.chapa.co/v1/transaction/verify/${tx_ref}`,
      { 
        headers: { Authorization: `Bearer ${CHAPA_AUTH}` },
        timeout: REQUEST_TIMEOUT 
      }
    );

    if (response.data.status === "success") {
      // Update payment
      payment.status = "successful";
      payment.verificationData = response.data.data;
      payment.verifiedAt = new Date();
      await payment.save({ session });

      // Create order
      const order = await Order.create([{
        userId: payment.userId,
        destinationIds: payment.destinationIds,
        packageIds: payment.packageIds,
        orderItems: payment.orderItems,
        totalAmount: payment.amount,
        status: "confirmed",
        paymentId: payment._id,
      }], { session });

      // Update payment with order reference
      payment.orderId = order[0]._id;
      await payment.save({ session });

      await session.commitTransaction();

      return res.json({ 
        success: true, 
        message: "Payment verified and order created",
        order: order[0] 
      });
    }

    await session.abortTransaction();
    return res.status(400).json({ success: false, message: "Payment not verified" });
  } catch (error) {
    await session.abortTransaction();
    console.error("Payment verification error:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Payment verification failed",
      error: error.message 
    });
  } finally {
    session.endSession();
  }
});

// ===============================
// GET ALL ORDERS (Admin)
// ===============================
const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate("userId", "firstName lastName email")
    .populate("packageIds destinationIds");
  res.status(200).json({ success: true, orders });
});

// ===============================
// GET ORDER BY ID
// ===============================
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate("userId", "firstName lastName email")
    .populate("packageIds destinationIds");
  if (!order) return res.status(404).json({ message: "Order not found" });
  res.status(200).json({ success: true, order });
});

// ===============================
// REFUND POLICY HANDLING
// ===============================
const refundPolicy = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    policy: {
      title: "Tour & Travel Refund Policy",
      points: [
        "Full refund available for cancellations made at least 30 days before the travel date",
        "50% refund for cancellations made 15-29 days before travel",
        "No refund for cancellations made less than 15 days before travel",
        "Refunds will be processed within 7-10 business days",
        "All refunds are subject to a 5% processing fee"
      ],
      contact: "support@travelcompany.com",
      lastUpdated: new Date("2023-01-01")
    }
  });
});

module.exports = {
  initializePayment,
  handleChapaWebhook,
  verifyPayment,
  getAllOrders,
  getOrderById,
  refundPolicy
};