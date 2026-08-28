const mongoose = require('mongoose');
const Skill = require('../models/Skill');
const asyncWrapper = require('../utils/asyncWrapper');
const ApiError = require('../utils/apiError');
const { fallbackSkills } = require('../utils/dbFallbackData');

const getSkills = asyncWrapper(async (req, res, next) => {
  const skills = await Skill.find({ enabled: true }).sort({ category: 1, order: 1 });
  res.status(200).json({ success: true, count: skills.length, data: skills });
});


const getAllSkillsAdmin = asyncWrapper(async (req, res, next) => {
  const skills = await Skill.find().sort({ category: 1, order: 1 });
  res.status(200).json({ success: true, count: skills.length, data: skills });
});

const createSkill = asyncWrapper(async (req, res, next) => {
  const skill = await Skill.create(req.body);
  res.status(201).json({ success: true, data: skill });
});


const updateSkill = asyncWrapper(async (req, res, next) => {
  const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!skill) {
    return next(new ApiError(404, 'Skill not found'));
  }
  res.status(200).json({ success: true, data: skill });
});

const deleteSkill = asyncWrapper(async (req, res, next) => {
  const skill = await Skill.findByIdAndDelete(req.params.id);
  if (!skill) {
    return next(new ApiError(404, 'Skill not found'));
  }
  res.status(200).json({ success: true, message: 'Skill deleted successfully' });
});

module.exports = { getSkills, getAllSkillsAdmin, createSkill, updateSkill, deleteSkill };
