# Phase notes — 004 Episode 3

Sources read today: Gamer Guides Episode 3 walkthrough (first ~40k characters verbatim, the rest summarised by the fetcher), Sludge and Undead class pages [S10]; stages.md Episode 3 (Ludo [S16] as source B); game data from the decoded CD5E database [S35]: Quest.dat (quest texts), StringListDataBase.dat (Assembly options, Netherworld Effect and Life Support Unit strings), Group.dat / GroupHelp.dat (squads). Handbook topics 08, 12, 13 and 14 written from the same.

Blocked: GameFAQs Draken70 item list and walkthrough (403 to the agent fetcher, 2026-12-06). Not worked around.

## Base chests
- GG: right behind the Hospital NPC; on a pillar leading up to the top room; behind the hedge in the large area down the stairs near the Innocent Shop. Matches the plan from Ludo. No `verify`.

## Systems opened
- Squad Shop and Strategy Assembly at the episode start (GG). Cheat Shop via "Cheat and Have it Easy!" (bills.md). Enemy Strength on page 2 (GG: R1).
- Netherworld Effects introduced; GG recommends Poison Vaccine (200 Mana). Using the effect in battle costs 1 Bonus Gauge bar (game string). Where exactly you learn it isn't sourced, so the step says "when the game introduces it".
- Interrogation Room after 3-2 (stages.md). Capture explained on 3-3, Squad Attacks on 3-4 (stages.md).

## Quests
- **Secret to Jiggling** (Sludge): Unopened Soda (GG Sludge page). The game text doesn't name the item. Where to buy one this early: not found. gap-pass.md notes Soda is a buyable food item, but no shop rank is sourced; item.dat's record layout (1,120 bytes per item) wasn't decoded far enough to read rank or price. Settled by Codex [S40]: Item Shop, Product Rank 0, 40 HL. No `verify`.
- **Let's Dance** (Undead): any ATK monster weapon (GG Undead page). Paw Gloves, Weapon Shop Product Rank 0, 80 HL (Codex [S40]). The Jellyfish Stinger on 3-4 is a One Time Bonus (Bonus Gauge at 9), not a guaranteed first-clear item, so the step doesn't rely on it.
- **Throwing Overlord!** (Logan): 1-6, one-time map (stages.md, quests.md).

## Maps
- 3-1, 3-2: GG verbatim (enemies, strategy). Rewards from stages.md.
- 3-3, 3-4: enemies agree between GG (summary) and stages.md. 3-4 panels from GG summary: Null Enemy Boost +50%, green ATK −50%, yellow DEF +50%.
- 3-5 Fiendish Dance Floor: locked until the Gate Key reaches floor 10. Moved to phase 005 (route skeleton).

## Achievements
- **Love With an Iron Fist**: Life Support Unit at squad level 3 enables a base attack (game string "Perform the attack enabled by the Life Support Unit", and "Punch"). Square on PlayStation (Codex [S40], three guides) → Xbox X, the left face button, printed Y on a stock Thor. No `verify`. Handbook 01 now explains Xbox names vs the Thor's printed letters.
- **Netherworld Solutions**: Persuade By Force after a failed bill (game strings, bills.md). Step tells the player to check the senators' levels first and wait if they're too high.

## Route changes
- Phase est raised from 75m to 90m (four maps, five system steps, Logan).

## Audit fixes (2026-12-07) [S73]
- Poison Vaccine is a common Evility from the Skill Shop, 200 Mana, 1 slot (Draken70 Common Evilities); the earlier Netherworld Effect wording was wrong. 50 Mana under Overlord V3 (local mod data, see 018 notes).
- Quests Capture Enemies! and Boost Pop open after 3-2 (RenamonFOX); 1 HL Savings from Ep 3; keep ~100,000 HL for it.
- 3-4: Draken70/MasterVG782: the Null Enemy Boost sits under the 3 Nemophilas only. RenamonFOX geo puzzle: throw green onto blue, break it.
- Force bill: I Need More War Funds! (10 Mana, 1% approval, "will surely be denied") is RenamonFOX's Netherworld Solutions method.
