const mongoose = require('mongoose');
const Hackathon = require('../models/Hackathon');
const asyncWrapper = require('../utils/asyncWrapper');
const ApiError = require('../utils/apiError');
const { fallbackHackathons } = require('../utils/dbFallbackData');

const getHackathons = asyncWrapper(async (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(200).json({ success: true, count: fallbackHackathons.length, data: fallbackHackathons });
  }

  try {
    const hackathons = await Hackathon.find({ enabled: true }).sort({ order: 1 });
    res.status(200).json({ success: true, count: hackathons.length, data: hackathons });
  } catch {
    res.status(200).json({ success: true, count: fallbackHackathons.length, data: fallbackHackathons });
  }
});


const getAllHackathonsAdmin = asyncWrapper(async (req, res, next) => {
  const hackathons = await Hackathon.find().sort({ order: 1 });
  res.status(200).json({ success: true, count: hackathons.length, data: hackathons });
});

const createHackathon = asyncWrapper(async (req, res, next) => {
  const hackathon = await Hackathon.create(req.body);
  res.status(201).json({ success: true, data: hackathon });
});

const updateHackathon = asyncWrapper(async (req, res, next) => {
  const hackathon = await Hackathon.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!hackathon) {
    return next(new ApiError(404, 'Hackathon entry not found'));
  }
  res.status(200).json({ success: true, data: hackathon });
});

const deleteHackathon = asyncWrapper(async (req, res, next) => {
  const hackathon = await Hackathon.findByIdAndDelete(req.params.id);
  if (!hackathon) {
    return next(new ApiError(404, 'Hackathon entry not found'));
  }
  res.status(200).json({ success: true, message: 'Hackathon record deleted' });
});

module.exports = {
  getHackathons,
  getAllHackathonsAdmin,
  createHackathon,
  updateHackathon,
  deleteHackathon,
};
