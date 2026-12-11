# Phase notes: l1-03-ch6-ch7-ch7x

Research pass 2026-12-11. Sources: `../chapters.md`, `../source-notes/doc-lyn.md` (pp.77–85), `../source-notes/rom-enemies.md` (unit positions via `tools/rom-enemies.cjs --json`, this pass), ROM event reads (chapters 0x06–0x08), map images `p78-1`, `p81-1`, `p84-1`; vanilla `phase-notes/l1-03`, `l2-03`.

## Step evidence

- Chapter 6: switches at (8,1) top-left room, (16,7) east side, (12,1) top centre where Bool stands; the (12,1) area event runs the ending (ROM). Chests (12,6) middle, (16,1) top-right (ROM); Angelic Robe and Armorslayer (P02 p.79). Door Key village (7,8) centre of town; Matthew's house (4,2) north (ROM). Knights at (16,4) and (16,10) drop Door Keys; Soldier at (16,1) drops the Chest Key (ROM). Hard turn-4 Mercenaries at (16–17,13), south-east (ROM, P02 p.78). Bool Knight, Javelin (ROM). Rath 5,000 G (`MONE 5000`, ROM); Rath's Iron Bow (P03).
- Chapter 7: Heintz (7,10) lower left; Nils (1,4), Lucius Lv5 (4,1) near the start (ROM, P03). Wind Edge village (17,2) north-east, Pure Water village (1,10) west edge (ROM `ITGV`); vendor (7,2) adds Lightning (P02 p.81). Southern Brigand raids the north village (P02 p.81). 7x unlock: 15 turns (P02 p.81, p.84). Turn-1 Lucius flight: vanilla S001 route; P02 p.81 says the village was moved because of that route, so it still works. Ninian copies Nils (P02 pp.9, 28).
- Chapter 7x: Hammer chest (3,8) west room with the Archer at (3,7) and a cracked wall to the south (ROM, `p84-1`); thief heads for the chest (P02 p.84). Beyard Soldier, Steel Lance + Javelin, at (2,0) (ROM). Reinforcements turn 3 Soldier, turn 4 Mage + Shaman (ROM). Mage carries the Door Key, Thief the Lockpick (ROM). Coverage `chapter-lyn-7x` on the clear step.

## Changes from the stub

- Wind Edge added to the Pure Water step (one step, two villages, `villages`). Only the Wind Edge is at risk (P02 p.81).

## Gaps

- Wind Edge weapon rank vs Lyn's rank: not read; step tells the player to check if it's greyed out.
- Which 7x enemies carry Vulneraries beyond the Archer, Cavalier, one Mercenary and the Soldier drop (ROM lists them): step says "any enemy whose items show one".
