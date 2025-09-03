const Blog = require("../model/Blog.model");
const Comment = require("../model/Comment.model");
const Like = require("../model/Like.model");
const asyncHandler = require("express-async-handler");
const axios = require("axios");

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const GOOGLE_REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI;

// ✅ Create Blog (Image or YouTube Video)
const createBlog = asyncHandler(async (req, res) => {
  const { title, description, category, featured, videoLink } = req.body;

  if (!title || !description) {
    return res.status(400).json({ message: "Title and description are required" });
  }

  let image = req.file ? `/uploads/${req.file.filename}` : null;
  let videoUrl = videoLink || null; // If admin provides a YouTube link

  const blog = await Blog.create({
    userId: req.user._id,
    title,
    description,
    category,
    featured,
    image,
    videoUrl,
  });

  res.status(201).json({ message: "Blog created successfully", blog });
});

// ✅ Update Blog
const updateBlog = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updatedData = { ...req.body };

  if (req.file) updatedData.image = `/uploads/${req.file.filename}`;

  const blog = await Blog.findByIdAndUpdate(id, updatedData, { new: true });
  if (!blog) return res.status(404).json({ message: "Blog not found" });

  res.status(200).json({ message: "Blog updated successfully", blog });
});

// ✅ Delete Blog
const deleteBlog = asyncHandler(async (req, res) => {
  const { id } = req.params;

  await Comment.deleteMany({ relatedId: id, relatedModel: "Blog" });
  await Like.deleteMany({ relatedId: id, relatedModel: "Blog" });
  const blog = await Blog.findByIdAndDelete(id);

  if (!blog) return res.status(404).json({ message: "Blog not found" });

  res.status(200).json({ message: "Blog deleted successfully" });
});

// ✅ Get Single Blog (with comments and likes)
const getSingleBlog = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const blog = await Blog.findById(id)
    .populate("userId", "firstName lastName")
    .lean();

  if (!blog) return res.status(404).json({ message: "Blog not found" });

  const comments = await Comment.find({ relatedId: id, relatedModel: "Blog" })
    .populate("userId", "firstName lastName")
    .sort({ createdAt: -1 });

  const likesCount = await Like.countDocuments({ relatedId: id, relatedModel: "Blog" });

  res.status(200).json({ blog, comments, likes: likesCount });
});

// ✅ Get Related Blogs (same category)
const getRelatedBlogs = asyncHandler(async (req, res) => {
  const { category } = req.query;

  const blogs = await Blog.find({ category }).limit(5).sort({ createdAt: -1 });
  res.status(200).json({ blogs });
});

// ✅ Get Recent Blogs
const getRecentBlogs = asyncHandler(async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 }).limit(5);
  res.status(200).json({ blogs });
});

// ✅ Like/Unlike Blog
const toggleLike = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user._id;

  const existingLike = await Like.findOne({
    userId,
    relatedId: id,
    relatedModel: "Blog",
  });

  if (existingLike) {
    await Like.findByIdAndDelete(existingLike._id);
    return res.status(200).json({ message: "Unliked successfully" });
  }

  await Like.create({ userId, relatedId: id, relatedModel: "Blog" });
  res.status(201).json({ message: "Liked successfully" });
});

// ✅ Add Comment or Reply
const addComment = asyncHandler(async (req, res) => {
  const { id } = req.params; // Blog ID
  const { content } = req.body;

  if (!content) return res.status(400).json({ message: "Comment is required" });

  const comment = await Comment.create({
    userId: req.user._id,
    relatedId: id,
    relatedModel: "Blog",
    content,
  });

  await Blog.findByIdAndUpdate(id, { $inc: { commentCount: 1 } });

  res.status(201).json({ message: "Comment added successfully", comment });
});

module.exports = {
  createBlog,
  updateBlog,
  deleteBlog,
  getSingleBlog,
  getRelatedBlogs,
  getRecentBlogs,
  toggleLike,
  addComment,
};
