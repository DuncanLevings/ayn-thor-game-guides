---
id: 01-basics
title: "Basics"
summary: "What kind of game this is, the controls, how a chapter plays out, how Hard works in Blaze and Thunder, and what each stat does."
---

## Controls & UI

Fire Emblem is a turn-based tactics game. You fight on a grid map, moving a small army of named characters one at a time. Each character has a story, and anyone who falls in battle is normally gone for good.

Blaze and Thunder is a fan-made rebalance of the original game: the same story, characters and maps, with harder enemies, different combat numbers and a few new chapters in each tale. You don't need to know the original. [What Blaze and Thunder changes](hb:02-blaze-and-thunder-changes) lists every difference.

On a map, everything goes through the cursor. Move it with the **D-pad**; hold **B** while moving to go faster.

| Button | What it does on the map |
|---|---|
| **A** on your unit | Shows where it can move (blue) and attack (red). Pick a blue tile, then an action |
| **A** on an enemy or ally | Shows that unit's movement and attack range |
| **A** on an empty tile | Opens the **map menu**: end the turn (**End**), suspend, see the objective |
| **B** | Cancels. After picking a tile, B takes the unit back before it acts |
| **R** on any unit | Status screen: stats, items, weapon ranks |
| **Select** on the map | Shows or hides every enemy's attack range at once (the **danger zone**) |
| **Select** on a status screen | Swaps your unit's stats for its growth rates |
| **L** | Jumps the cursor to your next unit that can still act |
| **Start** | Map overview |

Battle animations are switched on or off in the **Options** menu (map menu → Options). Blaze and Thunder has no button to flip them for a single fight.

After a unit moves, its action menu offers what fits where it stands: **Attack**, **Item**, **Trade**, **Rescue**, **Talk**, **Visit**, **Seize** and so on, then **Wait**. A unit that has acted turns grey until next turn.

The hack also draws small **HP bars** on the map. The danger zone is the single most useful tool: check it before you end every turn. [Map commands](hb:10-map-commands#danger-zone-and-growths) covers it in full.

## The core loop

A **chapter** is one battle map with story scenes around it:

1. **Story scenes.** Press A to move the text on.
2. **Preparations** (on most chapters): pick which units fight, swap items, look at the map.
3. **The battle**, in turns. Each turn is your **player phase** (move each unit once, in any order), then the **enemy phase** (every enemy moves). Green units are computer-controlled allies; they move in a third phase.
4. **The objective** ends the map. Usually one of: **Seize** (a lord stands on the throne or gate and picks Seize), **Defeat the boss**, **Rout** (defeat every enemy), or **Survive / Defend** for a number of turns. The map menu's status screen shows it, and the ways to lose.
5. **Saving.** After each chapter the game offers to save. That save is the point you go back to if things go wrong ([Permadeath and resets](hb:04-permadeath-and-resets)).

A **lord** is the story's leader: Lyn, Eliwood or Hector. If a lord falls, the map is lost.

Between fights, your army grows:
- **Levels.** Units earn EXP by fighting; 100 EXP is one level, and each level can raise each stat by 1. See [Units and growth](hb:07-units-and-growth).
- **Weapon ranks.** Using a weapon type raises its rank (E up to S), which unlocks stronger weapons. See [Weapons](hb:06-weapons).
- **Promotion.** From level 10, a promotion item turns a unit into a stronger class. See [Promotion](hb:08-promotion).
- **Supports.** Units who spend turns near each other build bonds that help them in battle. See [Supports](hb:09-supports).

The game is split into three **tales**: Lyn's, Eliwood's and Hector's. [Tales and modes](hb:12-tales-and-modes) explains how they fit together; [Playthrough plan](hb:03-playthrough-plan) says which ones this guide plays and in what order.

## Difficulty

Each tale has **Normal** and **Hard**. On a fresh save the game only offers Lyn's tale on Normal; the setup phase installs the hack author's **unlock save**, which opens every tale and difficulty from the start ([Tales and modes](hb:12-tales-and-modes#unlocking-modes)). This guide plays every tale on **Hard**.

What Hard means in Blaze and Thunder:
- **The Hard Mode bonus (HMB).** Every enemy secretly gets extra levels' worth of stats on top of the level shown. In this hack it applies on every Hard tale, Lyn's included, and it grows as the story goes on.
- **Hard-only enemy setups.** More enemies on some maps, different positions, smarter behaviour and extra reinforcement waves. Lyn's tale on Hard even adds fog and rain to two maps.
- **Ambush reinforcements in Hector's tale.** Almost every reinforcement wave in Hector's tale arrives at the start of the enemy phase and attacks at once ([Tales and modes](hb:12-tales-and-modes#reinforcements-and-ambushes)).
- **Stronger promoted enemies.** On Hard they're built as if they had 19 levels in their old class before promoting.

The HMB in Blaze and Thunder:

| Tale on Hard | Hidden bonus levels |
|---|---|
| Lyn's tale | +2 (Prologue) rising to +5 (last maps) |
| Eliwood's and Hector's tales | +5 at the start, rising chapter by chapter to +12 near the end |

So a "level 10 Mercenary" on a +8 map fights like a level 18 one. EXP is worked out from the level shown, so Hard enemies give the normal amount of EXP while hitting much harder. [Units and growth](hb:07-units-and-growth#hard-mode-bonus) has the full table.

This guide's rule on top: **nobody dies**. Any death means a reset to the last in-game save ([Permadeath and resets](hb:04-permadeath-and-resets)). Every plan in the guide is set for that.

## Key stats & attributes

| Stat | What it does |
|---|---|
| **HP** | Hit points. At 0 the unit falls |
| **Str / Mag** | Damage with weapons (Str) or tomes and staves (Mag) |
| **Skl** | Hit chance and critical chance |
| **Spd** | Doubling and dodging: with **5** or more attack speed than the foe, you strike twice |
| **Lck** | A little hit and dodge; makes enemy critical hits less likely |
| **Def / Res** | Reduce physical (Def) or magic (Res) damage point for point |
| **Con** | Build. A weapon heavier than Con slows the unit by the difference; also decides who can be carried |
| **Mov** | How many tiles the unit can move |
| **Aid** | How big a unit (by Con) it can carry with Rescue |

Each unit also has **growth rates**: the chance each stat rises on a level-up. Blaze and Thunder lets you see them (Select on the status screen).

Two numbers on the combat forecast decide almost everything: **damage per hit** and **hit chance**. In this hack the hit chance shown is the true chance. If an enemy could hit a unit twice for more than its HP, that unit is in danger, whatever the hit chance says. [Combat](hb:05-combat) has the details.
