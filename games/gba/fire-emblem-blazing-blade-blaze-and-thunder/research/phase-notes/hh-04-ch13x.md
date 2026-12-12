# Phase notes: hh-04-ch13x

Research pass 2026-12-11. Sources: `../chapters.md`, `../delta.md`, `../source-notes/rom-enemies.md`, `../source-notes/rom-events.md`, `../source-notes/rom-data.md`; ROM event reads this pass (`tools/rom-events.cjs`) and unit groups from `bt-work/bt-groups.json` (key `HH`); vanilla and Legacy `hh-0*` phases and notes; BT `eh-0*` for shared BT facts. Chapter 0x10.

## Step evidence

- Goal type 2 (survive 7 turns), protect Merlinus. Turn 8 player phase: Merlinus joins as Transporter L5 (group 0x08CC9074), then `MNCH 0x11`. Deploy (LOU2 0x08CC8C64): Eliwood, Hector, Matthew, Marcus, Dorcas, Lowen, Oswin, Guy, Bartre, Rebecca, Serra.
- Fog vision 4 (chapters.md; was 3).
- Merlinus green (7,9). Army (HH, 21): Puzon Mercenary L10 (HMB +5) **Steel Sword** + Vulnerary at (1,3) (no Armorslayer in BT); Steel Axe Brigands (2,1), (2,2), Hand Axe Brigand (1,1); Brigands (9,3), (7,2) north; Mercenary (7,6), Archer (6,8) Vulnerary, Myrmidon (8,7) round Merlinus; west: Mage Fire (2,9), Myrmidon (0,10) Vulnerary, Brigand (2,10), Archer (1,11), Nomad (0,4), Brigands (1,13), (4,14); east/SE: Brigands (16,11), (15,12) Vulnerary, (16,14), Hand Axe (15,9), (13,14).
- Village (14,3): 5,000 G (`MONE`).
- Waves (all enemy phase, act at once; modes 4/5 stop on flag 2): NW corner (1,2)/(0,1) Myrmidon + Nomad turns 1 and 6 (mode 4) and 2 and 5 (mode 5); Mercenary + Fire Mage turn 4 (mode 5); SE (16,12)/(16,13) Brigand (raider AI 4) + Nomad turn 3 (mode 5) and 4 (mode 4). "10 tiles" = Nomad move 7 + range 2.
- Dorcas rescuing Merlinus: vanilla S005 play (vanilla hh-04 notes). Dorcas carries so he doesn't fight (fighters' group).
- Marcus to the village: vanilla/Legacy choice (fastest unit).

## Gaps

- Log positions and Puzon's exact movement (BT bosses on non-seize maps move, P02): the step lets him come and uses Oswin as bait.
