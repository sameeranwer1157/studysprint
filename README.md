# StudySprint

Live: https://studysprint-puce.vercel.app

A tiny flashcard app: create decks, add cards, and study them with Leitner boxes (1–5).

- Submission (summary, screenshots, reflection): `submission/`
- PRD: `.scratch/studysprint/spec.md`
- Tickets: `.scratch/studysprint/issues/`
- Database schema: `supabase/schema.sql`

## Run locally

1. Create a Supabase project and run `supabase/schema.sql` in the SQL Editor.
2. Create `.env.local` with `SUPABASE_URL` and `SUPABASE_SECRET_KEY` (never commit it).
3. `npm install`, then `npm run dev` and open http://localhost:3000.

`npm test` runs the unit tests (Vitest).
