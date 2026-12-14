# StudySprint — Submission

A tiny flashcard app: create decks, add cards, and study them with Leitner boxes (1–5).
Built with Next.js 16 (App Router, TypeScript), Tailwind, Supabase Postgres and Vitest, and deployed on Vercel.

## Deliverables

| # | Item | Where |
|---|---|---|
| 1 | GitHub repo | https://github.com/sameeranwer1157/studysprint |
| 2 | Live Vercel URL | https://studysprint-puce.vercel.app |
| 3 | PRD | [`.scratch/studysprint/spec.md`](../.scratch/studysprint/spec.md) |
| 4 | Tickets folder | [`.scratch/studysprint/issues/`](../.scratch/studysprint/issues/) (5 tickets, all done) |
| 5 | `npm test` passing | [`npm-test-passing.png`](npm-test-passing.png): 23 tests passing |
| 6 | `git log --oneline` (≥ 6 commits) | [`git-log-oneline.png`](git-log-oneline.png): 19 commits |
| 7 | Reflection | [Below](#reflection) |

## Screenshots

### `npm test`: 23 tests passing

![npm test passing](npm-test-passing.png)

### `git log --oneline`: 19 commits

![git log --oneline](git-log-oneline.png)

## Process

1. **Skills set up:** `mattpocock-skills` and `frontend-design` installed; `CLAUDE.md` holds the project rules.
2. **Grilling:** `/grill-me` with 8 questions. I disagreed with one recommendation (see the reflection), and three conflicts with the assignment were found and resolved before writing the PRD.
3. **PRD:** written with `/to-spec`. It includes testable acceptance criteria, the exact Leitner rules, the data model and an out-of-scope list.
4. **Tickets:** five vertical slices, written with `/to-tickets`.

   | # | Ticket | Blocked by |
   |---|---|---|
   | 01 | App skeleton + create and list decks | — |
   | 02 | Deploy to Vercel | 01 |
   | 03 | Add cards with validation | 01 |
   | 04 | Study mode with Leitner boxes | 03 |
   | 05 | Polished UI | 04 |

5. **Building each ticket:** branch `ticket-N`, plan approved, tests written first (red → green), checked by hand in a browser, then committed, merged into `main` with `--no-ff` and pushed. Each push to `main` redeploys on Vercel.

## Tests

`npm test` runs 23 Vitest tests:

| Area | Covered |
|---|---|
| Leitner: correct answer | Box 2 → box 3 |
| Leitner: top box | Box 5 + correct → stays in box 5 |
| Leitner: wrong answer | Box 4 → box 1; box 1 → box 1 |
| Leitner: study order | Boxes 3, 1, 2 → the box-1 card comes first; each card appears exactly once; input not changed; the shuffle within a box is repeatable; empty deck gives an empty list |
| Card validation | Empty front → "Front is required"; empty back → "Back is required"; both at once; whitespace-only counts as empty; trimming; exactly 200 characters accepted; 201 rejected on front and on back |
| Deck validation | Empty or whitespace name → "Name is required"; trimming; 80 accepted; 81 rejected |

## Architecture

```
 Browser (phone / desktop)
   │  HTML + small client components (forms, study session)
   ▼
 Vercel ── Next.js 16 App Router ──────────────────────────────┐
   │  Server components   →  read decks/cards (fresh every request)
   │  Server Actions      →  createDeck · addCard · recordAnswer
   │  lib/validation.ts   →  validateDeck · validateCard   (pure, tested)
   │  lib/leitner.ts      →  nextBox · orderForStudy       (pure, tested)
   │  lib/supabase.ts     →  server-only client (SUPABASE_SECRET_KEY)
   └───────────────────────────────┬───────────────────────────────┘
                                   ▼
 Supabase Postgres   decks, cards — row-level security ON, no policies
```

- **Database access only on the server.** The secret key is read only in `lib/supabase.ts`, which is marked `server-only`, so the build fails if browser code imports it. Row-level security with no policies blocks any direct access from a browser.
- **Logic is plain functions.** The Leitner rules and validation have no framework or database code in them, so the tests exercise them directly. Server Actions validate first, then write.
- **Two layers of validation.** Server-side functions return the exact error messages, and Postgres `CHECK` constraints back them up.
- **Fresh data on every request.** With Next 16 Cache Components, database reads sit inside `<Suspense>` with `connection()`, so the page shell appears immediately and the data streams in. Creating a deck or card calls `refresh()` to update the page.
- **No login.** All visitors share one pool of decks.

### Data model

| Table | Columns |
|---|---|
| `decks` | `id` uuid PK · `name` text (1–80) · `created_at` |
| `cards` | `id` uuid PK · `deck_id` → `decks` (on delete cascade) · `front` text (1–200) · `back` text (1–200) · `box` int (1–5, default 1) · `created_at` |

The schema is in [`supabase/schema.sql`](../supabase/schema.sql).

### Leitner rules

- There are 5 boxes, and new cards start in box 1.
- **Got it:** the card moves to `min(box + 1, 5)`. **Missed it:** the card goes to box 1.
- **Order:** a session takes a snapshot of every card in the deck, lowest box first and shuffled within each box. Each card appears once per session.
- The new box is saved straight after each answer. There are no due dates; the box only sets the order.

### Routes

| Route | Purpose |
|---|---|
| `/` | List decks and create one |
| `/decks/[id]` | List cards with their box progress, and add a card |
| `/decks/[id]/study` | Study session: flip card, Got it / Missed it, and a summary at the end |

## Visual design

- **Concept:** a calm study tool built around the **index card**, the physical object behind the Leitner system.
- **Colours:** paper `#F6F3EC`, card `#FFFDF8`, ink `#23211D`, and a single deep-teal accent `#0E5E5B`. "Got it" and "Missed it" use a muted green and red.
- **Type:** Atkinson Hyperlegible, a font designed for readability.
- **Standout element:** the study card. It has a teal rule like an index card, a ruled answer side, and flips in 3D to reveal the answer. It switches instantly if reduced motion is on.
- **Box progress:** five pips per card, filled up to its box.
- **Phones:**
  - a single column, and forms stack;
  - the answer buttons sit side by side at full width and are at least 44px tall;
  - focus rings are visible for keyboard users.

## Security

- `.env*` is in `.gitignore`. Before pushing, every commit in the history was checked for keys, and none were found.
- In production the keys live only in Vercel's environment variables, where `SUPABASE_SECRET_KEY` is marked sensitive.

## Reflection

**1. Which `/grill-me` recommendation did you disagree with, and why?**
I disagreed with the recommendation to allow deleting decks and cards (create plus delete, no edit). The assignment puts deletion out of scope and makes it only a stretch goal, so I chose create-only and spent the 2-hour budget on tests and deploying.

**2. What did you cut from scope, and why?**
I cut login, editing and deleting, review intervals and due dates, typed-answer checking, review history and statistics. Each one adds a schema change, a screen or extra logic. In 2 hours, a small app that's tested, committed and live is worth more than a larger unfinished one.

**3. Name one bug or mistake that a test or `git diff` caught (or would have caught).**
Testing in a browser showed that the deck-name input's `maxLength={80}` quietly cut an 81-character name down to 80 and saved it. The "Name must be 80 characters or fewer" error could never appear. Removing the browser limit lets the tested server check do its job. Reading the diff also caught build files (`tsconfig.tsbuildinfo` and the Supabase CLI cache) that had slipped into a commit.

**4. What's the difference between your CLAUDE.md rules and a skill like `tdd`?**
`CLAUDE.md` holds rules for this project that always apply, such as "the secret key is server-only" and "front and back are at most 200 characters". A skill like `tdd` is a reusable recipe for a kind of task (write a failing test, make it pass, refactor). It works on any project and is loaded only when that task comes up.

**5. Why must `.env.local` never be committed, and where do the keys live in production?**
It holds the Supabase secret key, which bypasses row-level security. Anyone who saw it in a public repo could read or delete all the data. In production the keys are stored as environment variables in the Vercel project settings, and `.env*` is in `.gitignore`.
