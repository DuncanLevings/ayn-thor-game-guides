# Phase notes: eh-08-ch22-ch22x

Research pass 2026-12-11 (local only). Sources: S001 Living Legend, Genesis (tab "Eliwood Hard"; chapter data, item data, reinforcements, NPC data, boss tab "Normal/Eliwood Hard"); decomp `src/events/ch1D.c` (22E: TURN, CHAR, AREA = hidden items) and `ch1E.c` (22xE: `Units_Ch1E_InitialHard`, DOOR, CHES, TURN). **Reuse:** `e1-08-ch22-ch22x.md` notes + phase (desert, sand movement, Pent, Hawkeye talk, Genesis gate, six desert item landmarks, Kishuna choice, chests, Afa's Drops), `hh-17-ch23.md`/`hh-18-ch23x.md` notes (Hard strategy, split start). TURN mode reading: see eh-07 notes (3 = Eliwood Hard, 5 = Hard either tale). Run context: eh-run-wide.md.

## Chapter 22 — Living Legend (Eliwood Hard)

- Objective: rout the enemy and protect Pent. Loss: a lord or **Pent** dies. **Deploy 1–8 (+ Hawkeye)**; only Eliwood forced. 27 enemies + 17 reinforcements (S001 tab 2).
- **No fog on Eliwood Hard** (S001 strategy: fog is a Hector Hard feature; tab 2 map has none noted).
- Bosses (boss tab Normal/Eliwood Hard + tab 2):
  - **Paul**: Warrior Lv 8, HP 47, Str 19, Skl 12, Spd 12, Lck 2, Def 11, Res 9; **Killer Axe + White Gem (steal, Eliwood Hard only)**. Tab 2 gives him **no "moves to attack" note** (tab 1 Normal does): on Eliwood Hard he may hold position. Decomp initial units for 1D aren't in the event file (only extern), so unconfirmed; the plan checks his reach with A either way.
  - **Jasmine**: Warrior Lv 9, HP 46, Str 17, Skl 14, Spd 14, Lck 6, Def 8, Res 11; Steel Axe, Hand Axe; moves to attack units in range. No Guiding Ring on Hard.
  - A support with each other (bonuses within 3 tiles).
- **Guiding Ring: steal from the enemy Monk** (S001 item data: "enemy Monk (Eliwood Hard Mode)"). One Monk (Shine, Spd 4–5).
- Enemies EH (tab 2): Brigand Hammer (attacks in range); Archers ×4 Steel Bow; Shaman with **Luna (drop; Normal and Eliwood Hard)**; **Mages ×9** Thunder; Nomad Steel Bow; Cavalier Steel Sword; Knights ×2; Monk Shine (+ Guiding Ring); **Wyvern Riders ×5** Steel Lance.
- Reinforcements EH (S001 + decomp mode 5): turns 2–3 Wyvern Rider (Steel Lance) south-west corner + Wyvern Rider (Iron Lance) north-west edge; turns 4–5 the same pair again; turns 4–6 a Mage from the fort; turns 6–8 two Shamans (Flux) from the west.
- **Hawkeye**: green, turn 2, south-east corner, walks toward the main lord (S001 NPC; decomp TURN mode 3 loads the same event as Normal). Talk: **Eliwood** (decomp CHAR, Eliwood-mode flag). Berserker Lv 4, HP 50, Killer Axe.
- **Pent**: green Sage Lv 6 (Elfire, Thunder, Elixir), attacks in range; his kills are lost EXP; rescue him with a flier (S001; S005 Update-31: in Eliwood's tale a flier plus Ninian reach him on turn 1).
- **Hidden items** (decomp AREA events 9–14, six patches): north-west by the west edge (two patches), middle-west bones (two patches), south-centre-west, bottom edge near the east end. Matches e1-08's landmark list (from S003 Hidden Treasure map). Contents (S001): Hero Crest, Light Brand, Filla's Might, Eclipse, Ocean Seal, Body Ring.
- **Genesis gate**: Hawkeye joined by Talk and alive + party EXP ≥ 700 on this map (S001; e1-08). Route target 750.
- Rank (eh-run-wide): 5★ 9 turns (running 156), 1,200 EXP, 88,800 assets. Digging + 750 EXP can't fit 9 turns (e1-08, S005); 22x's 25-turn target banks the difference.
- FE7 Plus (before Ch23): triple effectiveness: four Archers and the Nomad vs fliers (the Pent carrier); our bows vs the Wyvern Riders.

## Chapter 22x — Genesis (Eliwood Hard)

- Objective: rout. Loss: a lord dies. **Deploy 2–8**; Eliwood and Hawkeye forced. 19 enemies + 4 (the one-time choice) (S001 tab 2). Map 21×20.
- **Kishuna** (Magic Seal Lv 10, HP 53–55, Spd 25, Def 13–15): **does not move** on Eliwood Hard; leaves if attacked or if his door is opened (S001 tab 2; decomp at (10,10), centre). Turn-5 retreat and turn 6–10 reinforcements are **mode 4 = Hector Hard only** (decomp `TURN(9, …, 5, 0, …, 4)`), so on Eliwood Hard there's no clock.
- His door: decomp `DOOR(0xA, …, 10, 12)` = just south of him. Open it (Door Key or Lockpick) → Archer, Mercenary, Knight, Fighter Lv 12 appear and drop **Silver Bow, Silver Sword, Silver Lance, Silver Axe** (S001: Normal and Eliwood Hard). Attack him instead → Mage, Shaman, Monk, Troubadour (Elfire, Nosferatu, Shine, Recover drops). One set per play.
- Enemies EH (decomp InitialHard + S001 tab 2):
  - Around Kishuna (leave with him): Sniper Silver Bow (10,9), Hero Silver Axe + Hand Axe (9,10), General Spear (11,10), Swordmaster **Light Brand** (10,11).
  - **Sage Elfire + Bolting** at (6,6): north-west quarter. Only one Bolting user on Eliwood Hard (Hector Hard has two plus four status-staff users; none here).
  - Sage Elfire (6,18) south-west; Bishops Shine (18,14) and Shine + Door Key drop (2,2, north-west corner).
  - Druids: Luna (2,14), Luna (6,2) and Luna (2,6) (the northern two move to attack in range), Nosferatu + Door Key drop (14,6), just south of the start.
  - Generals Silver Lance: + Door Key drop (10,6); (2,10); (18,10); (10,18); + Door Key **steal** (14,18) (S001 item data: steal on Eliwood Hard).
  - Sniper Silver Bow (10,14), standing on the south-middle chest, moves to attack in range.
- Chests (decomp CHES): Silver Blade (2,18) south-west; Secret Book (10,14) south-middle (under the Sniper); Berserk staff (18,18) south-east. Doors (decomp): (6,4), (2,12), (2,16), (18,8), (18,12) and Kishuna's (10,12).
- Player start: north-east (decomp PlayerHard slots x 13–19, y 1–3). A wall rises at the start and can split the army (S001 plot; hh-18 notes for Hector Hard: formation decides the groups).
- Afa's Drops at the end if the tactician is present (S001 item data "if Mark is present"; created in eh-01).
- Rank: 5★ 25 turns (running 181), 650 EXP, 15,200 assets.
- FE7 Plus: triple effectiveness: the Snipers' Silver Bows vs fliers.

## Lords' level total

- Must be ≤ 49 when Chapter 23 loads (eh-run-wide; e1-09 notes: read time unconfirmed, safe rule = after the last level-up in 22x). The 22x save prompt is the last moment to fix it: Restart Chapter on 22x replays it from the 22 save.

## Coverage

- `recruit-hawkeye` + `desert-protector`, `dead-and-buried`, `darkness-consumes-thee`: all also earned by hh (both setups) → plain skip lines.

## Open questions

- Paul's Eliwood Hard AI (S001 tab 2 omits "moves to attack"; decomp initial units not in the event file). Plan works either way (check reach with A, bait or approach). Not a verify: no fact the step asserts depends on it.
- Which units the Genesis wall separates on Eliwood Hard (formation-dependent; S005 covers Hector Hard only). The plan tells the player to check the formation and keep a Vulnerary on everyone.
