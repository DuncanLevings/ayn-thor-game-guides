---
id: 01-basics
title: "Basics"
summary: "Controls, the map screens, how a chapter flows, what Difficult changes, and what each stat does."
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
| **Select** | Shows **every enemy's range at once** (the danger display). Press again to hide it |
| **Start** | Map overview, to see the whole battlefield |

Sacred Trilogy adds displays the original game doesn't have. The one you'll use all the time is the **danger display** on Select: before ending any turn, press it and make sure no unit that can't survive a hit stands in the red. Units also show small **HP bars** on the map, and an enemy that will **drop an item** or can be **stolen from** shows a small icon.

The **map menu** holds: **Unit** (list of your army), **Status** (objective, turn, enemy count), **Guide**, **Options**, **Suspend** (save and quit mid-map) and **End** (end your turn).

After a unit moves, its action menu offers what fits where it stands: **Attack**, **Staff**, **Item**, **Trade**, **Rescue**, **Talk**, **Visit**, **Seize** and so on, then **Wait**. A unit that has acted turns grey until next turn. In Sacred Trilogy a unit can still act after it **talks**, so a talk doesn't waste its turn.

## The core loop

A **chapter** is one battle map with story scenes around it:

1. **Story scenes.** Press A to advance text; Start skips a scene.
2. **Preparations** (on most chapters): choose which units fight, swap items, check the map, shop, and trade with the supply convoy.
3. **The battle**, in turns. Each turn is your **player phase** (move each unit once, in any order), then the **enemy phase**, then an **other phase** if green (allied, computer-controlled) units are on the map.
4. **The objective** ends the map: **Seize** (a lord stands on the throne or gate and chooses Seize), **Defeat the boss**, **Rout** (defeat every enemy), or **Survive / Defend** for a number of turns. The Status screen shows it.
5. **Saving.** After the chapter the game asks which slot to save in. That save is where *Restart Chapter* takes you back to.

After Chapter 8 a **world map** opens between chapters: you move the army between towns, shop, and fight optional battles (monster **skirmishes**, the **Tower of Valni**) before going on with the story ([World map and skirmishes](hb:14-world-map-and-skirmishes)).

Units **level up** from fighting (100 EXP is one level), gain **weapon ranks** by using weapons, learn **skills** at set levels, and **promote** to a stronger class with an item from level 10. This guide plays with **fixed growths**: each level-up's stat gains are set in advance, not random ([Units and fixed growths](hb:08-units-and-fixed-growths)).

## Difficulty

This guide plays **Difficult**, in **Classic** mode, chosen when you start a new file. The new-game screen offers three difficulties and then asks between two modes: **Casual** (fallen units come back next chapter) and **Classic** (fallen units are gone for good). Classic plus this guide's no-deaths rule is the whole challenge ([Deaths and resets](hb:04-permadeath-and-resets)).

Difficult doesn't give enemies higher displayed levels; it builds their stats as if they had extra levels:

| Where | Extra enemy levels on Difficult |
|---|---|
| Prologue and Chapter 1 | +1 |
| Chapters 2–3 | +2 |
| Chapters 4–8 | +3 |
| Chapters 9–15 and the Tower of Valni | +4 |
| Chapter 16 to the end, including the new Chapter 19x | +5 |
| Lagdou Ruins | +5 on the first floors, rising to +9 on the last |

**Promoted** enemies get 14 more levels' worth on top, so a "level 3 General" is dangerous. The original game's Difficult mode was gentler: its bonus stopped at +4, and the Ruins didn't rise floor by floor. Recruitable enemies don't get the extra levels.

Every plan in this guide is set for Difficult with no losses.

## Key stats & attributes

| Stat | What it does |
|---|---|
| **HP** | Hit points. At 0 the unit dies |
| **Str** | Damage with swords, lances, axes and bows |
| **Mag** | Damage with tomes, and the strength of staves. In Sacred Trilogy it is its own stat with its own growth, separate from Str |
| **Skl** | Hit chance and critical chance; also triggers many skills |
| **Spd** | Doubling and dodging. 4 more attack speed than the foe means you strike twice |
| **Lck** | A little hit and dodge, and lowers the foe's critical chance against you |
| **Def / Res** | Reduce physical damage (Def) or magic damage (Res) point for point |
| **Con** | Build. A weapon heavier than Con slows the unit by the difference; also decides who can be carried |
| **Mov** | Tiles the unit can move |

Damage per hit is the attacker's Str (or Mag) plus the weapon's might, minus the defender's Def (or Res). Because Str and Mag are separate, a sword user's Mag and a mage's Str don't matter for their usual weapons; a few classes and weapons use both.

Two numbers on the forecast decide almost everything: **damage per hit** and **hit chance**. If an enemy could hit a unit twice for more than its HP, that unit is in danger, whatever the hit chance says. The details are in [Combat](hb:05-combat).
