---
id: 01-basics
title: "Basics"
summary: "What kind of game this is, the controls, how a chapter plays out, what Hard changes, and what each stat does."
---

## Controls & UI

Fire Emblem is a turn-based tactics game. You fight battles on a grid map, moving a small army of named characters one at a time. Every character is a person with a story, and in this game anyone who falls in battle is gone for good.

On a map, everything goes through the cursor. Move it with the **D-pad**. Hold **B** while moving and it goes faster.

| Button | What it does on the map |
|---|---|
| **A** on one of your units | Shows where it can move (blue) and attack (red). Pick a blue tile, then an action |
| **A** on an enemy or another unit you don't control | Shows its movement and attack range, so you can see what it can reach next turn |
| **A** on an empty tile, or on a unit that has already acted | Opens the **map menu**, where you end your turn (**End**) or suspend |
| **B** | Cancels. After picking a tile, B takes the unit back before it acts |
| **R** on any unit | Opens its status screen: stats, items, weapon ranks |
| **L** | Jumps the cursor to your next unit that can still act |
| **Start** | Map overview, to see the whole battlefield |
| **Select** | In Lyn's tale on Normal only: turns the help captions on or off |

After a unit moves, its action menu offers what fits where it stands: **Attack**, **Item**, **Trade**, **Rescue**, **Talk**, **Visit**, **Seize** and so on, then **Wait**. A unit that has acted turns grey until next turn.

The game shows one enemy's range at a time, with A on it. No button shows every enemy's range at once. Before you end your turn, check the dangerous enemies one by one.

:::variant{when="mod:fe7-plus"}
FE7 Plus adds tools the plain game lacks, such as showing every enemy's range at once. The [FE7 Plus](hb:16-fe7-plus) topic lists them and their buttons.
:::

## The core loop

A **chapter** is one battle map with story scenes around it:

1. **Story scenes.** Press A to move the text on.
2. **Preparations** (on many chapters): pick which units fight, swap items, look at the map.
3. **The battle**, in turns. Each turn is your **player phase** (move each unit once, in any order), then the **enemy phase** (every enemy moves). If there are green units (computer-controlled allies), they move in a third phase.
4. **The objective** ends the map. It's one of: **Seize** (a lord stands on the throne or gate and picks Seize), **Defeat the boss**, **Rout** (defeat every enemy), **Survive / Defend** for a number of turns, or a special goal the map names. The map menu's status screen shows it.
5. **Saving.** After each chapter the game offers to save. That save is the point you go back to if things go wrong.

Units **level up** from fighting (100 EXP is one level). They gain **weapon ranks** by using weapons, and can **promote** to a stronger class with an item from level 10. From Eliwood's tale on, units who spend turns next to each other build **supports**. Each of these has its own handbook topic.

The game is split into three **tales**: Lyn's, Eliwood's and Hector's. [Tales, modes and difficulty](hb:11-tales-and-modes) explains how they fit together. In short: your first game is Lyn's tale, then Eliwood's tale, back to back.

## Difficulty

Each tale has **Normal** and **Hard** mode. Hard unlocks after you finish the game once. **Hector Hard Mode** unlocks after you finish Hector's tale on Normal; it's the hardest setting in the game and this guide's main target.

What Hard changes:
- **More enemies.** Some carry different weapons.
- **Smarter enemies.** They pick on your weakest units.
- **Fewer of your own units allowed** on many maps.
- **Lyn's tale on Hard** drops the tutorial and its scripted moments. Some maps gain ways to lose that Normal doesn't have.
- **Hector Hard** also builds every enemy as if it were 5 levels higher than shown, recruitable ones included, on top of the extra strength Hard gives promoted enemies. A "level 5 General" there is a serious threat.

Fortune-telling before a chapter is offered on Normal only.

On top of that, this guide's rule is that **nobody dies**. Any death means a reset ([Permadeath and resets](hb:03-permadeath-and-resets)). Every plan in the guide is set for that.

:::variant{when="mod:fe7-plus"}
The FE7 Plus JP patch makes the late game harder still: bosses from Chapter 23 on get the stronger Japanese stats, throne and gate tiles give more defence and avoid, and weapons that are effective against a unit type do triple damage instead of double. That works both ways: your bows against fliers, and the enemy's against yours. Details in [FE7 Plus](hb:16-fe7-plus).
:::

## Key stats & attributes

| Stat | What it does |
|---|---|
| **HP** | Hit points. At 0 the unit dies |
| **Str / Mag** | Damage with weapons (Str) or tomes and staves (Mag) |
| **Skl** | Hit chance (2 per point) and critical chance |
| **Spd** | Doubling and dodging. With 4 or more attack speed than the foe, you strike twice |
| **Lck** | A little hit and dodge, and makes enemy critical hits less likely |
| **Def / Res** | Reduce physical damage (Def) or magic damage (Res) point for point |
| **Con** | Build. A weapon heavier than Con slows the unit by the difference; also decides who can be carried |
| **Mov** | How many tiles the unit can move |
| **Aid** | How big a unit (by Con) it can carry with Rescue |

Two numbers on the combat forecast decide almost everything: **damage per hit** and **hit chance**. If an enemy could hit a unit twice for more than its HP, that unit is in danger, whatever the hit chance says. [Combat](hb:04-combat) has the details.
