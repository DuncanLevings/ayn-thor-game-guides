---
id: 05-combat
title: "Combat"
summary: "Hit, avoid, damage, doubling, crits and the weapon triangle."
---

Fire Emblem is turn-based. Each turn has a **player phase** (you move every unit once, in any order), then an **enemy phase** (every enemy moves and attacks), then an **other phase** for green, computer-controlled allies if any are on the map.

Most deaths happen in the enemy phase, when you can't react. So the question every turn is **where everyone stands when the enemy moves**, not only what you can kill.

Legacy keeps the original game's combat rules except where this topic says so. Its design notes list no change to the hit, avoid, damage or doubling formulas; the **combat forecast** always shows the real numbers.

## The combat forecast

Choose **Attack**, pick a target, and the game shows a forecast before anything happens:

- each side's damage per hit (Mt), hit chance (Hit) and critical chance (Crit),
- **×2** next to a side that strikes twice.

Press **B** to back out at no cost. Read it before every attack.

A fight goes: the attacker strikes, then the defender strikes back if its weapon reaches that distance (a sword can't answer an archer two tiles away), then anyone fast enough strikes a second time.

## The weapon triangle

Three physical weapon types beat each other in a circle:

- **Swords** beat **axes**.
- **Axes** beat **lances**.
- **Lances** beat **swords**.

The winning side gets **+1 damage and +15 hit**; the losing side gets −1 and −15. That's a 30-point hit swing, so match your units to the enemy's weapon.

**Reaver** weapons (Lancereaver, Axereaver, Swordreaver) reverse the triangle and double its effect. Magic has its own triangle: anima beats light, light beats dark, dark beats anima. More in [Weapons](hb:06-weapons#weapon-types).

## Hit and avoid

- **Hit** = weapon hit + Skl × 2 + Lck ÷ 2, ±15 from the triangle.
- **Avoid** = attack speed × 2 + Lck + the terrain bonus of the defender's tile ([Fog, weather and terrain](hb:14-fog-weather-terrain#terrain)).
- The forecast's Hit is the attacker's hit minus the defender's avoid.

The game rolls two random numbers and averages them, so the shown chance isn't the true one:

- shown 80% lands about 92% of the time,
- shown 50% is 50%,
- shown 20% lands only about 8% of the time.

High numbers are safer than they look; low ones are less likely than they look. Plan for the miss anyway: if a 10% hit would kill someone, it will happen one day.

Supports add hit and avoid when partners stand near each other ([Supports](hb:09-supports)). In Legacy the **light** affinity gives avoid instead of hit.

## Damage

Each hit does **attack minus the target's defence**:

- **Physical:** Str + weapon might, minus the target's **Def**.
- **Magic:** Mag + tome might, minus the target's **Res**.
- Triangle advantage adds 1; disadvantage takes 1 away.
- An **effective** weapon multiplies its might first (below).

If the result is 0, the hit does nothing. Armoured units shrug off weak physical weapons; send magic at them.

**Danger check:** add up what every enemy that can reach a unit would do to it, including double hits. If the total can reach its HP, move it, whatever the hit chances say.

## Doubling

A unit strikes **twice** when its **attack speed** is at least **4 higher** than its opponent's.

- Attack speed = **Spd** minus a weight penalty: if the weapon's weight is more than the unit's **Con** (build), the difference comes off. Con 6 holding a weight-10 axe loses 4.
- Heavy weapons (Steel, Silver, effective lances and axes) can stop a fast unit from doubling.

Doubling is the biggest damage boost in the game, and being doubled is the biggest danger. On Hard, enemy Spd is higher than its level suggests ([Units and growth](hb:07-units-and-growth#hard-mode-bonus)), so check the forecast for the ×2.

**Brave** weapons strike twice every time they attack, so a doubling Brave user lands four blows.

## Critical hits

A critical hit does **triple damage**.

- Crit = weapon crit + Skl ÷ 2, minus the target's **Lck**.
- Some classes add **+15 crit**: Swordmasters and Berserkers, as in the original, and in Legacy also **Snipers** ([Promotion](hb:08-promotion#class-changes-on-promotion)).
- **Killer** weapons add a lot of crit.
- Each tactician star gives every unit 1 point of crit evade ([Tactician and rankings](hb:13-tactician-and-rankings#the-tactician)).

A 3% crit from a strong enemy can still kill. Low-Luck units are the usual victims.

**Triangle attack:** three :spoiler[pegasus-riding sisters] standing next to the same enemy turn the attacker's strike into a sure critical. It's never needed for this guide's goals.

## Effective weapons

Some weapons are **effective** against a type of unit: bows against fliers, Armorslayers and Hammers against armour, Horseslayers and Halberds against mounted units, and so on ([Weapons](hb:06-weapons#effective-weapons)).

**Legacy uses ×3 effectiveness** (the Japanese release's value). The original US game used ×2.

- The weapon's might is **tripled** before Str is added. A Mt 6 bow against a flier counts as Mt 18.
- **Stays ×2:** dragon-slaying weapons (Wyrmslayer, Dragon Axe, the legendary weapons), the **Short Bow** and the **Wind Edge**.
- It works for enemies too. An enemy archer now nearly always kills a pegasus or wyvern rider in one or two hits; an enemy Horseslayer does the same to a Cavalier.

A red **!** mark over an enemy on the map warns that it carries a weapon effective against someone, or a killer weapon. Check its items (**A** on it) before you move a flier, knight or rider near it.

## Reinforcements and enemy behaviour

**Reinforcements** are enemies that appear partway through a map at set turns, usually from forts, stairs or the map edge. Legacy adds Hard-only waves to several maps (for example Lyn's tale Chapters 6, 8 and 10). Each step's threat list gives the turn and place.

Each [chapter card](db:chapters) lists the boss and the reinforcement waves with their turns.

- Most enemies charge the nearest unit they can hurt. On Hard they prefer the weakest unit in reach.
- Some only attack what comes into range; bosses usually never leave their tile. In Legacy, pressing **A** on a boss shows whether it won't move.
- In Legacy v1.1, many ambush waves appear during your phase, so they can't strike before you've had a turn to answer.
