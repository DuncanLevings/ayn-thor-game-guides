---
id: 04-combat
title: "Combat"
summary: "How a fight resolves: phases, doubling, damage, hit, avoid, crits and terrain."
---

## Turns and phases

Each turn is your **player phase**, then the **enemy phase**, then (if green units are on the map) the **other phase**. In your phase you move every unit once, in any order; a unit that has acted turns grey.

Most damage, dealt and taken, happens in the **enemy phase**: every enemy that can reach one of your units attacks it, and your unit counter-attacks. So the real question at the end of your turn is always: *which enemies can reach each of my units, and can they kill it?* A sturdy unit standing where several weak enemies can reach it earns EXP on the enemy's turn; a fragile one standing there dies.

## The combat exchange

When two units fight:

1. The attacker strikes.
2. The defender strikes back, if its equipped weapon reaches that distance (a sword can't counter an archer two tiles away; a hand axe or javelin can hit at 1 or 2 tiles).
3. Whoever is fast enough strikes a **second time** (see doubling).

The **combat forecast** (shown before you confirm an attack) gives both sides' HP, damage per hit (with ×2 if they double), hit chance and critical chance. Read it every time.

## Attack speed and doubling

**Attack speed** = Speed − (weapon weight − Constitution), with the penalty only when the weapon is heavier than Con. A unit strikes twice when its attack speed is **at least 4 higher** than its opponent's.

- Heavy weapons on small units (an Iron Axe on a low-Con unit, a Steel Sword on Eirika) can cost the double and the dodge.
- Doubling works both ways: a fast enemy doubles a slow unit of yours, so check the enemy's ×2 on the forecast, not only yours.

## Damage

Physical damage per hit = **Strength + weapon might − enemy Defence** (− terrain Defence). Magic: **Magic + tome might − Resistance**.

- The weapon triangle adds or removes 1 damage ([Weapons](hb:05-weapons)).
- An **effective** weapon (Rapier against armoured and mounted units, bows against fliers) triples its might.
- A critical triples the whole hit.

The deadly case for you is "two hits that together beat a unit's HP". If an enemy does 9 a hit and doubles, a unit with 18 HP or less can die from one fight.

## Hit, avoid and true hit

- **Hit** = weapon hit + 2 × Skill + Luck ÷ 2 (+15 or −15 from the triangle).
- **Avoid** = 2 × attack speed + Luck + the terrain's avoid.
- The forecast shows hit − avoid, capped between 0 and 100.

The game rolls **two** random numbers for each attack and averages them. So a shown 80% hits about 92% of the time, a shown 30% only about 18%. High numbers are safer than they look; low numbers are less dangerous than they look. **Never bet a life on a miss**, though: under zero-loss, a 10% enemy hit that would kill you is still a plan that fails one time in fifty or so, and that costs a whole chapter.

## Critical hits

Crit chance = weapon crit + Skill ÷ 2 (+15 for a few classes) − the target's Luck. A crit does **three times** the damage. Early enemies have almost no crit chance; killer weapons (+30 crit) and promoted enemies change that. Check the crit number on the forecast before standing a unit where a killer weapon can reach it.

## Terrain

The tile a unit stands on can add avoid and Defence (the terrain window shows them when Terrain is on in Options). Useful early ones:

| Terrain | Avoid | Def | Other |
|---|---|---|---|
| Forest | +20 | +1 | Costs 2 movement for foot units |
| Fort | +20 | +2 | Heals 20% HP at the start of the turn |
| Gate / Throne | +30 | +3 | Heals 10% HP each turn |
| Mountain | +30 | +1 | Costs most units 4 movement |
| Peak | +40 | +2 | Only fliers and a few classes can enter |
| Village | +10 | 0 | |
| Plain | 0 | 0 | |

Fliers get no terrain bonus at all. Bosses usually sit on a gate or throne, so their numbers on the forecast are higher than their stat screen suggests.

## Great Shield

**Generals** have **Great Shield**, which can cancel an incoming hit completely. Its chance depends on the attacking enemy's level. It is checked during the fight, so the normal damage forecast cannot promise a finishing blow against a General.

Keep an unused healer or rescuer ready when attacking one. Plan for the attacker to survive if the target remains alive; do not send in a low-HP finisher on the assumption that the forecast damage must happen.

## Common mistakes

- Ending the turn with a fragile unit inside an enemy's range because "it only has 20% to hit".
- Forgetting ranged enemies: archers and hand-axe or javelin users hit from 2 tiles, and they get to move first.
- Attacking a strong enemy with a unit that can't take its counter-attack.
- Forgetting that the enemy phase comes after yours: check each threatening enemy's range (A on it) before choosing **End**.
