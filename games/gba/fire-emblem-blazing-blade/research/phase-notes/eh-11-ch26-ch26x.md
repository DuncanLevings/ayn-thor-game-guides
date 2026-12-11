# Phase notes: eh-11-ch26-ch26x

Research pass 2026-12-11 (local only). Sources: S001 raw-Battle_before_Dawn.wiki and raw-Night_of_Farewells.wiki (Eliwood Hard tabs via s001tab.js: chapter data, enemy lists incl. reinforcements; item data; Eliwood's-tale reinforcement lists; NPC data; boss tabs; strategy; bridge timetable); decomp `src/events/ch25.c` (= Battle before Dawn) and `ch26.c` (= Night of Farewells): unit groups, TURN/CHAR/CHES/DOOR lists. **Reuse:** `e1-11-ch26-ch26x.md` (Eliwood Normal layout, Nino/Jaffar/26x condition, bridges, chests) and `hh-23-ch28.md` / `hh-24-ch28x.md` (Hard play of the same maps in Hector's tale, mirrored). Only Eliwood Hard differences are recorded here.

Run context: Run 4, Eliwood Hard. Lords may take any kills now (Chapter 23 has loaded). 5★ (Eliwood Hard): **26: 15 turns / 1,800 EXP / 57,200 assets** (running 243); **26x: 28 turns / 2,250 EXP / 75,200 assets** (running 271) (eh-run-wide).

## Decomp: which mode is which
- ch25.c TURN list uses modes 1–5. Mode 1 holds the turn-2 Mage + Shaman wave that S001 lists as "Normal Mode only" in Eliwood's tale, mode 3 holds the Thief + Fighter wave as turns 2–3 (S001: "Turns 2 (Hard) and 3"), mode 5 holds the Hard-only waves of both tales (S001's Eliwood Hard and Hector Hard lists both contain them), mode 4 the Hector-Hard-only ones. So 1 = Eliwood Normal, 2 = Hector Normal, 3 = Eliwood Hard, 4 = Hector Hard, 5 = either Hard. ch26.c repeats the bridge events under modes 1 and 3 (same turns) and the Eliwood Hard reinforcement ranges under mode 3, matching S001.
- Header group order: Initial, InitialHard, InitialHector, InitialHectorHard. `Units_Ch25_InitialHard` has Ursula at the bottom-left and the Hard-only items (Fighter Swordslayer + Door Key, Knight Door Key, no Elysian Whip), so it is Eliwood Hard.

## Chapter 26 — Battle before Dawn (Eliwood Hard)

### Basics (S001)
- Protect Zephiel for 15 turns; loss: a lord or Zephiel dies. **Deploy 1–10** (+Nino). **35 enemies + 30 reinforcements.** Fog. Ending event on turn 16 (decomp).
- Player start: north-centre courtyard (decomp x 11–17, y 1–5).
- Zephiel: centre room, steps two tiles onto a pillar on the first green phase (decomp MOVE to (16,14)); Prince L11, 20 HP, Silver Sword, Elixir. S001 says "two spaces to the left"; decomp moves him two tiles east. Phase says "two tiles" without a direction.
- Nino (green Mage L5, HP 19, Elfire + Elixir) in the **east** wing (25,16); talk with **Eliwood or Lyn** (decomp CHAR). Never attacks; heals herself.
- Jaffar (green Assassin L13, HP 34, Str 19, Skl 25, Spd 24, Def 15, Killing Edge + Elixir) in the **west** wing, south part (3,19). **Nino must start the talk** (decomp CHAR(8, Nino→Jaffar)).
- Chests (decomp CHES): west room (door below it) **Boots** (left), **Brave Lance** (right); east room (door below it, next to Nino) **Rescue** (left), **Delphi Shield** (right).
- Doors (decomp): north-west near the start, north-east, west treasure, east treasure, a double door south-centre.

### Enemies at start, Eliwood Hard (decomp + S001 notes)
- **West column** (west edge, north to middle): two **Heroes** with **Silver Swords** (HP 41–50, Spd 15–18), five Mercenaries, Thunder Mages ×2, an Archer, a Steel Axe Fighter heading for Zephiel, a **Knight with a Door Key (steal)** that opens doors.
- Centre: Thunder Mages heading for Zephiel; a Knight with a Door Key heading for Zephiel.
- **East**: a **Fighter with a Swordslayer + Door Key (steal)** that walks to open doors; Steel Axe and Hammer Fighters; Thunder Mages.
- South: Knights ×2, a Mercenary heading for Zephiel, an Archer, a Shaman and a Monk heading for Zephiel, a Mage.
- **South-east corner**: **Bishop** (Divine/Shine + **Physic**; moves to attack in range); no Elysian Whip on Hard (S001 item data).
- **Thieves** at start: one **level 20** in the south-centre and one in the south-east corner; both carry **Lockpicks** (steal on Hard) and go for chests and doors, then the stairs (S001).
- **Bottom-left**: **Ursula** with **Maxime** beside her. A **Druid** (Luna, **Earth Seal** to steal; Hard only) appears in the bottom-left corner after preparations and never moves (S001; decomp `LOU1_BY_MODE` Hard only).
- No Lockpick drop from the Heroes on Hard (S001).

### Reinforcements, Eliwood Hard (S001 = decomp modes 3 + 5); all stop when Ursula dies
- Turns 2, 3: Thief + Fighter, just south of Ursula.
- Turns 4, 5: Shaman + Monk (**Door Key, steal**) from the south-west edge.
- Turns 5, 8, 9, 11–14: a Mage from the south-west corner + a Shaman from the stairs in the west wing.
- Turns 5, 6: Hero L6 + Mercenary south-east of Ursula.
- Turns 7, 8: Knight south-east of Ursula + **General** from the south-west corner.
- Everything comes from the south-west and the west wing; the east wing gets nothing after the start.

### Bosses (S001 tab "Normal/Eliwood Hard")
- **Ursula**: Valkyrie L15, HP 36, Mag 18, Skl 19, Spd 22, Lck 12, Def 12, **Res 28**; Bolting + Elfire; doesn't move. Bolting (range 3–10, Wt 20 vs Con 7) cuts her attack speed to about 9; with Elfire about 19 (S001: Bolting costs 10 more AS than Elfire). Elfire ≈ 28 − Res, Bolting ≈ 30 − Res. No JP-version boost listed (S001 shows JP values for Maxime only).
- **Maxime**: Paladin L6, HP 40, Str 14, Skl 12, Spd 13, Lck 5, Def 9, Res 15, Silver Lance (≈ 28 − Def, AS 13; doubles AS 9 or less). JP / FE7 Plus: Str 15, Skl 14, Spd 16, Def 10, Res 16 (AS 16, doubles 12 or less). Moves to attack in range; starts next to Ursula. In Eliwood Normal he rushes Jaffar (S001, S002 via e1-11).
- Heaven Seal automatically at the end (S001 item data).

### Rank
- 15 turns fixed. 1,800 EXP: the reinforcements come only while Ursula lives; killing her late (turn 12–14) banks more EXP.

## Chapter 26x — Night of Farewells (Eliwood Hard)

### Basics (S001)
- Seize the throne (Sonia on it). Loss: a lord dies. **Deploy 2–11** (+Jaffar): Eliwood and Nino forced. **Merlinus can't deploy.** **36 enemies + 49 reinforcements.** Map 27×20.
- Start: west edge (decomp x 0–2, y 6–11). Throne: east, upper middle (decomp (24,8)).
- Jaffar joins at the start of 26x (decomp beginning event loads him; e1-11).
- Bridges: Eliwood's-tale timetable (S001; decomp repeats the same bridge events under Eliwood Hard): 1, 4 at start; 3 on T2; 2 on T3; T5 1, 2 vanish, 5, 9, 10 appear; T7 3 vanishes; T8 4 vanishes, 6, 7, 11, 12 appear; T10 8, 13, 14 appear; T12 5–10 vanish, 15–17 appear; T15 11–14 vanish; T20 15 vanishes; T22 most return for good; T30 18 appears. The two north-west vertical bridges never return (S001 warning, at least Normal). Numbers refer to an S001 image we don't have; the phase gives the pattern only.

### Enemies (Eliwood Hard, decomp + S001)
- Sonia L10 on the throne, two Wyvern Riders flanking it, two more south of it.
- **North-east island** (three chests: **Fenrir**, **Thor's Ire**, **Recover**): a **Silver Bow Sniper** and two Thunder **Mages** stand on the chests, with a Nosferatu Shaman and a Divine Monk; a Wyvern Lord and two Wyvern Riders just south of it.
- Centre-north: **Druid** (Luna, Physic) and **Bishop** (Divine, **Berserk**, **Angelic Robe** to steal); **Hero** with **Light Brand** + **Blue Gem** (steal; Hard moves the gem here from the Wyvern Lord) and a Hero with an **Armorslayer**; Swordslayer Pirate.
- Centre: two **Generals** with Silver Lances (41–49 HP, Def 18–22).
- North edge: Paladin (Silver Lance), Cavalier (**Poison Lance** + **Antitoxin** to steal), two Pirates.
- South-west, south of the start: **Mage with Bolting + Elfire** and a **Sage** (Elfire, Physic).
- **Southern island**: **Nomadic Trooper** with a **Silver Bow** standing on the **Speedwings** chest. South-centre: **Wyvern Lord** (Silver Lance) + two Wyvern Riders that start moving on turn 8 (decomp CHAI on enemy phase 8). South-east: Poison Pirate, Lancereaver Myrmidon, Poison Mercenary, **Devil Axe** Pirate, Wyvern Riders.
- No Red Gem and no Mine on Hard (S001 item data).

### Reinforcements, Eliwood Hard (S001; decomp mode 3); all stop when Sonia dies
- Turns 2, 3, 4, 10, 11: Cavalier + Pirate + Pegasus Knight, middle northern stairs.
- Turns 2, 3: Cavaliers (**Horseslayer**, Slim Sword) + Nomad, north-west stairs (next to the start).
- Turns 8–11: Nomad + Cavalier, south-west stairs.
- Turns 8, 9: Mercenary, second-west southern stairs.
- Turns 10, 11, 12: Wyvern Rider + **Thief**, second-east northern stairs. Hard thieves carry only an Iron Sword: they can't open chests without a key (S001 note "if he can obtain a means to open them").
- Turns 12, 13, 14: Nomad + Shaman (south-east stairs), Hammer + Iron Axe Pirates (second-east southern stairs).

### Boss: Sonia (S001 Eliwood Hard tab)
- Sage L10, HP 44, Mag 19, Skl 18, Spd 18, Lck 0, Def 19, Res 23, **Con 4**; Bolting, Fimbulvetr, **Fell Contract (drop)**; doesn't move, on the throne.
- Weight: Bolting Wt 20 → AS about 2; Fimbulvetr Wt 12 → AS about 10. She doubles nobody; attack speed 14+ doubles her. Fimbulvetr ≈ 32 − Res (1–2 tiles), Bolting ≈ 31 − Res (3–10 tiles).
- No JP values on this page; handbook 16 says most bosses from Chapter 23 gain about +2 Skl, +3 Spd, +1 Str/Def/Res, throne stronger. Phase uses "about" wording.

### FE7 Plus points
- Horseslayer Cavalier (turns 2–3, north-west stairs, next to the start): triple damage to mounted units.
- Silver Bow Sniper (north-east island), Silver Bow Nomadic Trooper (southern island), Nomads: triple damage to fliers. Your bows triple against the many Wyvern Riders and Pegasus Knights.

## Open questions
- Zephiel's pillar direction (S001 left vs decomp east). Not route-relevant.
- Building/stair landmarks beyond decomp positions are approximate.
