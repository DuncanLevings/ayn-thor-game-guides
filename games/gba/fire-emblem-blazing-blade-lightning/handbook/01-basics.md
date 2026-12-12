---
id: 01-basics
title: "Basics"
summary: "What kind of game this is, the controls, how a chapter plays out, how Hard works in The Lightning Hack, and what each stat does."
---

## Controls & UI

Fire Emblem is a turn-based tactics game. You fight on a grid map, moving a small army of named characters one at a time. Each character has a story, and anyone who falls in battle is normally gone for good.

The Lightning Hack is a fan-made rebalance of the original game: the same story, chapters and maps, with a separate Magic stat, new classes and weapons, and harder enemies on every Hard tale. You don't need to know the original. [What The Lightning Hack changes](hb:02-lightning-changes) lists every difference.

On a map, everything goes through the cursor. Move it with the **D-pad**; hold **B** while moving to go faster.

| Button | What it does on the map |
|---|---|
| **A** on your unit | Shows where it can move (blue) and attack (red). Pick a blue tile, then an action |
| **A** on an enemy or ally | Shows that unit's movement and attack range |
| **A** on an empty tile | Opens the **map menu**: end the turn (**End**), suspend, see the objective |
| **B** | Cancels. After picking a tile, B takes the unit back before it acts |
| **R** on any unit | Status screen: stats, items, weapon ranks |
| **Select** | Shows or hides every enemy's attack range at once (the **danger zone**) |
| **L** | Jumps the cursor to your next unit that can still act |
| **Start** | Map overview |

After a unit moves, its action menu offers what fits where it stands: **Attack**, **Item**, **Trade**, **Rescue**, **Talk**, **Visit**, **Seize** and so on, then **Wait**. A unit that has acted turns grey until next turn.

What the hack adds to the screen:
- **The danger zone** (Select). Enemies that won't leave their tile show only what they can hit from where they stand. Check it before you end every turn: it's the single most useful tool in the game.
- **HP bars** under every unit on the map.
- **A heal preview**: a staff shows how much it will restore before you confirm.
- **Battle stats with animations off**, so you still see the numbers.
- **Fast text** by default.

Battle animations are set in the **Options** menu (map menu → Options). Holding **L** as a fight starts swaps the animation setting for that fight. That was read from the game's code and hasn't been tested in play yet. [Map commands](hb:10-map-commands#danger-zone-and-hp-bars) covers the danger zone and HP bars in full.

## The core loop

A **chapter** is one battle map with story scenes around it:

1. **Story scenes.** Press A to move the text on.
2. **Preparations** (on most chapters): pick which units fight, swap items, look at the map.
3. **The battle**, in turns. Each turn is your **player phase** (move each unit once, in any order), then the **enemy phase** (every enemy moves). Green units are computer-controlled allies; they move in a third phase.
4. **The objective** ends the map. Usually one of: **Seize** (a lord stands on the throne or gate and picks Seize), **Defeat the boss**, **Rout** (defeat every enemy), or **Survive / Defend** for a number of turns. The map menu's status screen shows it, and the ways to lose.
5. **Saving.** After each chapter the game offers to save. That save is the point you go back to if things go wrong ([Permadeath and resets](hb:04-permadeath-and-resets)).

A **lord** is the story's leader: Lyn, Eliwood or Hector. If a lord falls, the map is lost.

Between fights, your army grows:
- **Levels.** Units earn EXP by fighting, healing, dancing or stealing; 100 EXP is one level, and each level can raise each stat by 1. See [Units and growth](hb:07-units-and-growth).
- **Weapon ranks.** Using a weapon type raises its rank (E up to S), which unlocks stronger weapons. In this hack ranks come about twice as fast as in the original. See [Weapons](hb:06-weapons).
- **Promotion.** From level 10, a promotion item turns a unit into a stronger class. See [Promotion](hb:08-promotion).
- **Supports.** Units who spend turns near each other build bonds that help them in battle. See [Supports](hb:09-supports).

The game is split into three **tales**: Lyn's, Eliwood's and Hector's. [Tales and modes](hb:12-tales-and-modes) explains how they fit together; [Playthrough plan](hb:03-playthrough-plan) says which ones this guide plays and in what order.

## Difficulty

Each tale has **Normal** and **Hard**. The original locked Hard and Hector's tale behind earlier clears; in The Lightning Hack every tale and both difficulties, Hector Hard included, can be picked on a brand-new save. This guide plays every tale on **Hard**, and Hector's tale on Hard (**Hector Hard**) is its main target.

What Hard means here:
- **More enemies than Normal**, some with different weapons, and smarter targeting: they go for your weakest unit in reach. The armies are the original game's Hard armies, same counts and positions.
- **Fewer of your units allowed** on many maps. The hack gives back one or two slots on twelve maps of Eliwood's and Hector's tales, from Noble Lady of Caelin on.
- **Tougher kits.** Many ordinary enemies carry a weapon one tier up (steel instead of iron), and several enemy classes are new ([Units and classes](hb:02-lightning-changes#units-and-classes)).
- **The Hard Mode bonus.** Every enemy secretly gets extra levels' worth of stats on top of the level shown.

The Hard Mode bonus in this hack:

| Tale on Hard | Hidden bonus levels |
|---|---|
| Lyn's tale | +3 on every map |
| Eliwood's tale | +5 on every map |
| Hector's tale | +5 on every map |

The original gave it only on Hector Hard. So a "level 5 Knight" on Eliwood Hard fights like a level 10 one. The bonus levels raise Magic but never Luck. EXP is worked out from the level shown, so Hard enemies give the normal amount of EXP while hitting much harder. [Units and growth](hb:07-units-and-growth#hard-mode-bonus) explains it in full.

At the start of Chapter 11 in Eliwood's and Hector's tales the hack asks once whether to play in **Casual Mode**, where fallen units retreat instead of dying. Always answer **No** ([Casual Mode](hb:04-permadeath-and-resets#casual-mode)).

This guide's rule on top: **nobody dies**. Any death means a reset to the last in-game save ([Permadeath and resets](hb:04-permadeath-and-resets)). Every plan in the guide is set for that.

## Key stats & attributes

| Stat | What it does |
|---|---|
| **HP** | Hit points. At 0 the unit falls |
| **Str** | Damage with ordinary weapons, against Def |
| **Mag** | Damage with tomes and magic weapons, against Res. Also staff healing, accuracy and reach |
| **Skl** | Hit chance and critical chance |
| **Spd** | Doubling and dodging: with **4** or more attack speed than the foe, you strike twice |
| **Lck** | A little hit and dodge; makes enemy critical hits less likely |
| **Def** | Cuts damage from ordinary weapons point for point |
| **Res** | Cuts damage from tomes and magic weapons point for point |
| **Con** | Build. A weapon heavier than Con slows the unit by the difference; also decides who can be carried |
| **Mov** | How many tiles the unit can move |
| **Aid** | How big a unit (by Con) it can carry with Rescue |

**Strength and Magic are separate** in this hack, for every unit. A sword, lance, axe or bow normally uses Str. A tome uses Mag, and so do a handful of **magic weapons**: swords, lances, axes and one bow that strike with magic at any range, such as the Light Brand and the Bolt Axe. A unit with high Str and low Mag gets little out of a magic sword, and the target's Res, not its Def, decides the damage. [Magic weapons](hb:06-weapons#magic-weapons) lists them.

Two numbers on the combat forecast decide almost everything: **damage per hit** and **hit chance**. The game rolls two random numbers for each hit, so high chances land more often than shown and low ones less often. If an enemy could hit a unit twice for more than its HP, that unit is in danger, whatever the hit chance says. [Combat](hb:05-combat) has the details.
