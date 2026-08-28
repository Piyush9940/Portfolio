const mongoose = require('mongoose');

const AchievementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    issuer: { type: String, default: '' },
    date: { type: String, default: '' },
    description: { type: String, default: '' },
    category: { type: String, default: 'Hackathon' },
    badgeUrl: { type: String, default: '' },
    featured: { type: Boolean, default: true },
    enabled: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Achievement', AchievementSchema);
