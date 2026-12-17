---
id: 07-units-and-growth
title: "Units and growth"
summary: "Stats (with the separate Magic stat), levels and EXP, growths, and the Hard Mode bonus on every Hard tale."
---

## Stats

Press **R** on a unit for its status screen. What each stat is called is in [Basics](hb:01-basics#key-stats-attributes); this is what each one does in a fight ([Combat](hb:05-combat)):

- **HP**: at 0 the unit falls. Under this guide's rule that means a reset ([Permadeath and resets](hb:04-permadeath-and-resets#permadeath)).
- **Str**: added to the might of ordinary weapons.
- **Mag**: added to the might of magic weapons (tomes and the [magic swords, lances, axes and bow](hb:06-weapons#magic-weapons)). It also sets how much a staff heals, how well offensive staves hit, and how far long-range staves reach.
- **Skl**: hit (2 per point) and crit (1 per 2 points).
- **Spd**: avoid (2 per point) and **doubling** (a lead of 4 attack speed). The most valuable stat.
- **Lck**: a little hit and avoid, and it lowers the enemy's crit chance point for point. With classes that add +30 crit around, Luck matters ([Critical hits](hb:05-combat#critical-hits)).
- **Def / Res**: subtract from damage taken from ordinary / magic weapons.
- **Mov**: tiles the unit can move.
- **Con**: how heavy a weapon it can swing without slowing down, and who can carry whom.
- **Aid**: the heaviest ally (by Con) it can carry with Rescue ([Map commands](hb:10-map-commands#rescue-and-drop)). Units on foot have Con − 1; mounted units have 25 − Con, **women included** (the original gave mounted women 20 − Con).

Each class has a **cap** (maximum) for every stat. A stat at its cap stops growing until the unit promotes.

### Strength and Magic

In the original game one stat did both jobs: a mage's "Str" was its magic power. **The Lightning Hack splits them** ([What The Lightning Hack changes](hb:02-lightning-changes#strength-and-magic)):

- **Casters** (Wizards, Shamans, Pilgrims, Curates, Sages, Druids, Bishops) had their old Str moved into **Mag**. Their Str is now very low, with a growth of 5 to 10%. Their tomes and staves run on Mag, so that costs them nothing.
- **Everyone else** has Mag 0 to 2 and a 5% Mag growth, with a few exceptions: :spoiler[Fiora], :spoiler[Priscilla], :spoiler[Renault] and :spoiler[Louise] have real Mag and use it with magic weapons.
- Bases and growths of the other stats are mostly as in the original.

The only item that raises Mag is the **Energy Ring**, which gives **Str +2 and Mag +2**. No Mag-only booster can be found ([Items and shops](hb:11-items-and-shops#stat-boosters)). Give the Energy Ring to the unit that uses both, or to your main caster.

## Levels and EXP

A unit gains a **level** at 100 EXP, up to level 20. Then it stops until it promotes ([Promotion](hb:08-promotion)).

How units earn EXP:

- **Hitting** an enemy gives a little; more against higher-level enemies.
- **Defeating** one gives much more. Bosses give a large bonus.
- Missing, or taking a hit without dealing damage, gives 1.
- **Staves:** 15 EXP per use, plus a little more for expensive staves (the original gave 10). Promoted healers get half. A missed offensive staff still gives 1.
- **Dancing** (Ninian, Nils) and **stealing**: **15 EXP** each time (the original gave 10).
- Promoted and high-level units earn less from fights, so EXP is worth more on weaker units.

The fight formula is the original's. Staff, dance and steal EXP are higher, so healers, :spoiler[Nils] and thieves level faster than in the original. That matters for one goal: :spoiler[Nils must reach level 5 in Lyn's tale for a Hector's-tale side chapter] ([Side chapters and branches](hb:15-side-chapters-and-branches#side-chapters)).

**Feeding kills:** a strong unit brings an enemy to low HP, then a weaker unit finishes it and takes the kill EXP. The guide uses this to raise the units it needs later, and to steer the branch chapters, which count levels or EXP ([Side chapters and branches](hb:15-side-chapters-and-branches#four-fanged-offense)).

You'll have more units than a map lets you deploy. Train a core group; the rest stay at the levels they joined with. A unit you never train still counts as recruited, as long as it stays alive.

## Growths

Each level-up, every stat has its own chance of rising by 1: the unit's **growth rate** for that stat. A 60% Spd growth means Spd rises in about three level-ups out of five.

Each unit's join stats, growths (Mag included) and weapon ranks are in the [unit cards](db:units).

- Every playable character has its own growths, Mag included. Casters' Str growth and most physical units' Mag growth are 5%, so those stats barely move.
- This guide plays with **random growths** (the hack also comes in a fixed-growth version, which the guide doesn't use).
- Level-ups are random. A run of bad ones is normal and never a reason to reset: zero-loss resets only on a death.
- **Afa's Drops** adds 5% to every growth of one unit ([Tactician and rankings](hb:13-tactician-and-rankings#the-tactician)).

## Hard Mode bonus

On Hard, every enemy gets a hidden **Hard Mode bonus**: extra level-ups on top of the level it shows. The original game gave it only in Hector's tale on Hard. The patch this guide uses gives it on **every Hard tale**.

| Tale (Hard) | Bonus per map |
|---|---|
| Lyn's tale | **+3** on every map |
| Eliwood's tale | **+5** on every map |
| Hector's tale | **+5** on every map |

How it works:

- **Each bonus level is a hidden level-up** using the enemy class's growths. It raises HP, Str, **Mag**, Skl, Spd, Def and Res. It **doesn't raise Luck**.
- The level you see **doesn't include it**. A "level 3" Fighter on a +5 map has about the stats of a level-8 one.
- **EXP uses the shown level**, so Hard enemies hit harder without giving more EXP. Your units level at about the original's pace.
- It covers **every red unit**: those on the map at the start and every reinforcement. Characters who start as enemies and join by Talk get it too. Green units never do.
- Hector's tale on Hard has the same bonus as the original; Lyn's and Eliwood's tales are tougher than the original's Hard.

**What it means in play:** never judge an enemy by its level. Open its stats (**R** on it) or read the combat forecast, and press **Select** for the danger zone before ending your turn ([Map commands](hb:10-map-commands#danger-zone-and-hp-bars)). Each map's prep step lists the enemies that matter. [Tales and modes](hb:12-tales-and-modes#hard-mode) covers what else Hard changes.
