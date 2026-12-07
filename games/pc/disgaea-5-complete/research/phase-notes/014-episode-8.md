# Phase research pass — 014-episode-8 (2026-12-07)

Sources read today [S50]: Gamer Guides Episode 8 walkthrough (verbatim, two reads covering the whole page), Bear class page, Armor page (Muscles table), Martial Training page (partly), Battle Basics, Geo Effects, Netherworld Services. Local: stages.md (A + F rosters), bills.md, quests.md, systems.md, R04 reply (F1.28, F1.29, F1.115, F1.429, F3.36–F3.40, F5.3, F5.4, F9.10), R05 (Scrimmage), mods.md, the Overlord V3 and CD5E changelogs, decoded `WishDataBase.dat` and string table (CD5E `database_0.dat`).

Blocked / not found: which ship holds 8-4's purple Warp, when a Warp moves a unit, how a map chest is opened, the 8-1 Effect's exact wording, the 8-2 symbol colours (GG's table and text disagree), Bloodis's HP. GameFAQs and the Disgaea Wiki refuse this agent. Relay **R14**.

## Start of episode
- Bill "Train at Martial Training!" (1,000 Mana, initial approval 35%) opens MT First Trial (bills.md [S11d], R04 F1.28, GG). WishDataBase: cost 1,000 confirmed. MT1 = three Lv 81 Humbaba on ATK +50% panels, weak to water (GG); first clear adds EXP panels (R04 F9.10). Levelling there is phase 015, so this phase only passes the bill and warns not to enter yet.
- Product Rank rises (R04 F1.29) → the usual "Better Items" step.
- Base chests (GG Ep 8): in the hole by the Memories NPC; on a column on the way to Seraphina's room; behind the wheel next to the Nether Editor. Second source: none for the landmarks (Draken70 not readable). R04 F5.3: editing the base layout (Netherworld Edit Shop, opened Ep 7) hides the chests; the default layout brings them back → added to the step.

## Pleinair (phase 001 promised the revisit here)
- Decoded `WishDataBase.dat` (records at stride 0x80, cost at +0x34): Get Friendly with Pleinair! 100, Get Friendlier with Pleinair! 1,000, Become Battle Buddies with Pleinair! 10,000. Prerequisite field: bill 1 none, bill 2 = bill 1's flag, bill 3 = bill 2's flag. Agrees with bills.md [S11d]. So bill 1 has been open since the Assembly opened (Ep 3).
- The next field is −10 / −20 / −30 for the three (MT1 −10, MT2 −30 …). Probably an approval modifier; not used as a number in the step, only "the later ones are harder, bribe first".
- Game strings: "Became friends / best friends / comrades with Pleinair!", "You are now able to make Pleinair an ally at the Special Content Shop!" → claim her at the Special Content Shop's Receive list (to-confirm Resolved 001-episode-1-dlc-units).
- Bills cost the proposer's own Mana (phase 004). 10,000 on one unit may not be there yet at Ep 8 (no Mana-rate source, rates.md gap) → the step passes what it can and uses **save for later** for the rest.

## Bear ("Are We Friends?")
- Quest from Ep 8, turn in 3 Muscles (GG Bear page; R04 F1.115 "Item: Muscles x3").
- Muscles are an accessory type: Brawny R3, Kung-Fu R7, Spirit R11, Fight R15, Ace R19 … (GG Armor).
- Vanilla shops don't sell them: Overlord V3's changelog adds "Muscles, Orbs, and Emblems" to the equip shop, which implies vanilla doesn't, and no source names a vanilla shop.
- Guaranteed sources: One Time Bonuses (Bonus Gauge at 9, then clear; stays until earned, stages.md) on 1-2 Brawny Muscle, 4-3 Kung-Fu Muscle, 7-4 Spirit Muscle (R04 F3.2/F3.18/F3.34; 4-3 also Ludo). Phase 007 already told the player 4-3's bonus is a Kung-Fu Muscle.
- Overlord variant: buy three at the equip shop.

## Maps (A = GG verbatim, F = stages.md wiki rosters; counts and levels agree)
- 8-1: 2 Magic Knights Lv 36 (elemental spells and sword skills, Elemental Force), 4 Head Orcs, 4 Champinions (Shrooms) Lv 35. GG: Magic Knights first. GG's Effect wording ("lifting an enemy off the map kills it, no EXP") came via the agent's paraphrase → left out (R14 Q3).
- 8-2: Blue Mage Lv 40, Sniper Lv 38, 4 Gremlins Lv 38, 5 Onyx Knights Lv 37. Knights stand on Recovery 20% panels (~450–500 HP a turn), defend from turn 1 and take hits aimed at others → kill or strip them first; throw a unit at the Recovery symbol. Colours conflict in GG → step names effects only (as in 013's 7-3).
- 8-3: Sophist Lv 42 (Evility doubles support magic), 2 Dark Knights Lv 42 guarding the two symbols, 2 Lilim + 2 Empusa Lv 40 on Clone panels; each turn end a copy of each Succubus appears on the matching empty panels in the middle. Charm; male units lose stats next to Succubi. GG: kill Succubi, break the symbols.
- 8-4: Head Orc, Blue Gelatin (Gel Body), Lilith ×4 each, Lv 43. Ships linked by front Warp panels; one unit per turn per ship; first enemy ship 2 Orcs, second 2 Gelatins (elemental attacker); Red = Ally Boost +50%. Purple Warp → area with two green chests, Legendary on the first visit only (GG + R04 F5.4: Common on later visits). Zeroken learns Underdog Bravery and Superluminal Wolf here (GG; R04 F1.429).
- GG Geo Effects: "Warp: every turn, randomly warps every unit on Panel" — a generic description; 8-4's front panels are described as sending a unit to another ship. Which ship has purple and the timing aren't stated → chest step `verify`, R14 Q1–Q2.
- 8-5: Bloodis Lv 50 alone; Cross Counter, Chain Mail, Falcon Shoes; Fighting Aura (phase 011: one-panel movement within 3 panels); Pressure (−10% Revenge Gauge for your side at the start of each of his turns unless full); Destruction Shot (X pattern); same Unique Evility and Overload as before (011: Overload doubles stats for two turns). Achievement "The Heart of an Innocent" = clear Ep 8 (GG trophy, coverage.json).
- One Time Bonuses (R04 only): 8-1 Iron Mask, 8-2 Earthen Bow, 8-3 Singauta (all Legendary), 8-4 Mana Lover scroll, 8-5 Fire Body scroll.

## Difficulty
- Story stays at 5★ (difficulty.md Ep 8–15 band starts at 5★; phases 008–013 ran 5★). recommendedLevel 35–50 from the base levels.

## Mods
- Overlord: equip shop sells Muscles (changelog). Bear specials changed (mods.md), no effect on the unlock. Relationship bills +15 instead of +3 (senators), no effect on cost.
- CD5E: Muscles get large stat buffs (changelog), so the three handed in are worth more; nothing else in this phase changes.

## Relay R14 applied (2026-12-07) [S52]
- Base chests (Draken70): bookshelf near Hedler; pillar before Seraphina's room; before the Netherworld Edit Shop. GG's first landmark (hole by Memories) differs → step gives GG's, then Draken70's as the fallback. Edit-layout warning confirmed.
- 8-1 Effect **Out of Bounds!**: units thrown off the map leave the battle (Draken70, RenamonFOX). GG: no EXP for enemies removed this way → step.
- 8-2 (Draken70 table): Null = Recovery 20% on blue panels; Red = ATK +50% and Blue = Attack Times +1, both on green. GG's text (blue = Recovery) agrees; GG's own table was the odd one. RenamonFOX's puzzle hint ("attack the blue symbol") isn't explained, so the plan breaks the Null to remove Recovery (handbook 03: a Null break destroys its panels). Revisits: EXP +50% on blue.
- 8-4 (Draken70): purple panels = Null Warp symbol; the Purple Warp symbol sits on yellow. RenamonFOX: a tower on the red panel near the base moves the party together; breaking the symbols can make the map unwinnable → added as a threat.
- Chests: RenamonFOX's Treasure Hunter Evility text ("breaks a treasure chest") → attack to open. Verify narrowed to ship / timing / return.
- 8-5: Bloodis 31,000 HP, 1,200 ATK (RenamonFOX); Overload Spirited Tempest +100% for two turns, Fighting Aura (Draken70 tables). Tips: Afternoon Tea for a second action; weakest unit lifts and holds him after everyone has acted (RenamonFOX).
- Quests: only "Are We Friends?" is new (both guides).

## Owner research (2026-12-07) [S54]
- Warp moves a unit at the end of the turn (PS4 video). The purple panel looks to be at the bow of the final Blue Gelatin ship, past the Lilith/Orc ships (visual, medium confidence) → step says so, `verify` kept for the position on Steam and the way back. Google AI's "use a matching purple panel to return" isn't shown by any source → not used.

## Audit fixes (2026-12-07) [S73]
- 8-4: the red Ally Boost symbol isn't on any panel; red panels hold the Green Warp (Draken70 geo table). Advice removed.
- 8-2: attacking the blue symbol first fills the gauge (RenamonFOX).
- Legendary chests: MasterVG782 + RenamonFOX settle the purple warp on the last Gelatin ship; the unit needn't come back. `verify` removed.
- Base chest 1: Draken70 puts it on the bookshelf near Hedler; made primary.
