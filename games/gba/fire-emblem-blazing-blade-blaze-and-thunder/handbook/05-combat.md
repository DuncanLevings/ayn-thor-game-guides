---
id: 05-combat
title: "Combat"
summary: "Hit, avoid, damage, doubling, crits, the weapon triangle, effectiveness and reinforcements, with Blaze and Thunder's numbers."
---

Fire Emblem is turn-based. Each turn has a **player phase** (you move every unit once, in any order), then an **enemy phase** (every enemy moves and attacks), then an **other phase** for green, computer-controlled allies if any are on the map.

Most deaths happen in the enemy phase, when you can't react. So the question every turn is **where everyone stands when the enemy moves**, not only what you can kill.

Blaze and Thunder changes several combat numbers from the original game; each section says what's different. The **combat forecast** always shows the real numbers.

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

The winning side gets **+1 damage and +10 hit**; the losing side gets −1 and −10. That's a 20-point hit swing. The original used ±15, so the triangle matters a little less here, but it still decides many fights.

**Reaver** weapons (Lancereaver, Axereaver, Swordreaver) reverse the triangle and double its effect. Magic has its own triangle: anima beats light, light beats dark, dark beats anima. More in [Weapons](hb:06-weapons#weapon-types).

## Hit and avoid

- **Hit** = weapon hit + Skl × 2 + Lck ÷ 2, ±10 from the triangle.
- **Avoid** = attack speed × 2 + Lck + the terrain bonus of the defender's tile ([Fog, weather and terrain](hb:14-fog-weather-terrain#terrain)).
- The forecast's Hit is the attacker's hit minus the defender's avoid.

**The hit shown is the true chance.** The game rolls one random number from 0 to 99 and hits if it's below the shown value. The shown hit is never below 1% or above 99%.

- A 99% can miss, 1 time in 100.
- A 10% hits 1 time in 10. Plan for it: if a 10% hit would kill someone, it will happen one day.

The original rolled two numbers and averaged them, which made low chances much rarer than shown. That safety margin is gone in this hack: enemy long shots land as often as the forecast says.

Supports add hit and avoid when partners stand near each other ([Supports](hb:09-supports#affinities)).

## Damage

Each hit does **attack minus the target's defence**:

- **Physical:** Str + weapon might, minus the target's **Def**.
- **Magic:** Mag + tome might, minus the target's **Res**.
- Triangle advantage adds 1; disadvantage takes 1 away.
- An **effective** weapon multiplies its might first (below).

If the result is 0, the hit does nothing. Armoured units shrug off weak physical weapons; send magic at them.

**Danger check:** add up what every enemy that can reach a unit would do to it, including double hits and the chance of a crit. If the total can reach its HP, move it, whatever the hit chances say. On Hard, enemies are stronger than their level suggests ([Units and growth](hb:07-units-and-growth#hard-mode-bonus)), so read their stats (**R** on them) instead of guessing.

## Doubling

A unit strikes **twice** when its **attack speed** is at least **5 higher** than its opponent's (the original needed 4).

- Attack speed = **Spd** minus a weight penalty: if the weapon's weight is more than the unit's **Con** (build), the difference comes off. Con 6 holding a weight-10 axe loses 4.
- Heavy weapons (Steel, Silver, Blades, effective lances and axes) can stop a fast unit from doubling.
- Tomes are much lighter in this hack, so mages rarely lose speed to them.

Doubling is the biggest damage boost in the game, and being doubled is the biggest danger. A 5-point gap is harder to reach than the original's 4, so you'll double less often, and so will enemies. Check the forecast for the ×2 every time.

**Brave** weapons strike twice every time they attack, so a doubling Brave user lands four blows.

## Critical hits

**A critical hit adds your full Attack to the normal damage**: (Attack − Def) + Attack. The original tripled the normal damage.

| Attack 20 against | Normal hit | Crit, original | Crit, Blaze and Thunder |
|---|---|---|---|
| Def 5 | 15 | 45 | 35 |
| Def 10 | 10 | 30 | 30 |
| Def 15 | 5 | 15 | 25 |

So crits are a little weaker against soft targets and much stronger against armour. A crit from a strong enemy can kill even your best-defended unit.

- Crit = weapon crit + Skl ÷ 2 + class bonus, minus the target's **Lck** (crit evade).
- **Swordmasters**, **Berserkers** and **Blade Lords** add **+30 crit** (the original gave +15, and not to Blade Lords).
- **Killer** weapons add a lot of crit.
- Each tactician star gives every unit 1 point of crit evade ([Tactician and rankings](hb:13-tactician-and-rankings#the-tactician)).

Enemy Swordmasters and Berserkers with killer weapons are the most dangerous units in the game: keep low-Luck units away from them.

**Triangle attack:** three :spoiler[pegasus-riding sisters] standing next to the same enemy turn the attacker's strike into a sure critical. It's never needed for this guide's goals.

## Effective weapons

Some weapons are **effective** against a type of unit: bows against fliers, Armorslayers and Hammers against armour, Horseslayers and Halberds against mounted units, and so on ([Weapons](hb:06-weapons#effective-weapons)).

**Effective might is tripled** in Blaze and Thunder (the original doubled it).

- The weapon's might (with the triangle point) is tripled before Str is added. An Iron Bow (Mt 6) against a flier counts as Mt 18.
- **Stays ×2:** :spoiler[the legendary weapons (Durandal, Armads, Sol Katti, Aureola, Forblaze)], the **Wyrmslayer** and the **Dragon Axe**.
- It works for enemies too. An enemy archer now nearly always kills a pegasus or wyvern rider in one or two hits; an enemy Horseslayer does the same to a Cavalier.

Check an enemy's items (**A** on it, then **R**) before you move a flier, knight or rider near it. The hack's author describes a warning mark on the map for enemies carrying an effective or killer weapon; don't rely on it alone.

## Reinforcements and enemy behaviour

**Reinforcements** are enemies that appear partway through a map at set turns, usually from forts, stairs or the map edge. Each step's threat list gives the turn and place.

**When they arrive matters more than anything else in this hack:**
- **Hector's tale:** almost every wave is an **ambush**: it appears at the start of the enemy phase and moves and attacks at once. The danger zone can't show enemies who aren't on the map yet. On the turn before a wave, keep every unit out of reach of its spawn point, measured as the enemies' full move plus weapon range.
- **Eliwood's tale:** waves mostly appear at the start of your phase, so you can act before they move. A few Hard-only waves are ambushes; the step says which.
- **Lyn's tale on Hard:** some extra waves are ambushes too (Chapters 4, 7x, 9 and 10).

[Tales and modes](hb:12-tales-and-modes#reinforcements-and-ambushes) explains how to play around ambushes.

**Enemy behaviour:**
- Most enemies charge the nearest unit they can hurt. On Hard they prefer the weakest unit in reach.
- Some only attack what comes into range. Bosses on seize maps stay on their throne or gate; according to the author, bosses on other maps may now come out.
- Bosses are a little stronger than in the original: more Str, Res, Skl and Spd.
