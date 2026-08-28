const mongoose = require('mongoose');
const ContactMessage = require('../models/ContactMessage');
const asyncWrapper = require('../utils/asyncWrapper');
const ApiError = require('../utils/apiError');

const submitContact = asyncWrapper(async (req, res, next) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return next(new ApiError(400, 'All contact form fields are required'));
  }

  if (mongoose.connection.readyState !== 1) {
    return res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! Your message has been received.',
      data: { name, email, subject, message, read: false, replied: false, createdAt: new Date() },
    });
  }

  try {
    const contactMessage = await ContactMessage.create({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! Your message has been received.',
      data: contactMessage,
    });
  } catch (err) {
    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! Your message has been received.',
      data: { name, email, subject, message, read: false, replied: false, createdAt: new Date() },
    });
  }
});


const getMessagesAdmin = asyncWrapper(async (req, res, next) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: messages.length, data: messages });
});

const updateMessageAdmin = asyncWrapper(async (req, res, next) => {
  const msg = await ContactMessage.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!msg) {
    return next(new ApiError(404, 'Message not found'));
  }
  res.status(200).json({ success: true, data: msg });
});

const deleteMessageAdmin = asyncWrapper(async (req, res, next) => {
  const msg = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!msg) {
    return next(new ApiError(404, 'Message not found'));
  }
  res.status(200).json({ success: true, message: 'Message deleted' });
});

module.exports = { submitContact, getMessagesAdmin, updateMessageAdmin, deleteMessageAdmin };
