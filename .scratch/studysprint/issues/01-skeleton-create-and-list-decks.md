# 01: App skeleton + create and list decks

**What to build:** A student opens the app at `/`, sees every deck (newest first, or an empty-state message when there are none) and can create a deck by typing a name. The deck is saved in Supabase and is still there after a reload. This ticket also sets up the project: Next.js App Router (TypeScript), Tailwind, Vitest, the SQL schema for `decks` and `cards` with row-level security on and no policies, and a server-only Supabase client that reads `SUPABASE_URL` and `SUPABASE_SECRET_KEY`. Deck-name validation is a pure function with tests written first.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] `npm run dev`, `npm test`, `npm run lint` and `npm run build` all work
- [ ] The schema SQL is in the repo, matches the spec's data model, and turns on row-level security for both tables
- [ ] The Supabase client is used only in server code; no client component imports it
- [ ] Creating a deck named "Spanish" shows it in the list, and it persists after a reload (AC1)
- [ ] An empty or whitespace-only name shows "Name is required" and creates nothing (AC2)
- [ ] An 81-character name shows "Name must be 80 characters or fewer" and creates nothing (AC3)
- [ ] With no decks, an empty-state message is shown
- [ ] Unit tests cover the deck-name rules (empty, whitespace, 80 accepted, 81 rejected, trimming)
