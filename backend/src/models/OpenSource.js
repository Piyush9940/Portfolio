const mongoose = require('mongoose');

const OpenSourceSchema = new mongoose.Schema(
  {
    repository: { type: String, required: true },
    contribution: { type: String, required: true },
    description: { type: String, default: '' },
    technologies: [{ type: String }],
    githubUrl: { type: String, default: '' },
    contributionType: {
      type: String,
      enum: ['Feature', 'Bug Fix', 'Documentation', 'Optimization', 'AI Integration'],
      default: 'Feature',
    },
    date: { type: String, default: '' },
    enabled: { type: Boolean, default: false },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('OpenSource', OpenSourceSchema);
