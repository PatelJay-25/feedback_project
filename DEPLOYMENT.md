# Deployment Guide: Feedback Dashboard

## Quick Start (Local Testing)

### Prerequisites
- Node.js 16+ installed
- MongoDB (local or Atlas account)

### Setup Backend

```powershell
cd backend
npm install
```

Create `.env` file with MongoDB URI:

**Option 1: Local MongoDB**
```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/feedback_db
```

**Option 2: MongoDB Atlas** (recommended)
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/feedback_db?retryWrites=true&w=majority
```

To get MongoDB Atlas URI:
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account and cluster
3. Click "Connect" → "Connect your application"
4. Copy connection string and replace username/password

Start backend:
```powershell
node server.js
```

Expected output:
```
Connected to MongoDB
Server running on port 5000
```

### Setup Frontend

```powershell
cd frontend
npm install
```

Start frontend:
```powershell
npx vite
```

Open http://localhost:3000 in browser.

## Deployment to Production

### Deploy Frontend to Vercel

1. Push code to GitHub:
```powershell
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/feedback-dashboard.git
git push -u origin main
```

2. Go to https://vercel.com
3. Click "New Project" → Import your GitHub repo
4. Select `frontend` folder as root
5. Add environment variable:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com/api
   ```
6. Deploy!

### Deploy Backend to Render

1. Go to https://render.com
2. Click "New +" → "Web Service"
3. Connect GitHub repo
4. Configure:
   - **Name**: feedback-api
   - **Root Directory**: backend
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Environment**:
     - `PORT=5000`
     - `MONGODB_URI=<your_atlas_connection_string>`
5. Deploy!

Backend URL will be like: `https://feedback-api.onrender.com`

### Update Frontend with Live Backend URL

After backend is deployed, update frontend env var in Vercel:
- Set `VITE_API_URL` to your Render backend URL

## API Endpoints

### POST /api/feedback
Create feedback.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Great product!",
  "rating": 5
}
```

**Response:**
```json
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Great product!",
  "rating": 5,
  "createdAt": "2025-11-15T..."
}
```

### GET /api/feedback
Fetch all feedbacks (sorted by newest first).

### GET /api/feedback/stats
Get analytics summary.

**Response:**
```json
{
  "total": 10,
  "avgRating": 4.2,
  "positives": 8,
  "negatives": 1
}
```

## Features

✅ Responsive Tailwind UI
✅ Form with validation
✅ Live feedback table
✅ Analytics cards (total, avg rating, positive/negative counts)
✅ Filter by rating
✅ Export to CSV
✅ MongoDB persistence

## Troubleshooting

**Frontend won't connect to backend?**
- Check `VITE_API_URL` env var matches backend URL
- Ensure backend CORS is enabled (it is by default)

**MongoDB connection error?**
- Check `.env` `MONGODB_URI` is correct
- Ensure MongoDB service is running (local) or check Atlas IP whitelist

**Port already in use?**
- Backend: Change `PORT` in `.env`
- Frontend: Add flag when running: `npx vite --port 3001`
