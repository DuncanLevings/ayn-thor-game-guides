# Stages — Fire Emblem: The Sacred Stones (vanilla base pack)

Original summary, written 2026-12-09 from the private library. Source IDs are in `source-manifest.md`. This is the base pack: the three hack packs cite these claim IDs, so **never renumber a claim ID**; add new ones at the end of a chapter's list.

## Conventions

- **Claim IDs**: `STG-<map>-<nn>`. Map codes: `P`, `01`–`08`, `05x`, `09A`–`14A` (Eirika's route), `09B`–`14B` (Ephraim's route), `15`–`20`, `F1`/`F2` (Final Chapter parts 1 and 2), `VAL` (Tower of Valni), `LAG` (Lagdou Ruins), `SKM` (skirmishes), `CC` (Creature Campaign), `X` (conflicts).
- **Enemy levels** are the US **Difficult** (Hard) tab of S001 (game data). Format: class level ×count; `R:` marks reinforcements. Promoted classes (General, Paladin, Sniper, Hero, Wyvern Knight, etc.) show low displayed levels but are promoted units. Counts are start + reinforcements.
- **Hard (US) vs MIX (Japanese values)**: displayed levels are the same; difficulty works by an *effective-level* bonus to stats. US Hard adds +1 (Prologue–1), +2 (2–3), +3 (4–14, Valni), +3/+4 (15 Eirika/Ephraim), +4 (16–Final, Lagdou). Japanese Hard adds +3, +4, +5, +6/+5, +6. So **Plus MIX enemies are about two effective levels stronger in every chapter** (one in Ephraim's Ch 15). Claim DIFF-01 in `difficulty.md`. S001's "Difficult (Japan)" tabs also show Japanese *inventories and boss positions*; those belong to the Plus **JPN** patch, not MIX (MOD-03, MOD-04). Don't use them for MIX.
- **Map coordinates** (x, y) count tiles from the top-left corner, starting at 0 (decompilation, S014). The game shows no coordinates; steps must translate them into landmarks.
- **Two-source rule**: S001 (Fire Emblem Wiki chapter pages, full map-by-map) and S003 (Serenes Forest chapter guides, full map-by-map, items/recruits/reinforcements) are the two complete walkthroughs, read for every map. Both draw item and unit data from the game, so for numbers they count as one data source plus two interpretations; S014 (the game's decompiled event scripts) is used as the official tie-breaker. S002 (LP Archive; Eirika on Normal, Ephraim on **Hard**) was checked per chapter for every recruit and named item (see "S002 cross-check" at the end).

## Prologue — The Fall of Renais (Border Mulan)

- STG-P-01 Objective: defeat O'Neill. Lose if Eirika dies. Units: Eirika (Lord L1), Seth (Paladin L1). Seth gives Eirika the Rapier before the battle on Normal/Hard. [S001, S003]
- STG-P-02 Hard enemies: 3 Fighters L1–4. Boss O'Neill, Fighter L4, Iron Axe; he moves only after the other two fall. [S001]
- STG-P-03 No chests, villages or rewards.

## Chapter 1 — Escape! (Border Mulan)

- STG-01-01 Objective: seize the castle gate. Lose if Eirika dies. [S001, S003]
- STG-01-02 Hard enemies: 7 + 3. Soldier 2–3 ×3, Fighter 2 ×3; R: Fighter 1 ×2, Soldier 2 ×1 (from the southeast once Eirika passes the middle). Boss Breguet, Knight L4, Iron Lance, doesn't move, stands on the gate. [S001, S003]
- STG-01-03 Recruits: Franz (Cavalier L1) and Gilliam (Knight L4) arrive turn 2, automatic. Vanessa (Pegasus Knight L1) and Moulder (Priest L3) join automatically after the chapter. [S001, S003]
- STG-01-04 End reward: 5,000 G. [S001, S003]

## Chapter 2 — The Protected (Ide)

- STG-02-01 Objective: defeat all bandits. [S001, S003]
- STG-02-02 Hard enemies: 6 + 2. Brigand 2–4 ×5, Archer 1; R turn 3: Brigand 2–3 ×2 on the peaks north of the southern village. Boss Bone, Brigand L4, Iron Axe, starts on a peak and moves at once. [S001, S003]
- STG-02-03 Recruits (green NPCs): **Ross** (Journeyman L1) — talk with Eirika; **Garcia** (Fighter L4) — talk with Ross. Both also join at the end if both survive. RA "The Great Garcia" wants both. [S001, S003, S004]
- STG-02-04 Villages: northwest → Red Gem; northeast → Elixir; south → Pure Water. Brigand drops a Vulnerary. First armory (Slim Sword, Iron Sword, Slim Lance, Iron Lance, Iron Axe). [S001, S003]

## Chapter 3 — The Bandits of Borgo (Borgo Ridge)

- STG-03-01 Objective: seize the throne. [S001, S003]
- STG-03-02 Hard enemies: 10, no reinforcements. Brigand 3–6 ×7, Mercenary 2, Archer 4, Thief 3. Boss Bazba, Brigand L6, Steel Axe + Hand Axe, on the throne. [S001]
- STG-03-03 Recruits: Neimi (Archer L1) automatic; **Colm** (Thief L2, green, appears turn 2 from the northern stairs) — talk with Neimi; also joins at the end if he and Neimi survive. [S001, S003, S004]
- STG-03-04 Chests: north left Iron Lance, north middle Hand Axe, north right Iron Sword, south Javelin. Brigand next to the start drops a Door Key and another a Chest Key. Steals: Pure Water (Brigand), Antitoxin (Mercenary next to Bazba). [S001, S003; conflict X-02]
- STG-03-05 Risk: the enemy Thief can steal from units he outspeeds; on US Hard he can match or beat Colm's Speed and take the Lockpick. [S001 strategy]

## Chapter 4 — Ancient Horrors (Za'ha Woods)

- STG-04-01 Objective: defeat all monsters. Artur must deploy. [S001, S003]
- STG-04-02 Hard enemies: 15 + 7. Mogall 1–2 ×3, Revenant 1–3 ×8, Bonewalker 2–3 ×3; R: Bonewalker 1–2 ×3 (turn 2, east), Revenant 2 ×4 (northwest, when you pass the snag row). Boss: Entombed L1, Fetid Claw. [S001, S003]
- STG-04-03 Recruits: Artur (Monk L2) automatic; **Lute** (Mage L1) — visit the southern village (also joins at the end otherwise). [S001, S003, S004]
- STG-04-04 Villages: north → Iron Axe; south → Lute. Steal a Vulnerary from a Revenant reinforcement. L'Arachel, Dozla and Rennac cross the map on turn 2 and leave (story only). [S001, S003]

## Chapter 5 — The Empire's Reach (Serafew)

- STG-05-01 Objective: defeat Saar. Natasha must deploy. [S001, S003]
- STG-05-02 Hard enemies: 17 + 6. Soldier 5–6 ×6, Fighter 4–5 ×5, Archer 4–5 ×3, Mercenary 6, Myrmidon 5 (Joshua); R Brigand 4–6: 2 on turn 2 (southeast), 2 on turn 6 (east, near the arena), 2 on turn 8 (northeast). Boss Saar, Knight L8, Javelin, doesn't move. [S001, S003]
- STG-05-03 Recruit: **Joshua** (Myrmidon L5, enemy) — talk with Natasha. US: he never attacks Natasha. (Japanese inventories/AI, i.e. Plus JPN, do let him attack her; not MIX.) [S001, S004]
- STG-05-04 Villages: southernmost → Dragonshield; east-central → Armorslayer; west-central → Secret Book; northernmost → Torch. **Visit all four → Guiding Ring at the end** (RA "For Your Troubles I"). [S001, S003, S004]
- STG-05-05 **Arena** (first of three; RA "Magvellian Gladiator I": win one bout here). Armory, vendor. [S001 Arena, S003, S004]

## Chapter 5x — Unbroken Heart (Renvall)

- STG-05x-01 Objective: seize the throne. Ephraim's squad only (4 units). Lose if Ephraim dies. [S001, S003]
- STG-05x-02 Hard enemies: 31, no reinforcements. Knight 3–5, Soldier 5–6 ×9, Mercenary 4–8, Shaman 3–4, Archer 3–5, Monk 4, Cavalier 4 ×3, Fighter 4 ×5, Mage 4–5. Boss Zonta, Mercenary L8, Steel Blade, on the throne. [S001]
- STG-05x-03 Units: Ephraim (Lord L4, Reginleif, Steel Lance, Elixir), Forde (Cavalier L6), Kyle (Cavalier L5), **Orson (Paladin L3) leaves for good after this chapter: take his Silver Sword and anything else first.** Forde and Kyle return in Ch 8 even if defeated here. [S001, S003]
- STG-05x-04 Chests: left Elixir, right Killer Lance. Drops: Door Key (Knight), Elixir (Archer), Chest Key (Mage), Chest Key (Fighter). [S001, S003]

## Chapter 6 — Victims of War (Adlas Plains)

- STG-06-01 Objective: defeat Novala. Fog of war. [S001, S003]
- STG-06-02 Hard enemies: 24 + 3. Soldier 6–7, Fighter 5–6, Mage 6, Mercenary 6, Knight 6, Priest 6, Shaman 6–10, Cavalier 6–7, Troubadour 6, Bael 1, Archer 6; R turn 4 (Hard only): Cavalier 6–7 ×3 near the start. Boss Novala, Shaman L10, Flux, doesn't move. [S001]
- STG-06-03 Three green civilians: a Bael hunts them. **All three alive at the end → Orion's Bolt** (RA "For Your Troubles II"). Killing Novala early also works. [S001, S003, S004]
- STG-06-04 Village → Antitoxin. Drops: Iron Blade (Mercenary), Elixir (Troubadour), Halberd or Iron Axe from a Fighter (he drops his last inventory item; he usually attacks with the Halberd, which moves it up his inventory, so S001 advises killing him before he gets an attack in). [S001, S003]

## Chapter 7 — Waterside Renvall

- STG-07-01 Objective: seize the gate. [S001, S003]
- STG-07-02 Hard enemies: 19. Fighter 7 ×5, Soldier 7–8, Mercenary 7–8, Mage 7 ×3, Archer 5–7. Boss Murray, Cavalier L12, Steel Sword + Javelin, drops a **Knight Crest**. Ballista on the map. [S001, S003]
- STG-07-03 Steal an Energy Ring from a Mage (Colm); a Mage drops Pure Water. [S001, S003]

## Chapter 8 — It's a Trap! (Renvall)

- STG-08-01 Objective: seize the throne. Lose if Eirika or Ephraim dies. RA "A Knight's Oath" (clear on Hard). [S001, S003, S007]
- STG-08-02 Hard enemies: 32 + 6. Knight 6–8 ×9, Soldier 6–8 ×6, Myrmidon 6, Mercenary 7–8, Shaman 6–8, Archer 6–8, Mage 6–7, Fighter 7; R: Cavalier 8 ×3 (turn 5, near Ephraim's start), Mage 7 ×2 + Thief 10 (when you enter the hall around the throne room). Boss Tirado, General L1, Silver Lance + Javelin, Great Shield. [S001, S003]
- STG-08-03 Ephraim (L4), Forde, Kyle join on turn 2. [S001]
- STG-08-04 Chests: lone east → Angelic Robe; west left → Silver Sword; west right → **Elysian Whip**. Knight drops a Door Key; steal a Lockpick from the Thief. [S001, S003]
- STG-08-05 After the chapter ("A New Journey"): 10,000 G, then the **route choice** (Eirika or Ephraim). Tower of Valni floor 1 and skirmishes unlock. [S003, S001 Valni/Skirmish]
- STG-08-06 **Pre-choice copy (settled 2026-12-09).** Save at the prompt immediately after the Chapter 8 map, return to title, Copy source slot 1 → destination slot 2, then Restart slot 1 for the interlude and Eirika choice. Ch8 ending changes chapter to 0x6; gamecontrol offers its post-chapter save (only 0x38 skips it). The subsequent interlude goes to 0x38 and calls the split menu. Copy writes on the destination selection. [S014 ch8-eventscript.h EventScr_Ch8_EndingScene/EventScr_SplitMenu, gamecontrol.c GameControl_CallPostChapterSaveMenu, savemenu.c ExecSaveMenuMiscOption; SYS-56]

## Eirika's route

### 9A — Distant Blade (Port Kiris)

- STG-09A-01 Objective: defeat all enemies. [S001, S003]
- STG-09A-02 Hard enemies: 29 + 17. Mercenary 9 ×8, Soldier 8, Sniper 2, Myrmidon 9, Fighter 9, Archer 8–9 ×5, Shaman 8, Pirate 9 ×6; R turns 2–5 from northwest/northeast/southwest (Pirate, Mercenaries, Mages incl. Elfire, Archers, Soldiers, Fighters; two Fighters are Hard-only) and **Amelia on turn 5** (southwest). Boss Binks, Warrior L5, Steel Axe + Steel Bow, doesn't move. The Sniper is much stronger on Hard. [S001, S003]
- STG-09A-03 Recruits: Tana (Pegasus Knight L4) automatic. **Amelia** (Recruit L1, enemy) — talk with Eirika or Franz; she leaves at the start of turn 12. If she leaves alive she returns in 13A. [S001, S003, S004]
- STG-09A-04 Villages: west → Dragonshield; the other (east in S001, south in S003) → Rapier. **Both visited → Angelic Robe at the end** (RA "For Your Troubles III"). Drops: Ocean Seal (Pirate), Killing Edge (Myrmidon), Axereaver (Soldier), Elfire (Mage reinforcement). Steal Amelia's Speedwing if not recruiting. [S001, S003, S004; X-01]
- STG-09A-05 X-01 resolved: S014 ch9a-eventinfo.h locates the villages at (1,11) (Dragonshield) and (11,15) (Rapier), below shops at (1,2)/(1,5). The Rapier village is both south and east of the western village; both descriptions are correct. Use "western below the shops" and "southern side of the harbour, farther east". [S014 village events, ch9a-eventscript.h]

### 10A — Revolt at Carcino (Teraz Plateau)

- STG-10A-01 Objective: seize the gate. [S001, S003]
- STG-10A-02 Hard enemies: 40 + 20. Archer 9–10, Soldier 10 ×8, Mercenary 10–11 ×7, Mage 9, Myrmidon 5–11 (incl. Marisa L5), Fighter 10, Brigand 10, Priest 11 (Sleep staff in Marisa's group); R: Brigand 10 ×2 each turn 2–5 (east); **after Marisa is recruited**: Pegasus Knights 10 ×7 (3 Hard-only), Falcoknight L1, Cavalier 10 ×3, Ranger L1. Boss Pablo, Sage L7, Divine, drops **Guiding Ring**, on the gate. Ballista near Innes. [S001, S003]
- STG-10A-03 Recruits: **Innes** (Sniper L1, green) — talk with Tana or Eirika; **Gerik** (Mercenary L10) and **Tethys** (Dancer L1) — talk with Innes, or each other once one has joined. All three also join at the end if alive; Gerik leaves if Tethys dies here and vice versa. **Marisa** (Myrmidon L5, enemy) — talk with Gerik; she starts moving when you go south of the NPC fort. RA "The Gang of Frelia", "The Crimson Flash". [S001, S003, S004]
- STG-10A-04 Drops/steals: Longbow (Archer), Door Key (Soldier), Lancereaver (Mercenary), Killer Axe or Hand Axe (Fighter), Torch (Priest), steal Red Gem (Myrmidon), steal Talisman (Pegasus reinforcement). **Arena** (RA "Magvellian Gladiator II"). [S001, S003, S004]
- STG-10A-05 The Priest's drop is a **Torch staff**, not the Torch item (S001 item image and inventory; S002 Update-14). S014 ch10a-eventinfo.h confirms the recruit chain and southern trigger rows 19–30; its turn macro `TurnEventPlayer_(..., 2, 4)` means four turns starting on 2, **turns 2–5 inclusive** (Main_Code_Helpers.h). Marisa recruitment clears flag 13, permitting the next-turn reinforcement event. [S014 ch10a-eventscript.h EventScr_089F4724/4750]

### 11A — Creeping Darkness (Caer Pelyn ruins)

- STG-11A-01 Objective: defeat all enemies. Fog of war. **No world map access between 11A and 12A.** [S001, S003, S001 Caer Pelyn]
- STG-11A-02 Hard enemies: 41 + 13. Revenant 10, Bonewalker 2–10 ×23, Entombed 4, Mogall 9, Gargoyle 10, Mauthe Doog 9–10, Deathgoyle 2, boss Wight L8 (Steel Sword, moves if you enter range); R: Revenant 10 ×3 turns 4–5 (Hard only), Bonewalkers turn 8 (Hard only), turn 9, turn 12 (Hard only). S001 calls it much harder on Hard. [S001, S003]
- STG-11A-03 Recruits: **L'Arachel** (Troubadour L3, green) — talk with Eirika; **Dozla** (Berserker L1) — talk with L'Arachel; both also join at the end if alive. Monsters attack them early; L'Arachel is fragile. RA "Princess and Axe of Rausten". [S001, S003, S004]
- STG-11A-04 Chests: east → Secret Book; centre/south → Short Spear; west → Restore. Bonewalkers drop 3 Chest Keys; steal Door Keys from Bonewalkers. [S001, S003]
- STG-11A-05 Precise chests: Restore (3,8), Short Spear (12,11), Secret Book (17,5); doors (4,11), (17,13)/(18,13). Hard reinforcement details: 3 Revenants each on turns 4/5 NW; 3 Bonewalkers turn 8 NE; one turn 9 SW; 3 turn 12 SW. S003 lists the Normal-only subset; use S001 Difficult and S014 Hard loader events. [S014 ch11a-eventinfo/script.h; S001 Reinforcements]

### 12A — Village of Silence (Caer Pelyn)

- STG-12A-01 Objective: defeat all enemies. [S001, S003]
- STG-12A-02 Hard enemies: 38 + 15. Gargoyle 9–10, Bael 9–10, Mauthe Doog 8–10, Mogall 9, Bonewalker 7, Revenant 10, Tarvos 9, Entombed 4; boss Maelduin L9 (Halberd, Steel Bow drop); R (trigger: reaching row 16 / the northeast): Mauthe Doog 9 ×3, Gargoyles 9–10 ×12 (Horseslayer drop). [S001, S003]
- STG-12A-03 Recruits: Saleh (Sage L1) automatic; **Ewan** (Pupil L1) — visit the southern house; also joins at the end if Saleh or Tethys is alive (S004 unsure that counts for the achievement, so visit). RA "Pupil of Saleh". [S001, S003, S004]
- STG-12A-04 Village (north) → Barrier. Vendor (Caer Pelyn): Restore, Elixir, Pure Water among others. [S001, S003]
- STG-12A-05 Ewan house (5,12), Barrier house (6,10), vendor (17,6): describe Barrier as the house just NE of Ewan's, rather than NE corner of the whole map. First Hard ambush: 3 Mauthe Doogs near start + 4 SW Gargoyles + 3 SE Gargoyles; NE trigger: 5 NW Gargoyles. S003's lower counts are its normal roster. [S001 Difficult reinforcements; S014 ch12a-eventinfo/script.h]

### 13A — Hamill Canyon (Jehanna border)

- STG-13A-01 Objective: survive 11 turns **or defeat Aias**. RA "Assaulting Aias": clear within 5 turns (defeat Aias by turn 5). [S001, S003, S007]
- STG-13A-02 Hard enemies: 28 + 38. Archer 11, Knight 12, Ranger 2–3 ×3 (promoted), Cavalier 12, Priest 10–13, Soldier 12, Mercenary 12, Amelia (Recruit L4, only if she escaped 9A); R: Fighter/Mercenary pairs turns 2–5 (northwest forts), **Cormag + 2 Wyvern Riders turn 5** (southwest), Cavaliers turns 5, 7, 9, **Pablo (Sage L9) + squad turn 9**. Boss Aias, Great Knight L10, Short Spear/Silver Blade/Swordslayer, drops **Knight Crest**, doesn't move. [S001, S003]
- STG-13A-03 Recruits: **Cormag** (Wyvern Rider L11, enemy, arrives turn 5) — talk with **Eirika only** (S001, S014; X-05). **Amelia** (Recruit L4) — talk with Franz or Eirika, only if she wasn't recruited or killed in 9A. RA "Aloof Lanceman". [S001, S003, S004]
- STG-13A-04 Drops/steals: Zanbato (Mercenary R), Body Ring (steal, Brigand R), Hand Axe or Swordslayer (Warrior R), steal Red Gem (Priest), Elysian Whip (Cormag's). End reward 5,000 G. [S001, S003]
- STG-13A-05 Route tension: attempting a combined turn-5 clear requires the Eirika talk on Cormag's arrival turn. **Earlier assertion that S004 demonstrated this is withdrawn**: it incorrectly uses Tana as recruiter (X-05). No executable turn-5 Eirika method has been confirmed. Full loot independently requires turn9, so the route uses STG-13A-06's copied timed clear. [S004 conflict; S014 talk event]
- STG-13A-06 **Full loot needs a copied timed clear (2026-12-09).** The Body Ring Brigand is in Pablo's turn-9 wave, so it cannot coexist with a ≤5-turn clear. Use Q2's approved copied-save exception: slot1 main full clear, slot3 timed goal in new e16b phase. STG-13A-05's "S004 did both" is not reliable evidence: S004 wrongly uses Tana as recruiter (X-05). Earliest safe Eirika talk on arrival terrain remains an optional research question (R03), not a step dependency; route allows waiting for Cormag to approach. [S001/S003/S017 reinforcements; S014 talk event]
- STG-13A-07 S014 confirms 12 as the auto-ending player-phase event (survive eleven full turns). Defeat Aias by end of turn11 to retain his Knight Crest; killing him ends the map. Turn9 west-wave items must therefore be prepared before arrival. New e16b timed copy deliberately does not attempt recruitment or late loot. [ch13a-eventinfo.h; S001/S003]

### 14A — Queen of White Dunes (Jehanna Hall)

- STG-14A-01 Objective: seize the throne. RA "The Dutiful Son" (Hard clear). [S001, S003, S007]
- STG-14A-02 Hard enemies: 42 + 26. Monk 13, Priest 12 (Berserk), Mage 13, Shaman 12–13 ×8, Knight 13 ×10, Archer 12, Myrmidon 14, Fighter 12, Mercenary 13, Soldier 12, Rennac (Rogue L1); R: 3 Knights + Sniper + 2 Fighters into the throne room at the end of turn 1, Archer turns 5–8, Cavaliers turns 6–8 (southeast), 3 Knights on reaching the southern treasure room, 2 Shamans in the northwest. Boss Carlyle, Swordmaster L11, Wind Sword. [S001, S003]
- STG-14A-03 Recruit: **Rennac** (Rogue L1, enemy) — talk with L'Arachel (free) or Eirika (pay 9,980 G). He waits until his room is opened, then loots chests and runs. He carries the **Member Card**. RA "The Rich Merchant". [S001, S003, S004]
- STG-14A-04 Chests (S014 tiles): Hammerne (22,3), Spear (22,5), Dragonspear (8,20), Energy Ring (10,20), Guiding Ring (18,16), 10,000 G (2,16). Drops: Hero Crest (Myrmidon), Swordreaver (Fighter), Heavy Spear (Knight R), Chest Key and Door Keys (Knights, Soldiers), Mend or Berserk from the Priest (Berserk drops only if Mend breaks). [S001, S003, S014]
- STG-14A-05 **Secret shop at tile (4,4)** with the Member Card (RA "Desert Discounter" is Jehanna Hall). Stock: Steel Blade, Silver Blade, Killing Edge, Killer Lance, Battle Axe, Killer Axe, Killer Bow, Barrier, Physic, Lockpick, and every promotion item (Hero/Knight Crest, Orion's Bolt, Elysian Whip, Guiding Ring, Ocean Seal) at 10,000 G each. [S003, S014; X-06]
- STG-14A-06 End: Audhulma and Excalibur. [S001, S003]

## Ephraim's route

### 9B — Fort Rigwald

- STG-09B-01 Objective: seize the throne. RA "Caveat Emperor" needs 9B–14B on Hard. [S001, S003, S007]
- STG-09B-02 Hard enemies38+21. SleepPriest9–11,Mage9,Archer8–9,Knight9–10,Cavalier9,Soldier9,Mercenary9–10,Fighter9,Shaman9,Myrmidon10,AmeliaRecruit1. Triggerreinforcements:3SEHardCavaliers,2Cavaliersperturn2turnsaftergreatdoor,**4Cavaliersperturn3turns**intreasurehall (earlier3waswrong),HardShamans2turns. GhebWarrior5,IronAxe/KillerAxedrop,throne;noturnpressure. [S001,S014]
- STG-09B-03 Recruits: Tana (Pegasus Knight L4, no weapons) automatic from turn 1 — don't move her early. **Amelia** — talk with Ephraim or Franz; she moves once the great door opens. RA "The Orphan of Grado II". [S001, S003, S004]
- STG-09B-04 Chests: left Restore, middle 2,500 G, right **Ocean Seal**. Drops: Killer Axe (Gheb), Chest Key (Mage), Door Keys (Soldier, Knight), Heavy Spear (Cavalier), Axereaver (Knight). Steal Red Gem (Archer). [S001, S003]

### 10B — Turning Traitor (Bethroen)

- STG-10B-01 Objective: protect Duessel for 10 turns **or defeat Beran**. RA "Breaking Beran": within 5 turns. [S001, S003, S007]
- STG-10B-02 Hard enemies: 28 + 21. Soldier 10, Archer 9, Mercenary 7–10, Pirate 9 ×6, Fleet 10 ×2, Cavalier 11, Shaman 10, Myrmidon 10, Fighter 9–10, Wyvern Rider 8–9 (incl. Cormag L9); Selena (Mage Knight L8) leaves on turn 1 and **Beran** (Ranger L7, Lancereaver/Killer Bow/Longbow) takes her gate; R: Mercenary 10 ×2 each turn 3–8 (southwest forts), turn 6: 7 Cavaliers (Hard) + Troubadour near the start. [S001, S003]
- STG-10B-03 Recruits: **Duessel** (Great Knight L8, green) — talk with Ephraim (also joins at the end automatically; S004 says the achievement wants the talk). **Cormag** (Wyvern Rider L9, enemy, moves from turn 4) — talk with Duessel or Tana. RA "Lance Instructor", "Aloof Lanceman II". [S001, S003, S004]
- STG-10B-04 Villages: north → Torch; south → **Hero Crest**. Drops: Secret Book (Fleet), Horseslayer/Javelin and Killing Edge/Javelin (Cavaliers), Lancereaver (Myrmidon), Elysian Whip (Cormag). **All NPCs (Duessel's cavaliers) alive → Knight Crest** (RA "For Your Troubles IV"). Armory. [S001, S003, S004]
- STG-10B-05 Route tension: S004 played 10B twice: once for the 5-turn clear, once for Cormag + Duessel + the Knight Crest. Our route must fit them in one clear or plan the split (see `missables.md`). [S004]

### 11B — Phantom Ship (Taizel)

- STG-11B-01 Objective: defeat all enemies. Fog of war. [S001, S003]
- STG-11B-02 Hard enemies: 10 + 44. Mogall 9, Gargoyle 8–9; R: the enemy ship brings Revenants 9–10 ×6, Bonewalkers 9–10, Wight L3, Entombed 3–4 (turn 2), Mogalls (turns 3–5), Gargoyles (turns 4–5), boss Deathgoyle L8 (turn 5, drops Short Spear). S001: much harder on Hard; deploy Seth and Duessel. [S001, S003]
- STG-11B-03 Recruits: **L'Arachel** (Troubadour L3) and **Dozla** appear turn 5 on a second ship — L'Arachel by Ephraim, Dozla by L'Arachel; or automatic at the end if alive. RA "Princess and Axe of Rausten II". [S001, S003, S004]
- STG-11B-04 No chests or villages. [S001, S003]

### 12B — Landing at Taizel

- STG-12B-01 Objective: defeat the boss (Cyclops L9, replaces Caellach at the start of enemy phase 1; drops Swordslayer or Hand Axe). [S001, S003]
- STG-12B-02 Hard enemies: 37 + 30. Cavalier 11, Shaman 10–11 ×10, Mage 11, Fighter 11, Pirate 11, Archer 10–11, Mercenary 11, Marisa (Myrmidon L5); R: monsters at the end of turn 1 (Bonewalkers 9–11, Mauthe Doogs, Baels, 3 Gargoyles by the player ship, Entombed), Hard-only Archer/Mercenary turns 3–4, Baels turns 4–7, Bonewalkers turns 8–10. No time pressure. [S001, S003]
- STG-12B-03 Recruits: **Ewan** (Pupil L1) — visit the northern village (the red house). **Marisa** — talk with Ewan; also joins at the end if Ewan was recruited and is alive. RA "Pupil of Saleh II", "Crimson Flash II". [S001, S003, S004]
- STG-12B-04 Drops: Elfire (Mage), **Guiding Ring** (Shaman), Short Bow (Archer). **Arena** (RA "Magvellian Gladiator III"). Vendor. [S001, S003, S004]

### 13B — Fluorspar's Oath (Za'albul Marsh)

- STG-13B-01 Objective: defeat all enemies. [S001, S003]
- STG-13B-02 Hard enemies: 44 + 14. Cavalier 11–12 ×20, Troubadour 12, Fighter 11–13, Archer 11, Soldier 11, Mage 12–13, Great Knight 5, Knight 11–12, Sniper 2, Shaman 12–13, Mercenary 13; boss **Selena**, Mage Knight L11, Bolting + Elfire, doesn't move; R: Brigand 11 (turns 3–4, raids the east village), Pegasus Knights 12 ×10 (turns 3–6, south), Pirate 11 (turns 7–8, raids the west village). [S001, S003]
- STG-13B-03 Recruits: Gerik (Mercenary L10) and Tethys (Dancer L1) automatic from turn 1. [S001, S003]
- STG-13B-04 Villages: west → Barrier; east → Talisman. Drops: Energy Ring (Troubadour), Dragonspear (Cavalier), Halberd/Hand Axe (Fighter), Zanbato (Mercenary). Steals: Red Gem (Great Knight), Speedwing (Mage). [S001, S003]

### 14B — Father and Son (Grado Keep)

- STG-14B-01 Objective: seize the throne. [S001, S003]
- STG-14B-02 Hard enemies: 42 + 39. Bishop 6 ×2 (Sleep/Shine), Druid 5 ×2 (Berserk), Shaman 13–14, Fighter 12–13, Myrmidon 12, Mercenary 13, Mage 13, Knight 13 ×13, Soldier 12, Archer 12–13, Sniper 5; R: Rennac turn 2 (south of the northeast chest), Fighters/Soldiers/Mercenaries/Knights/Myrmidons turns 2–4, Mages and Shamans turns 7–9, Shamans for 4 turns (Hard) after opening the treasure room, and on Hard a squad in the throne room when its door opens. Boss **Vigarde**, General L13, Spear, drops Knight Crest, on the throne. [S001, S003]
- STG-14B-03 Recruit: **Rennac** — talk with L'Arachel (free) or Ephraim (9,980 G). He loots the northeast then northwest chest and escapes northwest. Knoll (Shaman L10) joins automatically at the end. RA "The Rich Merchant II". [S001, S003, S004]
- STG-14B-04 Chests (S014 tiles): southern treasure room Guiding Ring (13,18), 10,000 G (14,18), Hammerne (15,18); Spear (27,1, northeast); Angelic Robe (3,1, northwest). Drops: Knight Crest (Vigarde), Shine or Sleep (Bishop), Red Gem (Druid), Door/Chest Keys (Knights, Shamans), Armorslayer (Mercenary), Longbow (Sniper), Swordreaver (Fighter), Hammer (Fighter R). Steal Body Ring (Archer). [S001, S003, S014]
- STG-14B-05 **Secret shop at tile (4,15)** (RA "Empire Emporium"). [S003, S004, S014]
- STG-14B-06 End: Gleipnir and Garm. Status staves: bring Restore; deployment order steers enemy staff targets (S001). [S001, S003]

## Chapter 15 — Scorched Sand (Jehanna desert)

- STG-15-01 Objective: defeat all enemies. Lords: the other twin rejoins (Ephraim, Duessel, Knoll arrive turn 2 enemy phase on Eirika's route; Eirika, Innes, Saleh from turn 1 on Ephraim's). A lord under L15 at the end of Ch 8 gets up to 6 automatic level-ups (max L15). [S001, S003]
- STG-15-02 Hard enemies (A / B): 46 + 31 / 45 + 31. Wyvern Rider 13 ×11, Paladin 4, Cavalier 14, Ranger 4, Troubadour 3, Myrmidon 13, Fighter 11–13, Mercenary 11–14, Berserker 5–6, Shaman 13 (one with Eclipse), Mage 13, Archer 14 (B); bosses **Valter** (Wyvern Knight L13, drops Fili Shield; Pierce) and **Caellach** (Hero L12, drops Hoplon Guard); R: Pegasus Knights 13 turns 3–5, Cavaliers turns 4–6, Shamans/Mages turns 8–9, a squad near Ephraim's start on turn 8. [S001, S003]
- STG-15-03 **Nine hidden desert items** (S014 trigger zones, x1,y1–x2,y2; identical on both routes): Warp (0,0–2,2); Silence (0,4–0,7); Body Ring (0,9–1,11); Wyrmslayer (5,9–9,12); Killer Bow (8,14–10,15); Swiftsole (14,11–18,13); Silver Card (18,0–22,2); Metis's Tome (20,7–23,10); Eclipse (22,15–23,21). A player unit that **ends its move** in the zone rolls: Thieves/Rogues always find it, others need a (Luck + 1)% roll (S003, S004); a failed roll resets the trigger so it can be retried (S014). RA "RNG Superstar": all 9 in one session, during Ch 15 only. [S003, S004, S014]
- STG-15-04 Village (southwest) → **Master Seal**. Drops: Devil Axe and Dragon Axe/Hand Axe (Berserkers), Luna (Shaman), Mend or Sleep (A) / Berserk (B) from a Troubadour; steal Guiding Ring (Eclipse Shaman), Elixir (Mage R). Shop and armory. [S001, S003]
- STG-15-05 End: Eirika's route gives Gleipnir + Garm; Ephraim's gives Audhulma + Excalibur (each route ends up with all four). Valni floors 7–8 open around here (X-07). [S001, S003]

## Chapter 16 — Ruled by Madness (Renais Castle)

- STG-16-01 Objective: seize the throne. [S001, S003]
- STG-16-02 Hard enemies A: 35 + 15 — Sage 10, Warrior 3–4, Druid 4–8, Shaman 16, Hero 5, Priest 3, Knight 13–14, Mercenary 14, Fighter 15, Mage 13, Swordmaster 3; R: 6 Great Knights + 4 Cavaliers + Thief when you enter the southern room/throne hall, Thief turn 12, Druids turns 13–15 (Hard). B: 42 + 15 — Druid 5–10 ×6 (Eclipse, Berserk), Warrior 8, Mercenary 15, Shaman 14, Monk 14, Fighter 12–14, Knight 8–12, Mage 14, Priest 12–14, Myrmidon 14, Soldier 14, Swordmaster 5; R: 6 Cavaliers + Great Knight on entering the castle, 2 Sages + 3 Rangers + Valkyrie near the throne, Thieves turns 6 and 17. Boss **Orson**, Paladin L13 (A: Spear + Silver Sword; B: Runesword + Silver Lance), on the throne. [S001, S003]
- STG-16-03 Recruit: **Myrrh** (Manakete L1) automatic from preparations. RA "The Real Easy Mode": Myrrh to L15 or higher before this chapter ends. Her Dragonstone has limited uses and can't be replaced (Creature Campaign page, S004). [S001, S003, S004]
- STG-16-04 Chests: west Tomahawk; northeast bottom 5,000 G, middle **Knight Crest**, top Talisman. Drops: Hero Crest (Hero on A / Warrior on B), Physic (Priest), Purge (Sage), Door/Chest Keys. Steals: Red Gem (Sage A / Great Knight R on B), Vulnerary (Priest), Lockpicks (Thieves), Elixir (Great Knight R, A only). [S001, S003]
- STG-16-05 End event: Sieglinde and Siegmund. The game then **offers to promote Eirika and Ephraim on the spot**; a lord you don't promote gets the Lunar Brace (Eirika) or Solar Brace (Ephraim) instead. [S001, S003, S014 ch16a event; resolves X-03]

## Chapter 17 — River of Regrets (Narube River)

- STG-17-01 Objective: defeat Lyon. [S001, S003]
- STG-17-02 Hard enemies: 25 + 39. Fighter 15, Paladin 4, Valkyrie 4, Hero 4 ×4 (ford the river from the south), Mage 17, Sage 4, Wyvern Rider 16, Swordmaster 5, Druid 3 ×3, Wyvern Lord 3, Berserker 3; R: Wyvern Riders 17 (turns 3, 5, 7, 9, 11), Druids + Cavaliers (turns 4, 6, 8), Paladin + Great Knight (turns 10, 12), Warriors for 5 turns after you approach Lyon. Boss Lyon, Necromancer L14, Fenrir + Nosferatu drop, on a gate. [S001, S003]
- STG-17-03 Recruit: **Syrene** (Falcoknight L1, green) — talk with Vanessa, Tana or Innes; also joins at the end if alive. Small death risk on Hard before you reach her (S001). RA "Graceful Syrene". [S001, S003, S004]
- STG-17-04 Drops/steals: Brave Axe (Hero), Guiding Ring (Mage), Fimbulvetr (Sage), steal Elixir (Valkyrie), steal Dragonshield (Berserker). End: Nidhogg + Vidofnir; **Rescue staff if Syrene and all four civilians are alive** (S014: the event checks Syrene plus four civilian units alive; RA "For Your Troubles V"). [S001, S003, S014; resolves X-04]

## Chapter 18 — Two Faces of Evil (Neleras Peak)

- STG-18-01 Objective: defeat all enemies. [S001, S003]
- STG-18-02 Hard enemies:34 initial +11 area-triggered reinforcements; up to24 Gorgons can also replace the24 eggs, not independent additional spawns. Gorgon Eggs L1–4 give50EXP when destroyed before hatching; atfullHP hatch into Gorgons4–7 which can act immediately. Gorgons5–15 (bossL15,DemonSurge/Stone), Mogall16,Gargoyle16–17. Hard reinforcements:Baels16,Gargoyles17. Lava deals10HP; fliers cannot cross abyss. Restore curesStone. [S001 US Difficult, S003, S014]
- STG-18-03 No chests, villages or rewards. Best single EXP source in the story (S001). [S001]

## Chapter 19 — Last Hope (Rausten Court)

- STG-19-01 Objective: protect Mansel for 13 turns **or defeat Riev**. Lose if a lord or Mansel dies. Fog of war. 17 deploy slots. RA "Rushing Riev": within 5 turns. [S001, S003, S007]
- STG-19-02 Hard enemies: 25 + 72. Knight 18, Myrmidon 18, Archer 17, Mercenary 18, Druid 5–6, General 4–5, Hero 5, Swordmaster 4, Fighter 17, Warrior 5, Sniper 5; R: Swordmasters + Great Knight turns 2–8, Warrior + Sniper turns 3/5/7, Mage Knight + Warrior + Paladin + Ranger turns 3–9, Heroes turns 4/6/8, **Thieves turns 6–7** (treasure rooms), Generals turns 9/11, Warriors turns 10/12. Boss Riev, Bishop L16, Aura drop, doesn't move (US). NPCs: Mansel (Pontifex L17), a Rausten General L1 and 8 Rausten Knights L5. [S001, S003]
- STG-19-03 Chests (S014 tiles): west room Runesword (2,11), Fenrir (4,11), Speedwing (3,12); east room Fortify (27,10), 5,000 G (27,12), Bolting (27,14). Drops: Brave Lance (General), Brave Sword (Hero), Brave Bow (Sniper). Steals: Goddess Icon (Archer), Lockpicks (Thieves). [S001, S003, S014]
- STG-19-04 **Secret shop at tile (26,7)** (RA "Orthodoxy Outlet"). [S003, S004, S014]
- STG-19-05 End: 10,000 G, Ivaldi, Latona; **Light Brand if at least six green units are alive at the end** (S014: the event counts living green units and needs 6 or more; S001 agrees). Keep Mansel plus at least five others alive; aim for all. RA "For Your Troubles VI". [S001, S014; resolves X-04b]
- STG-19-06 Route tension: S004's chapter had four achievements (clear, 5 turns, secret shop, Light Brand) and recommends doing them together. [S004]

## Chapter 20 — Darkling Woods (Black Temple approach)

- STG-20-01 Objective: seize the lair gate. 18 deploy slots. **No world map access from here to the end** (S001 strategy). [S001, S003]
- STG-20-02 Hard enemies: 50 + 107. Maelduin 4, Cyclops 4–6, Mogall 14, Gargoyle 15, Wight 3 ×22, Gorgon 6–7, Arch Mogall 5; bosses **Riev** (Bishop L17, Aura; moves if a unit enters range) and **Morva** (Manakete L18, Wretched Air, on the gate); R in four trigger-based sequences (Cyclopes, Deathgoyles, Mogalls, Maelduins, Elder Baels, Gwyllgis). [S001, S003]
- STG-20-03 Drops: many weapons from Wights (Steel Sword, Axereaver, Lancereaver, Killing Edge, Steel Blade, Spear, Longbow), Swordslayer and Elixir (Maelduins), Elixir/Antitoxin (Cyclops), Antitoxin (Gargoyle). No chests. [S001, S003]
- STG-20-04 Final-boss preparation corrected in END-11: conservativeUSHardHP+Def56/HP+Res51/AS23, actualforecastsmandatory. S001 strategy's51physicalbulk alone did not bound Ravager's potential55Attack from weapon/stat tables. Eirika/Ephraim/Seth/promotedL'Arachel reachturn1. [S001,S003]

## Final Chapter part 1 — Sacred Stone (Black Temple)

- STG-F1-01 Objective: defeat Lyon. Units deployed here carry over to part 2 (max 12). [S001, S003]
- STG-F1-02 Hard enemies: 36 + reinforcements. Gorgon 7–8 ×8, **Draco Zombie 10 ×2** (attacks ignore Defence), Elder Bael 5–7, Gwyllgi 5–8, Maelduin 8, Wight 5–6 ×19; R: Deathgoyles 6 ×4 (west entry), Arch Mogalls 6 ×5 (east entry), Wights for 10 turns if a unit **waits on the stairs below Lyon** (avoid that). Boss Lyon, Necromancer L18, Naglfar, doesn't move. Triggers mirror on Ephraim's route. [S001, S003]
- STG-F1-03 Chests: west **Master Seal**, east Angelic Robe. Wights drop Door/Chest Keys. [S001, S003; X-08]

## Final Chapter part 2 — Fomortiis

- STG-F2-01 Objective: defeat Fomortiis (Demon King L20, 120 HP, Demon Light/Ravager/Nightmare). Turn 1 he only summons 8 random promoted monsters (they don't act that turn); he re-summons when 3 or fewer summons remain and Nightmare can't be cast; Nightmare sleeps allies within 3 tiles when at least 5 can be hit. Kill in two turns with the Sacred Twins or effective weapons. [S001, S003]
- STG-F2-02 Ending: clearing gives "To Slay the Beast" and, on Hard, "The Sacred Stone" (RA). An Epilogue save unlocks the Creature Campaign (Extras → Map). [S001, S003, S007]

## Tower of Valni (Frelia; world map)

- STG-VAL-01 Unlocks after Ch 8. One floor opens per chapter: floor 1 after Ch 8, 2 after 9, 3 after 10, 4 after 11, 5 after 12, 6 after 13, 7 and 8 around Ch 15 (X-07). 8 deploy slots. Retreating ends a run. Enemies are randomly generated monsters; higher floors have chests with D-rank items and gold; the floor 8 Cyclops may drop a stat booster or Master Seal. [S001, S003]
- STG-VAL-02 Floor bosses (S003): 1 Entombed L1; 2 Maelduin L1 (Tomahawk); 3 Elder Bael L3; 4 Gwyllgi L4; 5 two Entombed L5 (Chest Keys); 6 Wight L6 (Brave Sword); 7 Deathgoyle L6; 8 Cyclops L7 (Battle Axe + random item). Floor chests: 3 → 3,000 G; 5 → two random items; 6 → three random items + 5,000 G; 8 → Blue Gem. Floor 7 is a five-tower map cleared tower by tower; floor 8 fires arrows down alternating side passages each turn. [S003]
- STG-VAL-03 Creature Campaign recruits: Caellach (clear floor 3), Orson (clear floor 6), Riev (defeat 200+ enemies in one run, without retreating), Ismaire (clear floor 8 once), Selena (clear floor 8 three times). [S001 Valni and Creature Campaign pages, S003, S004]
- STG-VAL-04 Hard modifier: Valni uses the Ch 4–14 band (+3 US / +5 Japanese effective levels). [S001 version differences]
- STG-VAL-05 Early floors (2026-12-09): S014 tower1/2/3-eventinfo.h each ends on rout; floor 3 ChestMoney(3000,10,3) confirms the northern chest. Floor 2 eastern strip x17–19/y1–17 activates an AI change and clears flag 8, enabling the next player-phase reinforcement event. tower-eventscript.h and events_script_utils.c EventScr_FloorClearInTower confirm proceed/return flow; retreat ends a climb. Use S003 p05 for fixed boss classes/weapons; do not treat its listed stats as Hard thresholds. S001 floor subpages blocked, optional paste P11–P13; game scripts settle the actionable gap independently.
- STG-VAL-06 Floors 4–5: S014 tower4 has rout and no turn/area reinforcement events; tower5 has two random-list chests at (6,9)/(14,14) and reinforcements from turn 2 for duration 5 (2–6). S003 p05 supplies Gwyllgi/Hellfang boss F4, two Entombed/Fetid Claw with Chest Keys F5, and the NW/SE staircase spawn locations. Ewan's Shaman needs Flux; S003 map-mode shop table sells it at Port Kiris/Bethroen for 900 G. [S014 tower4/5-eventinfo.h; S003 p05, map-mode shops]
- STG-VAL-07 Floor6: Wight/Brave Sword (S003 p05); SW random chest (2,18), north-central random chests (10,1)/(12,1), NE 5,000 G chest (19,1). Rout before floor transition; open all four first. No turn/area reinforcement events in S014 tower6-eventinfo.h. Training group rotates because eight slots cannot hold all six promotion candidates, both support partners and the safety team at once.

## Lagdou Ruins (Jehanna; world map)

- STG-LAG-01 Unlocks after Ch 19. Ten floors in a row, monsters random; chests with D-rank items and gold; monsters may drop stat boosters, gems, Master Seals. Floor 10's only chest gives a Member Card 10% of the time (backup if Rennac's is lost). [S001, S003 hints]
- STG-LAG-02 Creature Campaign recruits: Glen (clear floor 5), Valter (clear floor 7), Hayden (200+ kills in one run), Fado (clear floor 10 once), Lyon (clear floor 10 three times). Floor 10 has several Draco Zombies (S004). [S001, S004]
- STG-LAG-03 Hard modifier: Lagdou uses the Ch 16–Final band (+4 US / +6 Japanese). [S001 version differences]
- STG-LAG-04 ~~Gap: no per-floor data~~ **Resolved 2026-12-09** from S001 floor subpages (fetched for this named gap): STG-LAG-05 to STG-LAG-08. S003 has no Lagdou page at all (its index lists none).
- STG-LAG-05 Every floor: rout; lose if a lord dies or army is wiped. Deployment varies: S001 floor1–3 tables8, floor4 table10, floor5 table9; an eight-unit group fits the firstfive. Earlier summary's floor3 nine was incorrect. Random groups surround fixed bosses. [S001 floor pages]
- STG-LAG-06 Enemy counts (start + reinforcements): F1 40+10, F2 50, F3 45+17, F4 36+3 (3 Thieves), F5 31+3 (3 Thieves), F6 42+14, F7 27+24, F8 40+12, F9 43+3, F10 10. About **450 per climb**; 200 kills arrive around floor 4–5 (Hayden). Hard levels rise from about 11–17 (F1) to 18–20 (F8–F10); F10 is ten Draco Zombies L18–20 that only move when a unit enters their range. Bosses: F1 Wight, F2 Cyclops, F3 Wight, F4 Gwyllgi, F5 Maelduin, F6 Elder Bael, F7 Gorgon, F8 Deathgoyle, F9 Cyclops, F10 Draco Zombie. [S001 floors 1–10]
- STG-LAG-07 Fixed items: boss gems F3 Blue Gem, F5 White Gem, F7 Black Gem, F10 Gold Gem; F7 chest a gem (White 20% / Blue 50% / Red 30%); F10 chest White Gem 90% or **Member Card 10%**. Random-table chests: F3 (tomes, steel weapons, gems), F4 (killer weapons; slayer/reaver weapons), F5 (silver weapons; staves), F8 (Wyrmslayer / Dragonspear / Dragon Axe). Thieves on F4–F5 carry Lockpicks; F6/F8 Cyclops and Wights carry Door Keys. [S001 floors 3–10]
- STG-LAG-08 Gold from fixed gems alone, sold: Blue 5,000 + White 10,000 + Black 15,000 + Gold 20,000 + F7 chest (expected 5,250) + F10 chest (90% White, expected 9,000) ≈ **64,000 G per climb**, before random drops and chest weapons. [derived from STG-LAG-07 and S003 gem sale values]

## Skirmishes and other world-map content

- STG-SKM-01 After Ch 8, every chapter clear or visit to Valni/Lagdou can spawn monster skirmishes on: Za'ha Woods, Adlas Plains, Bethroen, Teraz Plateau, Za'albul Marsh, Hamill Canyon, Narube River, Neleras Peak, Melkaen Coast. A skirmish on a path blocks movement until cleared (retreating also clears it). Strength scales with location (Za'ha easiest, Melkaen Coast hardest). Fog is random. Enemies, gear and gold drops are random. [S001 Skirmish]
- STG-SKM-02 Skirmish drops include promotion items: Elysian Whip (Elder Bael, Cyclops, Deathgoyle), Guiding Ring (Elder Bael, Cyclops, Arch Mogall, Gorgon), Hero Crest (Elder Bael, Cyclops, Wight), Knight Crest (Elder Bael, Cyclops, Maelduin), Ocean Seal (Cyclops), Master Seal (Elder Bael, Cyclops, Wight). [S004]
- STG-SKM-03 Arenas exist only in Ch 5, 10A and 12B, can't be reached outside those chapters, and a unit that dies there is dead. [S001 Arena]
- STG-SKM-04 Caer Pelyn has a vendor but no skirmishes after 11A/12A. Melkaen Coast never hosts a story chapter. [S001 Caer Pelyn, Skirmish; S003 world map]
- STG-SKM-05 Entering any battle node (story chapter, skirmish, Valni or Lagdou) calls `WmRemoveRandomMonsters`, so a dungeon visit wipes every band on the map; on return from a dungeon with no bands left, `NewGmapTimeMons` spawns a new set. In the post-game the same spawn runs whenever no bands remain. [S014 `worldmap_main.c` WorldMap_CallIntroEvent, WorldMap_GenerateRandomMonsters]
- STG-SKM-06 Band count starts at one and rises to at most three with story progress; a band on a shop node closes that node's shops until it's gone; the lords aren't required in a skirmish; sword Bonewalkers and Wights can carry a Runesword (sword rank raised to use it). Single source; low impact (all read off the map and preparations screen in play). [S018]
- STG-SKM-07 Melkaen Coast's group (event 200, chapter 0x39) always loads one generated Lv 20 Elder Bael (monster row 28, boss class in vanilla) among Lv 13 monsters. [Reforged pack R-S02 clean-ROM read, `frelia-melkaen.txt`] Its north-east corner placement and its often valuable, sometimes undroppable item are reported by S018 only; route text treats the item as random and says to inspect and steal.

## Creature Campaign

- STG-CC-01 Start: Extras → Map → pick an Epilogue save. No story; Valni, Lagdou, skirmishes, shops, supports. Three skirmishes spawn at the start and on every Valni/Lagdou visit. Some shop stocks change. Ten bonus recruits (STG-VAL-03, STG-LAG-02). [S001, S003]
- STG-CC-02 Secret shops in Grado Keep, Jehanna Hall and Rausten Court sell stat boosters (all but Swiftsole), crests and more; Member Card needed. [S003 secret shops]
- STG-CC-03 Supports keep growing here; a clear save that never viewed supports can be used to fill the support log (S001 suggests a separate slot). [S001]
- STG-CC-04 Super trainees: after **both routes are cleared**, Ross, Amelia and Ewan can take a second trainee class and then a third "super trainee" class on later files; they also appear in the second save's Creature Campaign. [S003 super trainees, S001]
- STG-CC-05 Dragonstone, Sacred Twins and Hammerne can't be bought. [S001]

- STG-VAL-08 Floors7/8 pass: S003 p05 five-tower progression and returning Gargoyle pairs after towers3/4/5; alternating outer arrow passages on8. S014 tower7/tower8-eventinfo and shared tower-eventscript retained privately; floor8 Blue Gem chest(11,8). Entry starts atfloor1, not a floor selector.
- STG-15-06 Valter Pierce can ignore Defence. Raw maximum US Hard Spear Attack33 (Str21+Mt12), Speed19: a Hoplon Guard carrier with HP34 and attack speed16 survives one Pierce and avoids a double. MIX +3 effective levels merits a conservative preparation margin HP38/AS20, followed by actual-stat checks. Use saved boosters/safe training before entering; no readiness verify or reroll. Caellach's Guard/Valter's Shield are fixed drops if safe steals are unavailable. [S001 roster, S003 weapons/skills, MOD-06]
- STG-16-06 Chests from S014: Tomahawk(3,12), NE Talisman(20,1), Knight Crest(20,3), 5000G(20,5). Reserve promoted enemy/reinforcement finishing kills for Myrrh15 before seize, use both passive guards, avoid unnecessary stone counters. Dragonstone50 uses, no repair/replacement. [S003 items, S004 Real Easy Mode, S014 ch16a-eventinfo]

- STG-17-05 Phase pass: S014 ch17a-eventinfo confirms three recruiters and vendor(1,20). S001 Hard strategy requires urgent Dance-assisted escort, multiple crossing guards; S014 ending checks Syrene and allfour civilians alive. Lyon USHard45–47HP,23–25Mag,11–13Spd,17–18Def,20–21Res; stationarygate, Fenrir/Nosferatu. No Physic promised by this vendor: S001 strategy conflicts with S003 inventory.
- STG-18-04 Phase pass: S014 ch18a-eventinfo/script confirms four area-trigger groups and Hard-only loaders. S001 distinguishes11 new reinforcements from24 possible hatched replacements. Shadowshot/Stone requires siege-range/Restore checks; no all-eggs-unhatched achievement.
- STG-19-07 Phase pass: twoRogues for6chests, goldfirsteast, convoySpeedwing toavoid enemySteal. S001 strategy warns thiefSpeed can exceedRennac. Secretshop26,7/westdoor3,15 fromS014. Sixgreen includesMansel;13defendedturns ends atturn14event. RievUSHard50–52HP,19–20Spd,16–17Def,19–20Res; stationaryAura. Ch20Aura is not marked drop, so if defenceendingmissesAura collect inPCh19 instead. [S001, S003, S014]

- STG-LAG-09 Firstfive pass: floor1 pairs easternstairs6–10; floor3 NW/centre random chests, NE3000G, BlueGem boss; floor4 NEkiller/SWspecialist chests, thieves4/8/9; floor5 NWtome/centresilver/SEstaff chests, thieves2/4/8, WhiteGemboss. S001 Items/Reinforcements read in full; no sourcewrittenstrategy exists, route is original safe-group synthesis. Moulder chosen staffS after earlierAtraining; Barrier4WEXP/use,18uses from freshA covers70.
- STG-20-05 S014 ch20a-eventinfo newlycaptured confirms gate11,11 and4area triggers. S001/S014 supersede S003's conflation of trigger/global sequences: NE3Cyclopswaves, N/SfourDeathgoylewaves, centralMogalls; global5–6Gargoyles,16/18/20Maelduins,17/19/21Deathgoyles,20/22/24/26/28ElderBaels/HardGwyllgis. Morva rawAttack37–38 inclweaponStrbonus/might, ignoresDef; HP39/AS11 is conservativeUSprep, MIX41/13 thenactualchecks. Riev moves here. NoAura drop promised. [S001 US Hard, S003 monsterweapons, S014]

- STG-F1-04 S014 ch21a-eventinfo: westMasterSeal2,18/eastRobe21,18; doors4,19/18,19; Wighttriggerrectangle10,5–12,6. EndingMNC3(0x16) usesGotoChapterWithoutSave (eventscr.c), so no normal inter-part save. Same12; retryentirefinalefromslot1. LyonEUSHard74–76HP,30Mag,15–17Spd,26–27Def,30Res. [S001,S014]
- STG-F2-03 ConservativecountersurvivalboundsEND-11; turn1summononlystillallowsplayerphasecounters. Summonsarriveturn1notact; iftwo-turnkillunavailablewithdraw/clearsummons/Restore, avoid5sleepeligiblealliesclusterednear mobileboss. Letfullendingplay andsaveEpilogueslot1; retainChapter8slot2. [S001,S003,S014]

- STG-09B-05 S014 ch9b-eventinfo:greatdoor12–13,17–18;throne22,7;Restore7,1/2500G18,1/OceanSeal23,1. Tanaalreadyblueunarmed,safeifleftstill;AmeliaEphraim/FranzTalkafterdoor. GhebUSHard47–48HP,19–20Str,6–7Spd,13–14Def,5–6Res,only1range. Range2killavoidsweaponchangeandpreservesKillerAxedrop. SerafewRestore2000/Torchstaff1000. [S001,S003,S014]
- STG-10B-06 S014 playerturn4 changesCormagAI, notS003end4;3CavalierIDs89/8a/8b survivalchecks. Torchvillage9,2/HeroCrest4,12,shop8,14/9,14. Freshpreserved events_udefs.c gives Berangate18,13,Duessel11,13,Cormag21,18; no copied mapasset. Q2copy2→3 mandatorysafeguard, onlyusetimedcopyifmainclear>5turns. Maintakesallrecruits/reward/loot;newp02-ch10b-timed-copy coversBreakingBeran, thenreturnmain2. ExistingIDfive-turnretainedforfullclear. No assumptionofcombined5turnsuccess.
- STG-11B-05 S014 ch11b confirmsbridges3/NPCship5,stairpairs4–6,Hardextra5Mogalls/westfliers. S001 count4extraMogalls+4Gargoyles+Deathgoylewest5. Boss38–39HP,14–15Str/Spd,13–14Def,5–6Res,ShortSpear. Sethrear/Duesselfront/Ephraimrecruitgroup;ordinaryfog/combinedrangechecks. [S001,S003,S014]

- STG-12B-05 S014ch12b village5,5 recruitsEwan; house6,9ordinary, vendor4,1. UnitplacementMarisa13,3; unarmedbaitandEwanTalk. BossUSHard60–62HP,15–17Str,9–10Spd,15–16Def,10–11Res,HandAxe/Swordslayer. KeepHandAxeequippedvia2rangekills forSwordslayerdrop. Hardships3–4/WestBaels4–6/EastBaels5–7/Bonewalkers8–10. S001arenamapreopenblocked;R04optionalcorroboration,uniqueArenaterrainlabelused,noinventedcoordinate. [S001privateraw,S003p03,S014]
- STG-13B-05 S014village4,18Barrier/17,13Talisman;events_udefsSelenaREDAends10,12. Gerik/Tethysblue1. USHard39–40HP,14–15Mag,17–18Spd,11–12Def,18–19Res;Bolting3–10/5uses,Elfire1–2. PureWater/Barrierbaitmusttakesurvivablepositivedamage;allotherunitsinrangestillpotentialtargets. Guardvillageswhile5shotsdeplete;noflightshortcutassumed. [S001,S003animatomes,S014]
- STG-VAL-09 Pfirstvisitusespreviouslysettled1–5flooractions, PirateRoss10plusfloor5concretetarget. Ch12RingforArturBishopat10/lightSintent;benchlevelsoptional. OceanSealreservedRossBerserkerinP08. No reretrievalofblockedfloorURLs.

- STG-14B-07 Phasepass:S014ch14b-scriptconfirms4treasuryShamanpairwavesHard and1six-casterthronewave;S001VigardeUSHard53–55HP,21–23Str,11–12Spd,20–21Def,12–13Res,Spear/GreatShield. FreeRennacLArachel/9980Ephbackup;twosupportedapproacheswithRestore. ChestRingreservedKnollSummonerafterclear. ShopPhysic3750/Barrier2250withoutP'sSilverCardyet;buyspareslaterafterdesertdiscount. Knolljoinsend14B,onechapterbeforeE's15arrival.
- STG-VAL-10 Psecondvisit:RossPirate10+OceanSeal→Berserkerrequired;KnollShaman10+Ch14Ring→Summonerrecommendedbeforetraining. Optionalfloor1–6groupaimsKnolldarkA/ArturlightA,repeatlowerfloorsifshort. Flux900Bethroen/Taizelmapvendor,Lightning630Bethroen. Reusedfloor6BraveWight/fourchestcoordinatesSTG-VAL-07;no newfetchforsettledfloors.

## Conflicts and resolutions

- **X-14** Cormag10Bactivation: S003 saysafterturn4, S014 TurnEventPlayer4/CHAI and S001sayturn4. Routeusesplayerturn4andchecksrange. Settledfromscript,notverify.

- **X-13** Ch15 Eirika northern/SW reinforcements: S003 p04 gives7/8, but S001 and S014 ch15a-eventinfo establish northern Shamans8–9 and SW squad8 (turn macro start8,duration2). Use8/9; no unresolved verify.

- **X-01** Ch 9A villages: resolved by S014 tile events, STG-09A-05. The Rapier village is both south and east of the Dragonshield village.
- **X-02** Ch 3 Pure Water steal: S001 Brigand; S003 "Fighter outside the throne room". The Hard roster has no Fighter in Ch 3 (S001), so S001 stands.
- **X-03** Ch 16 braces: S001 "automatic"; S003 "if you don't class-change the lord". Resolved by S014: the event offers an immediate promotion; declining gives the brace.
- **X-04** Ch 17 Rescue: S001 "recruit Syrene + all civilians"; S004 "all green units". Resolved by S014: Syrene alive + four civilians alive.
- **X-04b** Ch 19 Light Brand: S001 six NPCs; S003 "many knights"; S004 "at least 4 besides Mansel, including the General". Resolved by S014: 6 or more living green units at the end.
- **X-05** Cormag's recruiters: S004 says Eirika, Ephraim, Tana or Duessel and used Tana in 13A. Resolved by S014 (talk events): **13A only Eirika**; **10B only Duessel or Tana**. S001 agrees. S004's Tana-in-13A advice is wrong.
- **X-06** Ch 14 secret shop stock: S003's 14B table omits Barrier, Physic and Lockpick listed for 14A; its secret-shops page gives one combined table. Low impact; check S014 shop lists in phase research.
- **X-07** Valni floor 7: S001 "complete Ch 15"; S003 lists floor 7 as available from "15+" (i.e. during Ch 15's world map). Both put floor 8 after Ch 15. Low impact.
- **X-08** Final part 1: S003 lists a Runesword and gold from the stair Wight reinforcements; S001 doesn't. Those Wights only spawn if you wait on Lyon's stairs, which the route avoids.
- **X-09** Lagdou Ruins unlock: S003 FAQ says after Ch 18; S001 (Lagdou page) says after Ch 19, and S002 part 24 first sees it on the world map after Ch 19 (opening of Ch 20 on Eirika's route). Settled: **after Ch 19**. STG-LAG-01 already says so.
- **X-10** Hard EXP: S003's kill-EXP formula has no difficulty term; S001 (Difficulty → Difficult) says Hard reduces kill EXP, most for promoted units. Unresolved; low impact because the route plans levels with targets and budgets (systems.md SYS-13, rates.md RATE-08).

## S002 cross-check (per chapter)

LP parts 1–27 play Eirika's route (Normal); parts 28–50 play Ephraim's route (**Hard**); 51–65 Valni and Lagdou; 66–94 supports. For every chapter, every recruit S001 lists appears in the matching part (Vanessa and Moulder appear in the Ch 2 parts). Named items the LP never mentions are mostly drops and keys shown only in its images (the capture has no images); no LP statement contradicts S001 or S003. Notable non-mentions: 10B's Knight Crest reward and 9A's Angelic Robe (the LP player may have missed them). The check script lives in the private scratch area; the result is summarised here.

- X-12 Ch 5 loss condition: S002 says Natasha dying is a game over; S001 lists only Eirika. Used S001; moot under zero-loss (phase-notes/e04-e06.md).
- **X-15** Ch16 Ephraim second Thief: S001 says turn 17; S014 ch16b-eventinfo `TurnEventPlayer(0, EventScr_089FCDC0, 16)` says turn 16. Use 16. Low impact (late, east edge).
- STG-20-06 Ch20B = Ch20A: same events, triggers, Seize(11,11) and byte-identical enemy tables (Riev and Morva included). Ephraim seizes. [S014, ROM]
- STG-F1-05 Final Chapter B mirrors A left–right: chests unchanged (Master Seal west, Angelic Robe east); key Wights west (Door + Chest Key) and one east (Door Key); crossing the middle east brings Arch Mogalls from the upper west, the middle west Deathgoyles from the upper east, once each; stair Wights 10 waves; Lyon and part 2 unchanged. [S014, ROM]
- STG-CC-06 Game code: Riev/Hayden unlock at ≥200 post-game kills in the current run, checked at each floor move and on Retreat; Selena/Lyon at 3 post-game full clears (story clears don't count); recruits join at the next preparations; no save between floors (MNC3). Secret shop stocks per location and prices in phase-notes/cc01-cc03.md. [S014]
- STG-LAG-10 Floors 6–10 from S014 ruin6–10 and ROM: F8 bridges over a void appear/vanish on fixed turns (never end a turn on one); F8 west chest dragon weapons effective vs Draco Zombie; F10 Draco Zombie raw Attack ≤ ~44 on Difficult; Glen/Valter/Fado flags on F5/F7/F10 clears after the ending. Details in phase-notes/cc01-cc03.md. [S001, S014, ROM]
