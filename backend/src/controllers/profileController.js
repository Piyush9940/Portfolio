const mongoose = require('mongoose');
const Profile = require('../models/Profile');
const asyncWrapper = require('../utils/asyncWrapper');
const { fallbackProfile } = require('../utils/dbFallbackData');

const getProfile = asyncWrapper(async (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(200).json({ success: true, data: fallbackProfile });
  }

  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({});
    }
    res.status(200).json({ success: true, data: profile });
  } catch {
    res.status(200).json({ success: true, data: fallbackProfile });
  }
});


const updateProfile = asyncWrapper(async (req, res, next) => {
  let profile = await Profile.findOne();
  if (!profile) {
    profile = await Profile.create(req.body);
  } else {
    profile = await Profile.findByIdAndUpdate(profile._id, req.body, {
      new: true,
      runValidators: true,
    });
  }
  res.status(200).json({ success: true, data: profile });
});

module.exports = { getProfile, updateProfile };
