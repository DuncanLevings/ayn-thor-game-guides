# Phase notes: eh-13-ch19xx

Research pass 2026-12-11. Sources: `../chapters.md`, `../to-confirm.md` (fog item), `../source-notes/rom-enemies.md` (0x19, "Eliwood Hard: same as clean": the clean ROM's never-used Eliwood army), `../source-notes/rom-events.md` §1, §4; ROM event read (`rom-events.cjs ... 19`) and `bt-groups.json` (EH); vanilla `phases/hh-13-ch19xx.md`, Legacy `phases/hh-14-ch19xx.md` for layout. Chapter 0x19.

## Step evidence

- Goal: seize (goalType 0) the throne (16,1). Turn list: only the turn-1 load, **no reinforcements**.
- Chests: (20,15) Dragonshield, (19,15) Eclipse (door (19,12)); (3,0) Talisman (door (3,2)). Other doors (10,2), (3,9), (4,9).
- Eliwood Hard army (group 0x08CCE5E0, 22): Teodor Druid L6 promoted (16,1) Eclipse + Nosferatu; Wyvern Riders L9 (15,2) Steel Lance, (17,2) Javelin; Snipers L2 promoted Steel Bow (8,16), (11,16), (13,16); Archers Longbow (15,16), Killer Bow (14,7), Steel Bow (18,8); Knights Poison Lance (12,14), Steel Lance (13,6), **Horseslayer** (12,11), Silver Lance (11,11), Javelin (6,7); Generals L2 promoted Killer Lance (4,7), Poison Lance (9,6); Sage L2 promoted Bolting (10,4); Mages Thunder (14,11), (12,4), Fire (8,12); Thieves (18,6) Iron Sword + Lockpick, (10,0) Iron Sword (escape AI). All but the Thieves have the stationary AI. HMB +7. No Troubadours, Sleep or Silence, unlike Hector Hard.
- Horseslayer Mt 11 (rom-data), effective ×3.
- Fog: table 4, opening `VCWF 2` → open item "Fog in Dread Isle and 19xx" attached to `eh-13-ch19xx-prepare-a-glimpse-in-time` as `verify`.
- Coverage: `chapter-eliwood-19xx` on the clear step.

## Gaps

- Fog vision (verify).
- Whether the generic Sage has the Anima rank for Bolting (rank A in BT): not read; the step tells the player to treat his reach as 3–10 if the danger zone shows it.
- Ballista positions (vanilla mentions an eastern ballista): map objects not read; the step keeps fliers out instead.
- Teodor's stats not computed; forecast-based plan.
