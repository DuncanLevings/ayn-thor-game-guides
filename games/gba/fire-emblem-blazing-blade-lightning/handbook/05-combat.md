---
id: 05-combat
title: "Combat"
summary: "How a fight is worked out: the weapon and magic triangles, hit, damage, doubling, criticals and effective weapons, with The Lightning Hack's numbers."
---

Fire Emblem is turn-based. Each turn has a **player phase** (you move every unit once, in any order), then an **enemy phase** (every enemy moves and attacks), then an **other phase** for green, computer-controlled allies if any are on the map.

Most deaths happen in the enemy phase, when you can't react. So the question every turn is **where everyone stands when the enemy moves**, not only what you can kill. Under this guide's zero-loss rule, any death means a reset ([Permadeath and resets](hb:04-permadeath-and-resets#permadeath)).

**The combat forecast.** Choose **Attack**, pick a target, and the game shows each side's damage per hit, hit chance and critical chance, with **×2** next to a side that strikes twice. Press **B** to back out at no cost. The forecast already includes every rule below, so read it before every attack.

A fight goes: the attacker strikes, then the defender strikes back if its weapon reaches that distance (a sword can't answer an archer two tiles away), then anyone fast enough strikes a second time.

The Lightning Hack keeps most of the original game's combat rules. What it changes is listed per section and summed up in [What The Lightning Hack changes](hb:02-lightning-changes#combat-rules).

## The weapon triangle

Three physical weapon types beat each other in a circle:

- **Swords** beat **axes**.
- **Axes** beat **lances**.
- **Lances** beat **swords**.

The winning side gets **+15 hit and +1 damage**; the losing side gets −15 and −1. That's a 30-point swing in hit, so send a lance user at a swordsman and an axe user at a lancer whenever you can. Unchanged from the original.

**Reaver** weapons (Lancereaver, Axereaver, Swordreaver) turn the triangle around and double its effect: a Swordreaver (an axe) beats swords by 30 hit and 2 damage, and loses to lances by the same.

Bows sit outside this triangle. A magic sword, lance, axe or bow still counts as its weapon type here when it faces an ordinary weapon: a Levin Sword is a sword that loses to an enemy's Iron Lance ([Magic weapons](hb:06-weapons#magic-weapons)).

## The magic triangle

Magic has its own circle:

- **Anima** beats **light**.
- **Light** beats **dark**.
- **Dark** beats **anima**.

When **both** fighters hold a weapon from these groups, the winner gets **+10 hit and +1 damage** and the loser −10 and −1. In the original, tomes used the same ±15 as the physical triangle; here it's ±10.

The groups include the magic swords, lances, axes and bow, not only tomes:

| Group | Weapons |
|---|---|
| Anima | Fire, Thunder, Elfire, Thoron, Bolting, Fimbulvetr, Galecut, Forblaze, Excalibur; Levin Sword, Wind Edge, Flame Lance, Bolt Axe |
| Light | Light, Shine, Divine, Purge, Aura, Holyspike, Nebula, Luce, Aureola; Light Brand, Radiant Bow |
| Dark | Flux, Demon, Luna, Nosferatu, Eclipse, Fenrir, Carreau, Gleipnir, Ereshkigal; Runeblade |

- There is **no fire, thunder or wind triangle**: every anima tome is in the one group.
- Same group against same group, or a magic weapon against an ordinary one: no magic bonus. A tome against a sword gets no triangle at all.
- So a Light Brand (light) beats an enemy shaman's Flux (dark), and a Levin Sword (anima) loses to it.

## Hit and avoid

- **Hit** = weapon hit + Skl × 2 + Lck ÷ 2, plus the triangle, an S-rank bonus (+10, [Weapon ranks](hb:06-weapons#weapon-ranks)) and support bonuses.
- **Avoid** = attack speed × 2 + Lck + the terrain bonus of the defender's tile ([Fog, weather and terrain](hb:14-fog-weather-terrain#terrain)).
- The forecast's hit is the attacker's hit minus the defender's avoid, kept between 0 and 100.
- Offensive staves (Sleep, Silence, Berserk) work out their hit from **Mag**, not Str.

**The shown hit isn't the true chance.** The game rolls two random numbers and averages them, as in the original. High chances are safer than they look and low ones rarer:

| Shown | Lands about |
|---|---|
| 80% | 92% |
| 50% | 50% |
| 20% | 8% |

Plan for the miss anyway. If a 10% enemy hit would kill someone, it will happen one day, and under zero-loss it costs you the map.

## Damage

Each hit does **attack minus the target's defence**. The Lightning Hack gives every unit separate **Strength** and **Magic** stats, and the weapon decides which one counts:

- **Ordinary weapons:** Str + weapon might, minus the target's **Def**.
- **Magic weapons** (every tome, and the magic swords, lances, axes and bow): Mag + weapon might, minus the target's **Res**, at **any range**, adjacent too.
- Triangle advantage adds 1 to the might; disadvantage takes 1 away.
- An **effective** weapon multiplies its might (below).

If the result is 0 or less, the hit does nothing.

In the original, the Light Brand and Runesword hit with Str against Def up close and only used magic from two tiles. Here they're magic at both ranges, so they hurt Knights (high Def, low Res) and do little to mages.

**Danger check:** before ending a turn, add up what every enemy that can reach a unit would do to it, including double hits and the chance of a crit. If the total can reach its HP, move it, whatever the hit chances say. On Hard, enemies are stronger than their level suggests ([Units and growth](hb:07-units-and-growth#hard-mode-bonus)), so read their stats (**R** on them) or press **Select** for the danger zone ([Map commands](hb:10-map-commands#danger-zone-and-hp-bars)).

## Doubling

A unit strikes **twice** when its **attack speed** is at least **4 higher** than its opponent's. Unchanged from the original.

- **Attack speed** = Spd minus a weight penalty: if the weapon's weight is more than the unit's **Con** (build), the difference comes off. Con 6 holding a weight-10 axe loses 4.
- Tomes have weight too, and a mage's Con is low. Check the forecast after swapping to a heavy tome.
- Several tomes and magic weapons are lighter or heavier than in the original ([Weapons](hb:06-weapons#notable-weapons)).

Doubling is the biggest damage boost in the game, and being doubled is the biggest danger. Check the forecast for the ×2 every time.

**Brave** weapons strike twice every time they attack, so a doubling Brave user lands four blows.

## Critical hits

A critical hit does **triple damage**: (attack − defence) × 3. Unchanged from the original.

- **Crit** = weapon crit + Skl ÷ 2 + class bonus + S-rank bonus, plus support bonuses.
- **Crit evade** = the target's **Lck**, plus support bonuses and tactician stars ([Tactician and rankings](hb:13-tactician-and-rankings#the-tactician)).
- The chance shown is crit minus crit evade.

**Class bonus +30** (the original gave +15) for:

- **Swordmasters** and **Berserkers**, as in the original;
- **Snipers** and **Blade Lords** (Lyn once she promotes), new in this hack;
- **Halberdiers**, a new promoted class for Soldiers.

**S rank** in the weapon's type adds **+10 crit** (and +10 hit); the original gave +5.

**Killer** weapons (Killing Edge, Killer Lance, Killer Axe, Killer Bow) add a lot of crit. A Swordmaster with a Killing Edge stacks the class +30 on top.

What it means in play:

- Your Swordmasters, Snipers and promoted Lyn crit often. Use them to finish dangerous enemies in one turn.
- Enemy Swordmasters, Berserkers, Halberdiers and Snipers are the most dangerous units on a Hard map. A single crit from one can kill a full-HP unit. Keep low-Luck units (mages, Bards, Dancers) out of their reach.

**Triangle attack:** three :spoiler[pegasus-riding sisters] standing next to the same enemy turn the attacker's strike into a sure critical. It's never needed for this guide's goals.

## Effective weapons

Some weapons are **effective** against a kind of unit: bows against fliers, Armorslayers against armour, Ridersbanes against riders, and so on. The full list is in [Weapons](hb:06-weapons#notable-weapons).

**Effective weapons multiply their might by 3** in this hack (the original US game used ×2):

- Attack = (might ± the triangle point) × 3 + Str (or Mag for a magic weapon).
- An Iron Bow (Mt 6) against a pegasus counts as Mt 18 before Str is added.
- The ×3 covers **every bow**, the anti-armour and anti-rider weapons, **Wyrmslayer**, the lords' and legendary weapons, the dragon-slaying weapons, **Wind Edge**, **Galecut** and **Holyspike**: 38 weapons in all. Any other weapon with an effectiveness stays ×2.

It works for enemies too, and that's the danger:

- An enemy archer can kill a pegasus or wyvern rider in one or two hits.
- An enemy Ridersbane, Zanbato, Poleaxe, Holyspike or Hunter Bow does the same to a Cavalier, Jouster, Troubadour or Nomad.
- Promoted lords become targets: **Eliwood as a Knight Lord** takes ×3 from anti-rider weapons, **Hector as a Great Lord** from anti-armour ones.

Before moving a flier, rider or armoured unit, check the items of every enemy that can reach it (**A** on the enemy, then **R**).
