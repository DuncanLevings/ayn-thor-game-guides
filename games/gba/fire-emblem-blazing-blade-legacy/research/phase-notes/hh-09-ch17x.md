# Phase notes: hh-09-ch17x

Research pass 2026-12-11. Sources: `../chapters.md` (17xH), `../source-notes/doc-hector.md` (pp.274–277), `../source-notes/rom-enemies.md` (0x15), ROM events and unit groups (this pass); vanilla `phases/hh-09-ch17x.md`.

## Step evidence

- recruit-canas: placement list (Hector Hard, 0x9018F04) has **8 tiles** in the east (x 19–22, y 7–10) (vanilla deployed 6; P02 p.4 raised Hard slots). Village (17,6) → Canas Shaman L8 Flux/Secret Book/Vulnerary (ROM group 0x8CCBF20). Lyn loaded separately in the opening (forced).
- villages: (3,1) Lancereaver, (8,5) Sleep, **(12,4) Torch staff** (vanilla Short Bow; settles chapters.md), (15,9) Devil Axe, (17,6) Canas (ROM `ITGV`). Vendor (4,4). Crew wake zone: misc area trigger (0,5)–(14,14) → `CHAI_POS` on the crew (ROM); (8,5) lies inside it.
- clear: initial group 0x8CCBDC0: Fargus Berserker L18 Silver Axe (2,8); Dart Pirate L8 (3,9); L17 Pirates Killer Axe (9,8), Devil Axe (9,7), Hammer (8,7); Archer L17 Killer Bow (8,8); Mage L15 Elfire (9,6); Shaman L17 Nosferatu (9,9); L12 Pirates Swordslayer (11,13), Halberd (12,14), Swordreaver (10,14, droppable); weak Pirates elsewhere. L12s have attack-in-range AI from the start. Damian squad (Paladin L5 Steel Sword/Steel Lance, Cavalier, Troubadour Heal, Nomad) loads turn 2 enemy phase at (2,14) and moves to (7–9,13–14) (ROM): doc "moves at once in Hector mode".
- talk-to-fargus: goal type 4 (talk), any unit → Fargus (ROM character list `NONE → FARGUS`); doc "Objective: talk to Fargus". Fighting Fargus = Game Over and Dart needed later: vanilla.
- Dropped vanilla's Fargus-defeat achievement step (no achievement set).

## Gaps

- Whether the NPC-phase script (flag 0x10, ASM 0x0807D211) also ends the map when the crew is gone: not traced; the guide ends it by talking.
- Halberd/Swordslayer effectiveness lists not read (vanilla: mounted / swords).
