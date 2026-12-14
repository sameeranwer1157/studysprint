# 02: Deploy to Vercel

**What to build:** The app from ticket 01 is live on a public Vercel URL, connected to the GitHub repo, so every push to `main` redeploys. `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set as Vercel environment variables, never committed.

**Blocked by:** 01 (App skeleton + create and list decks)

**Status:** ready-for-human

- [ ] The repo is on GitHub (public), with no `.env*` files in its history
- [ ] The Vercel project builds from `main` with the Next.js preset
- [ ] Both environment variables are set in Vercel
- [ ] On the live URL, creating a deck works and the deck persists after a reload
