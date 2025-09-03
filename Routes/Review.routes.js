const express = require('express');
const route= express.Router();
const {createReview, getReviews}=require("../Controller/Review.controller")
const { protectRoute } = require('../Middleware/Protect.route');
route.post('/create',protectRoute,createReview);
route.get('/get/:id',protectRoute,getReviews);
module.exports=route