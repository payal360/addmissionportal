const mongoose = require('mongoose');

const FileSchema = new mongoose.Schema({
  originalName: String,
  mimeType: String,
  size: Number,
  path: String
});

const StudentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, trim: true },
  address: { type: String, trim: true },
  course: { type: String, trim: true },
  caste: { type: String, enum: ['SC','ST','OBC','GENERAL'], default: 'GENERAL', uppercase: true },
  scholar: { type: Boolean, default: false },
  files: [FileSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Student', StudentSchema);
