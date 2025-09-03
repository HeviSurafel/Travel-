const mongoose= require("mongoose");
const CommentSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
      relatedId: { type: mongoose.Schema.Types.ObjectId, required: true },
relatedModel: { type: String, enum: ["Destination", "Package", "Blog"], required: true }
,
        content: {
            type: String,
            required: true
        }
    },
    { timestamps: true }
);
module.exports = mongoose.model("Comment", CommentSchema);
