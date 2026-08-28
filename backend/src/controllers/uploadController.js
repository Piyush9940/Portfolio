const Resume = require('../models/Resume');
const Profile = require('../models/Profile');
const storageService = require('../services/storageService');
const asyncWrapper = require('../utils/asyncWrapper');
const ApiError = require('../utils/apiError');

const uploadFile = asyncWrapper(async (req, res, next) => {
  if (!req.file) {
    return next(new ApiError(400, 'Please upload a file'));
  }

  const fileUrl = storageService.getPublicUrl(req.file.filename);

  res.status(200).json({
    success: true,
    file: {
      filename: req.file.filename,
      originalname: req.file.originalname,
      size: req.file.size,
      mimetype: req.file.mimetype,
      url: fileUrl,
    },
  });
});

const uploadResume = asyncWrapper(async (req, res, next) => {
  if (!req.file) {
    return next(new ApiError(400, 'Please upload a resume file (PDF/Doc)'));
  }

  const fileUrl = storageService.getPublicUrl(req.file.filename);

  // Deactivate existing active resumes
  await Resume.updateMany({}, { active: false });

  const resume = await Resume.create({
    fileName: req.file.originalname,
    filePath: req.file.filename,
    fileUrl,
    active: true,
  });

  // Update profile resumeUrl
  await Profile.updateOne({}, { resumeUrl: fileUrl });

  res.status(200).json({ success: true, data: resume });
});

const getActiveResume = asyncWrapper(async (req, res, next) => {
  let resume = await Resume.findOne({ active: true }).sort({ createdAt: -1 });
  if (!resume) {
    const profile = await Profile.findOne();
    return res.status(200).json({
      success: true,
      data: { fileUrl: profile?.resumeUrl || '' },
    });
  }
  res.status(200).json({ success: true, data: resume });
});

module.exports = { uploadFile, uploadResume, getActiveResume };
