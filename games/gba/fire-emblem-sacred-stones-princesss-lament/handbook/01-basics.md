---
id: 01-basics
title: "Basics"
summary: "Controls, the map screens, how a chapter flows, what Hard changes in Lament, and what each stat does."
---

## Controls and UI

On a map, the cursor is everything. Move it with the **D-pad**; hold **B** while moving to make it go faster.

| Button | What it does on the map |
|---|---|
| **A** on your unit | Shows where it can move (blue) and attack (red). Pick a blue tile, then an action |
| **A** on an enemy or green unit | Shows its movement and attack range |
| **A** on an empty tile | Opens the **map menu** |
| **B** | Cancels; after choosing a tile, B takes the unit back before it acts |
| **R** on any unit | Opens its status screen: stats, items, weapon ranks, supports |
| **L** | Jumps the cursor to your next unit. **Hold L** during a fight to skip its animation |
| **Select** | Shows **every enemy's range at once** (the danger display). Press again to hide it |
| **Start** | Map overview, to see the whole battlefield |

Lament adds three displays the original game doesn't have:

- **Danger display.** Before you end any turn, press **Select** and make sure no unit that can't survive a hit stands in the red.
- **Growth rates.** A unit's status screen can show its growth rates as well as its stats, which helps decide who gets kills.
- **Talk partners.** The status screen also lists who a unit can talk to on the map. Check it on the preparations screen before each chapter; many talks in Lament raise stats or recruit someone.

Enemies that never move show no movement range, so a red area drawn around an enemy really means it will come.

The **map menu** holds: **Unit** (list of your army), **Status** (objective, turn, enemy count), **Guide**, **Records**, **Options**, **Suspend** (save and quit mid-map) and **End** (end your turn).

After a unit moves, its action menu offers what fits where it stands: **Attack**, **Staff**, **Item**, **Trade**, **Rescue**, **Talk**, **Visit**, **Seize** and so on, then **Wait**. A unit that has acted turns grey until next turn. In Lament a unit can still act after it talks, so a talk doesn't waste its turn.

## The core loop

A **chapter** is one battle map with story scenes around it:

1. **Story scenes.** Press A to advance text; Start skips a scene.
2. **Preparations** (on most chapters): choose which units fight, swap items, check the map, and trade with the supply convoy.
3. **The battle**, in turns. Each turn is your **player phase** (move each unit once, in any order), then the **enemy phase**, then an **other phase** if green (allied, computer-controlled) units are on the map.
4. **The objective** ends the map: **Seize** (a lord stands on the throne or gate and chooses Seize), **Defeat the boss**, **Rout** (defeat every enemy), or **Survive / Defend** for a number of turns. The Status screen shows it. On some Lament maps a unit other than the lord can seize; the step says who.
5. **Saving.** After the chapter the game asks which slot to save in. That save is where *Restart Chapter* takes you back to.

Units **level up** from fighting (100 EXP is one level), gain **weapon ranks** by using weapons, and **promote** to a stronger class with an item from level 10. Lament changes what happens to weapon ranks when a unit promotes, so check [Promotion](hb:09-promotion) before using a seal.

Lament has **no grinding**: no arena, no monster skirmishes on the world map, no Tower of Valni or Lagdou Ruins, and no fog of war. Every point of EXP comes from the story maps, so who takes each kill matters ([Units and growth](hb:08-units-and-growth)).

## Difficulty

This guide plays **Hard**, chosen when you start a new file. Lament removed Easy, so the choice is Normal or Hard, and Hard is the mode the author balanced and tested.

Hard doesn't give enemies higher displayed levels; it builds their stats as if they had extra levels:

| Chapters | Extra enemy levels on Hard |
|---|---|
| Prologue and Chapter 1 | +1 |
| Chapters 2–3 | +2 |
| Chapters 4–21 (and 21x) | +3 |
| Chapter 22 to the end | +4 |

Promoted enemies get far more (about 19 extra levels' worth), so a "level 3 General" is dangerous. Hard also adds enemies and reinforcements to many maps and makes enemies prefer weaker targets. On top of that, every generic enemy class in Lament grows about 15% faster per stat than in the original game, so enemies hit much harder at the same level while only being slightly tougher. Recruitable enemies don't get Hard's extra levels.

The owner's rule for this guide: **nobody dies**. Any death means a reset ([Deaths and resets](hb:04-permadeath-and-resets)). Every plan in the guide is set for Hard with no losses.

## Key stats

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

Damage per hit is the attacker's Str (or Mag) plus the weapon's might, minus the defender's Def (or Res). Healing staves in Lament heal half the healer's Mag plus the staff's might, so a stronger healer heals more.

Two numbers on the forecast decide almost everything: **damage per hit** and **hit chance**. If an enemy could hit a unit twice for more than its HP, that unit is in danger, whatever the hit chance says. The details are in [Combat](hb:05-combat).
