---
id: 15-valni-and-lagdou
title: "Tower of Valni and Lagdou Ruins"
summary: "How climbs work on Lunatic, the new bosses and the black-screen workaround."
firstSeen: e27-valni
---

## How a climb works

Both dungeons are entered from their node on the world map. Each floor is a separate map whose goal is **defeat every monster**. After a floor is cleared the game asks whether to go on: going on takes the same team (heal and swap weapons at the preparations screen) to the next floor; returning ends the **climb**, and the next visit starts again at floor 1.

- There's **no save between floors**. Save on the world map right before entering: that save is where any reset takes you.
- Most monsters are **rolled at random** each time a floor loads, from a table of monster types. Read every group's weapons and ranges on arrival; last visit's plan may not fit this visit's monsters.
- Experience, gold and items earned by a living army are kept when the climb ends.
- Reforged **randomizes the chests** in both dungeons, so a chest's contents can differ from visit to visit.

## When the dungeons open on Lunatic

- **Tower of Valni** (8 floors) stays closed on Lunatic for most of the story. It appears on the world map in the scene **right before Darkling Woods** (Chapter 21) on either route.
- **Lagdou Ruins** (10 floors): this route first enters it in the **Creature Campaign**, after the ending. Whether it opens any earlier on Lunatic isn't confirmed, and nothing in the story needs it.

## Tower of Valni floors

Floors 1–7 have the same layout and fixed units as the original game; floor 8 is new. Enemy levels rise from about 11 on floor 1 to promoted monsters on floor 8.

| Floor | What to expect |
|---|---|
| 1 | Zombies; an **Entombed** boss near the top. An armory (**Windshear**) and a vendor (**Master Seals**) in the bottom-left corner. |
| 2 | Skeleton archers with **Longbows** (3 tiles), dogs; a **Maelduin** boss with a **Tomahawk**. Stepping into the **east column** brings four more monsters each turn. |
| 3 | Baels; an **Elder Bael** boss. One chest. |
| 4 | Fast dogs; a **Gwyllgi** boss. |
| 5 | A large zombie floor. Two **Entombed** each drop a **Chest Key**; two more monsters arrive each turn from turn 2 to 6. |
| 6 | Wights (one with a **Brave Sword**) and Longbow skeletons; one drops a **Chest Key**. One chest top-right. |
| 7 | Five towers joined by platforms, one of every monster type. Three **Gargoyle pairs** come back from earlier towers as you clear later ones. |
| 8 | Two **Cyclopes**, a **Gorgon** with **Shadowshot**, and the new boss **Dioltach** (a Dullahan with **Glaistig**, a lance that reaches 3 tiles), who drops a **Black Gem** (sells for 10,000 G). On turn 1 he calls **two legendary heroes** at level 20 onto the middle landings, each carrying two upgraded legendary weapons (for example **Sol Siegmund**, effective against monsters, or **Rex Vidofnir**, which can't be countered). Which two appear is random. |

## Lagdou Ruins floors

All ten floors are **defeat every monster**, with enemies around level 18 on floor 1 rising to maximum level near the bottom. Floors 1 and 3–8 match the original layout; floor 2 has fewer monsters, floor 9 adds a **Ramallae** (a slime with **Rancid Ooze**), and floor 10 has a new boss.

| Floor | What to expect |
|---|---|
| 1 | Wights (one **Killer Bow**), a **Maelduin** with a **Hammer**. Pairs arrive on turns 6–10. |
| 2 | Two **Cyclopes** (one **Tomahawk**), a skeleton archer. |
| 3 | Six **Gorgons** (Stone). A Wight drops a **Blue Gem**, another a **Chest Key**; small groups arrive on turns 2–10. |
| 4 | A **Gwyllgi** boss, five bow Wights. **Thieves** arrive on turns 4, 8 and 9 and run for the chests. |
| 5 | Maelduins; the leader drops a **White Gem**. Thieves on turns 2, 4 and 8 (one drops a **Lockpick**). |
| 6 | Fourteen **Elder Baels** (three with **Lethal Talon**), Gorgons, an **Arch Mogall** with Shadowshot. Door Keys from a Cyclops and a Wight; pairs arrive on turns 4–10. |
| 7 | Seven Gorgons and five Wights; the Gorgon leader drops a **Black Gem**. Single monsters arrive on turns 3–10. |
| 8 | Platforms over a void with bridges that come and go. Deathgoyles (Brave Lance, Axereaver, Horseslayer), Arch Mogalls, Cyclopes; single monsters arrive each turn. |
| 9 | A **Cyclops** with a **Brave Axe**, six Arch Mogalls with Shadowshot, a **Ramallae**; Cyclops-type monsters arrive each turn. |
| 10 | **Dracozombies** around the hall and the new boss **Skulvacht** (a great dragon with **Ruintongue**: reaches 3 tiles and almost never misses), who drops a **Gold Gem** (sells for 20,000 G). **Never open the description of Skulvacht's weapon**: it crashes the game on this version. |

## Kill counts and recruits

The **Creature Campaign** gives ten bonus characters for dungeon progress made **after the ending** (story-time climbs don't count):

| Joins | Condition |
|---|---|
| Caellach, Orson, Ismaire | Valni floors 3, 6 and 8 cleared |
| Riev | 200 enemies defeated in **one** Valni climb |
| Selena | Valni cleared to the top **three times** |
| Glen, Valter, Fado | Lagdou floors 5, 7 and 10 cleared |
| Hayden | 200 enemies defeated in **one** Lagdou climb |
| Lyon | Lagdou cleared to the top **three times** |

The 200 count belongs to the climb: returning to the world map starts a new count. Kill **every** enemy, reinforcements and Thieves included. Once a dungeon's floors have been cleared on the file, the map menu has a **Records** command that shows the current climb's count. A new character appears at the **next preparations screen** after you earn them.

## Black screens: save and copy first

Players report a **black screen** when leaving either dungeon, after a retreat, a game over, Suspend or a floor clear. The cause wasn't found in the game's code, so treat every visit as a risk to the save:

1. Save on the world map in your main slot.
2. On the title screen (**R3**), **Copy** that slot to **slot 3**, then continue from the main slot.
3. Don't use **Suspend** inside a dungeon.
4. If the screen goes black: press **R3**, load the main slot. If it won't load, copy **slot 3** back over it and load that.
