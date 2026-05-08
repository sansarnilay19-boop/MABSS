const mongoose = require('mongoose');

const tricycleRequestSchema = new mongoose.Schema({
  applicantName: { type: String, required: true, trim: true },
  guardianName: { type: String, trim: true },
  email: { type: String, trim: true, lowercase: true },
  phone: { type: String, required: true },
  age: { type: Number, required: true },
  disability: { type: String, required: true, trim: true },
  address: { type: String, required: true, trim: true },
  village: { type: String, required: true, trim: true },
  taluka: { type: String, trim: true },
  district: { type: String, trim: true },
  incomeProof: { type: Boolean, default: false },
  disabilityProof: { type: Boolean, default: false },
  status: {
    type: String,
    enum: ['pending', 'under_review', 'approved', 'distributed', 'rejected'],
    default: 'pending'
  },
  notes: { type: String, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('TricycleRequest', tricycleRequestSchema);
