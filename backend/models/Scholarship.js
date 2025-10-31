const mongoose = require('mongoose');

const ScholarshipSchema = new mongoose.Schema({
  caste: { type: String, enum: ['SC','ST','OBC','GENERAL'], required: true, unique: true, uppercase: true },
  description: { type: String },
  amountPercent: { type: Number, default: 0 }
});

module.exports = mongoose.model('Scholarship', ScholarshipSchema);
