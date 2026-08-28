const mongoose = require('mongoose');
const Experience = require('../models/Experience');
const asyncWrapper = require('../utils/asyncWrapper');
const ApiError = require('../utils/apiError');
const { fallbackExperiences } = require('../utils/dbFallbackData');

const getExperiences = asyncWrapper(async (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(200).json({ success: true, count: fallbackExperiences.length, data: fallbackExperiences });
  }

  try {
    const experiences = await Experience.find({ enabled: true }).sort({ order: 1, createdAt: -1 });
    res.status(200).json({ success: true, count: experiences.length, data: experiences });
  } catch {
    res.status(200).json({ success: true, count: fallbackExperiences.length, data: fallbackExperiences });
  }
});


const getAllExperiencesAdmin = asyncWrapper(async (req, res, next) => {
  const experiences = await Experience.find().sort({ order: 1, createdAt: -1 });
  res.status(200).json({ success: true, count: experiences.length, data: experiences });
});

const createExperience = asyncWrapper(async (req, res, next) => {
  const exp = await Experience.create(req.body);
  res.status(201).json({ success: true, data: exp });
});

const updateExperience = asyncWrapper(async (req, res, next) => {
  const exp = await Experience.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!exp) {
    return next(new ApiError(404, 'Experience entry not found'));
  }
  res.status(200).json({ success: true, data: exp });
});

const deleteExperience = asyncWrapper(async (req, res, next) => {
  const exp = await Experience.findByIdAndDelete(req.params.id);
  if (!exp) {
    return next(new ApiError(404, 'Experience entry not found'));
  }
  res.status(200).json({ success: true, message: 'Experience deleted successfully' });
});

module.exports = {
  getExperiences,
  getAllExperiencesAdmin,
  createExperience,
  updateExperience,
  deleteExperience,
};
