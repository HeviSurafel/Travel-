const Review = require("../model/Rating.model");
const asyncHandler = require("express-async-handler");

// ✅ Create Review
const createReview = asyncHandler(async (req, res) => {
  const { rating, review, reviewableId, reviewableType } = req.body;

  if (!["Destination", "Package"].includes(reviewableType)) {
    return res.status(400).json({ message: "Invalid review type" });
  }

  const newReview = await Review.create({
    userId: req.user._id, // from middleware auth
    rating,
    review,
    reviewableId,
    reviewableType,
  });

  res.status(201).json({
    message: `${reviewableType} review created successfully`,
    review: newReview,
  });
});

// ✅ Get Reviews for a Specific Destination or Package
const getReviews = asyncHandler(async (req, res) => {
  const { id, type } = req.params;

  if (!["Destination", "Package"].includes(type)) {
    return res.status(400).json({ message: "Invalid type" });
  }

  const reviews = await Review.find({
    reviewableId: id,
    reviewableType: type,
  }).populate("userId", "firstName lastName profileImage");

  res.status(200).json({
    message: `${type} reviews fetched successfully`,
    reviews,
  });
});

module.exports = { createReview, getReviews };
