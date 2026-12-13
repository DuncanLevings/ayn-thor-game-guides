# Phase notes — dx05-fossils

Research pass 2026-12-13. Built from `missables.md` MS-07, `systems.md` SY-17, S001 (`mining_museum/scripts.s:33-276` one fossil at a time, leave the map to finish, party full check; `src/underground/mining.c:627-648` weights; `src/scrcmd_fossil.c:18-24`).

- **Parity:** owner's Trainer ID parity still unknown; Skull and Armor revive steps are separate and each says to skip on the other parity.
- **Odds:** all fossils together about 4.6 to 4.8 percent per treasure after the National Dex; per fossil about 1 in 20 to 30 digs (rough, from SY-17 arithmetic).
- **Verify:** none.

- **Type chart:** `media/type-chart.svg` generated 2026-12-13 from `src/battle/battle_lib.c:2399` (sTypeMatchupMultipliers); handbook 03 list cross-checked against it, 0 mismatches.
