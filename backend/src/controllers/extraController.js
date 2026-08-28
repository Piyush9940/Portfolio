const Certification = require('../models/Certification');
const Research = require('../models/Research');
const OpenSource = require('../models/OpenSource');
const Service = require('../models/Service');
const Testimonial = require('../models/Testimonial');
const Statistic = require('../models/Statistic');
const SocialLink = require('../models/SocialLink');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Blog = require('../models/Blog');
const Achievement = require('../models/Achievement');
const Hackathon = require('../models/Hackathon');

const asyncWrapper = require('../utils/asyncWrapper');
const ApiError = require('../utils/apiError');

const mongoose = require('mongoose');
const { fallbackStatistics } = require('../utils/dbFallbackData');

// Helper generator for CRUD controllers
const createCrud = (Model, fallbackData = null) => ({
  getPublic: asyncWrapper(async (req, res, next) => {
    if (mongoose.connection.readyState !== 1 && fallbackData) {
      return res.status(200).json({ success: true, count: fallbackData.length, data: fallbackData });
    }
    try {
      const filter = { enabled: true };
      if (Model.schema.paths.approved) filter.approved = true;
      const data = await Model.find(filter).sort({ order: 1, createdAt: -1 });
      res.status(200).json({ success: true, count: data.length, data });
    } catch {
      if (fallbackData) {
        return res.status(200).json({ success: true, count: fallbackData.length, data: fallbackData });
      }
      res.status(200).json({ success: true, count: 0, data: [] });
    }
  }),

  getAllAdmin: asyncWrapper(async (req, res, next) => {
    const data = await Model.find().sort({ order: 1, createdAt: -1 });
    res.status(200).json({ success: true, count: data.length, data });
  }),
  create: asyncWrapper(async (req, res, next) => {
    const item = await Model.create(req.body);
    res.status(201).json({ success: true, data: item });
  }),
  update: asyncWrapper(async (req, res, next) => {
    const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) return next(new ApiError(404, 'Item not found'));
    res.status(200).json({ success: true, data: item });
  }),
  delete: asyncWrapper(async (req, res, next) => {
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) return next(new ApiError(404, 'Item not found'));
    res.status(200).json({ success: true, message: 'Item deleted successfully' });
  }),
});

const certificationController = createCrud(Certification);
const researchController = createCrud(Research);
const openSourceController = createCrud(OpenSource);
const serviceController = createCrud(Service);
const testimonialController = createCrud(Testimonial);
const statisticController = createCrud(Statistic, fallbackStatistics);
const socialLinkController = createCrud(SocialLink);


// Global portfolio search
const searchPortfolio = asyncWrapper(async (req, res, next) => {
  const { q } = req.query;
  if (!q) {
    return res.status(200).json({ success: true, results: {} });
  }

  const regex = new RegExp(q, 'i');

  const [projects, skills, blogs, achievements, hackathons, research] = await Promise.all([
    Project.find({ enabled: true, $or: [{ title: regex }, { shortDescription: regex }, { technologies: regex }] }),
    Skill.find({ enabled: true, $or: [{ name: regex }, { category: regex }] }),
    Blog.find({ status: 'Published', $or: [{ title: regex }, { excerpt: regex }, { tags: regex }] }),
    Achievement.find({ enabled: true, $or: [{ title: regex }, { description: regex }] }),
    Hackathon.find({ enabled: true, $or: [{ name: regex }, { position: regex }, { description: regex }] }),
    Research.find({ enabled: true, $or: [{ title: regex }, { description: regex }] }),
  ]);

  res.status(200).json({
    success: true,
    query: q,
    results: {
      projects,
      skills,
      blogs,
      achievements,
      hackathons,
      research,
    },
  });
});

module.exports = {
  certificationController,
  researchController,
  openSourceController,
  serviceController,
  testimonialController,
  statisticController,
  socialLinkController,
  searchPortfolio,
};
