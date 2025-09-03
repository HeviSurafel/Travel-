const mongoose = require("mongoose");
const DestinationSchema= new mongoose.Schema(
  {
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    duration: {
        type: String,
        required: true,
    },
    rating: {
        type:[ mongoose.Schema.Types.ObjectId],
        ref: "Rating",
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
        type: String,
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("Destination", DestinationSchema);