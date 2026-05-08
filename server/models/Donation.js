const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  donorName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, required: true },
  amount: { type: Number, required: true, min: 1 },
  cause: {
    type: String,
    enum: ['school', 'tricycle', 'blood_camp', 'general'],
    default: 'general'
  },
  message: { type: String, trim: true },
  paymentId: { type: String },
  orderId: { type: String },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending'
  },
  panNumber: { type: String, trim: true },
  address: { type: String, trim: true },
  city: { type: String, trim: true },
  state: { type: String, trim: true },
  pincode: { type: String, trim: true },
}, { timestamps: true });

module.exports = mongoose.model('Donation', donationSchema);
