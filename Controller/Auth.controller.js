const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const User = require("../model/User.model");
const redis = require("../Middleware/Redis");
const transporter = require("../config/nodemailer");
const asyncHandler = require("express-async-handler");

const mongoose = require("mongoose");
// Generate tokens
const generateToken = async (userId) => {
  const accessToken = jwt.sign({ userId }, "accessTokenSecret", {
    expiresIn: "15m",
  });
  const refreshToken = jwt.sign({ userId }, "refreshTokenSecret", {
    expiresIn: "7d",
  });
  return { accessToken, refreshToken };
};

// Store refresh token in Redis
const storeRefreshToken = async (userId, refreshToken) => {
  await redis.set(
    `refresh_token:${userId}`,
    refreshToken,
    "EX",
    7 * 24 * 60 * 60
  );
};

// Store tokens in cookies
const storeCookies = (res, accessToken, refreshToken) => {
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 15 * 60 * 1000,
  });
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};
const initiateSignup = asyncHandler(async (req, res) => {
  const { email, firstName, lastName, phoneNumber } = req.body;
  try {
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User already exists" });
    }
    // Generate a 6-digit verification code
    const verificationCode = Math.floor(100000 + Math.random() * 900000);
    // Send the verification code to the user's email
    const mailOptions = {
      to: email,
      from: "",
      subject: "Verification Code",
      text: `Your verification code is: ${verificationCode}`,
    };
    await transporter.sendMail(mailOptions);
    //SAVE THE verfification code in redis
    await redis.set(
      `verification_code:${email}`,
      verificationCode,
      "EX",
      5 * 60
    );
    res.status(200).json("verification code sent successfully");
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Something went wrong", error });
  }
});
const verifySignup = asyncHandler(async (req, res) => {
  const {
    firstName,
    lastName,
    otp,
    email,
    phoneNumber,
    password,
    verificationCode,
    anonymousId,
  } = req.body;

  try {
      const storedCode = await redis.get(`verification_code:${email}`);
    
     if (!storedCode || storedCode !== otp.toString()) { // Ensure string comparison
      return res.status(400).json({ 
        success: false,
        message: "Invalid or expired verification code" 
      });
    }

    const user = await User.create({
      email,
      firstName,
      lastName,
      phoneNumber,
      password,
    });

    // Associate previous donations


  
    
    // Update user's donation stats
  
    const { accessToken, refreshToken } = await generateToken(user._id);
    storeCookies(res, accessToken, refreshToken);
    await storeRefreshToken(user._id, refreshToken);

    res.status(201).json({
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      message: "User created successfully",
    });
  } catch (error) {
    console.error("Verification Error:", error);
    res.status(500).json({ message: "Something went wrong", error });
  }
});

// Signup
const signup = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password } = req.body;
  try {
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User already exists" });
    }
    const user = await User.create({ firstName, lastName, email, password });
    const { accessToken, refreshToken } = await generateToken(user._id);
    storeCookies(res, accessToken, refreshToken);
    await storeRefreshToken(user._id, refreshToken);
    res.status(201).json({
      id: user._id,
      name: `${user.firstName} ${user.lastName}`,
      email: user.email,
      role: user.role,
      message: "User created successfully",
    });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Something went wrong", error });
  }
});
const resendOtp = asyncHandler(async (req, res) => {
  const { email } = req.body;
  try {
    //check whether otp is already sent
    const storedCode = await redis.get(`verification_code:${email}`);
    if (storedCode) {
      return res.status(400).json({ message: "OTP already sent" });
    }
    // Generate a 6-digit verification code
    const verificationCode = Math.floor(100000 + Math.random() * 900000);
    // Send the verification code to the user's email
    const mailOptions = {
      to: email,
      from: "Worku Furniture",
      subject: "Verification Code",
      text: `Your verification code is: ${verificationCode}`,
    };
    await transporter.sendMail(mailOptions);
    //SAVE THE verfification code in redis
    await redis.set(
      `verification_code:${email}`,
      verificationCode,
      "EX",
      5 * 60
    );
    res.status(200).json("verification code sent successfully");
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Something went wrong", error });
  }
});
// Login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.status === "suspended") {
      return res.status(403).json({ 
        message: "Your account has been suspended. Contact the admin." 
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // If 2FA is enabled, send OTP via email
    if (user.twoFactorEnabled) {
      // Generate a 6-digit verification code
      const verificationCode = Math.floor(100000 + Math.random() * 900000);
      
      // Send the verification code to the user's email
      const mailOptions = {
        to: email,
        from: "your-email@example.com",
        subject: "Two-Factor Authentication Code",
        text: `Your verification code is: ${verificationCode}`,
      };
      
      await transporter.sendMail(mailOptions);
      
      // Save the verification code in redis with expiration (5 minutes)
      await redis.set(
        `two_factor_otp:${email}`,
        verificationCode,
        "EX",
        5 * 60
      );

      return res.status(200).json({ 
        success: true,
        twoFactorEnabled: true,
        userId: user._id,
        email: user.email,
        message: "2FA OTP sent to your email"
      });
    }

    // If 2FA is not enabled, proceed with normal login
    const { accessToken, refreshToken } = await generateToken(user._id);
    storeCookies(res, accessToken, refreshToken);
    await storeRefreshToken(user._id, refreshToken);

    res.status(200).json({
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phoneNumber,
      email: user.email,
      role: user.role,
      accessToken,
      refreshToken,
      message: "User logged in successfully",
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// Logout
const logout = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  try {
    if (refreshToken) {
      const decode = jwt.verify(refreshToken, "refreshTokenSecret");
      await redis.del(`refresh_token:${decode.userId}`);
    }
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");
    res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    console.error("Logout Error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// Refresh Token
const refreshToken = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  try {
    if (!refreshToken) {
      return res.status(401).json({ message: "No token found" });
    }
    const decoded = jwt.verify(refreshToken, "refreshTokenSecret");
    const storedToken = await redis.get(`refresh_token:${decoded.userId}`);
    if (refreshToken !== storedToken) {
      return res.status(401).json({ message: "Invalid refresh token" });
    }
    const { accessToken } = await generateToken(decoded.userId);
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 15 * 60 * 1000,
    });
    res.status(200).json({ message: "Access token refreshed" });
  } catch (error) {
    console.error("Refresh Token Error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// Get Profile
const getProfile = asyncHandler(async (req, res) => {
  try {
    res.json(req.user);
  } catch (error) {
    console.error("Get Profile Error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// Get All Users (Admin Only)
const getAllUser = asyncHandler(async (req, res) => {
  try {
    const users = await User.find({}).select(
      "-password -resetPasswordToken -resetPasswordExpires"
    );
    res.status(200).json(users);
  } catch (error) {
    console.error("Get All Users Error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// // Request Password Reset
// const requestPasswordReset = asyncHandler(async (req, res) => {
//   console.log(req.body);
//   const { email } = req.body;
//   try {
//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }
//     const resetToken = crypto.randomBytes(20).toString("hex");
//     const resetTokenExpires = Date.now() + 3600000; // 1 hour
//     user.resetPasswordToken = resetToken;
//     user.resetPasswordExpires = resetTokenExpires;
//     await user.save();
//     const resetUrl = `https://arbaminchstadium.makadamy.com/reset-password/${resetToken}`;
//     const mailOptions = {
//       to: user.email,
//       from: "surafelwondu47@gmail.com",
//       subject: "Password Reset Request",
//       text: `You are receiving this because you (or someone else) have requested a password reset for your account.\n\n
//         Please click on the following link, or paste it into your browser to complete the process:\n\n
//         ${resetUrl}\n\n
//         If you did not request this, please ignore this email and your password will remain unchanged.\n`,
//     };
//     await transporter.sendMail(mailOptions);
//     res.status(200).json({ message: "Password reset email sent", email });
//   } catch (error) {
//     console.error("Request Password Reset Error:", error);
//     res.status(500).json({ message: "Something went wrong" });
//   }
// });
const updatePassword = asyncHandler(async (req, res) => {
  const { email } = req.user;
  const { oldPassword, newPassword } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await user.comparePassword(oldPassword);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    user.password = newPassword; // ✅ Correct field name
    await user.save();

    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    console.error("Update Password Error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
});


// Reset Password
const resetPassword = asyncHandler(async (req, res) => {

  const { token, password } = req.body;
  try {
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() },
    });
    if (!user) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }
    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();
    res.status(200).json({ message: "Password reset successfully" });
  } catch (error) {
    console.error("Reset Password Error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
});
const updateProfile = asyncHandler(async (req, res) => {
  const { email } = req.user;
  const { address, phone } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    user.address = user.address;
    user.phone = phone;
    await user.save();
    res.status(200).json({ message: "Profile updated successfully" });
  } catch (error) {
    console.error("Update Profile Error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
});
//deleteUser,updateUserRole
const deleteUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  try {
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Delete User Error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
});
const updateUserRole = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;
  try {
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    user.role = role;
    await user.save();
    res.status(200).json({ message: "User role updated successfully" });
  } catch (error) {
    console.error("Update User Role Error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
});
const getAllUsers = asyncHandler(async (req, res) => {
  try {
    const users = await User.find({}).select(
      "-password -resetPasswordToken -resetPasswordExpires"
    );
    res.status(200).json(users);
  } catch (error) {
    console.error("Get All Users Error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
});




const requestPasswordReset = asyncHandler(async (req, res) => {
  const { email } = req.body;
 
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Generate a 6-digit verification code
    const verificationCode = Math.floor(100000 + Math.random() * 900000);
    
    // Send the verification code to the user's email
    const mailOptions = {
      to: email,
      from: "your-email@example.com",
      subject: "Password Reset OTP",
      text: `Your password reset OTP is: ${verificationCode}`,
    };
    
    await transporter.sendMail(mailOptions);
    
    // Save the verification code in redis with expiration (5 minutes)
    await redis.set(
      `password_reset:${email}`,
      verificationCode,
      "EX",
      5 * 60
    );

    res.status(200).json({ 
      success: true,
      message: "OTP sent to your email",
      email,
      purpose: "password_reset"
    });
  } catch (error) {
    console.error("Password Reset Error:", error);
    res.status(500).json({ message: "Something went wrong", error });
  }
});

const verifyPasswordResetOtp = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;
  try {
    const storedCode = await redis.get(`password_reset:${email}`);
    
    if (!storedCode || storedCode !== otp.toString()) {
      return res.status(400).json({ 
        success: false,
        message: "Invalid or expired OTP" 
      });
    }

    // Delete the OTP from redis after successful verification
    await redis.del(`password_reset:${email}`);

    res.status(200).json({ 
      success: true,
      message: "OTP verified successfully",
      email,
      otp
    });
  } catch (error) {
    console.error("OTP Verification Error:", error);
    res.status(500).json({ message: "Something went wrong", error });
  }
});

const completePasswordReset = asyncHandler(async (req, res) => {
  const { email, otp, newPassword } = req.body;
  try {
    // Verify the OTP again (in case the user took too long)
    const storedCode = await redis.get(`password_reset:${email}`);
    if (storedCode && storedCode !== otp.toString()) {
      return res.status(400).json({ 
        success: false,
        message: "Invalid OTP" 
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update the password
    user.password = newPassword;
    await user.save();

    // Clear any existing OTP
    await redis.del(`password_reset:${email}`);

    res.status(200).json({ 
      success: true,
      message: "Password reset successfully" 
    });
  } catch (error) {
    console.error("Password Reset Error:", error);
    res.status(500).json({ message: "Something went wrong", error });
  }
});
const EnableTwoFactorAuthentication = asyncHandler(async (req, res) => {
  const { enable } = req.body;
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.twoFactorEnabled = enable;
    await user.save();
    res.status(200).json({
      success: true,
      message: "Two-factor authentication updated successfully",
      enable,
    });
  } catch (error) {
    console.error("Enable Two-factor Authentication Error:", error);
    res.status(500).json({ message: "Something went wrong", error });
  }
});
const verifyTwoFactorAuth = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;

  try {
    // Verify the OTP
    const storedCode = await redis.get(`two_factor_otp:${email}`);
    if (!storedCode || storedCode !== otp.toString()) {
      return res.status(400).json({ 
        success: false,
        message: "Invalid or expired OTP" 
      });
    }

    // OTP is valid, proceed with login
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const { accessToken, refreshToken } = await generateToken(user._id);
    storeCookies(res, accessToken, refreshToken);
    await storeRefreshToken(user._id, refreshToken);

    // Clear the OTP from redis
    await redis.del(`two_factor_otp:${email}`);

    res.status(200).json({
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phoneNumber,
      email: user.email,
      role: user.role,
      accessToken,
      refreshToken,
      message: "Two-factor authentication successful",
    });
  } catch (error) {
    console.error("2FA Verification Error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
});
    
module.exports = {
  requestPasswordReset,
  verifyPasswordResetOtp,
  verifyTwoFactorAuth,
  completePasswordReset,
  signup,
  login,
  logout,
  updateProfile,
  refreshToken,
  getProfile,
  getAllUser,
  resetPassword,
  updatePassword,
  initiateSignup,
  EnableTwoFactorAuthentication,
  verifySignup,
  resendOtp,
  deleteUser,
  updateUserRole,
  getAllUsers,
};
