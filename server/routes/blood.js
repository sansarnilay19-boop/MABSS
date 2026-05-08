const express = require('express');
const router = express.Router();
const BloodDonor = require('../models/BloodDonor');
const { protect } = require('../middleware/auth');
const { sendBloodConfirmation } = require('../config/email');

// Register for blood donation camp (public)
router.post('/register', async (req, res) => {
  try {
    const donor = new BloodDonor(req.body);
    await donor.save();

    // Send confirmation email if email provided
    if (donor.email) {
      try {
        await sendBloodConfirmation(donor);
      } catch (e) {
        console.log('Email failed:', e.message);
      }
    }

    res.status(201).json({ message: 'Successfully registered for blood donation camp! Thank you for your noble gesture.', donor });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get blood group stats (public)
router.get('/stats', async (req, res) => {
  try {
    const stats = await BloodDonor.aggregate([
      { $group: { _id: '$bloodGroup', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    const total = await BloodDonor.countDocuments();
    const donated = await BloodDonor.countDocuments({ status: 'donated' });
    res.json({ stats, total, donated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all registrations (admin)
router.get('/', protect, async (req, res) => {
  try {
    const donors = await BloodDonor.find().sort({ createdAt: -1 });
    res.json(donors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update status (admin)
router.patch('/:id/status', protect, async (req, res) => {
  try {
    const { status } = req.body;
    const donor = await BloodDonor.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!donor) return res.status(404).json({ message: 'Donor not found' });
    res.json(donor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete donor (admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const donor = await BloodDonor.findByIdAndDelete(req.params.id);
    if (!donor) return res.status(404).json({ message: 'Donor not found' });
    res.json({ message: 'Donor deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;