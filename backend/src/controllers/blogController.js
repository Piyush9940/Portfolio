const Blog = require('../models/Blog');
const asyncWrapper = require('../utils/asyncWrapper');
const ApiError = require('../utils/apiError');

const getBlogs = asyncWrapper(async (req, res, next) => {
  const blogs = await Blog.find({ status: 'Published' }).sort({ publishedDate: -1 });
  res.status(200).json({ success: true, count: blogs.length, data: blogs });
});

const getBlogBySlug = asyncWrapper(async (req, res, next) => {
  const blog = await Blog.findOne({ slug: req.params.slug, status: 'Published' });
  if (!blog) {
    return next(new ApiError(404, 'Blog post not found'));
  }
  res.status(200).json({ success: true, data: blog });
});

const getAllBlogsAdmin = asyncWrapper(async (req, res, next) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: blogs.length, data: blogs });
});

const createBlog = asyncWrapper(async (req, res, next) => {
  if (!req.body.slug && req.body.title) {
    req.body.slug = req.body.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  }
  const blog = await Blog.create(req.body);
  res.status(201).json({ success: true, data: blog });
});

const updateBlog = asyncWrapper(async (req, res, next) => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!blog) {
    return next(new ApiError(404, 'Blog post not found'));
  }
  res.status(200).json({ success: true, data: blog });
});

const deleteBlog = asyncWrapper(async (req, res, next) => {
  const blog = await Blog.findByIdAndDelete(req.params.id);
  if (!blog) {
    return next(new ApiError(404, 'Blog post not found'));
  }
  res.status(200).json({ success: true, message: 'Blog post deleted' });
});

module.exports = {
  getBlogs,
  getBlogBySlug,
  getAllBlogsAdmin,
  createBlog,
  updateBlog,
  deleteBlog,
};
