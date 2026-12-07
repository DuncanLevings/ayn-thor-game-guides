# Phase research pass — 009-episode-5 (2026-12-07)

Sources read today: Gamer Guides Episode 5 walkthrough (read to ~82%, rest summary), Fairy, Rabbit and Shroom class pages, Unlockables, Netherworld Services (Curry Shop part as summary) [S10]; Ludo Episode 5 page (full) [S16]; two Steam curry threads and a Siliconera curry article [S45]; Gamers Heroes side-quest list (no Episode 5 quests). Game data [S35]: Quest.dat strings (quest names and texts), StringListDataBase.dat (Curry Shop menu texts, "1,000 HL" curry of the day, "Ice RES - %d"). Local: stages.md, quests.md, innocents.md, coverage.json.

Blocked / not found: Fairy Dust source; curry menu effects and whether other curries reset aging; 5-4 panel colours (GG and Ludo disagree); full new-quest count (GG says five, lists four). GameFAQs and the Disgaea Wiki refuse this agent; mirrors of the wiki aren't used. Relay **R12**.

## Start of episode
- Curry Shop + Curry Connoisseurs squad requirement (GG, Ludo). Cheat Shop minimum CP 75 (Ludo). Product Rank 4 unless already raised (Ludo); the route passes the shop bill every episode, so the step repeats it.
- Base chests: Ludo (Squad Shop lamp, behind stairs by Interrogation, outside Seraphina's room) and GG (lamppost in the centre, top floor outside Seraphina's room, alcove by the stairs near Interrogation) agree. No `verify`.
- Usalia joins after the Dimension Guide scene (Ludo; GG "before the next area").
- Snow effect: Ludo "water resistance −50%"; the game's own term is "Ice RES" (string table), used in the phase.

## Quests
- Small Friend (Fairy): Fairy Dust (GG Fairy page, Unlockables). Source of Fairy Dust not found → `verify`, R12. Quest.dat also has a "Poisoned Minotaur" quest asking for Fairy Dust.
- Serious Warrior (Rabbit): defeat 3 Imps (GG). 5-1 Mischiefs are Imps (Ludo "Mischief (Imp)").
- Eri Eri Poko Poko (Shroom): break 3 mushroom objects (GG); Ludo: do it on 4-6 with Mushroom Challenge!, before the clear.
- Mushroom Challenge! after Throwing Overlord! (quests.md, two C guides); Erynder Z joins (stages.md C). 4-6 roster from Ludo.
- Item collector: Let's Collect Items / Fun Collections / Road to Completion (Quest.dat order); 5/15/25% (quests.md); Bug King at 15%, Mogul at 25% (innocents.md). 5% reward unknown, not named.

## Curry
- One battle per ordinary curry; homemade ages per battle to 100; age = battles of buff; up to three main slots with a maxed Curry squad plus one multi-item slot (GG summary). Some curries poison (Siliconera). Stat shares from one Steam player only: given as a rough guide.
- Reset risk unknown → the step says to buy no other curry while aging; `verify`, R12.

## Maps
- Rosters, symbols and One Time Bonuses from Ludo; GG strategy (Magichanged Gunners, Skulls on a platform, Recovery 20% behind an Anubis, ice-block stairs, Mega Ice from Maids, Benefits of Gaea on the 5-5 bosses).
- 5-4 panel colours conflict → the step tells the player to read each symbol rather than naming colours. No `verify` needed.

## Achievements
- Frozen Wasteland Fight = clear Episode 5. Aren't You Tired of It...? started here (vanilla and Overlord only).

## Relay R12 (2026-12-07) [S46]
- Fairy Dust: Item Shop PR0, 40 HL → class-quest `verify` removed; also the curry step's main ingredient (3% HP/SP regen per turn).
- Curry: whole team; menu curries one battle; new curry overwrites the active one; custom slots 10/5/3/1% (wiki; RenamonFOX 4/4); single-use; aged up to 100 battles. Reset of an aging curry: still unknown → curry step keeps `verify`.
- 5-4: Null (DEF +50%) on yellow, yellow symbol (ATK +50%) on blue (Draken70); RenamonFOX: move Null onto blue, destroy yellow. Step now says so.
- Item collector: 5% Filler EX, 15% Beetle, 25% Folding Fan. Five Ep 5 quests (both guides). Erynder Z boss ~3,300 HP, six Shrooms Lv 18–20.

## Audit fixes (2026-12-07) [S73]
- 5-2: a unit standing on a purple portal stops its spawn; five entrances to the fort (MasterVG782).
