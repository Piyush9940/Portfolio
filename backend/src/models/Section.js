const mongoose = require('mongoose');

const SectionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true }, // e.g. "hero", "about", "skills", "expertise", "projects"
    slug: { type: String, required: true, lowercase: true },
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    description: { type: String, default: '' },
    type: { type: String, default: 'standard' },
    enabled: { type: Boolean, default: true },
    order: { type: Number, required: true, default: 0 },
    showOnHomepage: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Section', SectionSchema);
