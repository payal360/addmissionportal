const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: { type: String },
  fees: { type: Number, default: 0 }
});

module.exports = mongoose.model('Course', CourseSchema);
