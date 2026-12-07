# Phase research pass — 002-episode-2 (2026-12-06)

Sources read in full today: the Gamer Guides Episode 2 walkthrough, Geo Effects, Netherworld Services, Imp, Orc, Thief, Archer, Gunner, Armor Knight and Magic Knight pages, and trophy guides 1 and 2 [S10]; the Ludo Episode 2 page and the Ludo trophy guide 2 [S16]; SteamPeaks achievement text. Game data from the decoded CD5E database [S35]: Quest.dat (quest texts), StringListDataBase.dat (Skill Shop menus, Evility messages), item.dat (Stealing Hand). Also stages.md Ep 2 and quests.md.

Blocked: the Steam "Tips and Achievements" guide 1983449973 (429); PSNProfiles, PlayStationTrophies and TrueAchievements (403); the YouTube search came back empty. Relay request **R09** covered the Geo Master placement and the chest locations; the owner's Codex check [S39] settled both, so R09 is resolved.

## Base

- The Skill Shop and Innocent Shop open at the start of Episode 2 (both walkthroughs). The Innocent Shop matters only once the Item World opens (Episode 3), so no step yet.
- Red Magnus joins at the episode start (Ludo). Already covered by the Episode 1 clear step.
- To reach Spirit Interment: talk to the Prinnies around the base until one mentions it (GG), the Prinny between the plaza and Seraphina's room (Ludo). Then use the Dimensional Prinny.
- **Base chests** (3, gone when the episode ends):
  - GG: the top area with the couch and TV; next to the staircase leading to the Data and Memories NPCs; the open area with the tables.
  - Ludo: on the table in Seraphina's room; left of Pleinair (the Strategy Assembly NPC); down the stairs from the Innocent Shop.
  - Draken70 (GameFAQs, via Codex [S39]) matches Ludo. The step uses those landmarks; no `verify`.

## Quests (game text, Quest.dat)

- **Pranking Footsteps** (Imp Rep, Brownie): the quest text tells you to **steal an item**. GG's Imp page, GamePur, Gamers Heroes and RenamonFOX [S39] say any item can be handed in. The step says so; no `verify`.
  - Stealing uses a **Stealing Hand** (item.dat: "Steals an item from the enemy. Range=2"). Thieves double the steal rate (GG Thief page). Sold from Product Rank 0 for 30 HL (Draken70 [S39]); not needed for the quest.
- **Orc Pride** (Orc Rep, Pigbootin): "just give us something". Hand in any item (GG Orc page agrees).
- Data Shop chain (Thatcher): Let's See a Skill! → Watch Lotsa Skills! → See Various Skills! The thresholds (10/25/50% of the watched-skill list) come from quests.md [S11c]. The quest text says skills skipped by the "skip animations" option can still be watched by pressing a button, which suggests only watched animations count. Noted in the step as the quest's hint, not as a rule.
- Skill Shop chain (Francesca): Let's Use Skills → Friends with Skills → Best Friend Skills! → Skilled Skills! → Let's Master Skills (levels 10/20/40/80/99 from quests.md), plus Enhancing Skills! (enhance level 3, then 6 and 9). Skill levels rise with use and lower the SP cost.
- Thief needs Brawler (Martial Artist or Fight Mistress) **rank 2** before its quest works (GG Thief page). Archer needs Fighter and Healer rank 2; Gunner Fighter and Mage rank 2; Armor Knight Fighter and Brawler rank 3; Magic Knight Fighter and Mage rank 3.

## Skill Shop (game menus)

Learn Evility (Mana), Convert Evility (unneeded Evilities into Mana), Strengthen Skill (Mana). GG warns that strengthening raises the SP cost, possibly past what the unit can pay. Evility sets can be saved and loaded from the Evility menu.

Not settled: how many Evility slots a unit has and how more are gained. The strings show "Evility slots expanded!" and Chara World prizes for unique and common slots, but no source explains it. The handbook's Slots section waits for the Chara World pass (phase 011).

## Maps

| Map | Agreed facts | Strategy source |
|---|---|---|
| 2-1 Companion Zone | Imp Lv5 ×2, Zombie Lv5 ×2 (Ludo ×3 on revisits). Geo: Enemy Boost +50% on the centre where the enemies stand, Ally Boost +50%, EXP +50% (Null). | GG: break the Enemy Boost symbol with a ranged unit first. Moving the EXP symbol onto the Ally Boost area is an option. |
| 2-2 Darkfall Memorial | Novice Skull ×2, Red Mage, Zombie ×3 (Lv5), Green Slime ×3 (Lv6). Christo joins after the clear (GG; Ludo: before 2-3). | GG: Slimes take half non-elemental damage and resist physical weapons; use spells. Mages cast Fire, so a fire-resistant unit tanks. |
| 2-3 Death Promenade | Slime Lv7 ×4, Zombie Lv7 ×2, Thief Lv8 ×2 (axes lower DEF), Imp Lv8 ×2. One path up; a symbol on each landing: four Movement +1, a blue Ally Boost +50%, and a Null EXP +50% at the top. | GG: throw the symbols onto panels while climbing; bring sturdy units. |
| 2-4 Deplorable Tombstone | Red Mage Lv9 ×3, Lady Fighter Lv8 ×3, Heretic Lv9, Zombie Lv8 ×2. Geo: HL +50%, DEF +50%, Recovery 20%, ATK −50% (Null). | GG: beat the two near Red Mages; throw the ATK −50% symbol onto the yellow centre panel; take the corner Zombie; throw a unit to the DEF +50% symbol and break it; the chain damages the rest. |
| 2-5 Coffin of Spirits | Geese Lv7 on a Null "Enemy Level Up 10%" symbol; Zombie Lv10 ×2, Lv9 ×6. Geese gains 10% of his level (at least 1) each turn and doesn't move until Lv12. | GG: throw a unit to break the Null symbol early; expect the thrower and anyone in the chain to fall. Then clear the Zombies and Geese. |

One Time Bonus items (Ludo): Star scroll, Cotton Bandana, Magician's Stick, Heal scroll, Versatile Billhook. Not needed by the route.

## Geo Master

- Condition (SteamPeaks, GG): nullify all Geo Panels with a Geo Chain of 5 or more. Only possible on 2-3, any time (GG trophy guide).
- Method (GG trophy guide; Ludo's trophy page has the same text): throw the symbols onto panels while climbing, put the Null symbol (top of the map) in place last, then bring a fresh unit out of the Base Panel and break the very first symbol. Ludo's Episode 2 page: put all the symbols together and destroy them.
- Layout (Codex [S39]: RenamonFOX 1.027, GG trophy guide, Drake's video): six symbols on plain landings, bottom to top red Move+1, green Move+1, blue Ally Boost +50%, yellow Move+1, purple Move+1, Null EXP +50%. All stair panels are one cyan colour. Move each onto nearby cyan stairs in order, Null last at the top, keep an enemy alive, break red from the Base Panel. Draken70's prose says seven symbols; its own table and the video show six. Video linked in the step.

## Achievements

- Founding an Army: clear Episode 2.
- Geo Master: above.

## Mods

- Overlord V3 and CD5E change nothing on these maps that the sources mention. CD5E removes Geo-symbol EXP and HL (mods.md), so on CD5E the EXP +50% symbols do nothing; the steps don't depend on them.

## Audit fixes (2026-12-07) [S73]
- Pranking Footsteps: RenamonFOX marks the any-item hand-in as a release bug (the quest wants a stolen item). Bug policy → step now buys a Stealing Hand (Item Shop, PR 0, 30 HL, range 2) and hands in a stolen item. Supersedes the line above.
- One Time Bonuses (Draken70): 2-1 Star scroll, 2-2 Cotton Bandana, 2-3 Magician's Stick, 2-4 Heal scroll, 2-5 Versatile Billhook.
