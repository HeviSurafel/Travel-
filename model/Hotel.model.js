const mongoose = require("mongoose");

const HotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  hotelType: { type: String, enum: ["3-star", "4-star", "5-star", "Luxury"], required: true },
  description: String,
  pricePerNight: Number,
  images: [String],
  location: String,
  status: { type: String, enum: ["available", "unavailable"], default: "available" }
}, { timestamps: true });

module.exports = mongoose.model("Hotel", HotelSchema);
