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


## Open (written phases)

### Eliwood's tale difficulty after Lyn's tale
- **Step**: `eh-01-ch11-ch12-continue-file-1`.
- **Question**: where does Legacy let you choose Eliwood's tale's difficulty after Lyn's tale (end-of-tale prompt or on Continue), and does file 1 go on to Hard?
- **Tried**: vanilla stages (difficulty can change at the hand-off); P02/P03 (silent); l1-06 notes.
- **Not tried**: the ROM's end-of-Lyn's-tale menu code.
- **Check**: Chapter 11 on Hard has two Brigands in the north-west corner and one in the centre.

### Pale Flower's "open building" chests
- **Step**: `eh-15-ch25-town-chests`.
- **Question**: which building holds the Talisman and Guiding Ring chests?
- **Tried**: doc 25E text, map image p189-1, ROM chest coordinates (two chests share a south-centre building the image can't separate at that scale).
- **Not tried**: rendering the map tiles from the ROM.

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

### Fortune-teller reading on Normal (Sound Room track 85)
- **Step**: `hh-33-final-2-fortune-telling`.
- **Question**: which early Normal chapter first offers the fortune-teller's reading in Legacy, and does Legacy still offer it on Normal?
- **Tried**: vanilla research (S001 via DF-08: readings are Normal only; vanilla eh-03/hh-05 notes: the fortune-teller's lines are skipped on Hard; vanilla e1-03: reading offered in Chapter 14 on Normal); Serenes Forest Sound Room page (track 85 is the reading's music).
- **Not tried**: the ROM's preparations-menu code for the Fortune option.
- **Check**: on file 3, Eliwood's tale Normal, note the first preparations screen whose Fortune option gives a reading.

### Link Arena on one device (Sound Room track 89)
- **Step**: `hh-33-final-2-link-arena`.
- **Question**: can the Link Arena be set up and played to its results screen with one game and no link?
- **Tried**: Serenes Forest Sound Room page (track 89 is the Link Arena results music); vanilla SYS-35 (Link Arena is multiplayer, no story effect).
- **Not tried**: the Link Arena's menu code; a play test.
- **Check**: title screen → Extras → Link Arena.

### Within Sadness without a story death (Sound Room track 90)
- **Step**: `hh-33-final-2-sound-room` (and `hh-33-final-2-fortune-telling` for the spare-file route).
- **Question**: does a unit or lord falling in a throwaway attempt unlock track 90?
- **Tried**: Serenes Forest Sound Room page (track 90 plays when a character dies); vanilla research (same open question).
- **Not tried**: a play test.
- **Check**: after the Game Over attempt or a death on the spare file, look for track 90 in the Sound Room.

## Resolved

- Third Heaven Seal: none. Two seals (the Athos scene after Genesis or Living Legend, and Unfulfilled Heart turn 1); the ROM replaces vanilla's Battle Before Dawn seal with the main lord's automatic promotion at the end of that chapter (eh-16 notes, 2026-12-11).
- New Resolve's villages: Restore, Light Rune, Pure Water (new), Elysian Whip, Wyrmslayer (moved), Antitoxin (new) (ROM, eh-10 and hh-16 notes, 2026-12-11).

- Lyn Ch 3 north-west village: gives 2,000 G and no item in v1.1 (ROM event `MONE 2000`, no item give; no Ch 3 enemy carries a Red Gem). The doc's Red Gem is v1.0 (2026-12-11, l1-02 phase notes).
- Lyn Ch 4 Dorcas: still starts as an enemy (loaded green, switched to red in the opening) and joins by Lyn's talk; the ROM read's "14 to 13 enemies" was Dorcas counted as green (2026-12-11).

- Karel and Harken in one run: yes (LG-07, 2026-12-11).
- Kishuna's leave turn in 19xH: turn 12 enemy phase, or after his first combat (LG-07).
- Karla's recruitment: she appears only if Bartre is deployed as a Warrior Lv 2+ (corrected 2026-12-11); then Karel's talk works, or Bartre's talk-fight (LG-07).
- Linus chapter: Yes/No prompt at lord total 50+ (LG-07).
- Pent in Living Legend: still a loss condition (LG-07).
- Eliwood start gold: 10,000 G (LG-07).
