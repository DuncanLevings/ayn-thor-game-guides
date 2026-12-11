# Phase notes: eh-13-ch29-ch29x

Research pass 2026-12-11 (local only). Sources: S001 raw-Sands_of_Time.wiki (Eliwood Hard tab: chapter data, enemy list, Eliwood's-tale reinforcements, boss tab "Normal/Eliwood Hard", item and shop data, Strategy), raw-Battle_Preparations.wiki (Eliwood's-tale tab), raw-Rankings.wiki via eh-run-wide.md; S014 decompilation `src/events/ch2A.c` (29E) and `ch2B.c` (29x). **Reuse:** e1-13 notes (layout, Warp method, shop stock, 29x shops and arena), hh-27/hh-28 notes (Hard play of the same maps). Run context: eh-run-wide.md (Lloyd, Jerme, Harken; Vaida killed in 24E with FE7 Plus, recruited in 27E without).

## Chapter 29E: Sands of Time (Eliwood Hard)

### Setup
- Win: hold the throne for 11 turns. Loss: Eliwood, Hector or Lyn dies, or an enemy seizes the throne (S001 chapter data).
- **Deploy 3–15** (Normal 3–18). Forced Eliwood, Hector, Lyn; **Nils can't deploy** (S001 tab 2, character data).
- **35 enemies at start + 40 reinforcements** (Normal 28 + 25) (S001 tab 2).
- 7 green Ostian Knights (Lv 10, Steel Lance): two near the walled-off group, three south-east of the throne and two by the west wall of the throne room (S014 `Units_08CDD2DC`). The middle one of the three south-east of the throne attacks (S001 NPC data).

### Which decomp groups are Eliwood Hard
- ch2A.c header lists `Units_Ch2A_Initial / InitialHard / InitialHector / InitialHectorHard` and `Player / PlayerHard`. `InitialHard` has 35 units including three Sleep/Silence/Berserk Druids and a second Sleep Druid, which matches S001's Eliwood Hard tab (35 at start, "EHM throws in an extra Sleep caster", S001 Strategy). `PlayerHard` has 15 slots (S001: 3–15).
- TURN events carry a mode value 1–5. Mode 1 = Eliwood Normal (thieves turns 3–5, Snipers turn 5, Druid turn 7: S001's Normal list); mode 2 = Hector Normal (Generals and Knights, wyverns); mode 4 = Hector Hard (Druid + Sniper from the north-east stairs, Generals from the east: hh-27 notes); **mode 3 = Eliwood Hard** (Shaman + Archer from the north-east stairs turns 2–8, Snipers 4–5, S001's "Hard Mode only" Eliwood lines); **mode 5 = Hard in either tale** (thieves from turn 2, Druid from turn 6, which S001 lists for both tales on Hard). Eliwood Hard = mode 3 + mode 5.

### Map by landmarks (S014 positions converted)
- Throne at the top left of the throne room; the deployment slots surround it (S014 `PlayerHard`).
- **Four walled-off slots** sit together in the **middle of the map, east side**, about halfway down (S014: the 6th, 7th, 9th and 12th slots of `PlayerHard`; S001 Strategy "4-man island").
- **Chest room on the west side**, a little south of the throne room: **Dragonshield** (left) and **White Gem** (right); its door is on the south side (S014 CHES/DOOR; S001 item data).
- Lone chest in the **south-west**: **Body Ring** (S014; S001).
- **Secret shop**: 2×2 plains outside the castle wall at the bottom left, south-east of the Body Ring chest; Warp only (S014 SHOP at the bottom edge, code 0x15 = secret shop; S001 shop data). Stock 10,000 G each: Hero Crest, Knight Crest, Elysian Whip, Orion's Bolt, Guiding Ring (S001).
- Doors also in the south-east (S014).

### Start enemies, Eliwood Hard (S001 tab 2; S014 `InitialHard`)
- **Denning** (boss), far south, with a **Sleep Druid** (Lv 5, Nosferatu) right beside him.
- **16 Archers** Lv 15, Poison Bow (Str 8–10): a row of them just south of the throne room, the rest spread south. Head for the throne.
- Snipers: Lv 3 Longbow (**Longbow drop**, south-centre), Lv 3 Poison Bow + **Antitoxin** (steal; west), Lv 3 Longbow, Lv 5 Silver Bow, two Lv 3 Steel Bow (north-west).
- Shamans Lv 15: three Flux, two Nosferatu (the western one attacks in range), one **Luna** (attacks in range; west).
- **Swordmaster Lv 8, Killing Edge** (Spd 15–20), **south-centre**, attacks in range (S014: same spot as Eliwood Normal; the west-lane Killing Edge Swordmaster is Hector's tale). e1-13 placed it on the west lane from S001 Strategy, which describes Hector mode; minor, e1 text left alone (report).
- **Swordmaster Lv 8, Wo Dao**, just east of the chest room, attacks in range (S014 Shamshir = Wo Dao; S001).
- Druids: Lv 15 **Silence** + Nosferatu + **Restore (drop)**, east edge; Lv 15 **Berserk**, east, level with the top of the map's middle; Lv 15 **Sleep**, **west edge beside the chest room**; Lv 5 **Sleep** beside Denning. All attack in range (S001; S014).
- Druid Lv 15: Mag 21–27 + Nosferatu (Mt 10) ≈ 31–37 magic attack (S001 stats; Nosferatu Mt from S003 inventory via e1 notes).

### Reinforcements, Eliwood Hard (S001 Eliwood list, "Hard" lines; S014 modes 3 and 5)
- Turns 2–5: a **Thief** (Poison Sword, Lockpick) from the south stairs each turn: 4 in all. Opens doors and chests, then escapes south.
- Turns 2–8: a **Shaman** (Flux) from the left north-east stairs and an **Archer** (Poison Bow) from the right north-east stairs, each turn. Both stairs are on the throne room's top row, east of the throne.
- Turns 3, 5, 10, 11: 2 **Cavaliers** (Poison Lance), south stairs.
- Turns 4–5: 2 **Snipers** (Poison Bow), south stairs.
- Turn 6: 2 **Knights** (Poison Lance), east edge.
- Turns 6–9: 2 **Myrmidons** (Poison Sword), south stairs.
- Turns 6–7: a **Druid** with **Luna + Eclipse**, east edge.
- Count: 4 + 14 + 8 + 4 + 2 + 8 + 2 = 42 by the turn list; S001 says +40 and lists Shaman/Archer ×6. Turn list from S014 used; difference immaterial.
- **All reinforcements stop when Denning dies** (S001).

### Boss: Denning (S001 boss tab "Normal/Eliwood Hard")
- Sniper Lv 19, HP 51, Str 18, Skl 18, Spd 18, Lck 0, Def 14, Res 22, Mov 6. Silver Bow (Mt 13 → 31 attack) and Longbow (Mt 5 → 23, range 3–10). Moves to attack units in range (S001; S014 AI 3). Can't hit adjacent units (bows).
- FE7 Plus JP: Str 19, Skl 20, Spd 21, Def 15, Res 23 (S001 "Japanese version"). Spd 21 doubles AS ≤ 16.
- Doubles units with attack speed 13 or less (vanilla).

### Strategy (S001 Strategy; hh-27)
- Three or more Restore users; a poisoned unit isn't targeted by status staves; the walled-off four do most killing; a 3-wide line behind the green knights in the throne room; Barrier or Pure Water for Shamans.
- Warp: Pent (A staff) casts, range Mag/2, warped unit then acts (e1-13). Warp staff from the 27E south-west village (eh-12 step `warp-staff-village`).

### Rank (eh-run-wide)
- Eliwood Hard 29: 5★ 11 turns / 4★ 11, EXP 2,050, assets 36,000. A defend map counts 12 (SYS-09): one over; earlier bank covers it. Running 5★ turn total after 29: 312.

## Chapter 29xE: Battle Preparations (Eliwood's tale, either difficulty)
- Win: get supplies within 5 turns (ends at the start of turn 6: S014 TURN 6 → ending). Loss: Eliwood, Hector or Lyn dies. Deploy 1–10; Eliwood forced; Nils barred. No enemies (S001; S014).
- **30,000 G** at the start (S014 `MONE(1, 0x7530)`; S001).
- Shops as e1-13 notes (four armouries, two vendors; S014 SHOP list: four 0x13 armouries, two 0x14 vendors). Arena on the map (S001 Arena list; e1-13).
- No Eliwood-tale recruit (Karla is Hector-only, S001).
- Rank: 5 turns at both star levels, 0 EXP, 24,800 assets (eh-run-wide); may count 6 (open, eh-run-wide). Arena bouts here cost no turns; they add gold (funds), EXP and battles (combat) (handbook 10/12; e1-run-wide).

## Supports (eh-run-wide)
- Kent's five C supports: Sain, Lyn, Fiora, Wallace, Heath. One rank per pair per map; 29E and 29x are the last two maps before Kent's page is viewed (29x has no enemies).
- Lyn–Hector A dropped (eh-run-wide).

## Open questions
- None new. Carried: 29x tactics count 5 or 6 (eh-run-wide); whether "enter secret shop 5" needs a purchase (e1-13: the step buys one item anyway).
