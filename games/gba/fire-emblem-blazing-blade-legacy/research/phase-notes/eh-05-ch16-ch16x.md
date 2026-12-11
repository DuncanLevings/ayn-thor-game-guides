# Phase notes: eh-05-ch16-ch16x

Research pass 2026-12-11. Sources: `../chapters.md` (16E, 16xE), `../source-notes/doc-eliwood.md` (pp.123–131), ROM group dumps for 0x14 and 0x15 (Eliwood Hard) and ROM event lists (turn, talk, location, `ITGV`/`ITGM`; both ROMs); vanilla `phases/eh-04-ch16-ch16x.md` and its phase notes (layout, Raven/Lucius/soldier behaviour, Fargus zone).

## Step evidence

- prepare / treasure-rooms: chests (2,1) Knight Crest, (4,1) Silver Sword, (1,19) Unlock, (2,19) Hero Crest; doors (3,3) north room, (1,21) south room, (14,10) cell (ROM location list, identical to clean). **New Hard Thief** L8 Iron Sword + Lockpick at (5,8), turn 7 player phase, Eliwood Hard, AI 6,5 (chest thief) (ROM; P02 p.123). **Chest Key** carried and dropped by Archer L7 (2,11) on the west side (ROM drop flag; P02). Door Keys on Shaman (1,23) and Archer (0,5) (steal) (ROM). Hammer Fighter L4 (0,6) drops it (ROM). **Wind Edge Myrmidon** L6 (11,18) near the start, charges, drops it (ROM; P02, v1.1 changelog). Short Bow Archer (6,22) (range 1–2 in Legacy, P02).
- recruit-raven: talk Priscilla→Raven; Raven (15,8) AI 18 (walks out turn 1) (ROM; vanilla).
- recruit-lucius: talk Raven→Lucius (ROM). Cell door opens on **turn 7 enemy phase** (turn list `turn 7 phase 0x80`), so the talk is turn 8 (vanilla text said start of turn 7). Lyn→Lucius talk exists but is conversation only (no faction change).
- keep-a-caelin-soldier-alive: reward tiers 1 = Mine, 2 = + Light Rune, 3 = + Red Gem (P02 p.123; ROM `ITGM` counts Mine ×3, Light Rune ×2, Red Gem ×1 match cumulative tiers). Unlock: at least one soldier alive (P02). Archers turns 8–12 at (5,8); Cavaliers turns 7–11 at (0,26)/(0,27) (ROM).
- clear: Bernard General L1 promoted, Steel Lance + Hand Axe (ROM); effective ×3 (P02 p.5).
- recruit-canas: village (17,6) loads Canas L8 (ROM). Talk any unit → Fargus ends the map (ROM talk list).
- clear-the-port-of-badon: crew core and positions (ROM): Killer Axe L12 (9,8), Silver Axe L10 (9,7), Archer L17 Killer Bow (8,8), Hammer L13 (8,7), Mage L15 Elfire (9,6), Shaman L14 (9,9), Silver Axe L12 (11,13)/(12,14). Damian group turn 2 enemy phase at (2,14) (ROM; P02). Villages (3,1) Lancereaver, (8,5) Sleep, **(12,4) Torch staff** (was Short Bow; ROM both ROMs), (15,9) Devil Axe (ROM). HMB +5.
- talk-to-fargus: `chapter-eliwood-16x`. Vanilla's Fargus-defeat attempt was an achievement step: dropped (no achievements in Legacy).

## Decisions

- Phase est 90m (stub 80m): Chapter 16 has a new thief step to manage and 16x a full crew rout.
- Oswin left out of 16x: Hammer Pirate tripled against armour.

## Gaps

- Hard deployment counts (not read).
- The Caelin soldiers load with no items in the dump; their weapons are presumably given by the cell-opening script (not traced). The step doesn't depend on it.
