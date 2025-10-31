# Sharma College Admission Portal

This repository contains two folders: `backend` (Express + MongoDB) and `frontend` (Vite + React).

Quick start:
1. Backend
   - cd backend
   - cp .env.example .env
   - npm install
   - set MONGO_URI in .env and optionally ADMIN_TOKEN
   - npm run dev
   - node seed.js

2. Frontend
   - cd frontend
   - npm install
   - npm run dev
    
Proxy requests to backend using a dev proxy or start both servers and set `VITE_API_BASE` if needed. In development, run frontend from /frontend and backend from /backend and set up CORS.

Example full local workflow (two terminals):

1) Backend
```
cd backend
cp .env.example .env
# edit .env to set MONGO_URI and ADMIN_TOKEN
npm install
node seed.js
npm run dev
```

2) Frontend (dev proxy already configured to forward /api to http://localhost:5000):
```
cd frontend
npm install
npm run dev
```

Alternative: run both together using `concurrently` (install globally or add to package.json):
```
# in project root
npx concurrently "cd backend && npm run dev" "cd frontend && npm run dev"
```

If the frontend is served from a different origin, set `VITE_API_BASE` in `frontend/.env` to `http://localhost:5000` (or your backend URL).

By default, frontend expects API at same host root `/api/...`. If developing separately, configure a proxy or set VITE_API_BASE in the frontend and adjust axios base URL.
