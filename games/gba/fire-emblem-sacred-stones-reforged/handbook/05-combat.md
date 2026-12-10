---
id: 05-combat
title: "Combat"
summary: "How an exchange resolves on Lunatic."
---

## Turns and phases

Each turn is your **player phase**, then the **enemy phase**, then (if green allies are on the map) the **other phase**. You move every unit once, in any order; a unit that has acted turns grey.

Most damage happens in the **enemy phase**: every enemy that can reach one of your units attacks it, and your unit hits back. So the question before **End** is always: *which enemies can reach each of my units, and can they kill it?* Press **Select** to show every enemy's reach at once ([Seeing enemy ranges](hb:11-map-commands#seeing-enemy-ranges)).

On Lunatic, generic enemies are several levels above their vanilla counterparts and many maps add extra enemies and reinforcements, so a position that is safe at the start of a turn may not be safe after reinforcements arrive. The phase steps say when they come.

## The combat exchange

1. The attacker strikes.
2. The defender strikes back if its equipped weapon reaches that distance (a sword can't answer a bow from two tiles away; hand axes, javelins and most tomes reach 1–2 tiles).
3. A unit fast enough strikes a **second time**.

Skills can change this order: some give an extra strike, strike first, or cancel damage. They show on the forecast's skill list or trigger with an animation. The **combat forecast** before you confirm gives both sides' HP, damage per hit, ×2 when a side strikes twice, hit and critical chance. Read it every time; on Lunatic it's the only reliable number.

## Attack speed and doubling

A unit strikes twice when its **attack speed** is far enough above its opponent's: Speed, minus a penalty when the weapon is heavier than its Constitution. In the original game the gap is **4**; Reforged's skills can add or remove strikes, so trust the forecast's ×2.

- Heavy weapons on small units can cost the second strike and the dodge.
- Doubling works both ways: check the enemy's ×2 too, not only yours.
- A **Brave** weapon strikes twice each time it attacks, up to four hits in one round if its user also doubles.

## Damage

Damage per hit is **Strength + weapon might − Defence** for physical attacks, **Magic + tome might − Resistance** for magic, plus or minus the weapon triangle ([Weapons](hb:07-weapons-and-items#the-weapon-triangle)). Terrain adds Defence for the unit standing on it.

- An **effective** weapon multiplies its might against its target type ([Effective weapons](hb:07-weapons-and-items#effective-weapons)).
- A **critical hit** triples the hit's damage.

The deadly case is "two hits that together beat a unit's HP". An enemy doing 9 a hit with ×2 can kill anything with 18 HP or less in one fight.

## Hit, avoid and critical hits

- **Hit** comes from the weapon's hit, the attacker's Skill and Luck, and the triangle.
- **Avoid** comes from attack speed, Luck and terrain.
- **Critical** chance comes from the weapon's crit and the attacker's Skill, reduced by the target's Luck. A **Hoplon Guard** in the target's inventory stops critical hits altogether.

The forecast shows the final numbers. The game averages two random rolls for a hit, so high hit chances are a little more reliable than shown and low ones less likely, but **never bet a life on a miss**: under zero-loss, one unlucky hit costs the whole chapter.

## Terrain

The tile a unit stands on can add avoid and Defence; the terrain window shows them.

| Terrain | Effect |
|---|---|
| Forest | More avoid and a little Defence; costs foot units extra movement |
| Fort | Avoid and Defence, and **heals 20% HP** at the start of its side's turn |
| Gate, throne | High avoid and Defence. In Reforged they **don't heal** anyone |
| Mountain, peak | High avoid; most units can't enter, or pay heavily to |
| Plain, road | Nothing |

Fliers get no terrain bonus. Bosses usually sit on a gate or throne, so their numbers on the forecast are higher than on their status screen; at least they no longer heal there.

## Common mistakes

- Ending the turn with a fragile unit in the red danger zone because "it only has 20% to hit".
- Forgetting reinforcements: they move the turn they arrive on Lunatic maps.
- Attacking a strong enemy with a unit that can't survive its counter-attack.
- Trusting stat screens over the forecast: skills and terrain change the numbers.
- Leaving a boss's skill drop to the wrong unit: the unit that lands the kill gets the skill ([Lunatic skill drops](hb:06-skills#lunatic-skill-drops)).
