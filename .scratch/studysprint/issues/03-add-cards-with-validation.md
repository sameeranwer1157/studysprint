# 03: Add cards to a deck, with validation

**What to build:** Clicking a deck opens `/decks/[id]`, which shows the deck's name, its cards (front, back, current box) and a form to add a card. The server validates and trims the input before saving; errors show inline next to the form. New cards start in box 1. A deck with no cards shows an empty-state message. Card validation is a pure function with tests written first. An unknown deck id shows a not-found page.

**Blocked by:** 01 (App skeleton + create and list decks)

**Status:** ready-for-agent

- [ ] Each deck in the list on `/` links to its deck page
- [ ] Adding front "hola" / back "hello" shows the card in box 1, and it persists after a reload (AC4)
- [ ] An empty front shows "Front is required"; an empty back shows "Back is required"; nothing is created (AC5, AC6)
- [ ] 201 characters on front or back shows "Front/Back must be 200 characters or fewer"; exactly 200 is accepted (AC7)
- [ ] Front and back are trimmed, and whitespace-only counts as empty (AC8)
- [ ] Unit tests cover all of the above validation rules
