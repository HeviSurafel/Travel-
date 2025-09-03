const express = require('express');
const router= express.Router();
const uploads=require('../config/MulterConfig')
const { protectRoute, adminOrSuperAdmin } = require('../Middleware/Protect.route');
const {createBlog,
  updateBlog,
  deleteBlog,
  getSingleBlog,
  getRelatedBlogs,
  getRecentBlogs,
  toggleLike,
  addComment}= require('../Controller/Blog.controller');

router.post('/create',uploads.array('images',10),protectRoute,adminOrSuperAdmin,createBlog);
router.put('/update/:id',uploads.array('images',10),protectRoute,adminOrSuperAdmin,updateBlog);
router.delete('/delete/:id',protectRoute,adminOrSuperAdmin,deleteBlog);
router.get('/single/:id',getSingleBlog);
router.get('/related',getRelatedBlogs);
router.get('/recent',getRecentBlogs);
router.put('/like/:id',protectRoute,toggleLike);
router.post('/comment/:id',protectRoute,addComment);
module.exports=router