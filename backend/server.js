// Sharma College Admission Portal - Backend
// Entry point for Express server, connects to MongoDB and registers routes

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/' + (process.env.UPLOAD_DIR || 'uploads'), express.static(path.join(__dirname, process.env.UPLOAD_DIR || 'uploads')));

// Basic health route
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Connect to MongoDB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/sharma_admissions';
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
const admissionsRouter = require('./routes/admissions');
const coursesRouter = require('./routes/courses');
const scholarshipsRouter = require('./routes/scholarships');

app.use('/api/admissions', admissionsRouter);
app.use('/api/courses', coursesRouter);
app.use('/api/scholarships', scholarshipsRouter);

// Simple root
app.get('/', (req, res) => res.send('Sharma College Admission Portal API'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// Graceful error logging
process.on('unhandledRejection', (reason, p) => {
  console.error('Unhandled Rejection at:', p, 'reason:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception thrown', err);
  process.exit(1);
});
