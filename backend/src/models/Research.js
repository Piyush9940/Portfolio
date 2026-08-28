const mongoose = require('mongoose');

const ResearchSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    topic: { type: String, default: '' },
    technologies: [{ type: String }],
    status: { type: String, default: 'Ongoing' },
    publicationUrl: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    pdfUrl: { type: String, default: '' },
    date: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    enabled: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Research', ResearchSchema);
