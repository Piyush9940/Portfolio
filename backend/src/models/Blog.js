const mongoose = require('mongoose');

const BlogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    coverImage: { type: String, default: '' },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    tags: [{ type: String }],
    category: { type: String, default: 'Engineering' },
    publishedDate: { type: Date, default: Date.now },
    readingTime: { type: String, default: '5 min read' },
    status: {
      type: String,
      enum: ['Draft', 'Published', 'Archived'],
      default: 'Draft',
    },
    author: { type: String, default: 'Piyush Kumar Singh' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Blog', BlogSchema);
