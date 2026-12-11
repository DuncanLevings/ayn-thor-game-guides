# Phase notes: hh-04-ch13x

Research pass 2026-12-11. Sources: `../chapters.md` (13xH), `../source-notes/doc-hector.md` (pp.253–256), `../source-notes/rom-enemies.md` (0x10), ROM events, unit groups and effectiveness lists (this pass); vanilla `phases/hh-04-ch13x.md`.

## Step evidence

- gold-village: village (14,3) north-east → `MONE 5000` (ROM; LG-07 gold gifts). Brigands L3 at (9,3) and (7,2) north of the ring; Hand Axe Brigand (15,9) east (ROM group 0x8CC8F34).
- clear: goal type 2 (survive), protect unit (ROM chapter struct). Hector Hard army = 0x8CC8E04 (13) + 0x8CC8F34 (8) = 21 (matches rom-enemies). Near the ring: Mercenary (7,6), Archer (6,8) Vulnerary, Myrmidon (8,7). West: Mage Fire (2,9), Myrmidon (0,10) Vulnerary, Brigands (2,10), (1,13), (4,14), Archer (1,11), Nomad (0,4). South-east: Brigands (16,11), (15,12) Vulnerary, (16,14), (13,14). NW: Puzon (1,3), Steel Axe Brigands (2,1), (2,2), Brigand (1,1).
  - **Puzon: Mercenary L10, Armorslayer only (droppable); vanilla Steel Sword + Vulnerary.** Armorslayer effective vs Knight/General (ROM effectiveness list) → Oswin must avoid him; vanilla's "Oswin attacks first" dropped. Range-only kill plan (Armorslayer 1 range; ROM item 0x0E rng 0x11).
  - Reinforcements (ROM turn list, modeSel 4/5): Myrmidon + Nomad at (1,2)/(0,1) on turn 1 EP, 2, 5, 6 EP; Brigand + Nomad at (16,12)/(16,13) on turn 3 and 4 EP; **Mercenary + Fire Mage at (1,2)/(0,1) turn 4** (vanilla note put the Mage north-east). Turn entries are flag-2-gated (rom-events method), so Puzon's death stops them.
- protect-merlinus: Merlinus green Civilian at (7,10); joins turn 8 as Transporter L7 (ROM `LOU1 MERLINUS/b7` on the turn-8 script; P02 "starts at a higher level"). Vanilla's Merlinus-every-map rule dropped (achievement-only). `chapter-hector-13x` collected here.

## Gaps

- Merlinus's HP as a civilian (Legacy) not read; text says any hit can kill him (vanilla 13 HP).
- Map tiles (logs, forest) not read.
