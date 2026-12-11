# Phase notes: eh-04-ch16-ch16x

Research pass 2026-12-11 (sources used): S001 Whereabouts Unknown and The Port of Badon (Eliwood Hard tabs via `s001tab.js`: chapter data, enemy lists, reinforcement lists, item data, boss tabs); decomp `src/events/ch14.c` (16E) and `ch15.c` (16xE), cached in the session scratchpad; S003 inventory pages (weapon stats); existing notes e1-04 (layout, soldiers, villages, the settled "What Mooncalves!" method), hh-08 and hh-09 (Hard strategy on the shared maps, suspend behaviour), eh-run-wide. Local sources plus the decompilation only.

Run context: Run 4, Eliwood's tale, Hard. Branch plan: Jerme (physical four Guy, Dorcas, Bartre, Raven out-earn Erk, Serra, Priscilla, Lucius), Lloyd (lords' total level ≤ 49 until 23E loads). Raven joins here and counts on the physical side from now on; Lucius counts on the magic side. Canas counts for neither.

## How the decomp modes were read

- ch14.c TURN list uses mode values 1–5. Mode 1 events (turns 8–10 cavaliers, 9–12 shaman) match S001's Eliwood Normal list; mode 2 (thief turn 6, turn 3 Raven event) matches Hector Normal; mode 4 (thieves turns 4 and 5) matches Hector Hard; mode 3 (cavaliers turns 7–11) and mode 5 (archer turns 8–12) together match S001's Eliwood Hard list. So **mode 3 = Eliwood Hard, mode 5 = Hard in both tales**. The turn-3 "Raven moves unprovoked" event exists only in modes 2 and 4 (Hector's tale).
- Unit groups: `Units_Ch14_InitialHard` matches S001's Eliwood Hard tab (Bernard Steel Lance + Hand Axe; Archer L8 Steel Bow + Door Key; Archer L3 and L6 with Door Keys; no Chest Key carrier).

## Chapter 16E (Eliwood Hard)

- Objective seize the throne; loss Eliwood, Hector or Lyn dies. **Deploy 1–10** (+Raven, Lucius). **28 enemies + 15 reinforcements** (S001 EH chapter data). Only Eliwood is forced (S001 note).
- Layout (decomp ch14.c, converted; map 17 wide, 28 tall):
  - Start: the **south end**, centre to east (decomp `Units_Ch14_PlayerHard`). Merlinus, when deployed, appears at the **east end** of the start rows (`Units_08CCB740`).
  - **South treasure room**: far west, a little north of the start; door on its south side; left chest **Unlock**, right chest **Hero Crest** (CHES/DOOR).
  - **North treasure room**: top-left corner; door below it; left **Knight Crest**, right **Silver Sword**.
  - **Cell**: east edge, about a third of the way down from the top; Raven, Lucius and three soldiers; door on its west side opens at the start of turn 7 (TURN 7 blue event, all modes; S001).
  - **Bernard** on the throne in the **top-right**.
  - The reinforcement **stairs** sit on the west side, about level with the cell (Units_08CCB4C0 spawn).
- Enemies EH (S001 + decomp): Bernard; Archers ×17 (Lv 3–8; one Steel Bow, one Short Bow, rest Iron Bows); Knights ×7 (Lv 3–5; Iron Lance, Steel Lance, three Javelins); Shaman Lv 2 (Flux, south-west); Fighter Lv 4 (**Hammer, drops**) in the **north-west**, beside the north treasure room; Raven.
- Keys EH (S001 item data; decomp): Door Key **dropped** by the Archer Lv 8 (Steel Bow) on the **west side, middle**; Door Keys **stealable** from the Archer Lv 3 beside the south room door and the Archer Lv 6 in the north-west corner. **No Chest Key and no Knight key on Hard.** Matthew's Lockpick opens all four chests and both treasure-room doors.
- No enemy Thieves in Eliwood's tale (S001 reinforcements: thieves are Hector's tale only), so the chests can't be stolen: not missable here, unlike hh-08.
- Reinforcements EH (S001; decomp modes 3 and 5):
  - **Turns 7–11**: a Cavalier Lv 5 (Iron Sword, Vulnerary to steal) and a Cavalier Lv 5 (Iron Lance) from the **south-west corner**, at the west end of the start rows.
  - **Turns 8–12**: an Archer Lv 8 (Iron Bow) from the west-side stairs each turn; they move at once, even through terrain.
- **Raven** EH (S001): Mercenary Lv 5, 25 HP, Str 8, Skl 11, Spd 13, Def 5, Steel Sword. Leaves the cell on the turn-1 enemy phase; attacks units in range. S001 EH table says he doesn't attack Priscilla or Lucius; S001 strategy says he will kill Priscilla (conflict carried from e1-04). Route: never leave Priscilla in his reach. Recruit: Priscilla talks (decomp CHAR Priscilla→Raven).
- **Lucius**: green Monk Lv 3 in the cell, items arrive when the door opens (S001); Raven talks to him (decomp CHAR Raven→Lucius). Lyn can also talk to Lucius (decomp CHAR 9, Lyn↔Lucius: a conversation; S003 recruitment names Raven as the recruiter, so the route uses Raven).
- **Caelin soldiers**: Lv 6, 6, 7; items on door opening; charge from the turn after (turn 8) (S001; e1-04). Reward 1/2/3 alive: Mine / Light Rune / Red Gem. One alive opens 16x. Lyn, Kent, Sain, Wil and Florina each have talk events with the soldiers (decomp CHAR 0x13–0x17): flavour, not needed.
- **Bernard** EH (S001 boss tab "Normal/Eliwood Hard"; decomp): General Lv 1, 29 HP, Str 14, Skl 9, Spd 3, Lck 2, Def 13, Res 10, **Steel Lance + Hand Axe** (Hard adds the Hand Axe, so he answers at 1–2 tiles). Throne +2 Def, +5 Res, heals 10% (handbook 13).
  - Calc (S003 weapon stats): Hammer Mt 10, doubled vs armour → 20. Bartre/Dorcas (Str ~11–13) do **16–18** a hit through Def 15 → two hits. Bernard's Steel Lance (Mt 10) does 24 − Def (~18 to Bartre); Hand Axe (Mt 7) 21 − Def at two tiles. He can't double (Spd 3).
  - Rapier (Mt 7 ×2 = 14) + Eliwood Str ~8 − 15 = about 7: chip only; lords don't take the kill anyway.
- Rankings EH 5★: 18 turns / 1,100 EXP / 25,200 assets (eh-run-wide). Running 5★ turn total 70.
- Achievements: `crossed-paths-with-eliwood` on the clear (eh-run-wide: moved here 2026-12-11; e1-only, so a `!mod` skip line). `everybody-loves-raven`, recruits: always tagged.

## Chapter 16xE (Eliwood Hard)

- **Deploy 1–6** (+Canas). **21 enemies + 4 reinforcements** (S001 EH). Objective/loss as Normal: talk to Fargus (or end an enemy phase on the tile right of him); loss if a lord dies or Fargus is fought.
- Mode reading in ch15.c: `LOU1_IF_MODE(2, …)` loads Eliwood-tale units and `(3, …)` Hector-tale ones (2 = Eliwood's tale, 3 = Hector's tale in this macro). `Units_Ch15_InitialHard` (Archer Lv 17 Killer Bow, Killer Axe Pirate Lv 12, Hammer Lv 13, Fargus auto-levelled) matches S001's Eliwood Hard tab; the group labelled `InitialHector` holds the Lv 17 Swordslayer/Halberd crew of Hector Hard.
- Layout (decomp; map 23 wide, 15 tall): start on the **east side** (`Units_Ch15_PlayerHard`). Villages: **Canas** right beside the start, a few tiles **west** of it (VILL at 17,6); **Devil Axe** in the middle, just south of the inn row (15,9); **Short Bow** in the north-middle (12,4); **Sleep** staff further west (8,5), **inside** the trigger zone; **Lancereaver** in the north-west (3,1). Shop in the west (4,4). **Fargus** and **Dart** stand in the **west** (2,8 / 3,9), inside the zone.
- Trigger zone (decomp AREA 0,5 to 14,14; S001 "columns 1–15, rows 6–15"): everything west of the middle and south of the top rows. Visiting the Sleep village enters it.
- Enemies EH (S001; decomp): Pirate Lv 12 **Killer Axe** + Vulnerary; Lv 10 **Silver Axe** + Vulnerary; Lv 13 **Hammer**; **Archer Lv 17 Killer Bow** (27–31 HP, Str 8–11, Skl 8–11); **Mage Lv 15 Elfire** + Vulnerary; **Shaman Lv 14 Flux**; two Pirates Lv 12 **Silver Axe** in the **south-middle** that attack in range without the trigger; Pirates Lv 4–5 ×12 (Iron/Hand Axe), several along the **north edge** (12,0; 15,1; 18,0 Hand Axe; 9,2; 6,2) and one by the north-east (22,3).
  - Elite numbers (S003 weapons): Killer Axe Mt 11 crit 30 → about 19–22 − Def, crit ≈ 33% − Lck; Silver Axe Mt 15 → 23–26 − Def; Killer Bow Mt 9 crit 30 → 17–20 − Def; Elfire Mt 10 → about 17–20 − Res.
- Reinforcements: turn-2 enemy phase, **Damian** (Paladin Lv 5, 34 HP, Str 12, Skl 7, Spd 5, Def 14, Res 13, **Killing Edge**), Cavalier Lv 10 Steel Lance, Cavalier Lv 10 Steel Sword, Troubadour Lv 5 Heal, from the **south-west** (decomp `Units_08CCBF40`: spawn 2,14, move to the south-middle-west). They wait for the trigger (S001 EH).
- **Fargus EH** (S001 boss tab "Eliwood Hard"; decomp autolevel flag set only in the Eliwood Hard group): Berserker Lv 18, **HP 81–90, Str 30, Skl 25–29, Spd 21–25, Lck 15, Def 20–23, Res 20–21**, Killer Axe. Doesn't act; Game Over if fought or defeated.
- Dart EH: Pirate Lv 8, 38 HP; never attack him (needed in 18E).

### "What Mooncalves!" on Eliwood Hard

- Method settled in e1-04 (V26 owner paste: a literal kill, chip from 2 tiles over many turns; Game Over follows) and hh-09 (decomp `src_playerphase.c`: the suspend save is rewritten after every action, so the attempt is undone only by **Restart Chapter**).
- EH numbers (calc): Marcus (Str ~15–17 at this point) + Javelin Mt 6 + 1 (lance beats axe) = 22–24 vs Def 20–23 → **0–4 a hit**; with the Energy Ring (+2 Str) about 2–6. Hit about 45–55% (Fargus avoid = Spd×2 + Lck ≈ 57–65). HP 81–90 → roughly 20–45 hits, so 40–90 throws (one a turn; each Javelin has 20 uses). Magic: Res 20–21 beats every tome here. Nobody else does damage from two tiles.
- The forecast decides: if Marcus's forecast with the Energy Ring shows 0, the attempt can't work on this file. Both setups already earned the achievement in an earlier run (hh, Run 3, eh-run-wide), so the step leads with the plain skip line and the attempt is only for a player who wants it.

## Open questions

- Whether Raven attacks Priscilla (S001 contradiction, carried). The route keeps her out of his reach.
- Fargus's exact Def on this file (random 20–23): checked in-game with R; decides whether the throwaway attempt is possible.
