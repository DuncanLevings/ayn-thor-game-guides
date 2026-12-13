# Phase notes — p14-super-rod-tour

Research pass 2026-12-13. Built from `achievements.md` AC-052, S001 encounters.json (super_rod tables, all maps; slot weights 40/40/15/4/1, `wild_encounters.c:888-900`), `resort_area/encounters.json` (Magikarp 1–100 in slot 5), `wild_encounters.c:970` (Hustle, Vital Spirit, Pressure max level half the time).

- **Audit:** Good Rod rates in s09, s13, s14, s17, p05 corrected from about 1 in 3 to nearly half (old 60/30 weights had been used). s14 Barboach is in the Great Marsh Good Rod table.
- **Rates:** slot pairs: 2 slots 40+4 or 40+15 etc. computed per map: Dratini 30 (slot 2... computed 30), Corphish, Wailmer, Seadra 30 via where.js; Gyarados 65–100.
- **Verify:** none.
