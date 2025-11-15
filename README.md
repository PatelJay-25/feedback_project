# Feedback Management Dashboard

This repository contains a full-stack Feedback Dashboard:

- `backend` - Node.js + Express API with MongoDB (Mongoose)
- `frontend` - React + Vite + Tailwind UI

Quick start (local):

1. Start backend

```powershell
cd backend
npm install
copy .env.example .env
# edit .env to set MONGODB_URI (use MongoDB Atlas or local MongoDB)
npm run dev
```

2. Start frontend

```powershell
cd frontend
npm install
# optionally create .env with VITE_API_URL=http://localhost:5000/api
npm run dev
```

Deployment suggestions

- Frontend: Vercel or Netlify (deploy `frontend` build)
- Backend: Render/Railway (set `MONGODB_URI` env)
- Use MongoDB Atlas for hosted DB

***

Follow READMEs in `backend` and `frontend` for more details.
