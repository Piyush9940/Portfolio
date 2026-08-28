const Project = require('../models/Project');
const asyncWrapper = require('../utils/asyncWrapper');
const ApiError = require('../utils/apiError');

const getProjects = asyncWrapper(async (req, res, next) => {
  const { category, featured, status } = req.query;
  const filter = { enabled: true };

  if (category && category !== 'All') {
    filter.category = { $in: [category] };
  }
  if (featured === 'true') {
    filter.featured = true;
  }
  if (status) {
    filter.status = status;
  }

  const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
  res.status(200).json({ success: true, count: projects.length, data: projects });
});

const getFeaturedProjects = asyncWrapper(async (req, res, next) => {
  const projects = await Project.find({ enabled: true, featured: true }).sort({
    order: 1,
    createdAt: -1,
  });
  res.status(200).json({ success: true, count: projects.length, data: projects });
});

const getProjectBySlug = asyncWrapper(async (req, res, next) => {
  const project = await Project.findOne({ slug: req.params.slug, enabled: true });
  if (!project) {
    return next(new ApiError(404, 'Project not found'));
  }
  res.status(200).json({ success: true, data: project });
});


// Admin Controllers
const getAllProjectsAdmin = asyncWrapper(async (req, res, next) => {
  const projects = await Project.find().sort({ order: 1, createdAt: -1 });
  res.status(200).json({ success: true, count: projects.length, data: projects });
});

const createProject = asyncWrapper(async (req, res, next) => {
  if (!req.body.slug && req.body.title) {
    req.body.slug = req.body.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  }

  const project = await Project.create(req.body);
  res.status(201).json({ success: true, data: project });
});


const updateProject = asyncWrapper(async (req, res, next) => {
  let project = await Project.findById(req.params.id);
  if (!project) {
    return next(new ApiError(404, 'Project not found'));
  }
  project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  res.status(200).json({ success: true, data: project });
});

const deleteProject = asyncWrapper(async (req, res, next) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    return next(new ApiError(404, 'Project not found'));
  }
  await project.deleteOne();
  res.status(200).json({ success: true, message: 'Project removed successfully' });
});

module.exports = {
  getProjects,
  getFeaturedProjects,
  getProjectBySlug,
  getAllProjectsAdmin,
  createProject,
  updateProject,
  deleteProject,
};
