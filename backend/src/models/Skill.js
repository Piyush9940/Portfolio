const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Programming', 'Backend & Database', 'AI / ML', 'Tools & Cloud', 'Other'],
      default: 'Programming',
    },
    icon: { type: String, default: 'bi-code-slash' },
    proficiency: { type: Number, min: 0, max: 100, default: 85 },
    years: { type: String, default: '2+ years' },
    description: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    enabled: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Skill', SkillSchema);
