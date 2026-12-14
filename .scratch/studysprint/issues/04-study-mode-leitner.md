# 04: Study mode with Leitner boxes

**What to build:** From the deck page, Study opens `/decks/[id]/study`. The session is a snapshot of every card in the deck, sorted by box (lowest first) and shuffled within each box. Each card shows its front; "Show answer" reveals the back; "Got it" / "Missed it" saves the card's new box straight away and moves to the next card. Progress shows as "3 / 12". After the last card, a summary shows "X / N correct" with links back to the deck and to study again. The Leitner rules (`nextBox`, `orderForStudy`) are pure functions with tests written first, exactly as in the spec's Leitner Rules section.

**Blocked by:** 03 (Add cards to a deck, with validation)

**Status:** done

- [x] Box 2 + correct → box 3 (AC9)
- [x] Box 5 + correct → stays in box 5 (AC10)
- [x] Box 4 + wrong → box 1 (AC11)
- [x] Cards in boxes 3, 1, 2 are ordered box 1, box 2, box 3 (AC12)
- [x] Each card appears exactly once per session; the summary shows the correct count (AC13)
- [x] After answering and reloading the deck page, the card shows its new box (AC14)
- [x] A deck with no cards shows "This deck has no cards yet" with a link back to the deck (AC15)
- [x] The box is saved by a Server Action that reads the current box and applies `nextBox`
- [x] Shuffling within a box can be made deterministic in tests by passing in the random source
