# Phase notes: eh-32-final-2

Research pass 2026-12-11. Sources: `../chapters.md` (Final part 2: HMB +5, Arch Dragon), `../source-notes/rom-enemies.md` (0x2F), `../source-notes/rom-data.md` (Arch Dragon class: renamed, HP growth 95 → 10; Flametongue unsellable), ROM reads this pass (group dump; item table: Flametongue range 1–3, hit 100, ignores Def); vanilla `phases/eh-15-final-1-final-2.md` and Legacy `phases/eh-21-final-1-final-2.md` (turn-1 order, ending step).

## Step evidence

- defeat-the-dragon: Arch Dragon L20, Flametongue; casters on the ramp: Druid Fenrir (1–3 in this hack) + Sleep, Druid Nosferatu + Berserk, Sage Bolting + Silence, Sage Bolting, two Bishops with Purge. Legendary weapons ×2 effective (BT-05). The vanilla fixed-damage figure isn't reused: HMB +5 raises the dragon's Str, so the step relies on the forecast's counter damage.
- ending: track 95 on clearing Eliwood's tale (Sound Room table unchanged, BT-03). Run 1 ends on file 1; run 2 is a new game on file 2 (handbook 03, gate decision 2).

## Gaps

- The dragon's actual stats under HMB +5 not modelled (no enemy-autolevel simulation); the forecast covers it.
