# CineMood

**Cinema for your state of mind.** A production-grade Next.js experience that maps emotional weather, psychological bandwidth, and ending appetite to film recommendations powered by the [TMDB](https://www.themoviedb.org/) API — with handcrafted “AI” reasoning, compatibility scores, and soundtrack texture lines.

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** · **Framer Motion**
- **Zustand** (persisted emotional profiles + watch timeline)
- **Zod** (API validation)
- **Optional: Prisma + PostgreSQL** (schema included; client uses localStorage by default)

## Features

- Cinematic landing with hero video, glassmorphism, gradients, film grain, floating lights
- Guided **mood room** (feeling, focus, endings, escape, pacing, emotional weight) + live **emotional radar**
- **Recommendation engine** — mood → TMDB discover queries + weighted scoring + psychological copy
- **Discover** page with loading quotes, mood analysis, saveable profiles, premium movie cards
- **Film pages** — backdrop hero, trailer embed, cast, watch providers (US), similar films, mood-compatible copy
- **Timeline** & **saved profiles** (browser persistence)
- **Typing assistant** stub (swap in your LLM)
- **Ambient drone** toggle (Web Audio) · **Night session** sync (late-night palette)
- TMDB image optimization & API proxy (`/api/tmdb/...`)

## Setup

1. **Install**

   ```bash
   npm install
   ```

2. **Environment**

   Copy `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

   Add a TMDB API key from [TMDB API settings](https://www.themoviedb.org/settings/api).

   > Without `TMDB_API_KEY`, the app still runs using an offline **demo lineup** (still personalized via generated explanations).

3. **Run**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

4. **Build**

   ```bash
   npm run build
   npm start
   ```

## Optional database

The Prisma schema targets PostgreSQL for future multi-device sync and auth. To use it:

1. Set `DATABASE_URL` in `.env.local`
2. `npm install prisma @prisma/client` (Prisma CLI is already compatible with the repo)
3. `npx prisma migrate dev`
4. Implement user auth (Clerk or NextAuth) and replace Zustand persistence with API calls as needed.

## Deployment (Vercel)

- Connect the repo, set `TMDB_API_KEY` in project settings
- Ensure **TMDB image domain** is allowed (already configured in `next.config.ts`)

## Legal

This product uses the TMDB API but is not endorsed or certified by TMDB.

## Project structure (high level)

- `src/app` — routes (`/`, `/mood`, `/discover`, `/movie/[id]`, `/timeline`, `/profiles`, `/assistant`, API handlers)
- `src/components` — layout, landing, mood, discover, movies, fx, providers
- `src/lib` — recommendation engine, mood themes, Zustand store, TMDB helpers
- `src/data` — demo film payloads & loading quotes
- `prisma/schema.prisma` — optional PostgreSQL models

---

Built as a portfolio-ready emotional streaming product — dark, expensive-feeling, and obsessively detailed.
