# StudySprint — Spec (PRD)

Status: ready-for-agent

## Problem Statement

Students who want to memorise facts (vocabulary, definitions, exam questions) need a quick way to write question/answer flashcards and drill them. Re-reading every card equally wastes time on cards they already know and too little on the ones they keep missing. They want a tiny, no-signup web app where they can make a deck, add cards, and study with the cards they struggle with coming first.

**Users:** a single student (or a demo reviewer) using the app in a browser on desktop or phone. There are no accounts; everyone who opens the URL shares the same data.

## Solution

StudySprint is a web app with three screens:

1. **Decks** — list all decks and create a new one by name.
2. **Deck** — see a deck's cards (front, back, current box), add a card, and start studying.
3. **Study** — go through every card in the deck once, lowest Leitner box first. For each card: see the front, reveal the back, then mark **Got it** or **Missed it**. The card's box is updated immediately. At the end a summary shows how many were correct.

## User Stories

1. As a student, I want to see a list of all decks, so that I can pick one to work on.
2. As a student, I want to create a deck by typing a name, so that I can group related cards.
3. As a student, I want an error when I submit an empty deck name, so that I don't create nameless decks.
4. As a student, I want deck names limited to 80 characters, so that the list stays readable.
5. As a student, I want to see an empty-state message when there are no decks, so that I know what to do first.
6. As a student, I want to open a deck, so that I can see and manage its cards.
7. As a student, I want to add a card with a front (question) and back (answer), so that I can build up my deck.
8. As a student, I want an error "Front is required" when the front is empty, so that every card has a question.
9. As a student, I want an error "Back is required" when the back is empty, so that every card has an answer.
10. As a student, I want front and back limited to 200 characters each, so that cards stay short and studyable.
11. As a student, I want whitespace-only input to count as empty, so that blank cards can't sneak in.
12. As a student, I want each card to show its current box (1–5), so that I can see my progress.
13. As a student, I want new cards to start in box 1, so that they're studied first.
14. As a student, I want an empty-state message on a deck with no cards, so that I know to add some.
15. As a student, I want a Study button on a deck, so that I can start a session.
16. As a student, I want the Study button disabled (or a message shown) when the deck has no cards, so that I don't start an empty session.
17. As a student, I want the cards in the lowest box shown first, so that I practise what I know least.
18. As a student, I want cards within the same box shuffled, so that I don't memorise the order.
19. As a student, I want to see only the front first, so that I can try to recall the answer.
20. As a student, I want a "Show answer" button that reveals the back, so that I can check myself.
21. As a student, I want "Got it" and "Missed it" buttons after revealing, so that I can grade myself honestly.
22. As a student, I want "Got it" to move the card up one box (max 5), so that known cards come later.
23. As a student, I want "Missed it" to send the card back to box 1, so that I see it again soon.
24. As a student, I want my answer saved immediately, so that progress isn't lost if I close the tab mid-session.
25. As a student, I want to see my position in the session (e.g. "3 / 12"), so that I know how much is left.
26. As a student, I want a summary ("8 / 12 correct") at the end, so that I know how I did.
27. As a student, I want links back to the deck and to start another session from the summary, so that I can keep going.
28. As a student, I want the app to work on my phone, so that I can study anywhere.

## Acceptance Criteria

**Decks**
- AC1: Submitting the create-deck form with name "Spanish" adds "Spanish" to the deck list, and it is still there after a page reload.
- AC2: Submitting an empty or whitespace-only deck name shows "Name is required" and creates nothing.
- AC3: Submitting an 81-character deck name shows "Name must be 80 characters or fewer" and creates nothing.

**Cards**
- AC4: Adding a card with front "hola" and back "hello" shows it in the deck's card list in box 1, and it persists after reload.
- AC5: Saving a card with an empty front shows "Front is required" and creates nothing.
- AC6: Saving a card with an empty back shows "Back is required" and creates nothing.
- AC7: Saving a card whose front or back is 201 characters shows "Front must be 200 characters or fewer" / "Back must be 200 characters or fewer" and creates nothing. Exactly 200 characters is accepted.
- AC8: Front and back are trimmed before validating and saving.

**Study (Leitner)**
- AC9: A card in box 2 answered "Got it" is in box 3 afterwards.
- AC10: A card in box 5 answered "Got it" stays in box 5.
- AC11: A card in box 4 answered "Missed it" is in box 1 afterwards.
- AC12: Given cards in boxes 3, 1, 2, the first card shown is the box-1 card, then box 2, then box 3.
- AC13: A session of N cards shows each card exactly once, then a summary "X / N correct" where X is the number of "Got it" answers.
- AC14: After answering a card and reloading the deck page, the card shows its new box.
- AC15: Opening study on a deck with no cards shows "This deck has no cards yet" and a link back to the deck.

## Leitner Rules (exact)

- There are exactly 5 boxes, numbered 1 to 5. A new card starts in box 1.
- **Correct** ("Got it"): new box = min(current box + 1, 5).
- **Wrong** ("Missed it"): new box = 1, whatever the current box.
- **Study order**: when a session starts, take a snapshot of every card in the deck, sort it by box ascending (box 1 first), and shuffle randomly within each box. Each card appears exactly once per session. Cards answered wrong are *not* re-queued in the same session.
- There are no dates, due times or intervals: every card is included in every session, and the box only sets the order.
- The new box is saved to the database straight after each answer.

## Data Model

Postgres (Supabase). Row-level security is **enabled with no policies** on both tables, so the browser can't reach them. Only the server, using the secret key, reads and writes.

**decks**

| Column | Type | Rules |
|---|---|---|
| id | uuid | primary key, default `gen_random_uuid()` |
| name | text | not null, 1–80 characters |
| created_at | timestamptz | default `now()` |

**cards**

| Column | Type | Rules |
|---|---|---|
| id | uuid | primary key, default `gen_random_uuid()` |
| deck_id | uuid | not null, references `decks(id)` on delete cascade |
| front | text | not null, 1–200 characters |
| back | text | not null, 1–200 characters |
| box | int | not null, default 1, between 1 and 5 |
| created_at | timestamptz | default `now()` |

## Implementation Decisions

- **Stack:** Next.js App Router (TypeScript), Tailwind, `@supabase/supabase-js`, Vitest. Deployed on Vercel.
- **Data access:** server-only. Server components read the data and Server Actions handle writes (create a deck, add a card, record an answer). One server-only module creates the Supabase client from `SUPABASE_URL` and `SUPABASE_SECRET_KEY`, and it is never imported by a client component.
- **Single shared data pool:** there is no user or owner concept.
- **Leitner module (pure):** `nextBox(box, correct) → box` and `orderForStudy(cards, random?) → cards`. The random source can be passed in so tests are deterministic.
- **Validation module (pure):** `validateCard({front, back})` and `validateDeck({name})` each return either the trimmed, valid values or a map of field → error message, using the exact messages from the acceptance criteria. Server Actions call these before any database write, and the database CHECK constraints are a second line of defence.
- **Study session state** lives in the browser (a client component): the ordered snapshot, the current index, whether the answer is revealed, and the correct count. Each answer calls a Server Action, `recordAnswer(cardId, correct)`, which reads the card's current box, applies `nextBox`, and saves the result.
- **Routes:** `/` (decks), `/decks/[id]` (deck and cards), `/decks/[id]/study` (study session).
- Forms use Server Actions with `useActionState` to show validation errors inline.

## Testing Decisions

- Good tests check external behaviour through the public functions (inputs → outputs), not internal details. No mocking of Supabase.
- **Seam 1: the Leitner module.** Correct moves a card up one box; a correct answer in box 5 stays in box 5; wrong sends any box to 1; study order puts lower boxes first; each card appears exactly once; shuffling within a box is deterministic when given a seeded random source.
- **Seam 2: the validation module.** Empty front → "Front is required"; empty back → "Back is required"; 201 characters rejected and 200 accepted; whitespace-only counts as empty; input is trimmed; deck-name rules.
- Database writes and UI are checked by hand against the acceptance criteria (locally and on the live Vercel URL) rather than with automated tests, given the 2-hour budget.
- There is no prior art in the repo; this is a fresh project. Vitest runs with `npm test`.

## Out of Scope

- Login, accounts, per-user data or sharing between users
- Editing or deleting decks or cards (deleting a deck with an "Are you sure?" step is a stretch goal)
- Images, rich text, import/export
- Statistics pages, charts, streaks, reminders
- Spaced-repetition dates or intervals and "due" cards
- Typed answers or automatic answer checking
- Review history
- AI or any paid service or API key other than Supabase

## Further Notes

- Time budget is about 2 hours, so if anything has to give, cut features rather than tests, commits or the deploy.
- Stretch goals, if time is left: delete a deck with confirmation; show the count of cards per box for each deck; a GitHub Action running `npm test` on every push.
- The Supabase free plan pauses inactive projects; restore the project from the dashboard if the live app stops working.
