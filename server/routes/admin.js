const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const { protect } = require('../middleware/auth');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

// Register admin (only first time / protected)
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exists = await Admin.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Admin already exists' });

    const admin = await Admin.create({ name, email, password });
    res.status(201).json({ _id: admin._id, name: admin.name, email: admin.email, token: generateToken(admin._id) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });
    if (admin && (await admin.matchPassword(password))) {
      res.json({ _id: admin._id, name: admin.name, email: admin.email, token: generateToken(admin._id) });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get profile
router.get('/profile', protect, async (req, res) => {
  res.json(req.admin);
});

// Dashboard stats
router.get('/dashboard', protect, async (req, res) => {
  try {
    const Donation = require('../models/Donation');
    const BloodDonor = require('../models/BloodDonor');
    const TricycleRequest = require('../models/TricycleRequest');
    const Contact = require('../models/Contact');

    const [donationStats, bloodCount, tricycleStats, unreadMessages] = await Promise.all([
      Donation.aggregate([
        { $match: { paymentStatus: 'completed' } },
        { $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } }
      ]),
      BloodDonor.countDocuments(),
      TricycleRequest.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } }
      ]),
      Contact.countDocuments({ isRead: false })
    ]);

    res.json({
      totalDonations: donationStats[0]?.total || 0,
      donationCount: donationStats[0]?.count || 0,
      bloodDonors: bloodCount,
      tricycleStats,
      unreadMessages
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
