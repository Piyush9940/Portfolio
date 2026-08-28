const mongoose = require('mongoose');
const Section = require('../models/Section');
const asyncWrapper = require('../utils/asyncWrapper');
const ApiError = require('../utils/apiError');
const { fallbackSections } = require('../utils/dbFallbackData');

const getSections = asyncWrapper(async (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(200).json({ success: true, count: fallbackSections.length, data: fallbackSections });
  }

  try {
    const sections = await Section.find({ enabled: true, showOnHomepage: true }).sort({ order: 1 });
    res.status(200).json({ success: true, count: sections.length, data: sections });
  } catch {
    res.status(200).json({ success: true, count: fallbackSections.length, data: fallbackSections });
  }
});


const getAllSectionsAdmin = asyncWrapper(async (req, res, next) => {
  const sections = await Section.find().sort({ order: 1 });
  res.status(200).json({ success: true, count: sections.length, data: sections });
});

const updateSection = asyncWrapper(async (req, res, next) => {
  const section = await Section.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!section) {
    return next(new ApiError(404, 'Section not found'));
  }
  res.status(200).json({ success: true, data: section });
});

const reorderSections = asyncWrapper(async (req, res, next) => {
  const { sections } = req.body; // Array of { id, order }
  if (!Array.isArray(sections)) {
    return next(new ApiError(400, 'Sections payload must be an array'));
  }

  const bulkOps = sections.map((sec) => ({
    updateOne: {
      filter: { _id: sec.id },
      update: { order: sec.order },
    },
  }));

  await Section.bulkWrite(bulkOps);
  const updatedSections = await Section.find().sort({ order: 1 });
  res.status(200).json({ success: true, data: updatedSections });
});

module.exports = { getSections, getAllSectionsAdmin, updateSection, reorderSections };
