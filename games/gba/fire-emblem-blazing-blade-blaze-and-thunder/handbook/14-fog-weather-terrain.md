---
id: 14-fog-weather-terrain
title: "Fog, weather and terrain"
summary: "Terrain bonuses, fog of war with Blaze and Thunder's vision values, and weather."
---

## Terrain

Each tile has a **movement cost** (how much of a unit's Mov it takes to enter) and many give a bonus to whoever stands on them. The terrain window in a corner of the map shows the name and bonus of the tile under the cursor.

| Tile | Effect |
|---|---|
| **Forest** | +20 avoid, +1 Def. Costs 2 Mov for most units, more for horses |
| **Fort** | +20 avoid, +2 Def, heals 20% of max HP at the start of its side's turn |
| **Gate** | +20 avoid, +3 Def, heals 10% |
| **Throne** | +20 avoid, +2 Def, +5 Res, heals 10% |
| **Mountain, peak** | Large avoid bonus. Horses can't climb mountains; only fliers cross peaks |
| **Water, sea** | Only fliers and a few classes cross it |
| **Desert** | Slow for most units, by an amount that depends on the class |

These are the original game's values; the hack doesn't change terrain or map layouts.

- **Fliers** ignore movement costs but get **no** terrain bonuses.
- Healing tiles heal enemies too, including bosses on gates and thrones. Plan to finish a boss in one turn when you can.
- Enemies standing in forests are harder to hit. Lure them out, or bring units with high hit. With this hack's lower weapon hit rates, a forest matters more.
- **Cracked walls and dead trees** can be attacked like enemies. A broken wall opens a path; a felled tree becomes a bridge.
- **Desert treasure:** some deserts hide items. A thief (or Assassin) ending its move on the right tile always finds it; anyone else has a small chance each turn there. :spoiler[Living Legend's buried treasure is now an Earth Seal.]

## Fog of war

On some maps, **fog** hides everything your units can't see. Each unit sees a set number of tiles around itself (the map's **vision**); enemies further away are hidden. Enemies aren't affected: they see your units wherever they are.

What helps:

- **Thieves** see about 5 tiles further than everyone else.
- A **Torch** item lights 4 extra tiles around its user. The light shrinks by 1 tile each turn.
- The **Torch staff** does the same for a healer, from a distance.

How to play fog:

- Move in a tight group, strongest units on the outside.
- Assume an enemy is just beyond sight. Keep weak units (healers, :spoiler[Nils], :spoiler[Ninian]) behind others, never on the edge.
- Light the way before sending anyone forward alone.
- In Hector's tale, an ambush wave in fog is doubly hidden. Trust the step's spawn points over what you can see.

**Fog maps in Blaze and Thunder** (vision in brackets; the original used 3 on every fog map):

| Map | Vision |
|---|---|
| Lyn's tale Chapter 7, **Hard only**, from turn 2 | 4 |
| Lyn's tale Chapter 9, from turn 3 | 3 |
| :spoiler[The Peddler Merlinus (13x)] | 4 |
| :spoiler[The Dread Isle] | open, likely 3 |
| :spoiler[A Glimpse in Time (19xx)] | open, likely 2 |
| :spoiler[New Resolve] | 4 |
| :spoiler[Living Legend], **any Hard tale**, with a sandstorm | 3 |
| :spoiler[Four-Fanged Offense, Lloyd's map] | 5 |
| :spoiler[Battle Before Dawn], from turn 1 | 4 |

The game's chapter data says 5 for :spoiler[The Dread Isle] and 4 for :spoiler[A Glimpse in Time], but each map's opening scene sets its own vision, and that wasn't confirmed in play. The steps for those maps plan for the lower value.

## Weather

**Rain**, **snow** and **sandstorms** slow everyone down:

- most outdoor terrain costs more Mov,
- fliers are slowed everywhere,
- bridges, buildings and indoor floors aren't affected.

Weather changes on set turns. Plan long moves for the clear turns.

**In Blaze and Thunder:**
- **Lyn's tale Chapter 8** has rain on turns 3–4 and 8–11, on **Hard only** (new).
- **Lyn's tale Chapter 10** keeps the original's rain.
- :spoiler[**Living Legend**'s sandstorm (with fog) now hits Eliwood Hard as well as Hector Hard.]
- Other maps keep the original's weather; each step's threat list gives the turns.
