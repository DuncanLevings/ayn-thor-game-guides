# Phase notes: hh-14-ch19xx

Research pass 2026-12-11. Sources: `../chapters.md` (19xxH), `../source-notes/doc-hector.md` (pp.292–295), `../source-notes/rom-events.md` §2, ROM events, unit groups and item table (chapter 0x19, this pass); vanilla `phases/hh-13-ch19xx.md`.

## Step evidence

- prepare: Hector Hard init 0x8CCE8D0, player 0x902CF18 (10 tiles, west (1–3, 11–16)). Seize tile (16,1) = Teodor's throne. Turn list has only the turn-1 load: **no reinforcements**. Fog: doc (3-tile vision), as vanilla.
- chests (ROM): (20,15) Dragonshield, (19,15) Eclipse (door (19,12)); (3,0) Talisman (door (3,2)). Other doors (10,2), (3,9), (4,9). Thieves: L5 Iron Sword/**Venin Edge**/Lockpick (18,6), L10 Chest Key (9,14), L15 Door Key (5,7), two L10 Iron Sword fleeing (10,0), (6,11).
- clear: **Legacy rewrote the enemy list vs vanilla**: Teodor Druid L5 **Fenrir** (Mt 16, range 1–2, Wt 13) + Eclipse (range 3–10) (vanilla Eclipse/Nosferatu); Wyvern Rider F L11 Steel Lance ×2 by the throne; General L3; Knights Iron/Steel/Javelin; Troubadours Mend (18,14) and **Physic** (10,4) (no Sleep staff, no Silence); Archers incl. Longbow (13,16), Sniper L1 (11,16); Druid F L1 Flux (12,4); Mages Thunder/Fire. No Horseslayer or Poison Lance Knights.
- Wyvern Riders are fliers, so bows are effective (Legacy ×3, existing rule).
- Vanilla's NulMag achievement dropped.

## Gaps

- Ballista positions (vanilla had an eastern ballista; archers with AI2 0x1C may still use them): map objects not read. Guide warns about Archers generally.
- Teodor's stats not computed; plan relies on the forecast.
