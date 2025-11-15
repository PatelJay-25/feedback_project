# Feedback API (Backend)

Quick Express + MongoDB API for the Feedback Dashboard.

Setup

1. Copy `.env.example` to `.env` and set `MONGODB_URI` (Mongo Atlas recommended).
2. Install dependencies:

```powershell
cd backend; npm install
```

3. Run in development:

```powershell
npm run dev
```

API Endpoints

- `POST /api/feedback` - Create feedback. Body: `{ name, email, message, rating }`.
- `GET /api/feedback` - Get all feedbacks.
- `GET /api/feedback/stats` - Get analytics summary.
