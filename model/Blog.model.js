const mongoose= require("mongoose");
const BlogSchema= new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        title: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        likeCount: {
            type: Number,
            default: 0
        },
        commentCount: {
            type: Number,
            default: 0
        },
        LikeId:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Like"
        },
        comments: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Comment"
        }],
        featured: {
            type: Boolean,
            default: false
        },
        category: {
            type: String,
        },
        image: {
            type: String,
            required: true
        }
    },
    { timestamps: true }
);
module.exports = mongoose.model("Blog", BlogSchema);
    