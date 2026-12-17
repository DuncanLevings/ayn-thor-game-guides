---
id: "02-units"
title: "Units and damage"
summary: "Every unit's role, cost and range, the damage chart, and how damage is worked out."
---

## Unit roster

Every unit has 10 HP (shown as a number once damaged). Its attack shrinks with its HP, so a 4 HP Tank hits for well under half of a full one. **Direct** units attack an adjacent tile and take a counterattack; **indirect** units (Artillery, Rocket, Missile, Battleship) fire at range, can't fire after moving, and never take a counterattack. Costs are in G (funds).

**Foot soldiers** (the only units that capture):
- **Infantry**, 1,000 G, move 3: cheap screen and capturer. Good against Infantry, Mechs and indirect units; weak against vehicles.
- **Mech**, 3,000 G, move 2 but crosses mountains and rivers easily: a bazooka with 3 shots that hurts Tanks, Recons, Anti-Air and indirect units, then a machine gun.

**Vehicles:**
- **Recon**, 4,000 G, move 8, vision 5: scout for fog, finishes foot soldiers. Loses to anything armoured.
- **Tank**, 7,000 G, move 6: the all-rounder. Beats foot soldiers, Recons, Anti-Air and indirect units. Avoid Medium Tanks and Battle Copters.
- **Medium Tank**, 16,000 G, move 5: the strongest land unit under Advance Wars rules; beats every direct land unit. Its weak spots are indirect fire and Bombers.
- **Neotank**, 22,000 G, move 6: Black Hole Rising rules only; a bit stronger than a Medium Tank and one tile faster.
- **Anti-Air**, 8,000 G, move 6: shreds aircraft and is the cheapest way to clear Infantry and Mechs. Loses to every tank.
- **APC**, 5,000 G, move 6: carries one Infantry or Mech and resupplies adjacent units. Can't attack. The enemy likes to target it, which makes it a useful decoy.

**Indirect guns** (fire only if they haven't moved this turn):
- **Artillery**, 6,000 G, range 2–3.
- **Rocket**, 15,000 G, range 3–5: hits hard but is fragile up close.
- **Missile**, 12,000 G, range 3–5, vision 5: hits aircraft only.

**Aircraft** (fly over everything, burn fuel every day, can't hide in fog):
- **Transport Copter**, 5,000 G, move 6: carries one Infantry or Mech. Can't attack or resupply.
- **Battle Copter**, 9,000 G, move 6: attacks land units, ships and copters. Fears Anti-Air, Missiles and Fighters.
- **Fighter**, 20,000 G, move 9: attacks aircraft only, and wins against all of them.
- **Bomber**, 22,000 G, move 7: devastating against land units and ships; can't hit aircraft.

**Ships:**
- **Lander**, 12,000 G, move 6: carries any two land units. Can't attack.
- **Cruiser**, 18,000 G, move 6: the sea's anti-air and submarine hunter.
- **Submarine**, 20,000 G, move 5, vision 5: can **Dive**, after which only Cruisers and Submarines can hit it, and only once one of your units is next to it. Diving burns 5 fuel a day instead of 1.
- **Battleship**, 28,000 G, move 5, range 2–6: outranges every other unit. Weak to Submarines and Bombers.

Each army can have at most 50 units on the map.

## Damage chart

No source covers this game's own damage values, so treat these as a guide from the Game Boy Advance originals and trust the game's own battle results over them. Base damage is the percentage of a full-HP target's 10 HP a full-HP attacker removes on plain ground with no CO effects.

The matchups that decide most fights:
- Tank on Tank 55%, Tank on Medium Tank 15%, Medium Tank on Tank 85%, Medium Tank on Medium Tank 55%.
- Mech bazooka: 55% on a Tank, 85% on a Recon, 65% on Anti-Air, 70% on Artillery, 85% on Rockets, only 15% on a Medium Tank.
- Artillery: 70% on a Tank, 45% on a Medium Tank, 90% on Infantry. Rockets: 80% on a Tank, 55% on a Medium Tank.
- Anti-Air: 105% on Infantry and Mechs, 120% on copters, 75% on a Bomber, 65% on a Fighter; only 25% on a Tank.
- Missile: 100% on Fighters and Bombers, 120% on copters.
- Bomber: about 105% on most land units, 95% on a Medium Tank, 75% on a Battleship, 85–95% on other ships.
- Battle Copter: 55% on a Tank, 25% on a Medium Tank, 65% on Artillery and Rockets, 95% on a Transport Copter.
- Battleship: 80% on a Tank, 55% on a Medium Tank, 95% on Cruisers, Landers and Submarines, 50% on another Battleship.
- Submarine: 55% on a Battleship, 95% on a Lander, 25% on a Cruiser. Cruiser: 90% on a Submarine, 115% on copters.
- Infantry machine gun: 55% on Infantry, 5% on a Tank. Tank machine gun: 75% on Infantry.

## How damage is calculated

1. Start from the base damage in the chart.
2. Multiply by the attacker's firepower from its CO (for example 120% for Max's tanks).
3. Add a small random luck roll (0–9% for most COs; Nell's and Flak's are wider, Sonja's can subtract).
4. Reduce the result by the target's defence: its CO's defence bonus plus 10% for each terrain star it stands on (see [Terrain and defence stars](hb:03-terrain-and-fog#terrain-and-defence-stars)).
5. Scale by the attacker's HP: a damaged attacker deals proportionally less.

So a Tank on a mountain (4 stars) takes about 40% less than one on a plain. Air units get no terrain bonus.

## Counterattacks, ammo and fuel

- A **direct** attack gets a counterattack if the defender survives and can hit the attacker. The counter is worked out after the damage, from the defender's remaining HP, so a strong first strike also weakens the reply. This is why you hit first with your best unit and finish with a weaker one.
- **Indirect** units never counterattack and are never countered.
- **Ammo**: main weapons have limited shots (a Mech's bazooka has 3, most others 6–9). Machine guns (Infantry, Recon, the Tank's secondary gun) never run out. A unit out of main ammo falls back on its machine gun if it has one.
- **Fuel**: ground units use fuel as they move; aircraft and ships also burn some every day (Fighters and Bombers 5, copters 2, ships 1, dived Submarines 5). An aircraft or ship that runs out of fuel is lost.
- **Resupply**: an APC refills ammo and fuel for every adjacent unit each turn; units on a friendly property that can serve them are refilled at the start of your turn.
