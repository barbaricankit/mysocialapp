# mysocialapp

A replica of Twitter (CricTweet).

## Backend (`server/`)

Express + MongoDB API. Routes are mounted at the repo root on Vercel (e.g. `/user`, `/posts`, `/api/health`).

### Local development

```bash
cd server
cp .env.example .env
# Edit .env with your values
npm install
npm start
```

Server listens on `PORT` (default `8080`).

### Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `SECRET_KEY` | Yes | JWT signing secret |
| `MONGO_URI` | Yes | Full MongoDB connection string |
| `CORS_ORIGINS` | No | Comma-separated allowed origins (default: Netlify production URL) |
| `PORT` | No | Local port (default `8080`) |

On Vercel, set these in the project **Environment Variables** settings. Do not commit `.env`.

### Deploy to Vercel

1. Import this repository in Vercel (root directory = repo root; `vercel.json` points at `server/`).
2. Add `SECRET_KEY`, `MONGO_URI`, and `CORS_ORIGINS` in the Vercel dashboard.
3. Ensure MongoDB Atlas **Network Access** allows Vercel egress (or `0.0.0.0/0` if acceptable for your setup).
4. Deploy. Health check: `GET /api/health` (returns `503` if the database is not connected).

For a long-running Node host (Railway, Render, etc.), run `npm start` from `server/` with the same env vars; the app uses `app.listen` when `VERCEL` is not set.
