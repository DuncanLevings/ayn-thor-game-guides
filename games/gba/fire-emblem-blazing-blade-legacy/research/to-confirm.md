# To confirm — Fire Emblem: Legacy

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

Steps aren't written yet (Stage 2). These are the questions known at the research gate; each gets its step id when the phase that uses it is written.

## Open

### Lyn's tale and Hector's tale starting gold
- **Question**: how much gold each tale starts with on Hard.
- **Tried**: P02 (silent for Lyn and Hector), P05 event scripts (LG-07: no event sets it; it comes from new-game code, not traced).
- **Blocked**: none.

### Emblem Seal carry bonus
- **Question**: does carrying Sonia's Emblem Seal really give +10 Hit and +10 Avoid, as its description says?
- **Tried**: P05 item data (LG-07: no use effect, no stat-bonus field found); P02 p.55 (says "usable").
- **Blocked**: none.

### A third Heaven Seal
- **Question**: P02 says three Heaven Seals; the ROM events give two (before Four-Fanged Offense, Unfulfilled Heart) and remove vanilla's Battle Before Dawn gift. Is there a third (chest, drop, shop)? Does the main lord auto-promote at the end of Battle Before Dawn?
- **Tried**: P02 pp.6, 55; P05 events (LG-07).
- **Blocked**: the v1.1 doc (owner task T1).

### New villages and gold changes
- **Question**: what the two villages added to New Resolve (20E) give, and whether Lyn Ch 3's NW house still gives 2,000 G as well as the Red Gem.
- **Tried**: P02, P03 (lists the villages, not contents).
- **Blocked**: the v1.1 doc (owner task T1).

## Resolved

- Karel and Harken in one run: yes (LG-07, 2026-12-11).
- Kishuna's leave turn in 19xH: turn 12 enemy phase, or after his first combat (LG-07).
- Karla's recruitment: no Bartre level check; Karel's talk works (LG-07).
- Linus chapter: Yes/No prompt at lord total 50+ (LG-07).
- Pent in Living Legend: still a loss condition (LG-07).
- Eliwood start gold: 10,000 G (LG-07).
