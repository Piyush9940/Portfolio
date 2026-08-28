const mongoose = require('mongoose');
const Achievement = require('../models/Achievement');
const asyncWrapper = require('../utils/asyncWrapper');
const ApiError = require('../utils/apiError');
const { fallbackAchievements } = require('../utils/dbFallbackData');

const getAchievements = asyncWrapper(async (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(200).json({ success: true, count: fallbackAchievements.length, data: fallbackAchievements });
  }

  try {
    const achievements = await Achievement.find({ enabled: true }).sort({ order: 1 });
    res.status(200).json({ success: true, count: achievements.length, data: achievements });
  } catch {
    res.status(200).json({ success: true, count: fallbackAchievements.length, data: fallbackAchievements });
  }
});


const getAllAchievementsAdmin = asyncWrapper(async (req, res, next) => {
  const achievements = await Achievement.find().sort({ order: 1 });
  res.status(200).json({ success: true, count: achievements.length, data: achievements });
});

const createAchievement = asyncWrapper(async (req, res, next) => {
  const achievement = await Achievement.create(req.body);
  res.status(201).json({ success: true, data: achievement });
});

const updateAchievement = asyncWrapper(async (req, res, next) => {
  const achievement = await Achievement.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!achievement) {
    return next(new ApiError(404, 'Achievement not found'));
  }
  res.status(200).json({ success: true, data: achievement });
});

const deleteAchievement = asyncWrapper(async (req, res, next) => {
  const achievement = await Achievement.findByIdAndDelete(req.params.id);
  if (!achievement) {
    return next(new ApiError(404, 'Achievement not found'));
  }
  res.status(200).json({ success: true, message: 'Achievement deleted' });
});

module.exports = {
  getAchievements,
  getAllAchievementsAdmin,
  createAchievement,
  updateAchievement,
  deleteAchievement,
};
