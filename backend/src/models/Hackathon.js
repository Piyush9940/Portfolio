const mongoose = require('mongoose');

const HackathonSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    organizer: { type: String, default: '' },
    location: { type: String, default: '' },
    year: { type: String, default: '2025' },
    position: { type: String, default: 'Winner' },
    project: { type: String, default: '' },
    description: { type: String, default: '' },
    technologies: [{ type: String }],
    achievement: { type: String, default: '' },
    certificateUrl: { type: String, default: '' },
    teamMembers: [{ type: String }],
    projectUrl: { type: String, default: '' },
    image: { type: String, default: '' },
    featured: { type: Boolean, default: true },
    enabled: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Hackathon', HackathonSchema);
