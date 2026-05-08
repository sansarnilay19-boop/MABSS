const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  desc: { type: String, trim: true },
  category: {
    type: String,
    enum: ['school', 'tricycle', 'blood', 'events'],
    required: true
  },
  imageUrl: { type: String, required: true },
  filename: { type: String, required: true },
  uploadedBy: { type: String, default: 'admin' },
}, { timestamps: true });

module.exports = mongoose.model('Gallery', gallerySchema);
