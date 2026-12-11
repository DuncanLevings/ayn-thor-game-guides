---
id: 01-basics
title: "Basics"
summary: "What kind of game this is, the controls, how a chapter plays out, how Hard works in Legacy, and what each stat does."
---

## Controls & UI

Fire Emblem is a turn-based tactics game. You fight on a grid map, moving a small army of named characters one at a time. Each character has a story, and anyone who falls in battle is normally gone for good.

Legacy is a fan-made remaster of the original game: same story and characters, with rebalanced units and maps and extra on-screen help. You don't need to know the original. [What Legacy changes](hb:02-legacy-changes) lists every difference.

On a map, everything goes through the cursor. Move it with the **D-pad**; hold **B** while moving to go faster.

| Button | What it does on the map |
|---|---|
| **A** on your unit | Shows where it can move (blue) and attack (red). Pick a blue tile, then an action |
| **A** on an enemy or ally | Shows that unit's movement and attack range |
| **A** on an empty tile | Opens the **map menu**: end the turn (**End**), suspend, see the objective |
| **B** | Cancels. After picking a tile, B takes the unit back before it acts |
| **R** on any unit | Status screen: stats, items, weapon ranks |
| **Select** on the map | Shows every enemy's attack range at once (the **danger zone**) |
| **Select** on a status screen | Shows that unit's growth rates |
| **L** | Jumps the cursor to your next unit that can still act |
| **Start** | Map overview |

Holding **L** while a fight starts turns that fight's battle animation on or off.

After a unit moves, its action menu offers what fits where it stands: **Attack**, **Item**, **Trade**, **Rescue**, **Talk**, **Visit**, **Seize** and so on, then **Wait**. A unit that has acted turns grey until next turn.

Legacy also draws small **HP bars** on the map, warning markers, and a marker on bosses that won't move from their tile. The danger zone is the single most useful tool: check it before you end every turn. [Map commands](hb:10-map-commands#danger-zone-and-growths) covers it in full.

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
- **Supports.** Units who spend turns next to each other build bonds that help them in battle. See [Supports](hb:09-supports).

The game is split into three **tales**: Lyn's, Eliwood's and Hector's. [Tales and modes](hb:12-tales-and-modes) explains how they fit together; [Playthrough plan](hb:03-playthrough-plan) says which ones this guide plays and in what order.

## Difficulty

Each tale has **Normal** and **Hard**. In Legacy, every tale and difficulty is open from the very first game. This guide plays every tale on **Hard**, and Hector's tale on Hard (**Hector Hard**) is its main target.

What Hard changes:
- **More enemies**, some with better weapons, and smarter targeting: they go for your weakest unit in reach.
- **Fewer of your units allowed** on many maps. Legacy eases this: most such maps now allow about one fewer unit than Normal.
- **Stronger promoted enemies.** On Hard they're built as if they promoted at level 16 (Normal: 12).
- **The Hard Mode bonus (HMB).** Every enemy secretly gets extra levels' worth of stats on top of the level shown.

The HMB in Legacy:

| Tale on Hard | Hidden bonus levels |
|---|---|
| Lyn's tale | +1 to +7, set per map |
| Eliwood's tale | +3 in Chapters 11 and 12, +4 in side chapter 13x, +5 everywhere else |
| Hector's tale | +3 in Chapters 11 and 12, +4 in side chapter 13x, +5 everywhere else |

So a "level 5 Knight" on Hector Hard fights like a level 10 one. EXP is worked out from the level shown, so Hard enemies give about the same EXP as Normal ones while hitting much harder. [Units and growth](hb:07-units-and-growth#hard-mode-bonus) explains it in full.

Legacy also has **Casual Mode**, where fallen units return next chapter. This guide never uses it: its rule is that **nobody dies**, and any death means a reset ([Permadeath and resets](hb:04-permadeath-and-resets)). Every plan in the guide is set for that.

## Key stats & attributes

| Stat | What it does |
|---|---|
| **HP** | Hit points. At 0 the unit falls |
| **Str / Mag** | Damage with weapons (Str) or tomes and staves (Mag) |
| **Skl** | Hit chance and critical chance |
| **Spd** | Doubling and dodging: with 4 or more attack speed than the foe, you strike twice |
| **Lck** | A little hit and dodge; makes enemy critical hits less likely |
| **Def / Res** | Reduce physical (Def) or magic (Res) damage point for point |
| **Con** | Build. A weapon heavier than Con slows the unit by the difference; also decides who can be carried |
| **Mov** | How many tiles the unit can move |
| **Aid** | How big a unit (by Con) it can carry with Rescue |

Each unit also has **growth rates**: the chance each stat rises on a level-up. Legacy lets you see them (Select on the status screen).

Two numbers on the combat forecast decide almost everything: **damage per hit** and **hit chance**. If an enemy could hit a unit twice for more than its HP, that unit is in danger, whatever the hit chance says. [Combat](hb:05-combat) has the details.
