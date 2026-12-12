# Phase notes: l2-01-prologue-ch1-ch2

Writing pass 2026-12-11. A replay of the maps in `l1-01-prologue-ch1-ch2`: every map fact (armies, Hard turn-1 moves, AI changes, items) comes from that phase's notes and was not re-read. Other sources: `../skeleton-coverage.md` (run 2, branch rules), `../delta.md` (affinities unchanged), vanilla `phases/l3-01` (tactician month for Hector's tale).

## Step evidence

- new-file: file 2, because file 1 keeps the Eliwood clear (`eh-32-final-2-ending` already points run 2 to file 2). Unlock save gives tale/Hard choice (BT-DC4).
- Tactician **April → Thunder**: vanilla l3-01 chose it for Hector's tale because Hector and Serra are Thunder. Blaze and Thunder keeps every affinity (delta "Playable units", author-confirmed), so the reason holds. Run 1 used March (Wind, Lyn). Afa's Drops need a tactician; starting from Lyn's tale always makes one (delta "Tactician": unchanged).
- run-goals: Nils Lv 4 (BR-01). **No Lyn cap**: the Linus map in Hector's tale needs the lords' total level 50+ (skeleton-coverage, eh/hh branch rules), so Lyn's level helps. Kent/Sain still need Lv 10 for the Chapter 9 Earth Seal (l1-06 notes). **Reversed tie-break**: Kenneth map wants Erk, Lucius, Canas, Priscilla and Serra to out-earn the fighter group; Pale Flower reads `PidStatsGetExpGain` (rom-events §1), whether Lyn's-tale EXP counts is not traced, so the step says it "can only help". Gem rule as l1.
- options: per-file options in FE7, so set again on the new file.
- Prologue, Ch 1, Ch 2: as l1-01 notes.

## Changes from the stub

- Stub's three steps kept (`new-file`, `run-goals`, `options`) plus the three map steps; l1's `save-check` dropped (the device was checked in run 1).
- `collects` repeat l1's recruit items as fallback coverage.
- Lyn shares regular kills with the cavaliers; boss kills go to Kent or Sain until one is level 10.

## Gaps

- As l1-01: Hard positions only as coordinates; plans use the forecast and the danger zone.
