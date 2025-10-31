const express = require('express');
const router = express.Router();
const Scholarship = require('../models/Scholarship');

// GET /api/scholarships - list scholarship details
router.get('/', async (req, res) => {
  try {
    const list = await Scholarship.find({});
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/scholarships/:caste - get scholarship by caste
router.get('/:caste', async (req, res) => {
  try {
    const s = await Scholarship.findOne({ caste: req.params.caste.toUpperCase() });
    if (!s) return res.status(404).json({ message: 'Not found' });
    res.json(s);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
