# Phase notes — dx08-evolve-stones-items

Research pass 2026-12-13.

- Evolution table extracted from the owner ROM (S005) `poketool/personal/evo.narc` with `source-notes/tools/evo.js` → `decomp-digest/rom-evolutions.json` (246 entries; matches S001 species data where present, e.g. Combee).
- Stone locations: `decomp-digest/maps.md` visible and hidden item lists.
- Underground stones: S001 `src/underground/mining.c:610-622` (odd/even Trainer ID weights; no Shiny, Dusk, Dawn or Oval Stone).
- Night = 20:00-3:59: S001 `src/rtc.c:134-182`.
- Togekiss moved to dx09 (needs Togetic first).
