# Sharma College Admission Portal - Backend

Prerequisites:
- Node.js
- MongoDB running

Setup:
1. Copy `.env.example` to `.env` and update values.
2. npm install
3. npm run dev (uses nodemon)

Seed data:
- node seed.js

API endpoints:
- POST /api/admissions (form-data, files[])
- GET /api/admissions (admin only - set header x-admin-token)
- GET /api/courses
- GET /api/scholarships

Quick start (example):

1. Copy env and install
	- cp .env.example .env
	- npm install

2. Make sure MongoDB is running and `MONGO_URI` in `.env` points to it.

3. Seed initial data (creates sample courses and scholarship entries):
	- node seed.js

4. Run server in development:
	- npm run dev

Notes:
- Uploaded files are stored in the folder defined by `UPLOAD_DIR` (default `uploads`). The server serves that folder statically, accessible at `http://<host>:<port>/<UPLOAD_DIR>/<filename>`.
- To list submitted students (admin), send header `x-admin-token: <ADMIN_TOKEN>` where `ADMIN_TOKEN` is set in your `.env`.
 
Documentation: This README and the top-level README contain run instructions and tips for development. The frontend includes a dev proxy so `/api` requests go to `http://localhost:5000` by default.
