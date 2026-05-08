const express = require('express');
const router = express.Router();
const TricycleRequest = require('../models/TricycleRequest');
const { protect } = require('../middleware/auth');

// Submit tricycle request (public)
router.post('/apply', async (req, res) => {
  try {
    const request = new TricycleRequest(req.body);
    await request.save();
    res.status(201).json({ message: 'Application submitted successfully! Our team will contact you soon.', request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get stats (public) — must be before /:id routes
router.get('/stats', async (req, res) => {
  try {
    const total = await TricycleRequest.countDocuments();
    const distributed = await TricycleRequest.countDocuments({ status: 'distributed' });
    res.json({ total, distributed });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all requests (admin)
router.get('/', protect, async (req, res) => {
  try {
    const requests = await TricycleRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update status (admin)
router.patch('/:id/status', protect, async (req, res) => {
  try {
    const { status, notes } = req.body;
    const request = await TricycleRequest.findByIdAndUpdate(
      req.params.id,
      { status, notes },
      { new: true }
    );
    if (!request) return res.status(404).json({ message: 'Request not found' });
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete request (admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const request = await TricycleRequest.findByIdAndDelete(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    res.json({ message: 'Request deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
