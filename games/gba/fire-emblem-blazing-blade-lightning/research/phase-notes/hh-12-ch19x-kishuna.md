# Phase notes: hh-12-ch19x-kishuna

Research pass 2026-12-12 (Stage 4), Run 2 Hector Hard, Chapter 19x Imprisoner of Magic, first part: from preparations to the Kishuna kill (hack chapter 0x18). Base: vanilla `hh-12-ch19x` and its notes (Kishuna's guards, safe tiles, leave rules, strike method, odds). Lightning facts: chapters.md row 19x, delta (19xx gate, Kishuna class), to-confirm Resolved (Magic Seal class), rom-enemies 0x18 HH, the HH unit dump (chapter 0x18), rom-data §3 and §5a (Kishuna, Fiora, Florina), rom-events §3 and §5. This pack's `eh-09-ch18x` for the Lightning map text.

## Split with hh-13

The map is one chapter in two phases. Play order is: east clear and ruin (turns 1–3), Aion under the seal (turns 4–6), the four guards, the strike, then the seize. Killing Kishuna first would give Aion back his Bolting, so the strike can't come before Aion. hh-12 therefore holds everything up to the strike; hh-13 holds the seize and the Yes answer. The stub's Holyspike and Aion steps moved here to keep play order.

## Checked per step

- **deploy-for-the-strike**
  - Deploy **10** (clean 8; rom-events §5). Hector forced (vanilla).
  - 19xx gate: **Nils Lv 5+** (cmp #4), Kishuna defeated, then Yes (delta, rom-events §3). Nils's level is the one he ended Lyn's tale with on file 2 (l2 goal); it can't be checked in Hector's tale, so the step points back at the Lyn's-tale check.
  - Aid in this hack: mounted female 25 − Con (delta LT-05). Florina (Con 5) 20, Fiora (Con 8) 17, Priscilla 21: each carries Oswin (Con 14), Hector (13), Sain (9), Dart (10). Vanilla's rescue-to-free-a-tile method holds.
  - Killing Edge comes with Guy (13H join kit, rom-enemies 0x0F). Lyn's unpromoted class has no crit bonus (delta); Killing Edge crit 30 + Skl/2 vs Luck 0.
- **divine-icon-and-holyspike**
  - Ruin gives the **Divine Icon** (Lck +4). Swordreaver Barbarian L6 (south-middle, raid AI, drops it) walks to it; Barbarians from the south-west corner turns 1–2 (dump).
  - Three Fire Wizards L5–6 in the lower east around the ruin (dump).
  - **Holyspike Pilgrim L10** south-middle, attack-in-reach, droppable (×3 against Paladin, Jouster, Troubadour, Cavalier, Nomad; not fliers).
- **aion-and-guards**
  - Aion HH: Sage L4 promoted, Elfire, Bolting, **Silver Card** (steal); on the gate; stays. Bolting hit 40 in this hack, 3–10 range. Under the seal he has no usable weapon (vanilla notes: no counter).
  - Kishuna + guards at the north-west fort, a few tiles east of Aion's gate, on the turn-3 enemy phase: Knights L15 (Silver Lance, Javelin) and **Snipers** L15 (Silver Bow, range 2; **Sniper crit +30** in this hack). Guards stay while he stays.
  - Other HH army: Knights ×8 (Steel Sword + Steel Lance ×2, Javelin ×4, Iron and Steel Lance), Wizards ×9 (Fire, Thunder, Elfire), Shaman L7 Demon, Pilgrims Shine ×2, **Pegasi ×6 with Axereavers** (north-west and north). Turns 8–12: two Wizards at the north-east forts by the start (Hard 8–9 plus HH 10–12; all stop when Aion dies, vanilla).
  - Anti-armour ×3 on the guard Knights: Wolf Beil, Rapier, Mani Katti (all list Knight; rom-data §3).
- **strike**
  - Kishuna (Magic Seal L1 + 5 hidden): class bases HP 50, Spd 22, Def 11, Res 0, Lck 0 (rom-data §5a row 0x3B); growths 85/…/10/10/…; Luck isn't auto-levelled (delta). So about 54 HP, Spd 22–23, Def 11–12, Luck 0: two less Def and Spd than vanilla's 25/13–14. No weapon, never counters.
  - Leaves on the turn-12 enemy phase (Hector Hard) or the enemy phase after he survives an attack (vanilla decomp reading; events unchanged, LT-07).
  - Odds: vanilla's Monte Carlo gave 20–37% for six strikes against Def 14 / avoid 50. Two less Def (+2 damage a hit) and about 5 less avoid raise that, but the run's stats aren't known; the step says to expect a few restarts and to read the forecasts. Not a verify (readiness).

## Decisions

- Team: Hector, Eliwood, Lyn, Marcus, Oswin, Sain, Dart, Matthew, Florina, Fiora. Seven hitters, two flier rescuers, Matthew for the ruin and the Silver Card (no thief came in vanilla's 8 slots).
- Strike order: Oswin, Dart, Sain, Marcus on the four sides; Florina rescues Oswin, Lyn steps in with the Killing Edge; Fiora rescues Dart, Hector steps in. Eliwood is the spare.

## Gaps

- Whether Kishuna's seal stops the magic-flag weapons (Light Brand, Flame Lance) wasn't traced (same gap as eh-14). The plan doesn't rely on them: the fliers ferry and rescue.
- The exact tile terrain around Kishuna (vanilla gap). The step tells the player to check the four sides are walkable when the guards die.
