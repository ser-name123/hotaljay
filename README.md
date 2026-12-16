# Hotel Jay Palace — Luxury Heritage Hotel, Restaurant & Resort

Serverless hospitality web application built with **React + Vite + Tailwind CSS** and **Vercel Node.js Serverless Functions** backed by **Supabase Postgres**.

## Architecture
- **Frontend (`src/`)**: React 19 + TypeScript + Tailwind CSS v4 + Framer Motion
- **Serverless API (`api/`)**: Vercel Node.js functions (`/api/health`, `/api/rooms`, `/api/bookings`, `/api/inquiries`)
- **Database (`supabase/schema.sql`)**: Supabase Postgres tables (`rooms`, `bookings`, `inquiries`, `testimonials`) with strict Row-Level Security (RLS) and seed data
- **Local Dev API (`server/local-api.mjs`)**: Mirrors the Vercel `/api/*` endpoints locally on port `3001` (proxied automatically by Vite on port `5173`)

## Run Locally
```bash
npm install
npm run dev
```
- Website: `http://localhost:5173`
- Local Node API: `http://localhost:3001/api/health`

> Without `.env`, the local API runs in **Local JSON Store mode** (`server/.local-data.json`) so bookings and inquiries work immediately. Add Supabase credentials to `.env` to switch seamlessly to Supabase Postgres.

## Deploy to Vercel + Supabase
1. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in the **SQL Editor**.
2. Push this repository to GitHub and import it into **Vercel**.
3. Add Environment Variables in Vercel Project Settings:
   - `SUPABASE_URL` — your Supabase project URL
   - `SUPABASE_SERVICE_ROLE_KEY` — your Supabase service role key (server-side only; never exposed to browser)
4. Deploy! `vercel.json` automatically builds the Vite frontend and routes `/api/*` to the Node serverless functions.
