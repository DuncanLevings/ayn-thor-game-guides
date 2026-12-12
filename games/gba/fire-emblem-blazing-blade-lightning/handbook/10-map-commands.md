---
id: 10-map-commands
title: "Map commands"
summary: "Rescue, trade, visit, talk, steal, dance, doors and chests, and the danger zone and HP bars."
---

When a unit finishes moving, a menu lists what it can do from that tile: **Attack**, **Item**, **Wait**, and others that appear only when they apply. Pressing **B** before choosing undoes the move for free.

## Rescue and drop

**Rescue** picks up an adjacent ally and carries it. Next turn, **Drop** sets it down on an empty tile next to the carrier. It's the main way to pull a wounded or exposed unit out of danger, and to ferry units over walls or water with a flier.

- A unit can carry an ally whose **Con** is no more than its own **Aid** (on the status screen). Mounted units and fliers have much higher Aid than units on foot.
- **Lightning change:** mounted women (pegasus riders, Troubadours) now have the same Aid as mounted men, **25 − Con**. In the original they had 20 − Con, so a pegasus rider can now carry heavier allies.
- While carrying, the carrier's **Skl and Spd are halved**, so it fights badly. The carried unit can't be attacked.
- Mounted units and fliers can keep moving after a rescue with any movement left; units on foot can't. This is **Canto**.
- **Take** and **Give** pass a carried ally between two units.

A common move: a unit attacks, then a mounted ally rescues it back out of reach. On Hard every enemy hits harder than its level shows ([Hard Mode bonus](hb:07-units-and-growth#hard-mode-bonus)), so pulling a hurt unit away is often safer than healing it where it stands.

## Trade and items

**Trade** swaps items with an adjacent ally. It doesn't use up either unit's action, so you can trade and then attack.

Each unit carries up to **five items**. Choosing **Item** lets a unit equip a weapon, or **Use** a consumable (Vulnerary, promotion item, stat booster), which ends its action. A **Vulnerary** heals **15 HP** in Lightning (10 in the original).

From partway through Eliwood's or Hector's tale, :spoiler[**Merlinus**] carries the **convoy**, the army's shared storage. A unit next to him can **Supply** to store or take items. On the preparations screen everyone can reach the convoy, whether he's deployed or not.

## Visit and talk

- **Visit** appears when a unit ends its move on a village gate or house door. Villages give gold, items or recruits; houses give hints. Each can be visited once.
- An enemy Brigand (called a **Barbarian** in Lightning) or pirate that reaches a village **destroys** it, and its contents are lost. The guide sends someone early.
- **Talk** appears next to certain characters. It recruits enemies who can be talked over, raises supports and plays scenes. Who can talk to whom is fixed; the step says who.

Two recruiting talks gain a second talker in Lightning:
- :spoiler[**Fiora**] in :spoiler[The Dread Isle]: :spoiler[Florina **or** Eliwood] can talk to her, in either tale.
- :spoiler[**Karla**] in :spoiler[Battle Preparations] (Hector's tale): :spoiler[Karel's talk recruits her with no duel].

Details are in [Side chapters and branches](hb:15-side-chapters-and-branches#tale-only-recruits).

## Steal

Only a unit with the steal skill can **Steal**: thieves (:spoiler[Matthew], later :spoiler[Legault]) and, new in Lightning, **Assassins**, the class thieves promote into. So a thief keeps stealing after promotion. Standing next to an enemy, the thief takes one item:

- the thief's **Spd** must be at least the enemy's (bonuses from weapons and supports don't count);
- only **items** can be stolen: Vulneraries, keys, gems, stat boosters, promotion items. Never weapons, tomes or staves;
- the thief needs a free item slot.

Stealing uses the thief's action and gives **15 EXP** (10 in the original), so a thief levels well just by stealing.

Thieves also fight with **knives**, a new Lightning weapon only they can use. Knives reach 1–2 tiles, so a thief can hit from out of melee range. Thieves see further in fog ([Fog, weather and terrain](hb:14-fog-weather-terrain#fog-of-war)) and open doors and chests with a **Lockpick**.

**Enemy thieves:** when an enemy thief steals from one of your units, it can drop that item when you defeat it. Kill it before it escapes and you get the item back.

## Dancers and bards

:spoiler[**Nils**] (a bard) and :spoiler[**Ninian**] (a dancer) can't fight. **Play** or **Dance** lets one adjacent ally that has already acted **act again** this turn. Each use gives them **15 EXP** in Lightning (10 in the original). Uses:

- a second attack from your strongest unit,
- extra movement to escape or to reach a village in time,
- a flier rescues, gets refreshed, and flies again.

They're fragile and enemies go for them. Keep them out of every enemy's reach at the end of your turn.

:spoiler[Nils's level at the end of Lyn's tale matters: a Hector's-tale side chapter needs him at **level 5** or higher. He can only earn EXP by performing in Lyn's tale.] See [Side chapters and branches](hb:15-side-chapters-and-branches#side-chapters).

## Doors, chests and keys

- **Doors** open with a **Door Key**, the **Unlock** staff, or a Lockpick. Stand next to the door and choose **Door**.
- **Chests** open with a **Chest Key** or a Lockpick. Stand on the chest and choose **Chest**.
- Enemy thieves open chests too, then run for an exit with the loot. Get to the chests first, or kill the thief before it leaves.
- Cracked walls and dead trees can be attacked like enemies to open a path.

Lightning keeps every chest and hidden item where the original had it. Some contents were renamed with the hack's new items.

## Danger zone and HP bars

Lightning adds several helpers the original didn't have:

- **Danger zone:** press **Select** on the map (with nothing else held) to show every tile the enemy army can attack next turn. Press it again to hide it. Check it before every **End** turn.
  - Enemies set to hold their post show only the tiles they can hit from where they stand, not a full move. So the zone tells you who will actually come for you.
  - It can't show reinforcements that haven't appeared yet. Each step's threat list gives those.
- **HP bars:** units below full HP show a small bar under their sprite on the map, so you can spot a wounded unit, yours or an enemy's, without opening its status.
- **Heal preview:** when you pick a staff target, the game shows how much the heal will restore.
- **Map fights:** with battle animations off, fights still show the two units' battle numbers.
- **Magic on screen:** the status screen and unit lists show the new **Magic** stat ([Units and growth](hb:07-units-and-growth#stats)).

### Swapping battle animations

Holding **L** as a fight starts (after you confirm the attack) flips that one fight's animation setting:

| Animation option | Holding L gives |
|---|---|
| **On, with backgrounds** | Map view (skips the animation) |
| **Off** | Full animation |
| **On, without backgrounds** | The full version with backgrounds; it doesn't skip |

So the most useful setting is animations off, holding L only for fights you want to watch. This was read from the game's code; how it behaves is to be confirmed while playing.

None of these buttons touch the reset combos ([Permadeath and resets](hb:04-permadeath-and-resets#resetting)). There's no growth display and no warning mark for dangerous enemy weapons: check enemy items yourself (put the cursor on the enemy and press **R**).
