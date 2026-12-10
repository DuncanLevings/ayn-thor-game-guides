---
id: 01-basics
title: "Basics"
summary: "Controls, the map screens, how a chapter flows, what Lunatic changes, and what each stat does."
---

## Controls & UI

On a map, the cursor is everything. Move it with the **D-pad**; hold **B** while moving to make it go faster.

| Button | What it does on the map |
|---|---|
| **A** on your unit | Shows where it can move (blue) and attack (red). Pick a blue tile, then an action |
| **A** on an enemy or green unit | Shows its movement and attack range |
| **A** on an empty tile | Opens the **map menu** |
| **B** | Cancels; after choosing a tile, B takes the unit back before it acts |
| **R** on any unit | Opens its status screen: stats, items, weapon ranks, skills, supports |
| **L** | Jumps the cursor to your next unit |
| **Select** | Shows **every enemy's range at once** (the danger zone). Press again to hide it |
| **Start** | Map overview, to see the whole battlefield |

The danger zone is Reforged's biggest quality-of-life addition: before you end any turn, press **Select** and make sure no unit that can't survive a hit stands in the red.

The **map menu** holds: **Unit** (list of your army), **Status** (objective, turn, enemy count), **Guide**, **Records**, **Options**, **Retreat** (only in the two monster dungeons), **Suspend** (save and quit mid-map) and **End** (end your turn).

After a unit moves, its action menu offers what fits where it stands: **Attack**, **Staff**, **Item**, **Trade**, **Rescue**, **Talk**, **Visit**, **Seize** and so on, then **Wait**. A unit that has acted turns grey until next turn.

## The core loop

A **chapter** is one battle map with story scenes around it:

1. **Story scenes.** Press A to advance text; Start skips a scene.
2. **Preparations** (on most chapters): choose which units fight, swap items, check the map, and trade with the supply convoy.
3. **The battle**, in turns. Each turn is your **player phase** (move each unit once, in any order), then the **enemy phase** (every enemy moves), then an **other phase** if green (allied, computer-controlled) units are on the map.
4. **The objective** ends the map: **Seize** (a lord stands on the throne or gate and chooses Seize), **Defeat the boss**, **Rout** (defeat every enemy), **Escape** (reach a marked edge), or **Survive / Defend** for a number of turns. The Status screen shows it.
5. **Saving.** After the chapter the game asks which slot to save in. That save is where *Restart Chapter* takes you back to.

From Chapter 8 on you walk a **world map** between chapters: shops, optional battles, and in Reforged, town **districts** you can enter. Before that, shops are buildings on the battle maps that a unit visits.

Units **level up** from fighting (100 EXP is one level), gain **weapon ranks** by using weapons, learn **skills** from their class and promotions, and **promote** to a stronger class with an item from level 10. Each of these has its own handbook topic.

Weapons never break in Reforged. Only staves and consumables run out.

## Difficulty

This guide plays **Lunatic**, the hardest of Reforged's three modes (Normal, Hard, Lunatic), chosen when you start a new file. Lunatic changes four things:

- **Enemies are built as if they had extra levels.** Every generic enemy and nearly every boss gets bonus levels on top of its listed level. Recruitable enemies don't.

| Where | Extra enemy levels on Lunatic |
|---|---|
| Prologue and Chapter 1 | +2 |
| Chapters 2 to 6 (with the two side maps) | +3 |
| Chapters 7 to 15 | +4 |
| Chapter 16 to the finale | +5, rising to +8 in the last two maps |
| Tower of Valni / Lagdou Ruins | +5 to +8 / +5 to +10 |

- **More enemies.** Many maps load extra units or extra reinforcement waves only on Lunatic. The guide's step for each chapter says which.
- **15% less EXP.** Every EXP gain is cut to 85%. Kills matter more, and feeding them to the units who need them is the main way to level.
- **Skill carriers.** At the start of some boss maps, a short animation marks one enemy. Whoever defeats it inherits its first skill. See [Skills](hb:06-skills#lunatic-skill-drops).

On top of that, the owner's rule for this guide: **nobody dies**. Any death means a reset ([Permadeath and resets](hb:04-permadeath-and-resets)). Every level target and plan in the guide is set for Lunatic with no losses.

The new-file menu also offers **Iron Mode** (chapters can't be restarted, deaths are permanent). This guide always plays with it **off**.

## Key stats & attributes

| Stat | What it does |
|---|---|
| **HP** | Hit points. At 0 the unit dies |
| **Str / Mag** | Damage with weapons (Str) or tomes and staves (Mag) |
| **Skl** | Hit chance and critical chance |
| **Spd** | Doubling and dodging. 4 more attack speed than the foe means you strike twice |
| **Lck** | A little hit and dodge, and lowers the foe's critical chance against you |
| **Def / Res** | Reduce physical damage (Def) or magic damage (Res) point for point |
| **Con** | Build. A weapon heavier than Con slows the unit by the difference; also decides who can be carried |
| **Mov** | Tiles the unit can move |

Damage per hit is roughly the attacker's Str (or Mag) plus the weapon's might, minus the defender's Def (or Res). Skills can add to this, so always trust the **combat forecast** over mental maths.

Two numbers on the forecast decide almost everything: **damage per hit** and **hit chance**. If an enemy could hit a unit twice for more than its HP, that unit is in danger, whatever the hit chance says. The details are in [Combat](hb:05-combat).
