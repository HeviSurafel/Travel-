const mongoose = require("mongoose");
const RatingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
     reviewableId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: "reviewableType", // Dynamic reference
    },
    reviewableType: {
      type: String,
      required: true,
      enum: ["Destination", "Package"], // Allowed types
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    review: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Rating", RatingSchema);
