# Phase notes — dx09-evolve-special

Research pass 2026-12-13.

- Happiness threshold 220: S001 `include/constants/pokemon.h:25`; day/night from `src/rtc.c`.
- Move levels from the owner ROM `poketool/personal/wotbl.narc` via `source-notes/tools/learn.js` → `decomp-digest/rom-learnsets.json` (Aipom Double Hit 32, Lickitung Rollout 33, Tangela/Yanma AncientPower 33, Piloswine AncientPower 1 = relearner only). Checked against S001 Combee (Bug Bite 13).
- Map evolutions: S001 `src/map_header.c:251-290` (Route 217 Ice Rock, Eterna Forest Moss Rock, every Mt. Coronet map, Spear Pillar and Hall of Origin magnetic).
- Mantyke: S001 `src/pokemon.c:3676` (species in party).
