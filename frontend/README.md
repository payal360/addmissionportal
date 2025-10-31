# Sharma College Admission Portal - Frontend

This is a Vite + React frontend.

Install:
- npm install

Run:
- npm run dev

Notes:
- Proxy requests to backend using a dev proxy or start both servers and set `VITE_API_BASE` if needed. In development, run frontend from /frontend and backend from /backend and set up CORS.

Notes:
- The project includes `vite.config.js` which proxies `/api` to `http://localhost:5000` when running `npm run dev` in the frontend. If your backend runs on a different host/port, update the proxy or set `VITE_API_BASE` in `frontend/.env`.
- Example: create `frontend/.env` with:
	VITE_API_BASE=http://localhost:5000
