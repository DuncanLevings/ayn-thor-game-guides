# Data audit

`source-notes/tools/audit.cjs` checks the pack's text against the decoded ROM data (`data.md`). Last run 2026-12-17; raw output in `source-notes/audit-out.txt`. Claims inside a `mod:fe7-plus` variant or step are checked against the FE7 Plus ROM, `!mod` text against vanilla, and shared text in a run FE7 Plus can play against both.

## Counts

| Check | Claims checked | Real mismatches |
|---|---|---|
| Boss stats named next to a boss (HP, Str/Mag, Skl, Spd, Def, Res, Lck), per run's mode | 351 | 14 in FE7 Plus text, fixed (below). 42 more are vanilla figures in shared text with a Plus variant in the same step: correct |
| Recruit steps: class and level named for the joining unit | 83 | 0 |
| Bold item-like names exist as items | 1,094 | 0 |
| Item might and prices stated next to item names | 19 | 0 |
| Items in a step's `grants` obtainable in that step's chapter | 112 | 0 |
| Weapon rank thresholds in handbook 05 | 1 | 0 |

The other 27 findings in the raw output are false positives, checked by hand: the HP figure is Lyn's or a boss's remaining HP (Zugu, Glass, Bug, Eagler, Zagan), Aion's Def 9 includes his gate, bold class or group names (Magic Seal is Kishuna's class), a price matched to the wrong neighbour (Iron Sword 460, Restore 2,000, Barrier 2,250), and the White Gem, which comes from Lyn's end-of-tale total rather than a chapter.

Not checkable from the data: generic enemy stats (promoted enemies' hidden level bonus isn't modelled), bosses without the boss flag (Maxime, the final chapter's side-room bosses), FE7 Plus code changes (terrain, ×3 effectiveness).

## Text fixes (plain data contradictions)

All in FE7 Plus text. The Plus ROM changes 21 boss characters (from Lloyd and Linus in Chapter 23/24 on); Vaida, Paul, Jasmine and Ursula are not among them.

1. `eh-09-ch23-ch24-clear-unfulfilled-heart` (Plus variant): Vaida "tougher still: Str 26, Skl 25, Spd 25, Def 26, Res 21, doubles attack speed 21 or less" → her stats aren't raised by the patch; the figures above (Spd 22, doubles 18 or less) apply.
2. `eh-09-ch23-ch24-kill-vaida-and-clear` (Plus step): Vaida's threat line → Str 25, Spd 22, Def 25, Res 20, about 37 damage before Def, strikes twice at attack speed 18 or less (was 26/25/26/21, about 38, "almost everyone").
3. `hh-21-ch26-clear-unfulfilled-heart` (Plus variant): Vaida "Spd 25–27, Skl 26–27, doubles under about 24" → her stats aren't raised.
4. `hh-17-ch23-clear-living-legend` (Plus variant): "Both bosses are tougher … Jasmine at Spd 17–19" → neither boss's stats are raised.
5. `hh-23-ch28-clear-battle-before-dawn` (Plus variant): "Ursula is harder to hit" → Ursula's stats aren't raised (Maxime's line kept).
6. `hh-24-ch28x-clear-night-of-farewells` (Plus variant): Sonia Res 25–26 → Res 25.
7. `hh-26-ch30-clear-the-berserker`: added a Plus variant line with Kaim's raised stats (Spd 18–20, Skl 21–22, Def 16–18); the shared line gave only vanilla figures.
8. `hh-27-ch31-clear-sands-of-time`: same for Denning (Spd 21–23, Skl 21–22, Def 15–16, Res 23).

## Links added

240 steps got one link line: 148 chapter links (the boss step of each chapter in each phase, else its first step) and 188 unit links on recruit steps (several on multi-recruit steps). Six handbook topics got one line pointing at a database. No step text was rewritten.

## For the owner

Not changed; also listed in `to-confirm.md`.

- **Vaida under FE7 Plus is weaker than the eh and hh plans assume.** With her stats unraised she doubles attack speed 18 or less (Eliwood Hard), not 21. The kill-Vaida plan in `eh-09-ch23-ch24-kill-vaida-and-clear` and the hh-21 notes were written for the stronger figures; they still work, but you may want to relax them.
- **Limstella, Hector Hard**: FEW shows her with no hard-mode bonus (HP 68, Str 24 …); the ROM model gives HP 69–71, Mag 25–27. Her card shows the model; the steps' figures sit inside or at the edge of both. Worth a look in play.
- **Maxime under FE7 Plus, Hector Hard** ("Spd 19–22" in hh-23): his character is raised in the Plus ROM, but he has no boss flag and the promoted-enemy model is incomplete, so the range wasn't checked.
- **Database reveal under FE7 Plus**: Resolved 2026-12-17: the app now takes `firstSeen` from mod variants, and gen-data.cjs gives each card first seen in l1, e1 or h1 a Plus `firstSeen` at the first Plus-run phase covering the same chapters (188 entries).
