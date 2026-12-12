# Phase notes: eh-18-ch23x

Research pass 2026-12-11. Sources: `../chapters.md`, `../delta.md`, `../to-confirm.md`, `../source-notes/rom-events.md`, `../source-notes/rom-enemies.md`, `../source-notes/rom-data.md`; ROM event read this pass (`tools/rom-events.cjs <rom> legacy-work/decomp <ch> --text`) and unit groups with positions from the private dump `bt-work/bt-groups.json` (key `EH`), compared with `legacy-work/clean-groups.json`; vanilla `phases/eh-09-ch23x.md`, Legacy `phases/eh-13`. Chapter 0x1E.

## Step evidence

- Boss Kishuna (10,10). Chests: Silver Blade (2,18), Secret Book (10,14), Berserk (18,18).
- Door Keys from the General (10,6), the Nosferatu Druid (14,6), the Bishop (2,2) and the General (14,18).
- Luna Druids (2,14), (6,2), (2,6); Bolting Sage (6,6).
- Door-open wave: Archer, Mercenary, Knight, Fighter at (14,10) with silver weapons (they drop). Attack-triggered wave: Mage, Shaman, Monk, Troubadour from (6,10).
- After the map: Afa's Drops (tactician event) and the lords' level check (sum of living lords' levels < 50 → Lloyd map). HMB +9.

## Changes from the stub

- Hector and Lyn sit out so their EXP can't raise the total; save step checks the total before saving file 1.

## Gaps

- Kishuna's exact HMB stats not computed.

## To-confirm entries

None.
