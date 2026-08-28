const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    shortDescription: { type: String, required: true },
    longDescription: { type: String, default: '' },
    problem: { type: String, default: '' },
    solution: { type: String, default: '' },
    architecture: { type: String, default: '' },
    features: [{ type: String }],
    technologies: [{ type: String }],
    category: [{ type: String }], // e.g. ["AI/ML", "Backend", "Full Stack", "Real-Time", "Computer Vision", "RAG"]
    year: { type: String, default: '2024' },
    status: {
      type: String,
      enum: ['Completed', 'In Development', 'Ongoing', 'Archived'],
      default: 'Completed',
    },
    team: { type: String, default: 'Team Technovative' },
    role: { type: String, default: 'Team Lead & Backend Developer' },
    image: { type: String, default: '' },
    gallery: [{ type: String }],
    githubUrl: { type: String, default: '' },
    liveUrl: { type: String, default: '' },
    videoUrl: { type: String, default: '' },
    metrics: [{ type: String }],
    challenges: [{ type: String }],
    solutions: [{ type: String }],
    lessonsLearned: [{ type: String }],
    featured: { type: Boolean, default: false },
    enabled: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', ProjectSchema);
