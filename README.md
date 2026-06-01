# Input SEO — Marketing Site

Next.js 14 marketing and SEO landing site for the Input Store platform. Server-rendered with the App Router for fast first paint and good search-engine indexing, with a Postgres-backed contact form for sales leads.

## Tech stack

- **Next.js 14** (App Router, server components)
- **React 18**, **TypeScript 5**
- **TailwindCSS 3** + `@tailwindcss/forms`, **HeadlessUI**
- **AOS** for scroll animations
- **PostgreSQL** via `pg-pool` for storing inbound contact submissions

## Features

- App Router with route groups for grouping marketing pages under a shared layout
- SEO-friendly server-rendered pages: home, features, sell-online, build-online-store, contact-us
- Contact form posts to `/api/addSeo` which persists submissions to Postgres
- Tailwind-driven responsive design with custom typography and animation utilities

## Getting started

```bash
npm install
cp .env.example .env.local      # fill in your Postgres credentials
npm run dev                     # http://localhost:3000
```

## Environment variables

See `.env.example`. The app expects a reachable Postgres instance to persist contact-form leads:

| Variable | Purpose |
|---|---|
| `PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE` | Postgres connection used by `database/connect-pg.js` |

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | Next.js ESLint check |

## Project layout

```
app/             # App Router pages and route handlers
components/      # Reusable React components
database/        # pg-pool connection + query helpers
public/          # Static assets
```
