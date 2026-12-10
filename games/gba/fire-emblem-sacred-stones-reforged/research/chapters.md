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
- Boss: **Tirado** (General) on the throne; a Lunatic carrier (Cleave).
- **Zonta** is now a Rebel Lv 1 (promoted) with Lancereaver and Steel Blade (vanilla Mercenary Lv 8); a Lunatic carrier (Precision).
- 31 enemies: Soldiers, Knights, Archers, Mages, Shamans, a Monk (Flash), Cavaliers, a Chevalier (Steel Axe), Fighters, a Mercenary (Iron Blade).
- **Drops:** Knight in the south-west (Door Key), Mage on the west side (Chest Key), Fighter west of centre (Chest Key), Fighter in the north-west corner (Draught). Vanilla's Elixir-dropping Archer is gone.
- **Chests** (west room): **Energy Ring** and **Javelin** (vanilla: Elixir, Killer Lance).
- Clear in **10 turns or fewer** to unlock Ch 5xx (RF-20).

## Ch 5 — The Empire's Reach (0x06)

- Map 15×21, a walled town: armory in the north-west, villages in the north-west, north-centre, east and south-east, a vendor west of centre, an **arena** in the east; fences and stairs crossing the middle. Bonus **+3**.
- Boss: **Saar** (Veteran Lv 1, promoted, Javelin) at the north edge.
- A Commander (Knight Lv 10, Heavy Spear, **drops it**); Soldiers and Fighters Lv 5–7; Archers; a Mercenary (Iron Blade); a Fighter with a **Dragonshield** (not a drop).
- **Joshua** (red Myrmidon Lv 5, Killing Edge) east of centre: Natasha recruits him (as vanilla).
- Reinforcements: Brigands on turn 2 at the south-east (one holds a **Body Ring**, not marked as a drop), turn 5 on the east edge, turn 7 at the north-east. **Lunatic only:** turn 9, four Cavaliers and a Chevalier from the south edge.
- Villages: east-centre **Armorslayer**, south-east **Provoke** (staff: makes an ally draw enemy attacks for a turn), west **Secret Book**, north-west **Torch** (vanilla: Dragonshield and Guiding Ring among them).
- Armory: **Lancereaver, Axereaver, Swordreaver, Mageseeker**. Vendor: **Shatter** (tome effective against armour), Heal, Vulnerary, Pure Water.
- Chapter-clear event gives a **Sacred Scroll** (+5% to all growths).

## Ch 5xx — Unbent Will (0x54, new)

- Map 20×14: peaks along the west and north-west, a river with bridges through the centre and north-east, a house north-centre, forts in the north and the centre. Objective: escape. Bonus **+3**.
- Opening enemies: **Bram** (Warrior Lv 1, promoted, Steel Axe, **drops a Body Ring**) in the north-east with a Soldier; ten more Soldiers, Cavaliers, Fighters, a Pegasus Knight, a Monk and an Archer. A Fighter in the south-centre drops an **Elixir**.
- Turn 5: **Valter** (Dracoknight Lv 7, Killer Lance) with two Wyvern Riders from the west edge. Turn 7: two more Wyvern Riders. Turn 8: a General (Silver Lance), Warrior (Silver Axe) and Druid (Sariel tome) at Lv 10 from the south-west.
- Saving Glen means defeating Valter instead of escaping (RF-20); consequences in RF-42 and RF-48.
