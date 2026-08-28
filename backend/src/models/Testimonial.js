const mongoose = require('mongoose');

const TestimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String, default: '' },
    organization: { type: String, default: '' },
    message: { type: String, required: true },
    image: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    approved: { type: Boolean, default: false },
    featured: { type: Boolean, default: false },
    enabled: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Testimonial', TestimonialSchema);
