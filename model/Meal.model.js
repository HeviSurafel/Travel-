const mongoose = require("mongoose");

const MealSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Breakfast, Lunch, Full Board
  description: String,
  pricePerMeal: Number,
  mealType: { type: String, enum: ["Veg", "Non-Veg", "Both"], default: "Both" },
  status: { type: String, enum: ["available", "unavailable"], default: "available" }
}, { timestamps: true });

module.exports = mongoose.model("Meal", MealSchema);
