const mongoose = require("mongoose");

const CarSchema = new mongoose.Schema({
  name: { type: String, required: true }, // SUV, Sedan, Van
  description: String,
  capacity: Number,
  pricePerDay: Number,
  images: [String],
  status: { type: String, enum: ["available", "unavailable"], default: "available" }
}, { timestamps: true });

module.exports = mongoose.model("Car", CarSchema);
