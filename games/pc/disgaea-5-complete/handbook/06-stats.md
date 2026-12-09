---
id: 06-stats
title: "Stats and aptitudes"
summary: "What each stat does, aptitudes, weapon mastery and equipment slots."
---

Eight stats decide every fight. Which ones a unit needs depends on its weapon: the same character can want ATK with a sword and HIT and SPD with a gun. Aptitude and weapon mastery decide how much the unit gets out of its gear.

## The stats

- **HP**: a unit at 0 HP is out of the battle until healed at the Hospital. Raised by **muscle** items.
- **SP**: spent on skills. Raised by **orbs**.
- **ATK**: physical damage. Swords, axes, spears, staves and monster weapons use all of it; fists and bows use half; guns ignore it. Raised by belts and most weapons.
- **DEF**: cuts physical damage taken. Raised by armor and spears.
- **INT**: damage of most magic. Raised by staves and glasses.
- **RES**: cuts magic damage taken, and makes healing magic stronger, so healers want plenty. Raised by orbs.
- **HIT**: accuracy. Attacks from the side or back get a bonus to hit. Bows and guns take half their damage from it. Raised by guns, bows and glasses.
- **SPD**: evasion. Guns and fists take half their damage from it. Raised by guns and shoes.

**What each weapon uses:**
- **Sword**: ATK only, so it's the easiest weapon to max.
- **Axe**: ATK, with the highest damage and crit rate, but every axe lowers HIT and SPD.
- **Spear**: ATK, reach 2, and some DEF.
- **Fist**: ATK and SPD; its skills can knock enemies back.
- **Bow**: ATK and HIT, reach 4.
- **Gun**: HIT and SPD, reach 5 in a straight line.
- **Staff**: raises INT and RES, and adds 1 to many spells' range. Casters use it.
- **Monster weapons**: physical ones raise ATK and HIT; magical ones raise INT and RES, with the same spell range bonus as a staff.

Other numbers on the status screen:
- **Move** and **Jump**: how far a unit walks and how high it climbs. Shoes, Chara World and Evilities raise them.
- **Counter**: how many times a unit hits back when attacked. Fists and Chara World raise it.
- **Critical**: chance of a critical hit. Chara World and curry raise it.
- **Throw**: how far a unit can throw an ally or a stack of allies.
- **Elemental resistances** (Fire, Wind, Ice, Star): the higher the number, the less damage from that element. Star can't be changed.
- **Weapon resistances**: less damage from enemies using that weapon type. Innocents and Evilities raise them.

## Aptitudes

There are two kinds of aptitude, and both are percentages.

- **Stat aptitudes** belong to the class: a unit with 150% HP grows more HP each level than one with 80%. Pick classes whose high aptitudes match their job.
- **Equipment aptitudes** decide how much of each item's stats the unit actually gets. They start near 100% and go up to **300%**.
  - [Chara World](hb:16-chara-world) raises them a few percent per run. Reaching 300% is a long grind per unit.
  - Each [reincarnation](hb:09-reincarnation) adds 5% to all aptitudes, up to +25%. Do the five reincarnations before the Chara World aptitude grind.
- At 300% equipment aptitude and weapon mastery 100, an item gives roughly **5× its listed stats**. That's why late-game gear matters so much more than the numbers on the item suggest.

## Weapon mastery

- Every weapon type has its own **mastery level**. A unit raises it by attacking with that weapon, using skills with it equipped, or taking hits while holding it.
- Mastery does two things:
  - It **raises the stats the unit gets from that weapon** type.
  - It **unlocks that weapon's skills**, at mastery 1, 3, 6, 10, 15, 21 and 50. The skills only work while that weapon type is equipped.
- Each unit also has an affinity for each weapon type. It only sets how fast mastery climbs, and stops mattering at mastery 100.
- **Speed it up** with **Instructor** Innocents on the unit's gear and the weapon-mastery multiplier in the [Cheat Shop](hb:13-cheat-shop).
- A **Genius** reincarnation keeps weapon mastery; cheaper qualities lose some.

## Common mistakes

- Giving a gun user ATK gear, or an axe user HIT gear. Check which stats the weapon actually uses.
- Stacking stat-boosting Evilities and squads past their combined **+100%** cap. Anything beyond is wasted.
- Ignoring equipment aptitude. A unit at 100% gets a third of what the same gear gives a unit at 300%.
- Switching a trained unit to a weapon type it has no mastery in, and losing its weapon skills.

:::variant{when="mod:classic-enhanced"}
**Under Classic Disgaea 5 Enhanced:** stat boosts from all sources are capped at **+50%** in total, and elemental and weapon resistances cap at **50**. Axes no longer lower HIT. Base stats cap much lower, so gear carries more of the total.
:::

:::variant{when="mod:overlord-v3"}
**Under Overlord Edition:** the display cap rises to **199,999,999** per stat, and base stats can reach 99,999,999.
:::
