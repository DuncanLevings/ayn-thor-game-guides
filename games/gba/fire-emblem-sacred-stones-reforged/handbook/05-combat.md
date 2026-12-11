---
id: 05-combat
title: "Combat"
summary: "How an exchange resolves on Lunatic."
---

## Turns and phases

Each turn is your **player phase**, then the **enemy phase**, then (if green allies are on the map) the **other phase**. You move every unit once, in any order; a unit that has acted turns grey.

Most damage happens in the **enemy phase**: every enemy that can reach one of your units attacks it, and your unit hits back. So the question before **End** is always: *which enemies can reach each of my units, and can they kill it?* Press **Select** to show every enemy's reach at once ([Seeing enemy ranges](hb:11-map-commands#seeing-enemy-ranges)).

On Lunatic, generic enemies are built with 2 to 10 extra levels ([Difficulty](hb:01-basics#difficulty)) and many maps add extra enemies and reinforcements, so a position that is safe at the start of a turn may not be safe after reinforcements arrive. The phase steps say when they come.

## The combat exchange

1. The attacker strikes.
2. The defender strikes back if its equipped weapon reaches that distance (a sword can't answer a bow from two tiles away; hand axes, javelins and most tomes reach 1–2 tiles).
3. A unit fast enough strikes a **second time**.

Skills can change this order: some give an extra strike, strike first, or cancel damage. They show on the forecast's skill list or trigger with an animation. The **combat forecast** before you confirm gives both sides' HP, damage per hit, ×2 when a side strikes twice, hit and critical chance. Read it every time; on Lunatic it's the only reliable number.

## Attack speed and doubling

**Attack speed** = Speed − (weapon weight − Constitution). The penalty only applies when the weapon is heavier than the unit's Constitution; a light weapon never adds speed. A unit strikes twice when its attack speed is **at least 4 higher** than its opponent's.

For example, a unit with 9 Speed and 5 Constitution holding a weight-8 axe has attack speed 6. Against an enemy with attack speed 3 it doesn't double (a gap of 3); with a weight-5 weapon it would (9 against 3). Some skills add or remove strikes, so the forecast's ×2 is the final word.

- Heavy weapons on small units can cost the second strike and the dodge.
- Doubling works both ways: check the enemy's ×2 too, not only yours.
- A **Brave** weapon strikes twice each time it attacks, up to four hits in one round if its user also doubles.

## Damage

Damage per hit is **Strength + weapon might − Defence** for physical attacks, **Magic + tome might − Resistance** for magic, plus or minus the weapon triangle ([Weapons](hb:07-weapons-and-items#the-weapon-triangle)). Terrain adds Defence for the unit standing on it.

- An **effective** weapon multiplies its might against its target type ([Effective weapons](hb:07-weapons-and-items#effective-weapons)).
- A **critical hit** triples the hit's damage.

The deadly case is "two hits that together beat a unit's HP". An enemy doing 9 a hit with ×2 can kill anything with 18 HP or less in one fight.

## Hit, avoid and critical hits

- **Hit** = the weapon's hit + 2 × Skill + Luck ÷ 2, plus or minus the triangle (±20 for swords, lances and axes, ±15 for magic).
- **Avoid** = 2 × attack speed + Luck + the terrain's avoid.
- The forecast's hit chance is the attacker's hit minus the defender's avoid, kept between 0 and 100. Skills can add to either side.
- **Critical** chance = the weapon's crit + Skill ÷ 2 (+15 for a few classes such as the Swordmaster), minus the target's Luck. A **Hoplon Guard** in the target's inventory stops critical hits altogether.

So Speed protects twice: it decides doubling and it is the largest part of avoid. Skill does the same for hit and crit, and Luck quietly lowers the enemy's crit chance against you.

The game rolls **two** random numbers for each hit and averages them. A shown 80% lands about 92% of the time and a shown 30% only about 18%: high numbers are safer than they look, low ones less dangerous. **Never bet a life on a miss**, though: under zero-loss, a 10% hit that would kill a unit still breaks the plan about one time in fifty, and that costs the whole chapter.

## Terrain

The tile a unit stands on can add avoid and Defence; the terrain window shows them.

| Terrain | Effect |
|---|---|
| Forest | More avoid and a little Defence; costs foot units extra movement |
| Fort | Avoid and Defence, and **heals 20% HP** at the start of its side's turn |
| Gate, throne | High avoid and Defence. They **don't heal** anyone in Reforged |
| Mountain, peak | High avoid; most units can't enter, or pay heavily to |
| Plain, road | Nothing |

Fliers get no terrain bonus. Bosses usually sit on a gate or throne, so their numbers on the forecast are higher than on their status screen. At least they don't heal there, so damage from one turn stays for the next.

## Common mistakes

- Ending the turn with a fragile unit in the red danger zone because "it only has 20% to hit".
- Forgetting reinforcements: they move the turn they arrive on Lunatic maps.
- Attacking a strong enemy with a unit that can't survive its counter-attack.
- Trusting stat screens over the forecast: skills and terrain change the numbers.
- Leaving a boss's skill drop to the wrong unit: the unit that lands the kill gets the skill ([Lunatic skill drops](hb:06-skills#lunatic-skill-drops)).
