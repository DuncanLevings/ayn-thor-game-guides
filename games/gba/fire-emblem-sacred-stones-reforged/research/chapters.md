# Chapter reads — Reforged v1.0.4, Lunatic

Per-chapter research records for Stage 4, read from the patched ROM (R-S02) with the batch 5 chapter reader (RF-21) and the batch 9 map decoder (RF-47). Private raw output: `source-notes/rom/chapters/R/<id>.txt` (events, units, loot) and `source-notes/rom/maps/<id>.txt` (terrain grid). Vanilla comparison from the same reader run on the clean ROM (`chapters/V/`).

Conventions:
- **Levels** are the unit-data levels. On Lunatic every red unit with character ID 0x3C or higher (generic enemies and nearly all bosses; not recruitable enemies such as Lucan or Alice) gets the chapter's **bonus levels** on load (RF-46). "Lv 4 (+2)" means listed level 4, two bonus levels.
- **Positions** are landmarks; columns and rows (counted from the top-left, zero-based) are kept only here, as research notes, for Stage 4 to turn into landmarks. Some opening loads list the spawn square before the unit walks in.
- "vanilla:" notes what changed against the clean ROM.

## Prologue — The Fall of Renais (0x00)

- Map 15×10: a peak-ringed pass; a river with a bridge in the north-west, open ground in the south-east. Lunatic bonus **+2**.
- Enemies: **Valter** (Dracoknight Lv 5, Javelin; vanilla Wyvern Knight with Silver Lance) on the east edge with two Wyvern Riders; **O'Neill** (Fighter Lv 4, Iron Axe) in the south-east corner with two Fighters (vanilla: one at Lv 2, now both Lv 1).
- Eirika receives the Rapier at the start (as vanilla).
- The end cutscene loads Vigarde (now with a Blight Lance) and Lyon with Grado knights; not fought.

## Ch 1 — Escape! (0x01)

- Map 15×10: castle and gate in the north-west, lake in the north-east, cliffs along the west, houses (no visit events) north-centre and east, a fort in the north-centre, peaks in the south-centre. Bonus **+2**.
- Enemies: **Breguet** (Knight Lv 4, Iron Lance) and six Soldiers/Fighters by the castle gate; vanilla had one Soldier at Lv 2 and two Fighters at Lv 1, now Lv 3 and Lv 2.
- Franz and Gilliam arrive on turn 2 (player phase).
- Reinforcements: a Soldier and two Fighters enter at the south-east corner **once**, at the start of the player phase after a unit first stops in the western half (columns 0–7) (RF-36).
- Green: a Frelian Cavalier and Mercenary near the gate.

## Ch 2 — The Protected (0x02)

- Map 15×15: villages in the north-west (two, under the roofs at row 2) and south-west corner; an armory west of centre; forts east of centre and in the south-west; peaks dividing the map diagonally. Bonus **+3**.
- Enemies: **Bone** (Brigand Lv 4, Steel Axe; vanilla Iron Axe) in the east; Brigands, Archer and two Vagabonds; one Vagabond drops a Vulnerary. Bone is a Lunatic skill carrier (Wrath, RF-25).
- Reinforcements: two Brigands from the west edge on turn 3.
- Green: Ross and Garcia (recruit by talking, as vanilla).
- Villages: north-west left **Red Gem**, north-west right **Elixir**, south-west **Goddess Icon** (vanilla: Pure Water).
- Armory: **Iron Blade, Javelin, Hand Axe** (vanilla: the basic Iron/Slim set).
- A Bazba load in the opening is part of the cutscene.

## Ch 3 — The Bandits of Borgo (0x03)

- Map 17×16, an indoor fortress: throne room in the north-east, a long north hall with three chests, a central pillar hall, a south-west room with one chest, doors at the north-west, centre and south. Bonus **+3**.
- Boss: **Bazba** (Brigand Lv 6, Steel Axe and Hand Axe) on the throne.
- Enemies: Vagabonds (one with a Steel Sword), Mercenary (Iron Blade), Archer, Thief (Stiletto, Vulnerary), Brigands. **Drops:** a Brigand near the west door drops a **Door Key**; a Brigand in the south drops a **Chest Key**.
- Colm (green Thief) arrives on turn 1 at the west edge; Neimi talks to recruit (as vanilla).
- **Chests** (all changed from vanilla's Iron Lance, Hand Axe, Iron Sword, Javelin): north hall **Steel Sword**, **Steel Bow**, **Burglar Axe** (axe that lets the wielder steal); south-west room **Swiftcaps** (+1 Movement).
- End cutscene loads the Grado generals; not fought.

## Ch 4 — Ancient Horrors (0x04)

- Map 15×15: a river crossing the map west to east with two bridges; villages in the north-centre and south-west; mountains on the west edge; forests scattered. Bonus **+3**.
- Enemies: 16 monsters (vanilla: lower levels): Revenants Lv 2–4, Bonewalkers Lv 3–4 (Iron Sword), Mogalls Lv 1–3 (Evil Eye), an **Entombed** Lv 1 in the south-east.
- Turn 2: three Bonewalkers (Iron Lance) on the east edge.
- Area reinforcements: four Revenants (one with Fetid Claw and a Vulnerary) at the start of the player phase after a unit first stops in the southern band (rows 9–14, columns 0–14) (RF-30).
- L'Arachel, Rennac and Dozla arrive green at the north edge on turn 1 (enemy phase).
- Villages: north-centre **Steel Axe** (vanilla Iron Axe); south-west: **Lute** joins (Mage Lv 4, Fire, Vortex, Vulnerary; Vortex is a new tome effective against fliers).
- **New end event:** L'Arachel offers **one** weapon of your choice: Light Brand, Crest Lance (follow-ups happen immediately), Garish Axe (better offensive growths) or Stormbow (a kill grants another action). The menu loops until you confirm. A Stage 4 decision step.

## Ch 5x — Unbroken Heart (0x05, Ephraim)

- Map 22×19, a castle: throne in the north-centre room; west room with two chests behind a door; water channels in the north-east and south; stairs between levels. Bonus **+3**.
- Boss: **Zonta** on the throne, now a Rebel Lv 1 (promoted) with Lancereaver and Steel Blade (vanilla Mercenary Lv 8); a Lunatic carrier (Precision). Objective: seize the throne. Corrected in Stage 4 from dump R/05: **Tirado** appears only in the opening scene here; he is fought in Ch 8 (Cleave).
- 31 enemies: Soldiers, Knights, Archers, Mages, Shamans, a Monk (Flash), Cavaliers, a Chevalier (Steel Axe), Fighters, a Mercenary (Iron Blade).
- **Drops:** Knight in the south-west (Door Key), Mage on the west side (Chest Key), Fighter west of centre (Chest Key), Fighter in the north-west corner (Draught). Vanilla's Elixir-dropping Archer is gone.
- **Chests** (west room): **Energy Ring** and **Javelin** (vanilla: Elixir, Killer Lance).
- Clear in **10 turns or fewer** to unlock Ch 5xx (RF-20).
- **Cracked wall** (terrain 0x1B) on the east side of the starting area opens into the long central hall; HP **20** (chapter field 0x2C; vanilla 50). Shortcut: 23 tiles start→throne instead of 47 (Stage 4; author hint FEU #142).

## Ch 5 — The Empire's Reach (0x06)

- Map 15×21, a walled town: armory in the north-west, villages in the north-west, north-centre, east and south-east, a vendor west of centre, an **arena** in the east; fences and stairs crossing the middle. Bonus **+3**.
- Boss: **Saar** (Veteran Lv 1, promoted, Javelin) at the north edge.
- A Commander (Knight Lv 10, Heavy Spear, **drops it**); Soldiers and Fighters Lv 5–7; Archers; a Mercenary (Iron Blade); a Fighter with a **Dragonshield** (not a drop).
- **Joshua** (red Myrmidon Lv 5, Killing Edge) east of centre: Natasha recruits him (as vanilla).
- Reinforcements: Brigands on turn 2 at the south-east (one holds a **Body Ring**, not marked as a drop), turn 5 on the east edge, turn 7 at the north-east. **Lunatic only:** turn 9, four Cavaliers and a Chevalier from the south edge.
- Villages: east-centre **Armorslayer**, south-east **Provoke** (staff: makes an ally draw enemy attacks for a turn), west **Secret Book**, north-west **Torch** (vanilla: Dragonshield and Guiding Ring among them).
- Armory: **Lancereaver, Axereaver, Swordreaver, Mageseeker**. Vendor: **Shatter** (tome effective against armour), Heal, Vulnerary, Pure Water.
- Chapter-clear event gives a **Sacred Scroll** (+5% to all growths) **only if all four villages were visited**: the ending scene (0x9F2090) checks the four village flags before giving it (Stage 4 ROM read).

## Ch 5xx — Unbent Will (0x54, new)

- Map 20×14: peaks along the west and north-west, a river with bridges through the centre and north-east, a house north-centre, forts in the north and the centre. Objective: escape. Bonus **+3**.
- Opening enemies: **Bram** (Warrior Lv 1, promoted, Steel Axe, **drops a Body Ring**) in the north-east with a Soldier; ten more Soldiers, Cavaliers, Fighters, a Pegasus Knight, a Monk and an Archer. A Fighter in the south-centre drops an **Elixir**.
- Turn 5: **Valter** (Dracoknight Lv 7, Killer Lance) with two Wyvern Riders from the west edge. Turn 7: two more Wyvern Riders. Turn 8: a General (Silver Lance), Warrior (Silver Axe) and Druid (Sariel tome) at Lv 10 from the south-west.
- Saving Glen means defeating Valter instead of escaping (RF-20); consequences in RF-42 and RF-48.
- Stage 4 reads: escape tiles on the north edge, top-left road (location cmd 0x13, two tiles); house north-centre is flavour only. Valter's death-quote row sets flag 2 (ends the chapter); Bram's sets none, so Bram must die first for the Body Ring. Player units: Ephraim, Forde, Kyle (Orson gone).

## Batch 10 evidence and limits

Read 2026-12-09. R-S02: chapter dumps `07`, `08`, `09`, `38`, `0a`, `0b`, `17`, `18`, corresponding maps and clean-ROM comparisons. Additional event reads are preserved privately in `source-notes/rom/batch10-events.txt` (entry flags, talk targets, counters, reward conditions and route choice). R-S03's Loot and Shops tabs were cross-checked from Ch 6 through both Ch 10s, including the route-split row. That sheet covers 1.0.2; current ROM values take precedence. Held items below are **not drops** unless explicitly called drops; recruitment brings a recruit's inventory, and other held valuables need a separate stealing action. Spawn positions do not always equal the unit's final square after its entry movement.

These are Stage 2 research notes, not a route skeleton or finished strategies. District opening world-map visits remain outside this batch; RF-34 remains the access-table evidence.

## Ch 6 — Victims of War (0x07)

- Map **29×20**, fog range **3**: wooded plain in the west, a fort just east of centre, a village near the south edge, and a mountain/peak barrier around the eastern civilians. Bonus **+3**.
- Opening combat roster: **24 red units** and three green civilians (excluding the opening Eirika/Seth scene). **Novala**, Shaman Lv 10, uses **Miasma** instead of vanilla Flux and carries the Lunatic **Natural Cover** marker (RF-25). The **Bael** in the north-east is now Lv **10**, up from vanilla Lv 1. Most soldiers are Lv 7–8 before bonus levels; threats include a Halberd Fighter, Horseslayer Knight and mobile cavalry in the north.
- **Drops:** north-side Troubadour's **Elixir**. The Horseslayer Knight south-east of the central fort holds a **Red Gem**, not a drop. Vanilla's Iron Blade and Halberd drops are removed.
- **Lunatic turn 5**, player phase: one Chevalier and two Cavaliers enter on the **west edge**, spread north and south of the central approach (0,9 / 0,11 / 0,13). Vanilla Difficult used turn 4 and three Cavaliers.
- South village: **Antitoxin**. Clear reward: **Master Seal**, replacing Orion's Bolt, **only if all three civilians survive**. Reward script 0x13C09F8 checks all three alive before giving it. No recruit or shop event.
- The civilian/monster area scripts also contain movement events near the mountain passage (24–27,8 and adjacent rows); these are not additional unit-load waves. Do not infer another reinforcement from their presence.

## Ch 7 — Waterside Renvall (0x08)

- Map **20×22**: castle gate on the north island, two causeway bridges immediately south of it, a river crossing in the lower half, houses in the west and south-east. Bonus **+4**; no fog.
- **Murray**, now a **Chevalier Lv 13** (vanilla Cavalier Lv 12), has **Steel Axe, Silver Bow, Master Seal** and drops the **Master Seal** (vanilla Knight Crest). Two Archers enter with his gate group; generic enemies are largely Lv 8–9.
- **Other drops:** west-side Mage's **Pure Water**; central Mage's **Talisman**. A Fighter on the **north-east bank** (17,6) holds an **Energy Ring**, **not a drop**. Vanilla's Energy Ring was held by the central Mage; Reforged moved it and made that Mage's replacement Talisman droppable.
- No reinforcement loads, chests, villages or shops. The turn-1 enemy-phase event is Murray's speech, not a wave. Two house visits exist (1,15 and 17,21); no item gift was found in their scripts by the chapter reader. R-S03 records 10 EXP each; this batch did not trace the house-EXP helper.

## Ch 8 — It's a Trap! (0x09)

- Map **24×24**, castle interior: throne at the north-centre, two chests in the north-west room, one in the north-east room, entrance halls in the south, and water dividing the west hall. Bonus **+4**.
- **Tirado**, General Lv 1, carries **Silver Lance and Hand Axe** and the Lunatic **Cleave** marker (RF-25). A promoted **Rebel Lv 1** Commander in the north-west drops **Zanbato**. The main opening roster is 27 enemies plus **five Lunatic-only** enemies: Fighter, two Thunder Mages, Shaman and Mercenary. The opening's other Tirado/Soldier list is a scene, not an extra combat group.
- **Drops:** north-east Fighter's **Chest Key**; east Knight's **Door Key**; east Soldier's **Draught**; Commander’s **Zanbato**. **Chests:** north-west **Angelic Robe**, **Hammer**; north-east **3,000 G**. Vanilla had Angelic Robe, Elysian Whip and Silver Sword.
- **Turn 2**, player phase: **Ephraim, Forde and Kyle** enter from the **south-west**. Their earlier trained versions are used; dump load levels are not instructions to reset their stats. The opening Orson load is a scene, not a recruit.
- **Turn 5**, player phase: two Cavaliers and a Chevalier enter from the **same south-west passage** (0,21–23).
- **Area wave, once:** stopping in the **upper central halls below/around the throne room** (columns **5–15**, rows **0–10**) clears flag 0x0C; next player phase loads two Thunder Mages at the **north wall**, one on either side of the throne approach (5,0 / 15,0), and a **Luna Shaman carrying a droppable Speedwing** below the central wall (10,13). Evidence: area script **0x9F3234**, wave **0x9F3250**; opening sets the gate. This is not a fixed-turn wave.

## Route split — A New Journey / Castle Frelia (0x38)

- The event group is shared with the early Frelia visit. Its raw reader output merges both branches: **do not total its 10,000 G and 5,000 G gifts** or treat its Caellach/Selena scene loads as a playable battle.
- The post-Ch 8 branch at **0x1D8A604** gives **10,000 G**, then reaches the Eirika/Ephraim selection (text **0xC14**, call **0x0864CD**). The **5,000 G** gift at **0x9FF3E4** belongs to the earlier Vanessa/Moulder introduction branch. R-S03 independently records **10,000 G at the route split**.
- Both choices remain present. Use the established **Iron Mode off** Copy/Restart findings (RF-27) for the eventual two-route save plan; this batch did not run a device test or establish a new save-menu timing claim. Eirika's branch retains surviving Kyle and Forde, with separate dialogue branches for one or both alive; it is not a forced loss of those units.
- On Lunatic the Tower still remains closed here (RF-14); do not carry over vanilla's post-Ch 8 Tower access.

## Eirika Ch 9 — Distant Blade (0x0A)

- Map **28×24**, a coastal town and harbour: shops in the north-west, one village midway down the west coast, another by the south-east docks, with Binks on the southern dock. Bonus **+4**.
- **Binks**, Berserker Lv 5, has **Devil Axe, Hand Axe, Wild Fetters** and drops **Wild Fetters**. A **Sniper Lv 2** in the north-west drops a **Dragonshield**; a Mercenary near Binks (17,21) holds a **Talisman**, not a drop. Opening combat list: 23 enemies plus six Lunatic-only Archers/Pirates. Cutscene Fado and Grado generals are not combat recruits/enemies here.
- **Tana** joins for this route (Pegasus Knight Lv 4). **Amelia** arrives red on **turn 5** with a Veteran and two Soldiers at the **south-west entrance** (2,23): Recruit Lv 1, **Harpoon and Speedwing**. **Eirika or Franz** recruits her. The turn-12 script withdraws Amelia and her escort before the chapter-ending sequence: recruit before that departure, rather than assuming unlimited time.
- **Villages:** west coast **Speedwing** (vanilla Dragonshield); south-east harbour **Haste** (vanilla Rapier). **Rennac's Angelic Robe** is an end-event reward conditional on **both village visit flags 8 and 9** (checks at 0x17E0C24 / 0x17E0C30), not an unconditional chapter-clear gift.
- Reinforcements, player phase: **turn 2**, Poison Axe Pirate on the **north-west coast** (5,0); **turns 3–4**, Mercenary + Mage from that north-west approach (7,0 / 4,0); **turn 4**, another Soldier + Mercenary there. **Lunatic turns 5–6**, Pirate + Fighter from the same approach. On the **south dock edge** (14,23 / 17,23): two Archers **turn 3**, two Fighters **turn 4**, two Mages **turn 5**. Amelia's turn-5 group is separate. Ranges with entry flag 0 run on each listed turn.
- **North-west vendor:** Mend, Unlock, Vulnerary, Antitoxin. **Armory:** Black Fang, Steel Blade, Silver Sword, Hex Lance, Hand Axe, Runed Axe, Short Bow. The 1.0.2 sheet also lists Thunder/Shine/Luna in the vendor, absent from the 1.0.4 chapter shop list; do not use the older list here.

## Eirika Ch 10 — Revolt at Carcino (0x0B)

- Map **20×31**: narrow mountain approach from the north-west, gate in the north-east beyond a double door, arena and houses along the upper road, a fortified refuge west of centre, and a broad southern basin. Bonus **+4**.
- **Pablo**, now **Light Sage Lv 7**, has **Divine** and drops an **Energy Ring**; Lunatic carrier **Soul Shackle** (RF-25). Opening combat enemies: 34 plus six Lunatic-only. The latter include a promoted **Rebel Lv 1** (13,13) holding a **Red Gem**, replacing vanilla's Mercenary. Another Red Gem is held by a Myrmidon near the northern gate (15,3). A Soldier on the road below the doors (11,10) drops a **Door Key**.
- Green **Innes** (Sniper Lv 1, Silver Bow, White Gem, Elixir), **Gerik** (Mercenary Lv 10, Steel Blade, Vulnerary, **Master Seal**) and **Tethys** (Dancer Lv 5, **Fa's Lullaby, Ninis's Grace, Body Ring**) begin in the **western refuge**. Recruitment talks: **Eirika or Tana → Innes**; **Innes or Tethys → Gerik**; **Innes or Gerik → Tethys**. **Gerik → Marisa** recruits the red Myrmidon Lv 12 in the **southern basin**, with Shamshir and Vulnerary. Talk targets and allegiance changes read directly from scripts.
- **Turns 2–5**, player phase: two Brigands **each turn** from the **east edge**, one by the upper mountain road and one beside the refuge's southern approach (19,9 / 19,18).
- **After Gerik recruits Marisa**, flag 0x0D clears; on the **next player phase**, once, a **five-flier** group enters from the **south-west edge** (four Pegasus Knights and a Falcoknight; one Pegasus Knight holds a **Talisman**, not a drop), and a **Paladin, Cavalier, Chevalier and Ranger** enter from the **south-east**. **Lunatic adds three Pegasus Knights on the north-west edge** (0,6–8). Thus all three groups use the talk trigger on Lunatic; the sheet's flier “turn 9” is play-specific timing, not a fixed arrival. Evidence: talk **0x9F4724**, wave **0x9F4750**.
- Three northern houses and an arena; no chest or item-giving village event in the reader output. House EXP helper was not traced in this batch. Arena's Lunatic five-use limit is RF-14.

## Ephraim Ch 9 — Fort Rigwald (0x17)

- Map **25×21**, fort interior: outside approach at the north-west, broad western hall, four-tile door block in the south-centre, upper corridor with three chest rooms, throne in the north-east. Bonus **+4**.
- **Gheb**, Warrior Lv 5, has **Killer Axe, Steel Bow, Wild Fetters**, dropping **Wild Fetters**. A **Sniper Lv 1** in the lower western hall (7,17) drops **Dragonshield**. Other drops: **Chest Key** from the north-corridor Mage, **Door Key** from the southern Veteran, **Door Key** from Tana's guard. Held valuables: **Red Gem** on the Longbow Archer (15,12), **Goddess Icon** on the north-west Myrmidon (7,4).
- **Amelia** is Recruit Lv 1 with **Harpoon, Speedwing, Vulnerary**, red near the upper corridor (12,8); **Ephraim or Franz** recruits her (talk list re-read with 16-byte entries, 2026-12-10). Earlier Amelia/Soldier and Tana/guard loads in the opening are staging lists, not duplicate recruits. **Tana** is blue and imprisoned in the upper part of the fort (16,4); the opening's inventory-free load must not be read as a droppable reward.
- **Chests along the north wall:** west **Dragonshield**, middle **3,000 G**, east **Haste**. Vanilla: Restore, 2,500 G, Ocean Seal. R-S03's middle **Horseslayer** is an older-version mismatch; current chest event is gold, not an item.
- **Finite area/door waves**, beginning at the next player phase after release; counters decrement after each wave and re-arm its event only while nonzero (RF-51):
  - Stop in the **western hall above the southern road** (columns **3–7**, rows **10–16**): **one Lunatic-only** group of three mounted units from the **south-east road** (24,20); counter 0 set to 1.
  - Stop on the **south-centre road/door approach** (columns **7–17**, rows **17–20**): **one Shaman** from the **south-west stairs** (3,20), **two consecutive player phases**, Lunatic only; counter 1 set to 2.
  - Open any tile in the **large southern door block** (12–13,17–18), which sets flag **0x11**: **two Cavaliers** from the **north corridor entrance** (14–15,0), **two consecutive player phases**; counter 2 set to 2.
  - Enter the **upper corridor beneath the chest rooms** (columns **6–24**, rows **3–4**): **four mounted units** from the **east edge** (three around 24,15–17, one at 24,4), **three consecutive player phases on Lunatic** (one on other settings); counter 3 set to 3 on Lunatic.
- No map shop or item-giving village. This batch traced the counters, not the enemy AI's movement decisions.

## Ephraim Ch 10 — Turning Traitor (0x18)

- Map **23×20**, coastal crossings: northern village on the west side of the starting road, two bridges across the central water, south-west village and shops, forts in the south-east, gate on the eastern headland. Bonus **+4**.
- **Beran**, Ranger Lv 7, **Killer Bow and Longbow**, becomes the active gate boss in the **turn-1 enemy-phase scene**, replacing Selena. The intermediate Valter/Selena loads are scene actors. **Beran is marked as a Lunatic skill carrier here** (RF-54 corrects RF-C4): the active scene embeds a marker on character **0x5B** at **0x17E45C4**. R-S04 lists **Hawkeye**; RF-75 confirms his active death-flag grant, including enemy-phase counter-kills and full-slot replacement. Selena's separate Stormcall carrier event is in Fluorspar's Oath, not this chapter.
- Green **Duessel** (Great Knight Lv 8, Silver Axe, Javelin, Vulnerary) and **three Mercenaries** begin around the southern bridge. **Ephraim → Duessel** recruits him; **Duessel or Tana → Cormag** recruits the red Wyvern Rider Lv 9 with **Steel Lance, Halberd, Master Seal**, accompanied by two Wyvern Riders. Cormag's group is loaded by the opening script, not a vanilla turn-3 arrival. The earlier Cormag Lv 4 and Duessel Lv 5 lists are scene actors.
- **Drops:** **Secret Book** from the Fleet on the **north-west sea edge** (0,3). Cormag's Master Seal is flagged droppable, but recruitment retains it without killing him. Held valuables: **Goddess Icon** on the northern Archer (7,3), **Red Gem** on the Pirate at the south coast (11,19). Opening threats include Ballista Fleets, Luna Shaman and Halberd Chevalier. Lunatic adds four Pirates/Fighter, including a **Burglar Axe** Pirate on the south coast (15,19).
- **Turns 3–8**, player phase: Vagabond + Mercenary **each turn** from the **southern forts/headland** (14,15 / 17,15). **Turn 6**: five Cavaliers and a Troubadour with Physic/Mend enter from the **north edge behind the starting army** (17–19,0); Lunatic adds **two more Cavaliers**.
- **Villages:** north **Torch**, south-west **Master Seal**. **South-west armory:** Black Fang, Steel Blade, Hex Lance, Silver Lance, Hand Axe, Runed Axe, Short Bow. **Vendor:** Mend, Unlock, Vulnerary, Antitoxin.
- Chapter-ending script **0x17E1538** runs on **turn 11 player phase** or the earlier objective flag (shared event flag 3, so once). Its **Angelic Robe** reward requires **all three green Mercenaries alive** (IDs 0x89–0x8B). They do not become additional playable recruits. Preserve them even after Duessel joins.

## Batch 11 evidence and limits

Read 2026-12-09. R-S02: chapter dumps `3d`, `3e`, `0c`, `0d`, `19`, `1a`, their maps, talk lists and clean-ROM comparisons. The Ch 11 chapters are the ROM's own titled entries **0x3D Creeping Darkness** (Eirika) and **0x3E Phantom Ship** (Ephraim); the clean ROM uses the same IDs and titles. Generic enemy levels stay close to vanilla in these chapters (averages within about one level either way); the difficulty rise comes from the Lunatic bonus (+4 here, RF-46), Lunatic-only groups and stronger weapons. Held items are not drops unless called drops.

## Eirika Ch 11 — Creeping Darkness (0x3D)

- Map 22×18: a ruined fortress in the centre and east (a west room with a chest, a centre hall with a chest, a north-east pillared room with a chest), stairs and doors between them; open fields on the west and south edges. Bonus **+4**.
- 41 monsters at Lv 8–10: Bonewalkers (some with Longbow, Poison Bow, Poison Sword or a **Hex Lance**), Revenants, Mogalls, Gargoyles, Mauthe Doogs, an Entombed in the west room, a **Wight** (Lv 5, Steel Sword, holds a Talisman) at the south-west corner.
- **Deathgoyle** (Lv 8, promoted) in the south-east group **drops a Master Seal**.
- **Drops:** a Bonewalker by the north-east room (Chest Key); a Bonewalker in the south-east group (Chest Key); turn 9, a Bonewalker at the south-west corner (Chest Key).
- **Lunatic only:** turn 8, three Bonewalkers at the north-east corner; turn 12, three at the south-west corner (Toxin Lance, Javelin, bow).
- Green **L'Arachel** and **Dozla** start in the south-centre; **Eirika talks to L'Arachel**, then **L'Arachel talks to Dozla**.
- **Chests:** west room **Restore**; centre hall **Master Seal** (vanilla Short Spear); north-east room **Secret Book**.
- The end scene loads Glen, Valter and wyverns (not fought).

## Ephraim Ch 11 — Phantom Ship (0x3E)

- Map 21×19 of open sea: the party's ship on the west side; the phantom ship appears mid-map on turn 2 (its units load on sea squares, so the map changes by event; the static layer shows only the west ship). Bonus **+4**.
- Opening: 10 fliers (Mogalls, Gargoyles, one with a **Hex Lance**) around the ships.
- **Turn 2:** the phantom ship's crew, 21 monsters (Revenants, Bonewalkers with bows, lances and swords, two **Entombed**, a **Wight** holding a Talisman).
- Turn 3: two Mogalls at each west corner. Turn 4: two Gargoyles at the north-east corner and two Mogalls at the south-east corner. Turns 4–6: two Bonewalkers on the phantom ship.
- **Turn 5:** a **Deathgoyle** (Lv 5, **drops a Master Seal**; vanilla dropped a Short Spear) with two Gargoyles from the west edge; **Lunatic only:** two more Gargoyles there and a Mogall at the north and south edges. Green **L'Arachel** and **Dozla** arrive at the east edge; **Ephraim talks to L'Arachel**, then **L'Arachel talks to Dozla**.
- **Scylla:** Neimi on the one-square trigger on the phantom ship (RF-C3) loads her.

## Eirika Ch 12 — Village of Silence (0x0C)

- Map 20×30, a peak maze: the gate in the top-centre; a vendor in the north-east; two village tiles in the west-centre; a winding valley down to open ground in the south-west. Bonus **+4**.
- Monsters at Lv 9–10: Baels (Sharp and Poison Claws), Tarvos (Silver Axe, Steel Axe), Gargoyles, an Entombed, Mogalls and others.
- **Maelduin** (Lv 10, Devil Axe, Poison Bow) at the gate; no drop now (vanilla dropped a Steel Bow).
- A **Terror** Wight (Lv 8) in the north-east **drops a Dragonspear**. Vanilla's Horseslayer-dropping Gargoyle is gone.
- A revenant-type unit named **Fado** loads near the gate in the opening scene; the script removes it (and the scene copy of Ewan) before play (e16 phase notes).
- Area reinforcements (RF-36; each group once): entering the northern half (columns 8–19, rows 0–9) brings four Gargoyle-led monsters from the north-west corner (+1 on Lunatic); entering the middle band (rows 10–15) or the north-west block brings groups from the south corners (+2 on Lunatic).
- West-centre village tiles: one gives a **Rune**, the other is **Ewan** (Pupil, Fire, Energy Ring, Vulnerary), who joins on visiting. Vanilla's Barrier gift is gone.
- **Vendor:** Elfire, Divine, Miasma, Restore, **Master Seal**, Vulnerary, Elixir, Antitoxin.

## Eirika Ch 13 — Hamill Canyon (0x0D)

- Map 25×16: canyon floor with peaks along the north-west and south-west; forts scattered, mostly in the east and north. Bonus **+4**.
- 20 opening enemies at Lv 10–13 (Archers with Silver Bow, Longbow and a Poison Bow holding a **Red Gem**; Veterans, a Ranger, Paladin and **Justicar** (holds a Talisman); Priests with Sleep/Haste and Physic/Pure Water; a Cavalier).
- **Aias** (Great Knight Lv 10, Short Spear, Silver Blade, Runed Axe) and **Caellach** (Hero Lv 9) start on the east side; Aias **drops a Plate Shield** (more Def, less Spd; vanilla Knight Crest). Both are Lunatic carriers (RF-25). On Lunatic they also return from the north-west on turn 12 or when the objective flag is set (RF-43).
- **Amelia** (red Recruit Lv 4) appears only if not recruited earlier (flag 0x86, vanilla); **Eirika or Franz** talks.
- **Turn 3:** **Cormag** (Wyvern Rider Lv 9) with two Wyvern Riders from the south-west; **Eirika talks to Cormag**. His Master Seal is flagged as a drop but stays with him if recruited. The opening scene differs if Glen was saved (RF-42).
- **Turn 2:** a Mercenary (Zanbato) and Fighter in the north-west (vanilla Zanbato drop removed). **Turns 5–9:** Cavaliers from the north-east and south-east corners.
- **Turn 6:** a second **Pablo** (Light Sage Lv 9, Divine, holds a **Blue Gem**) with nine Remnants from the west edge (one Brigand holds a Body Ring; a Warrior holds a Swordreaver). **Lunatic only:** two Cavaliers with them; six Javelin Soldiers in the south-west at the start.
- **Groth:** Dozla talks to Groth after Groth's flag event (RF-20). 
- **5,000 G** gift and Mansel with Rausten knights (green) at the north edge in the ending event (turn 12, or earlier by the objective; once).

## Ephraim Ch 12 — Landing at Taizel (0x19)

- Map 21×31: a walled port town in the north (vendor and arena at the north-west, a village west-centre, an inn centre-west); docks and two ships in the south. Bonus **+4**.
- **Caellach** (Hero Lv 12, Tomahawk, Silver Axe, **holds a Hoplon Guard**) in the north-east; **not a skill carrier here** (his Ambition marker is in Scorched Sand, 0x0F/0x1C; marked-skill-transfer.md, corrected 2026-12-10).
- **Marisa** (red Myrmidon Lv 12, Shamshir) in the north-centre; **Ewan talks to her**.
- A **Commander** (Berserker Lv 8) on the south-east ship **drops a Dragon Axe**. A **Light Sage** (Lv 3) in the north-east **drops a Null Brace** (more Res, less Spd). Held (steal): a Shaman's **Blue Gem**, a Mercenary's **Master Seal**.
- 37 opening enemies: Pirates, Archers, Monks (Flash), Mages (Elfire), Shamans (Miasma, Luna), a Chevalier with a Swordreaver.
- **Turn 2 (once, RF-43):** monster groups including a Cyclops (Swordreaver) and an Entombed at the north edge. **Lunatic only:** small groups on turns 3–10.
- Green **Saleh** and **Ewan** at the west edge; the west-centre village also holds **Ewan** (Pupil, Fire, **Dragonshield**, Vulnerary) as a visit recruit.
- **Vendor:** Elfire, Divine, Miasma, Restore, **Master Seal**, Vulnerary, Elixir, Antitoxin.

## Ephraim Ch 13 — Fluorspar's Oath (0x1A)

- Map 22×22: a river delta with many channels and bridges; villages in the east-centre and south-west; peaks in the north-east and south-east corners; sea at the south-west. Bonus **+4**.
- **Selena** (Mage Knight Lv 11, Bolting, Elfire) in the east-centre; a Lunatic carrier (Stormcall).
- Enemies at Lv 11–13, fewer than vanilla (40 vs 48): Cavaliers, Paladin, Justicar, Ranger, Knight (Killer Lance), Shamans (Miasma, Luna), a Mercenary (Zanbato), a Fighter (Hammer), a Mage holding a **Speedwing**.
- **Drop:** a Troubadour in the centre **drops an Energy Ring**. Vanilla's Dragonspear, Halberd and Zanbato drops are gone.
- Reinforcements: turns 3–6 Pegasus Knights from the south edge; turns 7–8 a Pirate at the south-west corner.
- **Gerik** and **Tethys** join as blue units at the east edge by event; talks Ephraim ↔ Gerik, Gerik ↔ Marisa, Tethys ↔ Ewan exist (supports or recruit lines; check in play).
- Villages: south-west **Rune**, east-centre **Talisman** (vanilla Barrier gone).

## Batch 12 evidence and limits

Read 2026-12-09. R-S02: chapter dumps `0e`, `1b`, `0f`, `1c`, `10`, `1d`, `52`, `53`, their maps, talk lists and clean-ROM comparisons (no clean-ROM entry exists for 0x52/0x53). **Numbering (RF-57):** Reforged inserts **Beyond Escape as Ch 16**, so vanilla's Ruled by Madness becomes **Ch 17** and later chapters shift by one (the author's notes call Darkling Woods Ch 21). Beyond Escape comes straight after Scorched Sand (Ch 15). Held items are not drops unless called drops.

## Eirika Ch 14 — Queen of White Dunes (0x0E)

- Map 25×27: Jehanna Hall, an indoor fortress. The throne room is in the upper middle; a long west corridor runs down the left edge; a pillared east wing; south halls with chest rooms; a sandy courtyard in the south-east. Bonus **+4**.
- Boss **Carlyle** (Swordmaster Lv 11, Windshear) on the throne beside green **Ismaire**. On the first enemy phase, Caellach, Lyon and a small group (Veteran with Heavy Spear, Sniper) appear in the centre as part of a scene.
- 42 enemies at Lv 12–13 plus promoted units: Monks (Shine), a Bishop (Divine, Berserk), a Druid holding a Goddess Icon, Shamans, Knights (one Horseslayer), Archers (one **Mystic Bow**: swaps places with the target), a Savant (Killing Edge), Fighters.
- **Door and chest keys** drop from several Knights and Soldiers (one Knight drops a Chest Key).
- **Rennac** (Rogue Lv 4, Main Gauche: can't be countered) in the east wing; **Eirika or L'Arachel talks**; he joins for a token fee. He **drops a Member Card** if killed.
- **Lucan** (Ranger Lv 8, Cleaver Bow) loads as an enemy in the north-west only if he wasn't hired in Port Kiris (RF-41).
- **Chests:** Rescue (was Hammerne), Unlock (was Dragonspear), Short Spear (was Spear), **Energy Ring**, **Talisman** (was Guiding Ring), **10,000 G**.
- **Secret shop** (needs the Member Card), west side: Ninis's Grace, Thor's Ire, Fa's Lullaby (new dance items), **Master Seal**, Elixir. Vanilla's Crests and Killer weapons are gone from it.
- Reinforcements: a Longbow Archer from the south hall, turns 5–8; three Soldiers, turns 6–8; groups that start once a unit reaches the west corridor's north end or the south-west halls (RF-36).

## Ephraim Ch 14 — Father and Son (0x1B)

- Map 29×31: Grado Keep, a symmetric indoor castle. Throne at the top centre; locked door blocks in the middle; a chest room in the centre; stair rooms at each corner. Bonus **+4**.
- Boss **Vigarde** (General Lv 13, **Runeglaive**) **drops a Master Seal** (vanilla Knight Crest).
- **Alice** (General Lv 8, drops a Dragonspear) loads as an enemy in the north-east only if she wasn't hired in Bethroen (RF-41).
- Enemies: Bishops, Druids (one holds a **Goddess Icon**, one a **Red Gem**), a Sage and a Dark Sage (door and chest keys), Veterans and a Rebel (door keys), Archers with Mystic Bows (one holds an **Energy Ring**, one a **Dragonshield**), Myrmidon (Lancereaver), Sniper.
- **Rennac** arrives on turn 2 at the east edge; **Ephraim or L'Arachel talks**. Drops a Member Card if killed.
- **Chests:** centre room **Talisman** (was Guiding Ring), **Rescue** (was Hammerne), **10,000 G**; north-east corner **Short Spear**; north-west corner **Angelic Robe**.
- **Secret shop** (Member Card), west side: same stock as Ch 14 Eirika.
- Reinforcements: pairs from the edges on turns 2, 3, 4 and 7–9; opening the chest-room door brings a Shaman pair on its inner stairs for four turns on Lunatic (two otherwise); **Lunatic only:** opening the throne-room door brings two groups of three inside it, once (corrected 2026-12-10, p07 notes).

## Ch 15 — Scorched Sand (0x0F Eirika, 0x1C Ephraim)

The two routes share the map and treasures; enemy placement differs a little.

- **Objective: defeat Caellach** (chapter data, batch 13).
- Map 24×22: desert. A lake and the vendor at the north-centre (armory beside it); a village at the west edge; ruins in the south-east; cliffs through the north-east; forts scattered. Bonus **+4**.
- **Boss change:** **Valter is gone** from this chapter (he moves to Beyond Escape). **Caellach** (Hero Lv 12, Tomahawk) takes the boss spot and **drops a Hoplon Guard** (negates enemy crits). Eirika: south-east by the ruins; Ephraim: centre.
- **Drops:** Eirika: a **Commander** Paladin in the south (Brave Lance). Ephraim: a **Commander** Savant in the north-east (Brave Sword), a Shaman (Master Seal), a Sniper (Speedwing). Both: a Seraph Knight in the north-west holds an Energy Ring.
- Enemies: Pegasus and Seraph Knights in the north, Mages with **Shatter** (anti-armour) and **Vortex** (anti-flier), Berserker (Devil Axe), Warriors (Killer Axe, Silver Axe), Savants (Lancereaver, Silver Blade, **Wyrmslayer** on Ephraim's).
- A placeholder **Bandit Hero** (Lv 6, no items) loads at the boss spot or centre in a separate group; probably part of a scene. Check in play.
- Reinforcements: Pegasus pairs from the north edge on turns 3–6; groups on turns 8–9; an enemy-phase group on turn 2 (Eirika).
- **Hidden desert treasure** (searched by standing in the area; same on both routes): east desert **Limpet** (a staff you receive: it makes a space explode when an enemy steps on it), north-west corner **Dragonshield**, north-east corner **White Gem**, west edge **Secret Book**, west-centre **Body Ring**, centre-south **Elixir**, centre-east **Swiftsoles** (+2 Movement), south-east edge **Berserk**, west edge **Silence**. Vanilla's Metis's Tome, Warp, Silver Card, Wyrmslayer, Killer Bow and Eclipse are gone; the vanilla Master Seal gift is gone.
- Village (west edge): **Goddess Icon**. Armory: Windshear, Short Spear, Devil Axe, Longbow. The ending gives the four sacred weapons (Gleipnir, Garm, Audhulma, Excalibur) as in vanilla.

## Ch 16 — Beyond Escape (0x52 Eirika, 0x53 Ephraim) — new chapter

- Map 17×30: a mountain pass running north–south. Your party starts in the south; a village sits in the south-west pocket; the middle has houses, a vendor and an armory on the east side; the north is a narrow road between peaks, with forts at the top. Bonus **+5**.
- Boss **Valter** (Dracoknight Lv 13, Killer Lance, Spear) in the north pass with a large wyvern wing; he **drops a Fili Shield**.
- 43 opening enemies, the same on both routes: about fifteen Wyvern Riders (Steel Lance or Axe; one Horseslayer, one Toxin Lance), a Wyvern Lord (Silver Axe), and a ground group around the middle (Warrior, Brigand, Knight with Axereaver, Priest, Myrmidon, Mercenary with Lancereaver, Chevalier, Troubadour, Mage with Shatter).
- **Drops:** a Hero in the centre-east (**Dragonshield**); a **Commander** Sniper on the west side (**Brave Bow**).
- Reinforcements: turn 2, Brigands from the south-west corner; turn 6, a Great Knight group from the south-east corner; turns 7–8, four Wyvern Riders from the north edge.
- **Glen (Eirika only, RF-42):** if saved in Unbent Will, arrives green at the south-west corner on turn 5. **Eirika or Cormag talks to him**; if he survives and Cormag is in your army, Cormag gets **Kinship** (+2 Str and Spd). Ephraim's version has no Glen.
- A placeholder **Bandit Dracoknight** (Lv 0) loads in the south-centre; probably a scene unit. Check in play.
- Village (south-west): **Wyrmslayer**. **Vendor:** Rune, Physic, Dragonshield, Elixir, Pure Water, Antitoxin. **Armory:** Lancebane, Axebane, Swordbane (new "-bane" reavers, very strong against the named weapon), Silver Bow.
- **Objective: defeat Valter** (chapter data, batch 13).

## Ch 17 — Ruled by Madness (0x10 Eirika, 0x1D Ephraim)

- Map 22×28: Renais Castle. Throne room at the top centre; a chest column on the east side of the top; a chest room at the west-centre; pillared halls in the east and south-centre; an outside strip with forest along the west and south. Bonus **+5**.
- Boss **Orson** (Paladin Lv 14) **drops a Duskblade** (new sword, Mt 16).
- **Eirika:** a **Commander** Dark Sage in the south-west **drops a Null Brace**; a Druid near the throne **drops a Master Seal**; a Sage drops a Red Gem; a Hero in the east holds an **Angelic Robe**; a Veteran and a Druid drop Door and Chest Keys. **Lunatic only:** a General, Knight (Horseslayer), Swordmaster (Killing Edge) and others.
- **Ephraim:** a **Commander** Hero in the south-west **drops a Plate Shield**; a Sage near the throne **drops a Master Seal**; a Rebel (Wyrmslayer) drops a Door Key; a Myrmidon in the far south holds a **Master Seal**; Veteran and Shaman drop keys. **Lunatic only:** two Swordmasters (Killing Edge) and a General near the throne, and others.
- **Thieves** with **Stiletto** (negates Def): Eirika: turn 11 from the east hall (drops a Lockpick); Ephraim: turn 6 in the south (drops a Lockpick) and turn 11 in the east.
- **Chests:** top-east column **5,000 G**, **Brave Sword** (Eirika) or **Brave Lance** (Ephraim) (vanilla Knight Crest), **Tomahawk** (was Talisman); west-centre room **Recover** (was Tomahawk).
- Reinforcements from the south-west corner (Great Knights, Mage Knights), the south edge and a Thief arrive **once**, the turn after a unit first stops in the throne-room half or the south-west hall (turn script has no counter; corrected 2026-12-10, e22 notes).

## Batch 13 evidence and limits

Read 2026-12-09. R-S02: chapter dumps `11`, `1e`, `12`, `1f`, `13`, `20`, their maps, talk lists and clean-ROM comparisons; objectives from the chapter data's goal text. **Last Hope's main army** loads through an event slot that the chapter reader doesn't follow, so it was decoded by hand from the beginning scene's slot values (private: `source-notes/rom/last-hope-units.txt`). Reforged numbering (RF-57): River of Regrets is **Ch 18**, Two Faces of Evil **Ch 19**, Last Hope **Ch 20**; both routes use the same titles. Held items are not drops unless called drops.

## Ch 18 — River of Regrets (0x11 Eirika, 0x1E Ephraim)

- **Objective: defeat Lyon.** Map 23×21: a river delta. Lyon stands at the gate in the north-east; peaks cover the north-west; a vendor sits at the south-west corner; forts at the west edge and south-east. Bonus **+6**.
- Boss **Lyon** (Necromancer Lv 15) **drops Sariel** (new dark tome, Mt 18; a kill restores half HP). Vanilla's Fenrir/Nosferatu drop is gone.
- **Drops:** a **Commander** Sage by the north-east (**Fimbulvetr**); a **Commander** Berserker (Eirika) or Warrior (Ephraim) in the north-west (**Brave Axe**).
- Enemies: a wyvern wing in the north-west corner (Wyvern Riders Lv 16, a Wyvern Lord), Fighters, a Paladin (Axebane on Eirika's, Axereaver on Ephraim's), a Mage Knight holding an Elixir, Heroes, Berserkers and Warriors in the south-centre, a Light Sage, a Swordmaster near Lyon (holds an **Energy Ring** on Eirika's). Ephraim's Wyvern Lord holds a **Goddess Icon**.
- Green Frelian knights and fliers start in the west and south as allies. Green **Syrene** (Falcoknight) with four civilians in the north-centre; **Tana, Innes or Vanessa** talks to her.
- Reinforcements: two Wyvern Riders from the north-west corner on turns 3, 5, 7, 9 and 11; groups on turns 4, 6 and 8; Great Knights from the west edge on turns 10 and 12; a Warrior pair at the south-east corner on each of the five turns after a unit first stops in the north-east (counter 5; corrected 2026-12-10, e23 notes).
- **Vendor** (south-west): Bolting, Luce, Fenrir, Silence, Limpet, Speedwing, Elixir, Pure Water, Antitoxin. Vanilla's armory is gone.
- The ending gives **Nidhogg**, **Vidofnir** and a **Juna Fruit** (vanilla Rescue).

## Ch 19 — Two Faces of Evil (0x12 Eirika, 0x1F Ephraim)

- **Objective: defeat all monsters.** Map 23×28: a valley maze between cliffs, open flats in the north-east and south-west. Bonus **+6**.
- A **Gorgon** (Lv 15, Demon Surge, Stone, Shadowshot) in the north-east; a Lunatic carrier (RF-25). Two more Gorgons (Lv 5–8) in the north-centre and east.
- **24 Gorgon Eggs** across the map (many carry Stone); **Lunatic only:** six more, some with Shadowshot (halves HP). Plus Baels, Gargoyles (Lv 18) and Mogalls.
- Held (steal): a Gorgon (Eirika) or a Gargoyle with an Axebane (Ephraim) in the north-centre holds a **Talisman**.
- Green Frelian soldiers (seven) start at the south-west.
- Recurring monster groups each turn; **Lunatic only:** six more groups that start once a unit enters the south-east, the east-centre, the north-east or the north-centre (RF-36).
- No villages, chests or shops; no talks.

## Ch 20 — Last Hope (0x13 Eirika, 0x20 Ephraim)

- **Objective: guard Mansel for 13 turns, or defeat Riev.** Map 29×25: Rausten Court. The throne in the centre-north; chest rooms at the west-centre and east edge; pillared halls in the centre and south-east; open ground at the north-east corner. Bonus **+7**.
- Boss **Riev** (Bishop Lv 16, Aura) in the south-west corner; **drops Aura**. Not the skill carrier: the Lunatic marker runs in Darkling Woods (RF-72).
- Main army (28): Knights, Myrmidons (Armorslayer, Zanbato), Archers in the north; Assassins, Druids, Generals (Brave Lance, Brave Sword) in the west-centre; Heroes and Swordmasters (Arcane Edge, Runesword) in the south-centre; Fighters in the south-east; Warriors, Snipers (Brave Bow, Silver Bow), Heroes (Light Brand, Brave Axe) and Swordmasters in the north-east.
- **Drop:** a **Commander** Hero at the north-east corner (**Wyrmslayer**). Vanilla's Brave Lance, Sword and Bow drops are now held only.
- Held (steal): an Assassin's **Secret Book**, an Archer's **Swiftsoles**, a Hero's **Dragonshield**, a Druid's **Goddess Icon**.
- Green Mansel, a Saint and eight Rausten Veterans and Knights defend.
- Reinforcements every turn from turn 2 to 13 from the corners and the south: Great Knights, Mage Knights, Assassins (Main Gauche), Rogues with Stiletto on turns 6–7.
- **Chests:** west room **Energy Ring** (was Runesword), **Spear** (was Fenrir), **Speedwing**; east column **10,000 G** (was 5,000), **Longbow** (Eirika) or **Arcane Edge** (Ephraim) (was Fortify), **Bolting** (Eirika) or **Longbow** (Ephraim).
- **Secret shop** (Member Card), east side: Ninis's Grace, Thor's Ire, Fa's Lullaby, Master Seal, Elixir.
- The ending (turn 14 or Riev's defeat) gives **Ivaldi**, **Latona**, **10,000 G** and **Forge** (vanilla Light Brand). Eirika's version also gives **Memento** (new staff: raises Skill and Luck). Three Lv 0 monster placeholders load in the north-east in Eirika's ending, probably scene actors.

## Batch 14 evidence and limits

Read 2026-12-09. R-S02: chapter dumps `14`, `21`, `15`, `22`, `16`, `23`, their maps and clean-ROM comparisons; objectives from chapter data; Darkling Woods' Glen/Fado branch read in the event script (load main army → check flag 0x7A → if set, remove Glen and load Fado → load Morva → Lunatic group). Each chapter's scene-actor loads come out garbled in the reader and are ignored. Reforged numbering (RF-57): Darkling Woods **Ch 21**, Sacred Stone **Ch 22**, then the **Final** chapter (Sacred Stone, second part). This completes the story chapters. Held items are not drops unless called drops.

## Ch 21 — Darkling Woods (0x14 Eirika, 0x21 Ephraim)

- **Objective: seize the lair gate.** Map 30×21: dark woods with thickets. The gate is in the west-centre, ringed by cliffs and a small lake; peaks fill the north-east and the west edge; open woods in the east where you start. Bonus **+7**.
- **Morva** (red Manakete Lv 18) stands on the gate and **drops a Soulstone** (new).
- **Revived bosses:**
  - **Riev** (Bishop Lv 17, Aura) near the gate; no drop. **The Lunatic skill carrier** (Soulbound, RF-25, RF-37, RF-72). RF-75 confirms transfer on Eirika's route; the Ephraim-route grant is broken by an inverted ownership check (RF-B9), so that opportunity is excluded.
  - **Selena** (Mage Knight Lv 15) in the north-centre; **drops Berserk**.
  - **Caellach** (Hero Lv 15) in the south-east; **drops a Solar Brand**.
  - **Valter** (Dracoknight Lv 15) in the north-west; **drops a Blight Lance**.
  - **Glen** (Wyvern Lord Lv 15) in the south-centre; **drops a Mortal Axe**. **Eirika only:** if Glen was saved (flag 0x7A, RF-42), Glen is removed and **Fado** (General Lv 15) takes his place and **drops Dainsleif** (RF-48). Ephraim's version always has Glen.
- Other drops: Cyclopes (Pure Water and Elixir on Eirika's; Antitoxin and Elixir on Ephraim's, where one holds a Dragon Axe), a Deathgoyle (Antitoxin). Vanilla's Wight weapon drops are gone.
- 46-unit army: 20 Wights, 9 Arch Mogalls, 9 Deathgoyles, 6 Maelduins, 3 Gorgons, 3 Cyclopes, 2 Elder Baels, 2 Gwyllgis, an Entombed.
- Reinforcements: three Deathgoyles from the north-west corner and three from the south-west, three Arch Mogalls from the centre, starting when a unit first stops in the north, south or centre band and repeating every other turn (four waves each for the Deathgoyles, six for the Mogalls; decomp, e28 phase notes). Three **Summoners** with an Entombed appear in the south-west by area trigger; one **drops a Speedwing**. **Lunatic only:** three Arch Mogalls at the west, north and south edges at the start; an Elder Bael from the south-west on turns 15–21.

## Ch 22 — Sacred Stone (0x15 Eirika, 0x22 Ephraim)

- **Objective: defeat Lyon.** Map 23×25: the Darkling temple. Lyon (Necromancer Lv 20, Naglfar, Sleep) on the dais at the top centre; stair blocks either side; two chest rooms in the south-west and south-east corners behind doors; you enter from the south. Bonus **+8**.
- **Lunatic uses its own army** (32 units, different from lower modes):
  - Gorgons beside Lyon carry **Shadowshot** (halves HP).
  - Two **Dracozombies** in the top corners **drop an Energy Ring** (north-west) and a **Dragonshield** (north-east). On lower modes they hold these without dropping.
  - Two more Dracozombies appear in the west and east halls on turn 1 (Lunatic; a Lv 0 placeholder loads with each, RF-C5).
  - Wights drop keys: Door Keys (Blight Lance, Runesword holders) and Chest Keys (Silver Lance, Silver Blade holders).
- Army: 38 Wights in all groups, 16 Gorgons, 6 Dracozombies, Arch Mogalls, Deathgoyles, Elder Baels, Gwyllgis, Maelduins.
- Reinforcements, released by areas (corrected 2026-12-10, e29 notes): stopping on the centre stairs in front of Lyon brings three Great Lords (class 3, as in vanilla) at the top centre every turn for ten turns; stopping in the west hall brings five Arch Mogalls at the east edge once; stopping in the east hall brings four Deathgoyles at the west edge once.
- **Chests:** south-east **Angelic Robe**; south-west **Fortify** (Eirika) or **Restore** (Ephraim) (vanilla Master Seal).

## Final — Sacred Stone, part 2 (0x16 Eirika, 0x23 Ephraim)

- **Objective: defeat Fomortiis, the Demon King.** Map 23×20: a dark arena. Fomortiis (Lv 20, Demon Light, Ravager, Nightmare) in the upper centre; you start at the bottom centre. Bonus **+8**.
- **New:** two **Dracozombies** arrive at the bottom-left and bottom-right corners on turn 5. Vanilla has Fomortiis alone at the start.
- No chests, villages or shops.

## Batch 15 evidence and limits

Read 2026-12-09. R-S02: chapter dumps `24`–`2b`, maps, chapter-data objectives and bonus levels, and a hand decode of every Valni unit group and the random-monster table at 0x8D2060 (28 rows of up to five classes with percentages), clean vs patched (private: `source-notes/rom/valni-floors.txt`). Most Valni enemies are **generated monsters**: the floor fixes position and base level and names a table row; the class, weapon and any drop are rolled when the floor loads (vanilla `LoadUnit` → `GenerateMonsterClass`). The level also gets a small random variance (vanilla) plus the Lunatic bonus. Floors 1–7 place exactly the same units as vanilla; Reforged changed three table rows and floor 8. Every floor's objective is **defeat all monsters**.

**Table rows used by Valni** (same in both ROMs unless noted): row 0 Revenant 82%, Bonewalkers 15%, Entombed 3%; row 1 Revenant 60%, Entombed 30%, Bonewalkers 10%; row 2 Bonewalkers 85%, Revenant 10%, Entombed 5%; row 3 Wights 100%; row 4 Bonewalkers 95%, Revenant 5%; row 6 Bael 70%, Mauthe Doog 20%, Tarvos 10%; row 8 **Cyclops 75%, Entombed 20%, Ramallae 5%** (vanilla Cyclops 95%, Entombed 5%; Ramallae is a new monster class); row 9 Mauthe Doog 70%, Tarvos 20%, Bael 10%; row 11 Tarvos 70%, Bael 20%, Mauthe Doog 10%; row 14 Mogall 80%, Bael 20%. Other changed rows (not used in Valni): row 23 Gorgon 90%, Ramallae 10% (was Gorgon 100%); row 27 Dullahan 100% (was Cyclops 100%).

## Tower of Valni (0x24–0x2B)

| Floor | Bonus | Generated monsters (row, base level) | Fixed units and loot |
|---|---|---|---|
| 1 | +5 | 16 × row 0, Lv 6 | Entombed Lv 1 near the top. Armory **Windshear** (vanilla Wind Sword); vendor **Master Seal** (vanilla Ocean Seal), both in the bottom-left corner. |
| 2 | +5 | 10 × row 2 Lv 7, 7 × row 11 Lv 6, 5 × row 4 Lv 7 | Maelduin Lv 2 (Tomahawk), two Longbow Bonewalkers. Four more row-11 monsters each turn once a unit enters the east column (RF-36). |
| 3 | +5 | 20 × row 6 Lv 8, 3 × row 0, 2 × row 2 | Elder Bael Lv 3. Chest **3,000 G**. |
| 4 | +6 | 13 × row 9 Lv 9, 3 × row 2, 2 × row 4, 1 × row 1 Lv 2 | Gwyllgi Lv 4 (Hellfang). |
| 5 | +6 | 38 × row 0 Lv 10 | Two Entombed Lv 5 each **drop a Chest Key**. Two more row-0 monsters each turn 2–6. |
| 6 | +6 | 11 × row 2 Lv 11, 7 × row 4, 1 × row 1 | Seven Wights (one Brave Sword; one drops its Steel Lance) and eleven Bonewalkers (mostly Longbows; one with a Killing Edge **drops a Chest Key**). Chest **5,000 G** (top-right). |
| 7 | +7 | 6 × row 0, 6 × row 9, 4 × row 14, 3 × row 6, 2 × row 2, 2 × row 4, Lv 12 | One each Deathgoyle, Arch Mogall, Elder Bael, Wight, Entombed, Gwyllgi (Lv 5), two Gargoyles Lv 13. Three Gargoyle pairs released by flag events (RF-36). |
| 8 | +8 | 18 × row 3 Lv 4, 4 × row 8 Lv 4 | **New boss: Dioltach** (Dullahan Lv 20, **Glaistig**) at the top; **drops a Black Gem** (worth 10,000 G). Two Cyclopes (Devil Axe, Hammer), a Gorgon (Shadowshot). On turn 1 **two legendary heroes** appear on the middle landings: one on the left from Siegfried (Paladin: Sol Siegmund, Sol Sieglinde), a Jehanna Savant (Kin Audhulma, Kin Excalibur) or a Frelia Seraph Knight (Rex Vidofnir, Rex Nidhogg), and one on the right from a Grado Dark Sage (Nox Garm, Nox Gleipnir) or a Latona Bishop (Arc Ivaldi, Arc Latona); all Lv 20 with new upgraded legendary weapons. Vanilla's Blue Gem chest (centre, below the boss) now runs a custom script that wasn't decoded; the author says it can rarely hold Glaistig or a Dark Seal (RF-19). |

- Which hero appears on each side wasn't traced (the turn-1 script was not read); RF-19 says the pick is random.
- New weapon effects (item table): Sol Siegmund is effective against monsters; Nox Garm gives +10 Skill; Arc Ivaldi +20 Crit when attacking; Rex Vidofnir can't be countered; Kin Audhulma always strikes first when attacked. Glaistig: Mt 18, range up to 3.
- When the tower opens on Lunatic is still conflict RF-C2.

## Batch 16 evidence and limits

Read 2026-12-09. R-S02: chapter dumps `2e`–`37`, chapter-data objectives and bonus levels, and a hand decode of every Lagdou unit group against the random-monster table (method and rows as batch 15), clean vs patched (private: `source-notes/rom/lagdou-floors.txt`). FEU thread (R-S01) for the 1.0.1 note that Valni and Lagdou chests are randomized, and a 1.0.4 crash report. Every floor's objective is **defeat all monsters**. Floors 1, 3–8 place the same units as vanilla; Reforged changed floor 2 (four fewer monsters), floor 9 (a fixed Ramallae) and floor 10 (new boss). The table changes from RF-63 also reach Lagdou: the Cyclops row (row 8: 5% Ramallae, 20% Entombed) on floors 1, 2, 5, 8 and 9, and the Gorgon row (row 23: 10% Ramallae) on floors 4 and 7. The all-Dullahan row 27 isn't used in Lagdou either. Bonus levels: +5 (1–2), +6 (3–4), +7 (5–6), +8 (7–8), +9 (9), +10 (10).

**Extra rows used here:** row 5 Wights; row 7 Elder Bael 70%, Gwyllgi 20%, Maelduin 10%; row 10 Gwyllgi 70%, Maelduin 20%, Elder Bael 10%; row 12 Maelduin 70%, Elder Bael 20%, Gwyllgi 10%; row 16 Arch Mogall 75%, Elder Bael 10%, Deathgoyle 10%, Gwyllgi 5%; row 17 Arch Mogall 80%, Elder Bael 20%; row 18 Arch Mogall 80%, Deathgoyle 20%; row 19 Gargoyle 80%, Mogall 10%, Bael 10%; row 22 Deathgoyle 80%, Arch Mogall 20%; row 24 Dracozombie 100%.

## Lagdou Ruins (0x2E–0x37)

| Floor | Generated monsters (row, base level) | Fixed units, loot and arrivals |
|---|---|---|
| 1 | 18 × row 3, 8 × row 5, 3 × row 12, 3 × row 19, 1 each rows 1, 7, 8; Lv 13 | Four Wights (Steel Blade, Spear, Longbow, Killer Bow), a Maelduin (Hammer). Pairs of Wights and of row-7 monsters arrive on turns 6–10. |
| 2 | 17 × row 12, 10 × row 3, 10 × row 8, 6 × row 5; Lv 14 (vanilla 21 × row 12) | Two Cyclopes (Battle Axe; Tomahawk), a Bonewalker. |
| 3 | 14 × row 3, 14 × row 10, 7 × row 5; Lv 15 | Six Gorgons (Stone). A Wight in the top centre **drops a Blue Gem**; another **drops a Chest Key**. Chest **3,000 G**. Wights with Door Keys and small groups arrive on turns 2–10. |
| 4 | 11 × row 12, 9 × row 5, 8 × row 23, 2 × row 10; Lv 16 | A Gwyllgi (Hellfang), five bow Wights. Lv 20 **Thieves** (Lockpick) arrive on turn 4 and turns 8–9. |
| 5 | 22 × row 12, 6 × row 8; Lv 17 | Three Maelduins in the top-right; the leader **drops a White Gem**. Lv 20 Thieves on turns 2, 4 and 8; one **drops a Lockpick**. |
| 6 | 13 × row 3, 6 × row 5, 1 × row 7; Lv 18 | Fourteen Elder Baels (three with Lethal Talon), three Gorgons, an Arch Mogall (Shadowshot). A Cyclops and a Wight each **drop a Door Key**. Pairs arrive every turn 4–10. |
| 7 | 9 × row 23, 7 × row 16; Lv 19 | Seven Gorgons and five Wights; the Gorgon leader in the bottom-right **drops a Black Gem**. Single Arch Mogall-row monsters arrive on turns 3–10. |
| 8 | 17 × row 22, 8 × row 18, 4 × row 12, 3 × row 8; Lv 20 | Three Deathgoyles (Brave Lance, Axereaver, Horseslayer), two Arch Mogalls, three Cyclopes (one **drops a Door Key**). Single monsters arrive each turn. |
| 9 | 18 × row 3, 9 × row 8, 7 × row 5; Lv 20 | A Cyclops (Brave Axe), six Arch Mogalls with Shadowshot, a Maelduin (Brave Bow), and **a Ramallae** (Lv 20, Rancid Ooze; vanilla Maelduin with a Steel Bow). Cyclops-row monsters arrive each turn. |
| 10 | 5 × row 24 (Dracozombies), Lv 20 | **New boss: Skulvacht** (Great Drake Lv 20, **Ruintongue**: Mt 15, 100 hit, range up to 3) at the top centre; **drops a Gold Gem** (worth 20,000 G). Four more Dracozombies flank the top and bottom. |

- **Chests:** Reforged 1.0.1 says Valni and Lagdou chests are randomized; the chest reader still sees Lagdou 3's 3,000 G entry, so its contents may vary. Check in play.
- **Crash (RF-B1):** opening the item description of Skulvacht's weapon crashes the game on 1.0.4 (FEU report, Aug 2025; the author confirmed it as a known issue caused by monster-weapon changes, to be fixed next update). Don't inspect his items; the same may apply to other new monster weapons.
- When Lagdou opens on Lunatic is still unposted (RF-19).

## Batch 17 evidence and limits

Read 2026-12-09. R-S02: post-game recruit table (vanilla `PrepScreenProc_AddPostgameUnits`, list at 0xD801C), skirmish enemy groups for every chapter (event-group fields 15–17), Castle Frelia and Melkaen Coast unit groups, world-map node shop lists (node table at 0x2060B0, 29 nodes × 0x20; armory/vendor/secret pointers at +0x0C/+0x10/+0x14), item prices; all clean vs patched (private: `source-notes/rom/skirmish-groups.txt`, `frelia-melkaen.txt`, `worldmap-shops.txt`). FEU (R-S01) #80–#81, #307, #357–#358, #455, #511. The base pack's Creature Campaign mechanics (SYS-42, STG-CC-01–06: start from an Epilogue save, three skirmishes per visit, recruit flags, 200-kill and 3-clear rules) were not re-derived; Reforged keeps the same code paths except where noted below.

## Creature Campaign and post-game

- **Recruits: the same ten as vanilla** (same flags and unlock floors: Caellach, Glen, Orson, Valter, Riev, Hayden, Fado, Ismaire, Selena, Lyon). Reforged changes some of their items: Glen Silver Axe and Brave Axe (was Silver Lance and Silver Sword), Orson **Duskblade** (was Runesword), Valter now a Dracoknight, Riev Limpet (was Purge), Ismaire Windshear and a **White Gem** (was Shamshir and Wind Sword). Riev also joins with the Slayer and Healer skills (1.0.4 changelog). The "General, Deathgoyle and Wight" recruits players mention are Alice, Groth and Scylla from the story (RF-41, RF-20, RF-C3), not post-game units.
- **Skirmishes:** the encounter groups on all nine skirmish maps (Ancient Horrors, Victims of War, Revolt at Carcino, Hamill Canyon, Turning Traitor, Fluorspar's Oath, River of Regrets ×2 routes, Two Faces of Evil ×2, Melkaen Coast) are byte-identical to vanilla. Only the changed monster rows reach them: Melkaen's Cyclops-row and Two Faces' Gorgon-row monsters can now roll **Ramallae** (RF-63), and Melkaen's single Lv 20 Elder Bael uses the ordinary Elder Bael class instead of vanilla's boss-class Elder Bael. Lunatic bonus applies (+3 to +4 on Melkaen and the early maps by chapter data).
- **Melkaen Coast** (0x39, defeat all monsters): 47 enemies, two fewer generated Wights and two fewer Maelduin-row monsters than vanilla. Its map is a coast with sea on the west, a peak ridge down the middle and forest on the east.
- **Castle Frelia skirmish** (0x38): Vanessa no longer carries a Javelin; Moulder gains Haste; one enemy slot changes from a Lv 12 Myrmidon to a Lv 1 Knight. Rewards (10,000 G and 5,000 G) unchanged.
- **World-map shops (whole game; the secret shops open on the world map only in the Creature Campaign, as vanilla):**
  - **Rausten Court secret shop** sells **every stat booster, including Swiftsoles** (vanilla never sold Swiftsole): Angelic Robe 4,000 G, Energy Ring, Secret Book, Speedwing, Goddess Icon, Dragonshield, Talisman, Body Ring 3,000 G each (vanilla 8,000), Swiftsoles 5,000 G. Also Shamshir, Black Fang, the four Brave weapons, Ninis's Grace, Thor's Ire, Rescue, Warp, Hammerne. Crests are gone (Reforged promotes with Master Seals).
  - **Rausten Court vendor** sells **Master Seals** (unlimited) with Heal, Mend, Recover, Fortify, Restore, Vulnerary, Elixir; armory sells the four Silver weapons.
  - **Grado Keep secret shop:** Light Brand, Crest Lance, Garish Axe, Stormbow, the three reavers, Mystic Bow, and staves (Physic, Silence, Sleep, Berserk, Unlock, Haste, Provoke), Rune, Limpet, Lockpick. **Jehanna Hall secret shop:** effective weapons (Zanbato, Armorslayer, Horseslayer, Heavy Spear, Halberd, Hammer, Mageseeker, Longbow) and the same staves and tools. Neither sells boosters now (vanilla did).
  - Jehanna Hall armory: the four Killer weapons; Caer Pelyn and Taizel armories: Arcane Edge, Hex Lance, Runed Axe (+ Mystic Bow at Taizel); story-route armories are trimmed to one weapon per type (Ide Slim weapons, Serafew Iron, Port Kiris and Bethroen Steel). Narube River vendor: Heal, Mend, Recover, Vulnerary, Elixir.
- **Post-game bugs:** Melkaen Coast can show large stat debuffs on your units (RF-B14); the epilogue turn-count screen can freeze on some emulators (RF-B5). See delta.md.
- **Not settled:** when Valni and Lagdou open on Lunatic (RF-C2, RF-19); the planned post-game update may change all of this (RF-16).
