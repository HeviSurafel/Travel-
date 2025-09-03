const mongoose= require("mongoose");
const LikeSchema= new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
      relatedId: { type: mongoose.Schema.Types.ObjectId, required: true },
relatedModel: { type: String, enum: ["Destination", "Package", "Blog"], required: true }

    },
    { timestamps: true }
);
module.exports = mongoose.model("Like", LikeSchema);
    