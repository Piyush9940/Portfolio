const mongoose = require('mongoose');

const StatisticSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    value: { type: String, required: true },
    description: { type: String, default: '' },
    icon: { type: String, default: 'bi-trophy-fill' },
    enabled: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Statistic', StatisticSchema);
