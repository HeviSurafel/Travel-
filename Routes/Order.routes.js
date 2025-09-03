const express = require('express');
const router=express.Router();
const { protectRoute, adminOrSuperAdmin } = require('../Middleware/Protect.route');
const uploads = require('../config/MulterConfig');
const { initializePayment,
  handleChapaWebhook,
  verifyPayment,
  getAllOrders,
  getOrderById,
  refundPolicy}= require('../Controller/Order.controller');

router.post('/initialize',protectRoute,initializePayment);
router.post('/verify',protectRoute,verifyPayment);
router.post('/webhook',protectRoute,handleChapaWebhook);
router.get('/getall',protectRoute,getAllOrders);
router.get('/get/:id',protectRoute,getOrderById);
router.get('/refundpolicy',protectRoute,refundPolicy);
module.exports=router