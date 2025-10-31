const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { body, validationResult } = require('express-validator');

const Student = require('../models/Student');
const Scholarship = require('../models/Scholarship');

const UPLOAD_DIR = process.env.UPLOAD_DIR || 'uploads';
if (!fs.existsSync(path.join(__dirname, '..', UPLOAD_DIR))) {
  fs.mkdirSync(path.join(__dirname, '..', UPLOAD_DIR), { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', UPLOAD_DIR)),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

const upload = multer({ storage });

// POST /api/admissions - submit admission form
router.post('/',
  upload.array('files', 5),
  // Validation middleware
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('A valid email is required'),
  body('phone').optional().isLength({ min: 6 }).withMessage('Phone number seems too short'),
  body('course').trim().notEmpty().withMessage('Please select a course'),
  body('caste').trim().isIn(['SC','ST','OBC','General','GENERAL']).withMessage('Invalid caste category'),
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ message: 'Validation failed', errors: errors.array() });
      }

      const { name, email, phone, address, course, caste } = req.body;
      // Determine scholarship auto-apply for SC
      let scholar = false;
      if (caste && caste.toUpperCase() === 'SC') {
        scholar = true;
      }

      const files = (req.files || []).map(f => ({ originalName: f.originalname, mimeType: f.mimetype, size: f.size, path: f.filename }));

      const student = new Student({ name, email, phone, address, course, caste: (caste||'General').toUpperCase(), scholar, files });
      await student.save();

      // Optionally, fetch scholarship for response clarity
      const scholarship = await Scholarship.findOne({ caste: student.caste });

      res.status(201).json({ message: 'Admission submitted successfully', student, scholarship });
    } catch (err) {
      console.error('Admission submission error:', err);
      console.error('Error details:', err.message);
      console.error('Error stack:', err.stack);
      // Duplicate key (email) error handling
      if (err.code === 11000 && err.keyPattern && err.keyPattern.email) {
        return res.status(409).json({ message: 'A student with this email already exists' });
      }
      res.status(500).json({ message: 'Server error while submitting admission', error: err.message });
    }
  }
);

// GET /api/admissions - admin only: list students
router.get('/', async (req, res) => {
  try {
    const token = req.headers['x-admin-token'] || '';
    const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'changeme123';
    if (token !== ADMIN_TOKEN) return res.status(401).json({ message: 'Unauthorized' });

    const students = await Student.find({}).sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
