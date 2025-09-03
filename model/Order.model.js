// models/Order.js
const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    destinationIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Destination",
      }
    ],
    packageIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Package",
      }
    ],
    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Payment",
      required: true,
    },
    orderItems: [
      {
        itemId: mongoose.Schema.Types.ObjectId,
        itemType: { type: String, enum: ["Destination", "Package"] },
        quantity: { type: Number, default: 1 },
      },
    ],
    totalAmount: {
      type: Number,
      required: true,
      default: 0,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", OrderSchema);
