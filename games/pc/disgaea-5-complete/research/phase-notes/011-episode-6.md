# Phase research pass — 011-episode-6 (2026-12-07)

Sources read today: Gamer Guides Episode 6 walkthrough (verbatim in two fetches, incl. the Sharp Fang Shrine and Prison of Sacrifice tail), Sea Angel and Chimera class pages, Chara World Overview / Event Panels / Using the Chara World, Geo Effects, Weapons (Rank 35+ only), Item Rank Chart (equipment only), Netherworld Services (partly) [S10]; Ludo Episode 6 page (full) [S16]. Local: stages.md, quests.md, systems.md, R04/R05/R08 replies (Draken70 quest table: #031 Living Conditions, #033 Chimera Problems, #075 Combo Play, Oink!, Demon Lord Task), Quest.dat strings.

Blocked / not found: which percentage-heal items and INT monster weapons the shops sell by Ep 6; Chimera count (Draken70 3 vs GG 4); Combo Play, Oink! requirement; Netherworld Effects on these maps; Bloodis's HP. GameFAQs and the Disgaea Wiki refuse this agent. Relay **R13**.

## Start of episode
- Chara World via the Chara Worlder (R04 F1.25). Product Rank 4 and Cheat Shop minimum CP 70 (Ludo; Draken70 via R04). Zeroken joins as 6-1 starts (Ludo, GG, R04, R05).
- Base chests: lamp near the Curry Shop, centre of the fountain, above Christo (jump onto him) — both guides agree.

## Quests
- Living Conditions: one percentage healing item (GG, Draken70). Chimera Problems: INT monster weapons, 3 (Draken70) vs 4 (GG) → step says buy 4; `verify`, R13.
- Demon Lord Task: clear Demon (R08, R05); available as Chara World opens. Combo Play, Oink!: an Orc combo challenge (Quest.dat text); requirement unknown, not routed yet (R13).

## Maps
- 6-1: Izuna Lv25 boss; Genin ×7, Chunin, 3 Lady Samurai (Ludo Exorcist ×2 + Diabolist; GG Exorcist ×3). GG: Bonus Gauge stat gain on Izuna, Genin 50% evasion when adjacent, Exorcist isolation bonus.
- 6-2: rosters and symbols agree (Ludo, GG); GG's order: Diabolists, then Enemy Boost before No Entry.
- 6-3: counts differ slightly between GG and Ludo → step gives "about 12"; bridges and Magichange from GG.
- 6-4: GG table (verbatim) + Ludo; Dragon Fang neutrals optional (GG), Self-Sacrifice Revenge; Jump 29 path; Movement +1 symbols (GG text also mentions +2; not used). Izuna joins after (Ludo, R04). Levelling symbols after the first clear (stages.md B).
- GG mentions a Horseman's half-physical Evility in 6-4's text, but no Horseman is in its or Ludo's roster: left out.
- Prison of Sacrifice: unnumbered in both guides (stages.md's "6-5" was an inference), so the step names the map. Bloodis Lv35, Fighting Aura (movement 1 within 3), Dark Rosario (cross, Weaken, Star), Overload +100% for two turns (GG verbatim). Trophy Bloodis' Big Secret = clear Ep 6.

## Chara World (handbook 16)
- GG Chara World pages: reel movement, turn limit, adjacency attacks, run lost on death, Event Panels, bonus room rewards, Dark Hearts, Miss Evil, Mana cost ×10 to 100k, reincarnation reset, shared 10M cap. Enemies ~Lv 24 on Demon (GG Ep 6).
- Achievement "Gooooooaaaaaallllll!" = reach the goal (coverage.json).

## Relay R13 (2026-12-07) [S48]
- Chimera Problems: 3 INT monster weapons (both GameFAQs guides). Medal of Unworth PR0 80 HL → step rewritten, no `verify`.
- Living Conditions: %-heal foods (Hamburger 20% … Sushi 80%; curry dishes heal HP and SP) exist, but no hub shop sells them (wiki AS levels = Alchemy Squad). Sea Angel split into its own step (new ID 011-episode-6-sea-angel; class-quests keeps its ID for Chimera), `verify`, can be saved for later.
- Combo Play, Oink!: deal 100,000 damage, reward Claymore Lance. Not a 100% item; route it once a unit can hit 100k (later phase).
- Demon Lord Task: one Demon clear = reaching the Goal (RenamonFOX trophy text). Whether a clear before accepting counts isn't stated → the step accepts it first.
- 6-4: Movement +1 on aqua panels (both symbols); revisits EXP +50% and HL +50% on aqua.
- R13 follow-up [S49]: Still Challenging (random, from Ep 1) gives a Wannabe Curry for 2 Rabbits → Sea Angel step routed through it, `verify` removed. Rabbit Corpses on 5-3 are Rabbit-class (stages.md "Corpse (Rabbit)").

## Audit fixes (2026-12-07) [S73]
- 6-1: Bushido = +50% vs a single target regardless of position (Draken70 class Evilities); 'keep together' advice removed. Izuna's Overload = heavy Star damage to the whole team (RenamonFOX). Lady Samurai are Exorcists (MasterVG782).
- 6-2: Enemy Boost is behind the No Entry areas, so No Entry first (MasterVG782); RenamonFOX: break all three in one turn for the biggest bonus.
- 6-4: boss has Immortal Body (MasterVG782) → spells; red symbol maxes the gauge (RenamonFOX). OTB map check: 6-4 Magic Boost confirmed; 6-5 Study Lover added (Draken70).
- Sea Angel: Corpses on 5-3 are the Corpse Rabbit class (godzillahomer); whether they count for Still Challenging is unsourced → `verify` added, to-confirm entry.
- Revisits of 6-1/6-2 add Lanterns (RenamonFOX).
