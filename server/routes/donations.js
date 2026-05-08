const express = require('express');
const router = express.Router();
const Donation = require('../models/Donation');
const { protect } = require('../middleware/auth');
const { sendDonationConfirmation } = require('../config/email');

// Manual donation (UPI / QR code)
router.post('/manual', async (req, res) => {
  try {
    const {
      donorName, email, phone, amount, cause, message,
      panNumber, address, city, state, pincode,
      paymentId, paymentStatus, paymentMethod
    } = req.body;

    if (!donorName || !email || !phone || !amount) {
      return res.status(400).json({ message: 'Name, email, phone and amount are required.' });
    }

    const donation = new Donation({
      donorName, email, phone, amount, cause, message,
      panNumber, address, city, state, pincode,
      paymentId,
      paymentStatus: paymentStatus || 'completed',
      orderId: `MANUAL_${Date.now()}`
    });
    await donation.save();

    // Send confirmation email
    try {
      await sendDonationConfirmation(donation);
    } catch (e) {
      console.log('Email failed:', e.message);
    }

    res.status(201).json({ message: 'Donation recorded successfully. Thank you!', donation });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all donations (admin)
router.get('/', protect, async (req, res) => {
  try {
    const donations = await Donation.find({ paymentStatus: 'completed' }).sort({ createdAt: -1 });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get donation stats (public)
router.get('/stats', async (req, res) => {
  try {
    const totalDonations = await Donation.aggregate([
      { $match: { paymentStatus: 'completed' } },
      { $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } }
    ]);
    const byCause = await Donation.aggregate([
      { $match: { paymentStatus: 'completed' } },
      { $group: { _id: '$cause', total: { $sum: '$amount' }, count: { $sum: 1 } } }
    ]);
    res.json({
      totalAmount: totalDonations[0]?.total || 0,
      totalCount: totalDonations[0]?.count || 0,
      byCause
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;