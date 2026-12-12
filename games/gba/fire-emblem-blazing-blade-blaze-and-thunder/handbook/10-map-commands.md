---
id: 10-map-commands
title: "Map commands"
summary: "Rescue, trade, visit, talk, steal, dance, doors and chests, and the danger zone."
---

When a unit finishes moving, a menu lists what it can do from that tile: **Attack**, **Item**, **Wait**, and others that appear only when they apply. Pressing **B** before choosing undoes the move for free.

## Rescue and drop

**Rescue** picks up an adjacent ally and carries it. Next turn, **Drop** sets it down on an empty tile next to the carrier. It's the main way to pull a wounded or exposed unit out of danger, and to ferry units over walls or water with a flier.

- A unit can carry an ally whose **Con** is no more than its own **Aid** (on the status screen). Mounted units and fliers have much higher Aid than units on foot.
- While carrying, the carrier's **Skl and Spd are halved**, so it fights badly. The carried unit can't be attacked.
- Mounted units can keep moving after a rescue with any movement left; units on foot can't. This is **Canto**.
- **Take** and **Give** pass a carried ally between two units.

A common move: a unit attacks, then a mounted ally rescues it back out of reach. Against Hector's tale's ambush waves, rescue is often the only way to pull a unit out of a spawn point's reach in time.

## Trade and items

**Trade** swaps items with an adjacent ally. It doesn't use up either unit's action, so you can trade and then attack.

Each unit carries up to **five items**. Choosing **Item** lets a unit equip a weapon, or **Use** a consumable (Vulnerary, promotion item, stat booster), which ends its action.

From partway through Eliwood's or Hector's tale, :spoiler[**Merlinus**] carries the **convoy**, the army's shared storage. A unit next to him can **Supply** to store or take items. On the preparations screen everyone can reach the convoy, whether he's deployed or not.

## Visit and talk

- **Visit** appears when a unit ends its move on a village gate or house door. Villages give gold, items or recruits; houses give hints. Each can be visited once.
- An enemy Brigand or pirate that reaches a village **destroys** it, and its contents are lost. The guide sends someone early.
- **Talk** appears next to certain characters. It recruits enemies who can be talked over, raises supports and plays scenes. Who can talk to whom is fixed; the step says who.

Some recruits now depend on the tale you're playing ([Side chapters and branches](hb:15-side-chapters-and-branches#tale-only-recruits)).

## Steal

Only a unit with the steal skill can **Steal**: thieves (:spoiler[Leila] in Lyn's tale; :spoiler[Matthew] and :spoiler[Legault] later), and in this hack :spoiler[Matthew and Legault] keep it after promoting to Assassin. Standing next to an enemy, the thief takes one item. Blaze and Thunder's rules:

- **Speed:** the thief's Spd (counting bonuses) must be at least the enemy's. If it isn't, the enemy doesn't show up as a target.
- **Items** (anything that isn't a weapon, tome or staff: Vulneraries, keys, stat boosters, promotion items): always stealable, even from bosses.
- **Weapons and tomes:** stealable if the thief's **Skl** is at least the weapon's **weight**, even the one the enemy is holding. In the original, weapons could never be stolen. Taking a strong enemy's only weapon leaves it unable to fight back.
- **Staves:** the game code read for this guide says staves can be taken with no Skill check; this one hasn't been tried in play yet.
- **Bosses** keep everything except items. Some special enemies count as bosses for this rule; the step says when.
- **Unsellable** items (personal and legendary weapons) can never be stolen.
- The thief needs a free item slot.

Stealing uses the thief's action and earns a little EXP. Thieves also see further in fog ([Fog, weather and terrain](hb:14-fog-weather-terrain#fog-of-war)) and open doors and chests with a **Lockpick**.

The guide steals where a thief is already safe on the map, mostly items to use or sell; it never sends a thief out of the way just for gold.

## Dancers and bards

:spoiler[**Nils**] (a bard) and :spoiler[**Ninian**] (a dancer) can't fight. **Play** or **Dance** lets one adjacent ally that has already acted **act again** this turn. Each use gives them EXP.

- a second attack from your strongest unit,
- extra movement to escape or to reach a village in time,
- a flier rescues, gets refreshed, and flies again.

They're fragile and enemies target them. Keep them out of every enemy's reach at the end of your turn, and out of reach of every ambush spawn point in Hector's tale.

:spoiler[Nils's level at the end of Lyn's tale matters: a side chapter later needs him at level 4. In Lyn's tale he earns it by performing.] See [Side chapters and branches](hb:15-side-chapters-and-branches#side-chapters).

## Doors, chests and keys

- **Doors** open with a **Door Key**, the **Unlock** staff, or a Lockpick. Stand next to the door and choose **Door**.
- **Chests** open with a **Chest Key** or a Lockpick. Stand on the chest and choose **Chest**.
- In this hack, ordinary shops sell **Door Keys** from False Friends on and **Chest Keys** from Noble Lady of Caelin on ([Items and shops](hb:11-items-and-shops#shops)).
- Enemy thieves open chests too, then run for an exit with the loot. Get to the chests first, or kill the thief before it leaves.
- Cracked walls and dead trees can be attacked like enemies to open a path.

## Danger zone and growths

Blaze and Thunder adds helpers the original didn't have:

- **Danger zone:** press **Select** on the map to show every tile the enemy army can attack next turn; press it again to hide it. Check it before every **End** turn. It can't show reinforcements that haven't appeared yet, so in Hector's tale also check the step's spawn points ([Combat](hb:05-combat#reinforcements-and-enemy-behaviour)). Enemies that never move probably show only the tiles they can hit from where they stand.
- **Growths:** press **Select** on your unit's status screen to see its growth rates instead of its stats ([Units and growth](hb:07-units-and-growth#growths)).
- **HP bars:** units below full HP show a small bar on the map.
- **Warning marks:** the author describes a mark over enemies carrying a weapon effective against one of your units, or a high-crit weapon. Check items yourself anyway.
- **Battle animations:** set them in the **Options** menu. There's no button to flip them for a single fight.
