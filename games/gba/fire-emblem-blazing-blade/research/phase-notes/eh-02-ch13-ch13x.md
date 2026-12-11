# Phase notes: eh-02-ch13-ch13x

Research pass 2026-12-11 (sources used): S001 In Search of Truth and The Peddler Merlinus (tab "Eliwood Hard", reinforcement lists, item data, NPC data); S003 characters__base-stats; decomp src/events/ch0F.c, ch10.c (mode values worked out in eh-01 notes: TURN mode 1 EN, 2 HN, 3 EH, 4 HH, 5 both Hard; `LOU1_BY_MODE(normal, hard, hector, hector hard)`); existing notes e1-02 (layout), hh-03/hh-04, eh-run-wide. Local sources plus the decompilation only.

## Run context

- Matthew (Thief Lv 2, HP 18, Spd 11, Iron Sword + Lockpick) and Serra (Cleric Lv 1, Heal + Vulnerary) join at the start of Ch13 at default stats (Lyn's tale skipped; S003 base-stats; decomp ch0E.c units).
- Guy now counts for the Jerme side (physical four): he takes kills (opposite of e1). Serra counts for the magic side: heal only when needed (eh-run-wide).
- Hard 5★ (eh-run-wide): Ch13 12 turns / 750 EXP / 3,600 assets (running 28); 13x 7 turns / 700 EXP / 4,800 assets (running 35). 13x always counts 8 (ending script runs at the start of turn 8: decomp ch10.c TURN(Ch10_Ending, 8, blue, 0); SYS-09).

## Chapter 13: In Search of Truth (Eliwood Hard)

- Seize; loss: Eliwood or Hector dies. 18×17. Fixed deployment (no prep). Eliwood Hard: **16 enemies + 10 reinforcements** (S001 chapter data).
- Positions (decomp ch0F.c): party in the **north-east/top-middle** (Eliwood (9,4), others x 11–17, y 2–5). **Boies on the castle gate in the west** (2,10). **North-west village** (1,2): Torch, opens 13x (village script VILL flag 9). **Mine village** (12,9): **south of the start, east of the middle** (S001 "southern village"). Armoury (5,5) and vendor (6,5) north of the middle.
- Enemies, EH (S001 Eliwood Hard tab; decomp Units_08CC8864/88E4 + Hard-only Units_08CC89E4 via LOU1_IF_MODE(2,1)):
  - Boies Knight L13 HP27 Str12 Skl8 Spd4 Lck1 Def13 Res7 Steel Lance; doesn't move; stands on the gate (S001; same stats Normal/EH).
  - Castle group (waits until in range): Archer L3 + Vulnerary (moves if it can attack within two turns), Soldiers L2 ×3, Mercenary L2, Soldier L2 (centre-west).
  - Charges from turn 1 (AI2 0): **Archer L4 Steel Bow** in the south-east (16,14) and **Brigand L1** on the east side (17,10).
  - Guy group, south of the middle: **Guy** (Myrmidon L3, HP21 Str6 Skl11 Spd11 Lck5 Def5, Killing Edge + Vulnerary; attacks in range; EH uses his normal stats — the S003 "Guy HM" row is Hector Hard), Soldier L2 + Vulnerary, Archers L2 ×2.
  - **Hard-only:** Brigand L2 Hand Axe + Vulnerary at the **west edge** (0,9) and another at the **south edge** (6,16), both raiders (AI2 4: raid open villages, attack units in range or once no village is left); Brigand L1 by the Mine village (14,11), attacks in range; **Archer L3 + Vulnerary on the path to the north-west village** (5,2), attacks in range.
- Reinforcements, EH (decomp TURN mode 3/5; S001):
  - Turns 2–4 (mode 5): Brigand L2 Hand Axe, raider, from the **fort west of the south bridge** (8,15) — next to Guy.
  - Turns 5–6 (all): Soldier + Archer from the two southernmost forts (11,16)/(12,16); they charge.
  - Turns 6–8 (mode 3): Soldier L6 from the **western fort** (0,13).
  - No reinforcement after turn 8.
- Raider risk to the Torch village: the west-edge Hard Brigand starts about 8 tiles south of it; Marcus reached it on turn 3 in S002 (Normal). Terrain between the castle's west edge and the village isn't in the event data, so whether the Brigand can get there first is unknown; the plan sends Marcus at full speed and has him kill the Brigand first if it is closing in.
- Damage (calc): Boies (Steel Lance Mt 10) → Hector 15 (lance vs axe +1; Hector Def 8), Marcus 12, Dorcas 18. Marcus Steel Lance → Boies 12 ×2 (doubles; less on the gate); Dorcas Steel Axe 6; Hector Wolf Beil (×2 vs armour) about 15. Gate gives Boies extra defence and heals him (hh-03).
  - FE7 Plus (×3 effective): Wolf Beil about 25; Rapier about 13.
- Hand Axe Brigand (Mt 7, Str 5–6) → Matthew 9–10: two hits kill him (18 HP).
- Guy: recruit by Matthew talk (decomp CHAR Matthew→Guy). S001: park Matthew just outside Guy's range the turn before, approach from behind so no other enemy reaches him.
- Steals (S001 item data, EH): Vulneraries from the Archer L3, Guy, the Soldier, two Hard Brigands, the Hard Archer L3.
- Shops (S001): armoury Iron Sword 460, Javelin 400, Hand Axe 300, Iron Bow 540; vendor Vulnerary 300, Heal 600. Next Javelin/Hand Axe stock: Ch15 (e1-02).

## Chapter 13x: The Peddler Merlinus (Eliwood Hard)

- Protect Merlinus for 7 turns; loss: Eliwood, Hector or Merlinus dies. Fog. 17×15. EH: **17 enemies + 8 reinforcements** (S001).
- Positions (decomp ch10.c): party in the **middle-south** (x 6–10, y 10–14); **Merlinus** (green Civilian Lv 1, 13 HP) in a forest just north of them (7,9); **Puzon** in the **north-west corner** (1,3); **village (5,000 G)** in the **north-east** (14,3).
- Enemies, EH (decomp Units_Ch10_Initial + Hard group Units_08CC8EE4 via LOU1_BY_MODE): Puzon; Brigands L3 ×5 + Steel Axe L3 + L2 ×3 (one with Vulnerary); Myrmidon L1 + Vulnerary; Mercenary L3 (just north of Merlinus, (7,6)); **Archer L2 + Vulnerary two tiles north-west of Merlinus (6,8), charges at once**; Brigand L3 right by Merlinus (8,7), charges. Most others chop a fallen tree first, then attack (S001 AI note).
  - **Hard extras (decomp):** Brigand L3 south-west (4,14), Brigand L3 west (2,10), **Nomad L3 at the west edge** (0,4) and **Archer L3 in the west** (1,11), the last two charging. S001's Eliwood Hard table lists only the two extra Brigands, but its chapter data counts 17 initial enemies, which matches the decomp's four (13 + 4). Decomp wins.
- Reinforcements, EH (decomp TURN mode 1/5 and S001; **all stop when Puzon dies**, S001):
  - Turns 2 and 5: Myrmidon L3 (lower north-west fort) + Nomad L2 (upper north-west fort).
  - Turn 3: Brigand L3 raider (upper south-east fort) + Nomad L2 (lower south-east fort).
  - **Turn 4 (Hard):** Mercenary L3 + **Mage L2 (Fire)** from the north-west forts (decomp (1,2) and (0,1); S001 says "top northeast fort" for the Mage, which contradicts the decomp coordinates: north-west).
- Puzon (S001, same EH/Normal): Mercenary L10 HP26 Str10 Skl8 Spd9 Lck5 Def6 Res6 Steel Sword + Vulnerary; attacks in range; heals on forts.
  - Calc: Puzon → Oswin 4 (doubles: 8 a round); Oswin Iron Lance → Puzon 15; Dorcas Steel Axe 11; Bartre Iron Axe 10; Guy Killing Edge 9.
- Merlinus: Eliwood can Rescue him (S001 strategy: "a lord you intend to keep out of battle"; e1-02 plan). Carried units can't be attacked.
- Torch: vision +4 dropping 1 a turn; thieves see 8 in fog (e1-02 notes; S002/S005).
- Merlinus joins at the end as Transporter Lv 5, HP 18, Def 5 (S003; decomp Units_08CC9074). Hocus Pocus = recruit him before Ch16 (V21 via e1-02).

## Open questions

- Whether the Hard west-edge raider can reach the north-west village before Marcus (terrain not in event data). Plan covers both outcomes.
