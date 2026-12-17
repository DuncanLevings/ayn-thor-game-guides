---
id: 01-basics
title: "Basics"
summary: "Controls, the map screens, how a chapter flows, what Hard changes, and what each stat does."
---

## Controls & UI

On a map, the cursor is everything. Move it with the **D-pad**; hold **B** while moving to make it go faster.

| Button | What it does on the map |
|---|---|
| **A** on your unit | Shows where it can move (blue) and attack (red). Pick a blue tile, then an action |
| **A** on an enemy or green unit | Shows its movement and attack range. Press A again on a unit with both a weapon and a staff to swap to its staff range (green) |
| **A** on an empty tile | Opens the **map menu** |
| **B** | Cancels; after choosing a tile, B takes the unit back before it acts |
| **R** on any unit | Opens its status screen: stats, items, weapon ranks, supports |
| **L** | Jumps the cursor to your next unit |
| **Start** | Map overview, to see the whole battlefield |

The **map menu** holds: **Unit** (list of your army), **Status** (objective, turn, enemy count), **Guide** (the game's own glossary), **Records**, **Options**, **Retreat** (only in the two monster dungeons), **Suspend** (save and quit mid-map) and **End** (end your turn).

After a unit moves, its action menu offers what fits where it stands: **Attack**, **Staff**, **Item**, **Trade**, **Rescue**, **Talk**, **Visit**, **Seize** and so on, then **Wait**. A unit that has acted turns grey until next turn.

The vanilla game shows one enemy's range at a time (A on it); there is no button that shows every enemy's range at once. Check the dangerous ones before ending your turn.

:::variant{when="mod:sacred-stones-plus"}
Sacred Stones Plus adds a **Danger Radius** (every enemy's range at once), HP bars that warn when a unit is in danger, and the amount a staff will heal. Its readme also says **L** toggles battle animations, so L may no longer jump between units. The readme doesn't say which button shows the Danger Radius; on your first map, look for it in the map menu and try **Select**.
:::

## The core loop

A **chapter** is one battle map with story scenes around it:

1. **Story scenes.** Press A to advance text.
2. **Preparations** (on most chapters): choose which units fight, swap items, check the map, and trade with the supply convoy.
3. **The battle**, in turns. Each turn is your **player phase** (move each unit once, in any order), then the **enemy phase** (every enemy moves), then an **other phase** if green (allied, computer-controlled) units are on the map.
4. **The objective** ends the map. It's one of: **Seize** (a lord stands on the throne or gate and chooses Seize), **Defeat the boss**, **Rout** (defeat every enemy), or **Survive / Defend** for a number of turns. The Status screen shows it.
5. **Saving.** After the chapter the game asks which slot to save in. That save is where *Restart Chapter* takes you back to.

Between chapters, from Chapter 8 on, you walk a **world map**: shops, a monster tower and optional battles live there. Before that, shops are buildings on the battle maps that a unit visits.

Units **level up** from fighting (100 EXP is one level), gain **weapon ranks** by using weapons, and can **promote** to a stronger class with an item from level 10. Units that end turns next to each other build **supports**. Each of these has its own handbook topic.

## Difficulty

This guide plays **Difficult** mode (Hard), chosen when you start a new file. Hard doesn't give enemies higher displayed levels; it builds their stats as if they had extra levels:

| Chapters | Extra enemy levels on Hard |
|---|---|
| Prologue–Chapter 1 | +1 |
| Chapters 2–3 | +2 |
| Chapters 4–14 and the Tower of Valni | +3 |
| Chapter 15 | +3 (Eirika's route) / +4 (Ephraim's) |
| Chapter 16 to the end and the Lagdou Ruins | +4 |

Promoted enemies get far more (about 19 extra levels' worth), so a "level 3 General" is dangerous. Hard also adds enemies and reinforcements to many maps, makes enemies prefer weaker targets (healers, fresh recruits, green units), and gives less EXP per kill, especially to promoted units.

On top of that, the owner's rule for this guide: **nobody dies**. Any death means a reset ([Permadeath and resets](hb:03-permadeath-and-resets)). Every level target and plan in the guide is set for Hard with no losses.

Each chapter card in [Chapters, bosses and enemies](db:chapters) gives its Hard bonus and the boss's stat range.

:::variant{when="mod:sacred-stones-plus"}
The MIX patch uses the Japanese difficulty values: enemies are about **2 more levels** stronger than the table above in every chapter (3 more in Eirika's Chapter 15, 1 more in Ephraim's). That's roughly +1 to +2 HP and +1 to most stats per enemy, which matters most early (Chapters 2–5) and wherever a unit only barely doubles an enemy. Leave a margin of at least 2 Speed for doubling.
:::

## Key stats & attributes

| Stat | What it does |
|---|---|
| **HP** | Hit points. At 0 the unit dies |
| **Str / Mag** | Damage with weapons (Str) or tomes and staves (Mag) |
| **Skl** | Hit chance (2 per point) and critical chance (1 per 2 points) |
| **Spd** | Doubling and dodging. 4 more attack speed than the foe means you strike twice |
| **Lck** | A little hit and dodge, and lowers the foe's critical chance against you |
| **Def / Res** | Reduce physical damage (Def) or magic damage (Res) point for point |
| **Con** | Build. A weapon heavier than Con slows the unit by the difference; also decides who can be carried |
| **Mov** | Tiles the unit can move |
| **Aid** | How heavy (Con) a unit it can carry with Rescue |

Two numbers on the combat forecast decide almost everything: **damage per hit** and **hit chance**. If an enemy could hit a unit twice for more than its HP, that unit is in danger, whatever the hit chance says. The details are in [Combat](hb:04-combat).
