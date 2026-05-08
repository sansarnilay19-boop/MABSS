const mongoose = require('mongoose');

const bloodDonorSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, required: true },
  bloodGroup: {
    type: String,
    required: true,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
  },
  age: { type: Number, required: true, min: 18, max: 65 },
  weight: { type: Number },
  address: { type: String, trim: true },
  lastDonation: { type: Date },
  campDate: { type: String },
  status: {
    type: String,
    enum: ['registered', 'attended', 'donated', 'deferred'],
    default: 'registered'
  }
}, { timestamps: true });

module.exports = mongoose.model('BloodDonor', bloodDonorSchema);
