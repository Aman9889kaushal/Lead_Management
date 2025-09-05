# Lead Management Module

A simple Lead Capture Form + Lead List with React (Vite + Tailwind) and Node/Express.
- Works **without MongoDB** (falls back to in-memory store).
- Add `MONGO_URI` in backend `.env` to persist to MongoDB.

## Quick Start

### Backend
```bash
cd backend
cp .env.example .env   # (optional) add MONGO_URI
npm install
npm run dev
```

### Frontend
```bash
cd frontend
cp .env.example .env   # optionally set VITE_API_URL=http://localhost:5000
npm install
npm run dev
```

Open http://localhost:5173
