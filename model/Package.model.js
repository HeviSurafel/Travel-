const mongoose = require("mongoose");
const PackageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
   
    featured: {
            type: Boolean,
            default: false
        },
        category: {
            type: String,
        },
    image: {
      type: [String],
      required: true,
    },
    video: {
      type: [String],
    },
    duration: {
      type: String,
      required: true,
    },
    destination: {
      type: [String],
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    inclusions: {
      type: [String],
      required: true,
    },
    ratings: {
        type:mongoose.Schema.Types.ObjectId,
        ref: "Rating",
        default: null
    },
    itinerary: [
      {
        day: {
          type: Number,
          required: true,
        },
        activities: {
          type: String,
          required: true,
        },
      },
    ],
    price: {
      type: Number,
      required: true,
    },
  cars: [{ type: mongoose.Schema.Types.ObjectId, ref: "Car" }],
  hotels: [{ type: mongoose.Schema.Types.ObjectId, ref: "Hotel" }],
  meals: [{ type: mongoose.Schema.Types.ObjectId, ref: "Meal" }],

  },
  
  {
    timestamps: true,
  }
);
module.exports = mongoose.model("Package", PackageSchema);
