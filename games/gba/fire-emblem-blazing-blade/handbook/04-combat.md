---
id: 04-combat
title: "Combat"
summary: "How a fight resolves: phases, doubling, damage, hit, avoid, crits and terrain."
---

## Turns and phases

Every turn has a **player phase**, then an **enemy phase**, then an **other phase** if green (computer-controlled allied) units are on the map.

- In your phase, each unit moves and acts once, in any order. Moving is free to undo with **B** until you pick an action.
- In the enemy phase every enemy acts, and you can't do anything. That's when most deaths happen: a unit you left in reach of three enemies gets attacked three times.
- So the real question each turn isn't "what can I kill?" but "**where will everyone be standing when the enemy moves?**"

Most enemies charge the nearest target they can hurt. Some only attack what comes into reach, and bosses usually never leave their tile. The guide's steps say which.

**Reinforcements** are enemies that appear partway through a map, usually from a fort, a stairway or the map's edge, at set turns. Some move and attack as soon as they appear, so never leave a weak unit on or beside a tile they come from. Each step's threats list the turns and places. On many maps, defeating the boss stops them.

## The combat exchange

When one unit attacks another, they trade blows:

1. The attacker strikes.
2. The defender strikes back, if its weapon reaches that distance. A sword can't answer an archer two tiles away.
3. If either side is much faster, it strikes **a second time** (see below).

The **combat forecast** shows all of this before you commit: each side's damage, hit chance and critical chance, and an ×2 next to whoever strikes twice. Read it every time. Choosing **Attack** and then pressing **B** on the forecast cancels with no cost.

## Attack speed and doubling

A unit strikes twice when its **attack speed** is at least **4 higher** than its opponent's.

- Attack speed = **Spd** minus any weight penalty. A weapon heavier than the unit's **Con** (build) slows it by the difference: a unit with Con 6 holding a weight-10 axe loses 4 speed.
- That's why heavy weapons (Steel, Silver, the effective lances and axes) can make a fast unit stop doubling.
- Doubling is the biggest damage multiplier in the game, and being doubled is the biggest danger.

## Damage

Each hit does **attack minus the target's defence**:
- Physical attack = **Str** + weapon **might** (Mt). It's reduced by the target's **Def**.
- Magic attack = **Mag** + tome might. It's reduced by the target's **Res**.
- Weapon triangle advantage adds 1 to attack; disadvantage takes 1 away ([Weapons](hb:05-weapons)).
- A weapon that's **effective** against the target doubles its might before Str is added. A Mt 8 sword effective against a knight counts as Mt 16.

Danger check: if an enemy can hit a unit twice (or several enemies can reach it) for more than its HP, that unit is in danger, whatever the hit chance says.

## Hit, avoid and true hit

- **Hit** = weapon hit + Skl × 2 + Lck ÷ 2, plus 15 for triangle advantage (minus 15 for disadvantage).
- **Avoid** = attack speed × 2 + Lck + the terrain bonus of the tile the defender stands on.
- The forecast's hit chance is hit minus avoid.

The game rolls two random numbers and averages them, so the displayed chance isn't the real one:
- A shown **80%** actually lands about 92% of the time.
- A shown **50%** is 50%.
- A shown **20%** lands only about 8% of the time.

So high numbers are better than they look and low numbers worse. Plan for the worst anyway: if a 10% hit would kill someone, it will happen eventually.

## Critical hits

A critical hit does **triple damage**.
- Critical chance = weapon crit + Skl ÷ 2 (plus 15 for Swordmasters and Berserkers), minus the target's **Lck**.
- Killer weapons (Killing Edge, Killer Axe and so on) add a lot of crit.
- Low-Luck units are the ones enemies crit. A 3% crit from a strong enemy can still kill.
- **Triangle attack:** three pegasus sisters who all stand next to the same enemy turn the attacking sister's strike into a guaranteed critical hit. It's needed once, for an achievement.

Each tactician star also gives your units 1 point of critical evade ([The tactician and rankings](hb:12-tactician-and-rankings)).

## Terrain

The tile a unit stands on adds to its avoid, and sometimes its Def:

| Tile | Bonus |
|---|---|
| Forest | +20 avoid, +1 Def |
| Fort | +20 avoid, +2 Def, heals 20% HP a turn |
| Gate | +20 avoid, +3 Def, heals 10% HP a turn |
| Throne | +20 avoid, +2 Def, +5 Res, heals 10% HP a turn |
| Mountain, peak | Large avoid; slow or impassable for most |

Bosses usually sit on a gate or throne, so they're harder to hit and heal between your turns. Plan to finish them in one turn when you can. Fliers get no terrain bonus. More in [Fog, weather and terrain](hb:13-fog-weather-terrain).
