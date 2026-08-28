const mongoose = require('mongoose');

const SettingsSchema = new mongoose.Schema(
  {
    siteTitle: {
      type: String,
      default: 'Piyush Kumar Singh | Full Stack Developer & AI/ML Engineer',
    },
    metaDescription: {
      type: String,
      default:
        'Portfolio of Piyush Kumar Singh, a Full Stack Developer and AI/ML practitioner specializing in Node.js, MongoDB, Python, RAG, Agentic AI, and scalable systems.',
    },
    theme: { type: String, enum: ['dark', 'light'], default: 'dark' },
    contactEmail: { type: String, default: 'piyushm232103@gmail.com' },
    footerText: {
      type: String,
      default: '© 2026 Piyush Kumar Singh. All Rights Reserved.',
    },
    maintenanceMode: { type: Boolean, default: false },
    analyticsConfig: { type: Object, default: {} },
    seoKeywords: {
      type: [String],
      default: [
        'Piyush Kumar Singh',
        'Full Stack Developer',
        'Backend Engineer',
        'AI ML Practitioner',
        'Node.js',
        'MongoDB',
        'RAG',
        'Agentic AI',
      ],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Settings', SettingsSchema);
