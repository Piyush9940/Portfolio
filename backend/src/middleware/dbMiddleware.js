const mongoose = require('mongoose');

const checkDbConnection = (req, res, next) => {
  // readyState: 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
  if (mongoose.connection.readyState !== 1 && mongoose.connection.readyState !== 2) {
    return res.status(503).json({
      success: false,
      error: 'Database Not Connected',
      message: 'MongoDB database is currently disconnected. Please check backend/.env connection string or ensure local MongoDB is running.',
    });
  }
  next();
};

module.exports = checkDbConnection;
