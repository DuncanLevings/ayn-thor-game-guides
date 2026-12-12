# Phase notes: hh-31-ch32x

Research pass 2026-12-11. Sources: `../chapters.md` (32x: Hector 16 Berserkers), `../source-notes/rom-enemies.md` (0x2D Hector Hard), `rom-events.md` §3 (32x waves player phase, mode 2 → 0), ROM reads this pass (`tools/rom-events.cjs` 0x2D lists and scripts 0x08CBF05C, 0x08CBF078, 0x08CBF120; Hector Hard group dump with positions); BT `eh-30-ch32x` (map, chests, five-unit template), vanilla `hh-30-ch32x` phase notes (warp-in trigger, Merlinus without a slot), Legacy `hh-31-ch32x`.

## Step evidence

- prepare: chests Fortify (15,4) NE, Runesword (6,3) NW; door (10,13) south of Kishuna (10,10). Swordslayer effective list unchanged (rom-data); effectiveness 3× (BT-05); Berserker +30 crit (BT-05).
- clear-the-value-of-life: Hector Hard army: 16 Berserkers L20 promoted — Tomahawk ×8, Devil Axe ×6, Swordslayer ×3 (one with Tomahawk); (10,4) and (5,10) never move (AI 3,3); six charge (AI byte 2 = 0: (2,14), (14,18), (18,6), (3,7), (8,3), (13,2)); Door Key on the Devil-Axe Berserker at (9,15), drops it. Waves (player phase): mode 0 General (18,6) t2–4, Sniper (9,2) t3–5, General (2,14) t7–9; mode 5 Berserkers Devil Axe (18,6) t2–4, Killer Axe (9,2) t3–5, Devil Axe (2,14) t7–9, and all four stairs t12–17 (SE (13,14) Tomahawk). Door: misc afterFlag 8 → loads (Hector Hard) Berserkers at (8,10) Swordslayer and (12,10) Tomahawk; then the turn-list AFEV on flag 9 alternates two pair groups, six more loads (flags 0xA–0xC counter) → up to 14 in all. Warp-in trigger (asm, 4 Swordslayer Berserkers) unused: staves fail here.

## Changes from the stub

- Prep split out; plan rebuilt for Berserkers (Luck/crit, Swordslayer exclusions, Axereavers) and the door waves, with a rush on Kishuna right after opening.

## Gaps

- When exactly the turn-list flag-9 entry fires (phase start vs right after the door) wasn't traced; the text says "turn after turn, up to fourteen".
- Kishuna's HP and Def under HMB not modelled; the plan uses forecasts.

## To-confirm entries

None.
