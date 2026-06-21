# Deployment Guide

SentinelGRC AI is architected to run on free-tier infrastructure.

## 1. Database (Neon PostgreSQL Free Tier)
1. Create a project on Neon.tech.
2. Obtain the Postgres connection URL.
3. Update `backend/database.py` `SQLALCHEMY_DATABASE_URL` with the Neon URL (replacing `sqlite:///...`).

## 2. Backend (Render Free Tier)
1. Push the code to GitHub.
2. Connect Render to the repository.
3. Select "Web Service".
4. Root Directory: `backend/`
5. Build Command: `pip install -r requirements.txt`
6. Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
7. Set Environment Variables:
   - `JWT_SECRET`
   - `GEMINI_API_KEY` (if using actual Gemini API)

## 3. Frontend (Vercel Free Tier)
1. Connect Vercel to the repository.
2. Root Directory: `frontend/`
3. Framework Preset: `Vite`
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Update `frontend/src/` API calls to point to the Render backend URL instead of `localhost:8000`.
