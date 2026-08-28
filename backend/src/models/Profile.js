const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, default: 'Piyush Kumar Singh' },
    headline: {
      type: String,
      default: 'Full Stack Developer | Backend Specialist | AI & Scalable Systems',
    },
    shortBio: {
      type: String,
      default:
        'Full Stack Developer and AI/ML practitioner building scalable, AI-enabled web applications, real-time systems, and intelligent platforms.',
    },
    longBio: { type: String, default: '' },
    location: { type: String, default: 'Bangalore, India' },
    email: { type: String, default: 'piyushm232103@gmail.com' },
    phone: { type: String, default: '8953094338' },
    profileImage: { type: String, default: '' },
    resumeUrl: { type: String, default: '' },
    availability: { type: String, default: 'Open for Opportunities' },
    github: { type: String, default: 'https://github.com/Piyush9940' },
    linkedin: { type: String, default: 'https://linkedin.com/in/piyush-ksingh-b57426272' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', ProfileSchema);
