# Phase notes: hh-25-ch28x

Research pass 2026-12-11. Sources: `../chapters.md`, `../delta.md`, `../to-confirm.md`, `../source-notes/rom-events.md`, `../source-notes/rom-enemies.md`; ROM events read this pass (`tools/rom-events.cjs <rom> legacy-work/decomp <ch> --text`) and unit groups with positions from the private dump `bt-work/bt-groups.json` (key `HH`); BT `phases/eh-2x` for the shared chapters; vanilla `phases/hh-2x` and Legacy `phases/hh-2x` (structure). Chapter 0x26; vanilla `../../fire-emblem-blazing-blade/research/phase-notes/h1-12-ch28-ch28x.md` for the Hector-mode bridge timetable.

## Step evidence

- Goal: seize the throne (24,8). Sonia **Sorcerer** L10p Bolting, Fimbulvetr, Fell Contract (drops). Riders (23,9),(25,9) beside her. Jaffar joins turn 1 (2,10).
- Bridges, Hector mode (scripts at the clean addresses, mode 2/4 turns 5, 10, 15, 20; mode 0 turns 22, 30): appear 5, 10, 15, 22; vanish at the start of 10 and 20 (vanilla h1-12 timetable; BT scripts unchanged).
- Chests: (23,0) Fenrir, (24,1) Thor's Ire, (25,2) Recover; (16,14) Speedwings with a General on it, Generals (15,15),(17,13). NE island guards: Sniper (24,1) Silver Bow, Longbow Archers (23,0),(25,2), Archers (23,2),(25,0); Wyvern Lord (25,4) + riders (24,3),(24,5),(26,3),(26,5).
- Steals: Bishop (18,6) Divine, Berserk, **Angelic Robe**; Hero (11,6) Light Brand, **Blue Gem**; Cavalier (16,1) Poison Lance, **Antitoxin**. Other staves: Bishop (17,5) Sleep; Druid (21,17) Luna + Sleep; Sage (12,13) Silence; Bolting Mages (11,12),(11,13),(12,12).
- Turn 8 EP AI change: south group (15–17,17–19) Wyvern Lord Silver Lance + riders.
- HH waves (all mode 4 enemy phase): Nomad Poison Bow + Cavalier Poison Sword (16–17,1) 2–4; Wyverns (2,18),(1,17) 3–6; Wyvern (6,18) 4–8; Cavalier (6,18) 10–16; Peg Knights + Falcoknight (0–2,0–2) 11–14; Pirates (7–9,1) 11–14; Thief Chest Key + Pirate (12–13,18) 13–16; Pirate Hammer (19,17) + Nomad (22,19) 13–16.

## Changes from the stub

- Stub said Sonia uses "her own Sage class": she's the Sorcerer class and carries/drops the Fell Contract.

## Gaps

- Bridge numbers vs landmarks not mapped; the turn rule is used.

## To-confirm entries

None.
