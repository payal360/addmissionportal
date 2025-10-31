// Simple seeding script to create initial courses and scholarships
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Course = require('./models/Course');
const Scholarship = require('./models/Scholarship');
const Student = require('./models/Student');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/sharma_admissions';

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected');

  await Course.deleteMany({});
  await Scholarship.deleteMany({});

  await Course.insertMany([
    { code: 'BCA', name: 'Bachelor of Computer Applications', description: '3-year undergraduate program in computer applications.', fees: 50000 },
    { code: 'MCA', name: 'Master of Computer Applications', description: '2-year postgraduate program in computer applications.', fees: 70000 },
    { code: 'BTECH', name: 'Bachelor of Technology', description: '4-year undergraduate engineering program.', fees: 80000 },
    { code: 'BSC', name: 'Bachelor of Science', description: '3-year science degree with various majors.', fees: 40000 },
    { code: 'BA', name: 'Bachelor of Arts', description: '3-year arts degree.', fees: 30000 }
  ]);

  await Scholarship.insertMany([
    { caste: 'SC', description: 'Full tuition waiver for SC students', amountPercent: 100 },
    { caste: 'ST', description: '50% tuition waiver for ST students', amountPercent: 50 },
    { caste: 'OBC', description: '25% tuition waiver for OBC students', amountPercent: 25 },
    { caste: 'GENERAL', description: 'No scholarship for General category', amountPercent: 0 }
  ]);

  // Seed some test students (unique emails)
  await Student.deleteMany({});
  await Student.insertMany([
    { name: 'Test Student One', email: 'test1+seed@example.com', phone: '9000000001', address: 'Test Address 1', course: 'BCA', caste: 'GENERAL', scholar: false, files: [] },
    { name: 'Test Student Two', email: 'test2+seed@example.com', phone: '9000000002', address: 'Test Address 2', course: 'MCA', caste: 'OBC', scholar: false, files: [] }
  ]);

  console.log('Seeded data');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
