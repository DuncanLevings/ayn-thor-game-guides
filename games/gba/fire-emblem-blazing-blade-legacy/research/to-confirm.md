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

### New villages in New Resolve
- **Question**: what the two villages added to New Resolve (20E) give.
- **Tried**: P02, P03 (lists the villages, not contents).
- **Blocked**: the v1.1 doc (owner task T1).

## Open (written phases)

### Lyn's tale rank targets
- **Step**: `l1-01-prologue-ch1-ch2-rank-rules` (optional).
- **Question**: does Legacy keep the original game's Lyn's-tale rank targets (85 turns, 4,150 EXP, 35,008 G funds, 40% combat)?
- **Tried**: P02 and P03 (silent on rankings except the Hector-tale ranking fix); gate decision 2 (follow vanilla, check in play).
- **Not tried**: the ROM's ranking tables.
- **Check**: after Chapter 10, Extras → Battle History → Lyn's tale, Hard: compare the stars with the totals you reached.

### Lyn's gem thresholds
- **Step**: `l1-06-ch10-lyns-gem`.
- **Question**: does Legacy keep the original asset bands for Lyn's gem (33,000 G or more for the White Gem)?
- **Tried**: P02 (names the gem Lyn brings when her tale is skipped, so the rule exists; no thresholds), P03 (silent), rates.md LR-02.
- **Not tried**: the ROM routine that picks the gem.
- **Check**: note the assets before the end of Lyn's tale; see which gem Lyn carries when she rejoins in Eliwood's tale.

## Resolved

- Lyn Ch 3 north-west village: gives 2,000 G and no item in v1.1 (ROM event `MONE 2000`, no item give; no Ch 3 enemy carries a Red Gem). The doc's Red Gem is v1.0 (2026-12-11, l1-02 phase notes).
- Lyn Ch 4 Dorcas: still starts as an enemy (loaded green, switched to red in the opening) and joins by Lyn's talk; the ROM read's "14 to 13 enemies" was Dorcas counted as green (2026-12-11).

- Karel and Harken in one run: yes (LG-07, 2026-12-11).
- Kishuna's leave turn in 19xH: turn 12 enemy phase, or after his first combat (LG-07).
- Karla's recruitment: no Bartre level check; Karel's talk works (LG-07).
- Linus chapter: Yes/No prompt at lord total 50+ (LG-07).
- Pent in Living Legend: still a loss condition (LG-07).
- Eliwood start gold: 10,000 G (LG-07).
