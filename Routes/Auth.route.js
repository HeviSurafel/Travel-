const express = require("express");
const router = express.Router();
const {protectRoute,adminRoute,adminOrSuperAdmin}=require("../Middleware/Protect.route")
const { signup,login,initiateSignup,requestPasswordReset,verifyPasswordResetOtp,completePasswordReset,
  verifySignup,verifyTwoFactorAuth,resendOtp,logout,updateProfile,refreshToken, getProfile,updatePassword,getAllUser,EnableTwoFactorAuthentication,resetPassword,deleteUser,updateUserRole } = require("../Controller/Auth.controller");
const { Verify } = require("crypto");
router.post("/signup",signup);
router.post("/signup/initiate",initiateSignup);
router.post("/signup/verify",verifySignup);
router.put("/signup/resend-otp",resendOtp)
router.post("/login", login);
router.post("/logout",logout);
router.post("/refreshtoken",refreshToken);
router.get("/profile", protectRoute, getProfile);
router.get("/getallusers",protectRoute,adminOrSuperAdmin,getAllUser);
router.put("/updateprofile",protectRoute,updateProfile);
// In your Auth.routes.js
router.post("/password/reset/request", requestPasswordReset);
router.post("/password/reset/verify", verifyPasswordResetOtp);
router.post("/password/reset/complete", completePasswordReset);
router.put('/password/update',protectRoute,updatePassword);
//delete user
//update user role
router.delete("/deleteuser/:id",protectRoute,adminOrSuperAdmin,deleteUser);
router.put("/updateuserrole/:id",protectRoute,adminOrSuperAdmin,updateUserRole);
//two factor authentication
router.post("/twofactor",protectRoute, EnableTwoFactorAuthentication);
router.post('/verify-2fa', verifyTwoFactorAuth);
module.exports = router;