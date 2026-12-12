# Phase notes: hh-25-ch28x

Research pass 2026-12-12 (Stage 4), Run 2 Hector Hard, Chapter 28x Night of Farewells (hack chapter 0x26). Base: vanilla `hh-24-ch28x` and vanilla notes `h1-12` → Chapter 28xH (seize, forced units, Hector's-tale bridge timetable, islands and chests, steals, reinforcement turns). This pack's eh-19 for the Lightning voice. Lightning facts: chapters.md row "28x Night of Farewells", rom-enemies 0x26 (HH), the HH unit dump (chapter 0x26, mode HH, read 2026-12-12), rom-data §3, §5b, §6, rom-events §1 (28x rule), §4, §5, "Evidence" (bridge/flow events identical).

## Checked per step

- **deploy-and-jaffar** (prep; `recruit-jaffar` was collected in eh-19, so no collects)
  - Deploy **12** (rom-events §5: 11 → 12) counting the forced Hector and Nino (vanilla), so 10 picks; Jaffar joins on turn 1 beside the start (dump turn-1 group at (2,10)). Merlinus can't deploy (vanilla).
  - Second Heaven Seal: given to Eliwood after Ch 28 (rom-events "Evidence"); Lv 10 (rom-data §6). Used on the lord who didn't take Ch 26's.
  - Bridges: vanilla h1-12 (S001) Hector's-tale table; events unchanged. Vanish only at turns 10 and 20.
- **island-chests** (collect)
  - Chests unchanged (rom-events §4): Fenrir, Thor's Ire, Recover (north-east island), Speedwings (southern island).
  - HH dump: around the throne and north-east: Sniper L8p Silver Bow (24,1), Archers Steel Bow (23,2),(25,0), **Longbow** (25,2),(23,0); Dracoknight L8p Steel Lance (25,4) with Wyverniers. Bows ×3 vs fliers; Delphi Shield removes it (vanilla item, unchanged).
  - Steals (dump): Bishop L8p Divine, **Berserk**, **Angelic Robe** (18,6); Champion L6p **Light Brand + Blue Gem** (11,6); Cavalier Poison Sword + Antitoxin (16,1).
  - Thief reinforcement (Steel Knife, **Chest Key**) + Pirate turns 13–16, south stairs (12–13,18).
- **defeat-sonia** (boss, collects `chapter-hector-28x`)
  - Sonia: Sage L10p (+5), **Bolting, Fimbulvetr, Ocean Seal (drops)**, throne (24,8), AI 3,3 (dump). Mag base 15, growth 50 (rom-data §5b). Ocean Seal (old Fell Contract slot) promotes Barbarian, Pirate, both Thief classes (rom-data §6): Legault, Matthew or Dart.
  - Army (dump HH): middle island Wizards L6 ×3 **Bolting + Elfire** and Sage L14 Elfire + **Silence**; Bishop L8p Divine + **Sleep** (17,5); Druid L8p **Luna + Sleep** (21,17) with Shamans Nosferatu ×3; Generals L6p ×3 (Silver Lance + Silver Axe; Silver Blade + Silver Axe ×2); Dracoknights ×2 (Silver Lance south (16,18); Steel Lance north-east); Wyverniers ×10; Sniper L5p Steel Bow (7,9) and Archers (8,8),(6,10) near the start; Pirates Swordreaver (6,4), Hand Axe, **Bolt Axe**, **Compact Axe**, **Devil Axe** (25,18); Mercenaries Poison Sword ×3 (12,5–7); Paladin Silver Lance (17,1); Falcoknight + Pegasi ×4 Javelin (0–2,17–19).
  - Reinforcements HH (dump): Nomad (**Radiant Bow**) + Cavalier (Poison Sword) north stairs turns 2–4; Wyverniers (1–2,17–18) turns 3–6 and (6,18) turns 4–8; Cavalier (6,18) turns 10–16; Pegasi ×2 + Falcoknight north-west corner turns 11–14; Pirates ×3 (Hammer, Steel Axe ×2) north turns 11–14; Thief + Pirate and Pirate (Hammer) + Nomad (Steel Bow) south turns 13–16. Same turns as vanilla.
  - Southern Wyvernier group moves from turn 8 (vanilla CHAI event; events unchanged).

## Decisions

- Picks: Farina (Delphi Shield), Fiora or Florina, Ninian, Legault, Pent, Serra or Priscilla, Canas, Karel, Louise, Bartre (Karla training; Warrior bow vs the start's fliers).
- Vanilla's "drain with a high-Res unit" plan kept; Canas, Pent or Ninian as the drain.

## Gaps

- Which General stands on the southern chest: vanilla says "a General"; the dump has three in the centre-south. The step says "the General standing on the chest". No impact.
