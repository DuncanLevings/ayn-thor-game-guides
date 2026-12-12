# Sources: Fire Emblem: The Lightning Hack

Base-game sources are listed in the vanilla pack's `sources.md`. This pack adapts the vanilla pack's text wherever the delta map shows content is unchanged. Version-specific sources:

## References
- [P01] Fire Emblem 7 - The Lightning Hack by CrimsonFox (7z archive: four UPS patches and README-CREDITS.txt, April 2026 build), linked from the FEU thread — used for: setup, the patch variants, the credits list of engine patches
- [P02] "[FE7] [COMPLETE] Fire Emblem - The Lightning Hack" (FEU thread: the author's changelog and player reports) — https://feuniverse.us/t/36315 — used for: which changes to check, version history, player reports
- [P03] The v1.0 [LEM-HMB] ROM itself, read against the FE7 US decompilation (github.com/7ucina/fireemblem7u) — used for: every rule, army, recruit, item and shop change (research/delta.md)

## Conflicts & open questions
- Where the ROM and P01/P02 disagree, the ROM wins (delta.md LT-00):
  - Supports are doubled but capped at 8 a turn.
  - Karla needs Bartre as a Warrior at Lv 5+. A Fighter at Lv 10 doesn't count.
  - LEM-HMB uses the vanilla bonus values (+3 and +5).
  - Item 0x98 is an unobtainable Magic booster.
- Open items: research/to-confirm.md.
