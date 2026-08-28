const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const ApiError = require('../utils/apiError');
const asyncWrapper = require('../utils/asyncWrapper');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'piyush_super_secret_jwt_key_2026_secure', {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

const mongoose = require('mongoose');

const login = asyncWrapper(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new ApiError(400, 'Please provide email and password'));
  }

  const defaultEmail = process.env.ADMIN_EMAIL || 'piyushm232103@gmail.com';
  const defaultPassword = process.env.ADMIN_PASSWORD || 'Admin@Piyush2026';

  if (mongoose.connection.readyState !== 1) {
    if (email === defaultEmail && password === defaultPassword) {
      const mockId = '640000000000000000000000';
      const token = generateToken(mockId);
      return res.status(200).json({
        success: true,
        token,
        admin: {
          id: mockId,
          name: process.env.ADMIN_NAME || 'Piyush Kumar Singh',
          email: defaultEmail,
          role: 'admin',
        },
      });
    } else {
      return next(new ApiError(401, 'Invalid credentials'));
    }
  }

  try {
    const admin = await Admin.findOne({ email }).select('+password');
    if (!admin || !(await admin.matchPassword(password))) {
      return next(new ApiError(401, 'Invalid credentials'));
    }

    const token = generateToken(admin._id);

    res.status(200).json({
      success: true,
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (err) {
    if (email === defaultEmail && password === defaultPassword) {
      const mockId = '640000000000000000000000';
      const token = generateToken(mockId);
      return res.status(200).json({
        success: true,
        token,
        admin: {
          id: mockId,
          name: process.env.ADMIN_NAME || 'Piyush Kumar Singh',
          email: defaultEmail,
          role: 'admin',
        },
      });
    }
    return next(err);
  }
});

const getMe = asyncWrapper(async (req, res, next) => {
  if (mongoose.connection.readyState !== 1 || req.admin.id === '640000000000000000000000') {
    return res.status(200).json({
      success: true,
      admin: {
        id: '640000000000000000000000',
        name: process.env.ADMIN_NAME || 'Piyush Kumar Singh',
        email: process.env.ADMIN_EMAIL || 'piyushm232103@gmail.com',
        role: 'admin',
      },
    });
  }

  try {
    const admin = await Admin.findById(req.admin.id);
    res.status(200).json({
      success: true,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch {
    res.status(200).json({
      success: true,
      admin: {
        id: '640000000000000000000000',
        name: 'Piyush Kumar Singh',
        email: 'piyushm232103@gmail.com',
        role: 'admin',
      },
    });
  }
});


module.exports = { login, getMe };
