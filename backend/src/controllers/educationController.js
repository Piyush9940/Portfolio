const mongoose = require('mongoose');
const Education = require('../models/Education');
const asyncWrapper = require('../utils/asyncWrapper');
const ApiError = require('../utils/apiError');
const { fallbackEducation } = require('../utils/dbFallbackData');

const getEducation = asyncWrapper(async (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(200).json({ success: true, count: fallbackEducation.length, data: fallbackEducation });
  }

  try {
    const education = await Education.find({ enabled: true }).sort({ order: 1 });
    res.status(200).json({ success: true, count: education.length, data: education });
  } catch {
    res.status(200).json({ success: true, count: fallbackEducation.length, data: fallbackEducation });
  }
});


const getAllEducationAdmin = asyncWrapper(async (req, res, next) => {
  const education = await Education.find().sort({ order: 1 });
  res.status(200).json({ success: true, count: education.length, data: education });
});

const createEducation = asyncWrapper(async (req, res, next) => {
  const edu = await Education.create(req.body);
  res.status(201).json({ success: true, data: edu });
});

const updateEducation = asyncWrapper(async (req, res, next) => {
  const edu = await Education.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!edu) {
    return next(new ApiError(404, 'Education entry not found'));
  }
  res.status(200).json({ success: true, data: edu });
});

const deleteEducation = asyncWrapper(async (req, res, next) => {
  const edu = await Education.findByIdAndDelete(req.params.id);
  if (!edu) {
    return next(new ApiError(404, 'Education entry not found'));
  }
  res.status(200).json({ success: true, message: 'Education record deleted' });
});

module.exports = {
  getEducation,
  getAllEducationAdmin,
  createEducation,
  updateEducation,
  deleteEducation,
};
