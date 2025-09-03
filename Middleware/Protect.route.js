const express = require("express");
const router = express.Router();
const User = require("../model/User.model");
const jwt = require("jsonwebtoken");
const dotenv=require("dotenv");
dotenv.config();
const protectRoute = async (req, res, next) => {
  try {
    const accessToken = req.cookies.accessToken;
    if (!accessToken) {
      return res
        .status(401)
        .json({ message: "Unauthorized - No access token provided" });
    }
    try {
      const decoded = jwt.verify(accessToken, "accessTokenSecret");
      const user = await User.findById(decoded.userId).select("-password");

      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }
      req.user = user;

      next();
    } catch (error) {
      if (error.name === "TokenExpiredError") {
        return res
          .status(401)
          .json({ message: "Unauthorized - Access token expired" });
      }
      throw error;
    }
  } catch (error) {
    console.log("Error in protectRoute middleware", error.message);
    return res
      .status(401)
      .json({ message: "Unauthorized - Invalid access token" });
  }
};

const adminRoute = (req, res, next) => {

  // Check if the user is authenticated and has the role of Admin 
  if (req.user && req.user.role === "Admin") {
    next();
  } else {
    res.status(501).json({
      message: "unauthorized user,admin only",
    });
  }
};
const financeRoute = (req, res, next) => {
  if (req.user && req.user.role === "Finance") {
    next();
  } else {
    res.status(501).json({
      message: "unauthorized user,finance only",
    });
  }
};
const superAdminRoute = (req, res, next) => {
  if (req.user && req.user.role === "SuperAdmin") {
    next();
  } else {
    res.status(501).json({
      message: "unauthorized user,super admin only",
    });
  }
};
const financeOrSuperAdmin = (req, res, next) => {
  const role = req.user?.role;
  if (role === 'Finance' || role === 'SuperAdmin') {
    return next();
  }
  return res.status(403).json({ message: 'Access denied' });
};
const adminOrSuperAdmin = (req, res, next) => {
  const role = req.user?.role;
  if (role === 'Admin' || role === 'SuperAdmin') {
    return next();
  }
  return res.status(403).json({ message: 'Access denied' });
}
module.exports = { protectRoute, adminRoute,financeRoute,superAdminRoute,adminOrSuperAdmin,financeOrSuperAdmin };