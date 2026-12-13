# Rates — Pokémon Platinum (US)

Every grind and waiting step the route may use: setup, done condition, and a rate. Each rate is labelled **SOURCED** (taken from the game's own code/data or a cited page; the math is shown) or **BUDGET** (a planning estimate with its assumptions). Budgets are never `verify`; they are rough guides. Phase estimates are derived from this file. Written 2026-12-13, original wording. Source IDs: S001 to S069 in `source-manifest.md` / `coverage-research.md`; S071 to S087 in `systems.md`; S088/S089 in `endgame.md`. S001 paths point into the private decompilation capture.

Owner rules that shape every entry: Set battles only, no self-imposed rules, **never brute-force overlevel**, breeding / EV and IV work / soft-resets are **optional skippable** steps (each lists what it grants and what skipping changes), no emulator save states or rewind, and no clock changes (the game has a clock-change penalty, S001 `src/unk_020559DC.c:185`, and the owner's exploit policy keeps the route on intended systems).

## Standing assumptions for every BUDGET

- **A1 Frontier battle:** 2 minutes per won battle including menus, with Battle Scene off and fast text (`difficulty.md` DF-04). Losses and restarts add about 50 percent on top; this is separate from the streak lengths below.
- **A2 Walking:** 350 steps per minute on the bicycle in a straight loop (not measured; planning). Steps count for Day Care, eggs, Radar recharge, Vs. Seeker and Pokétch Pedometer.
- **A3 Wild encounter:** 1 minute per encounter including a fight or a run.
- **A4 Soft-reset attempt:** 2 minutes per attempt when the save is made right at the trigger (reset, load, walk to trigger, read nature).
- **A5 Real clock:** the game runs on the Steam Deck's clock (device-compat.md PD-05). Daily and 6-hour mechanics use real elapsed time even while the Deck sleeps; nothing here assumes clock changes.

## Calendar-time summary (the three things that cannot be sped up)

| Goal | Gate | Typical real time |
|---|---|---|
| All 22 swarm species | one random swarm per real day (RT-22) | average 81 days, 90 percent within 115 days |
| The 6 Trophy Garden species not found elsewhere in the cartridge | one new rare species per real day (RT-25) | average 34 days, 90 percent within 55 days |
| Munchlax (and so Snorlax) and Heracross | 6 hours per honey roll; 1 or 3.5 percent (RT-24) | weeks of real time |

Everything else in this file is session-time work. These three are "check once a day" tasks that the route can interleave with other phases. If the full National Dex is not wanted on a given date, the Dex fills that rely on them (22 + 6 + 3 species) are the ones to defer, and `coverage.json` should keep them as late optional checklist items.

---

## RT-01 Levelling the story team (no dedicated grind)

- **Principle.** Level through the fights the route already requires: trainers pay x1.5 EXP (SY-03). Do not stop to grind except to fix a level gap before a boss.
- **Targets (SOURCED; decomp boss data, `decomp-digest/bosses.md`).** Boss top levels: Roark 14, Gardenia 22, Fantina 26, Maylene 32, Crasher Wake 37, Byron 41, Candice 44, Volkner 50; Cyrus 36 / 46 / 48; Elite Four Aaron 53, Bertha 55, Flint 57, Lucian 59; Cynthia 62; rival 51 at the League.
- **Rule for steps (BUDGET).** Lead Pokémon within about 3 levels of the next boss's ace; do not exceed the boss's ace by more than about 5. This is a recommendation, not a limit, and the step's fallback is "fight more trainers on the route; use Exp. Share on the weakest member".
- **EXP cost (SOURCED, S082, S001).** Medium-Slow species need about 60,700 EXP to go from level 40 to 50 and about 93,700 from 50 to 60; Slow about 76,250 and 113,750; Medium Fast about 61,000 and 91,000. A defeated level-45 trainer Pokémon with a base yield of 150 gives 150 x 45 / 7 x 1.5 = 1,446 EXP to one participant; split between participants.
- **Done when:** the lead team meets the step's stated levels. **If skipped:** harder boss fights, not blocked.

## RT-02 Exp. Share and the "seen" count for the National Dex

- **Setup.** The Route 206 north-gate scientist needs 35 species seen (SOURCED: S001 script `route_206_cycling_road_north_gate/scripts.s`, `GetNationalDexSeenCount ... 35`). Species are "seen" in any battle or by an NPC showing them.
- **Rate.** No grind: the story passes 35 seen quickly (S003 says about 146 by the Mars rematch). **Done when:** Exp. Share in the Key/Items pocket.
- **National Dex trigger (SOURCED).** 210 Sinnoh species **seen** (S001 `src/pokedex.c`, Local dex goal). The hard ones are listed in SY-24 (Unown innermost room, Rotom in the Old Chateau at night, Manaphy via the Backlot book, Spiritomb/Garchomp/Milotic/Weavile via Cynthia and Cyrus, Dialga/Palkia at Spear Pillar).

## RT-03 Lucky Egg (optional)

- **Where.** Wild Chansey on Route 209 (2 of 12 grass slots) and Route 210 south (2 of 12 slots): rare held item Lucky Egg (SOURCED: species data `res/pokemon/chansey/data.json`, `src/pokemon.c:4675`, digest).
- **Odds (SOURCED).** Rare hold = 5 percent without Compound Eyes, 20 percent with a Compound Eyes lead (Butterfree, Nincada, Venonat, Yanma). Encounter share of Chansey = 16.7 percent. So 0.83 percent per grass encounter, or 3.3 percent with Compound Eyes.
- **Budget.** Expected 120 encounters (about 2 hours at A3) or 30 encounters (30 minutes) with a Compound Eyes lead. Optional: a Lucky Egg is +50 percent EXP on one Pokémon, and Frontier battles give no EXP, so it only helps story-time levelling. **If skipped:** nothing changes except slower training of one Pokémon.

## RT-04 Training a weak party member

- **Method (SOURCED, SY-03).** Give it Exp. Share and fight with a strong lead. The holder receives half of all EXP shared among holders even if it never fights.
- **Cost.** The leads receive half as much EXP while the item is out, so use it for catch-up, then take it off.
- **Done when:** the holder is within about 3 levels of the team.

## RT-05 Elite Four rematch run: EXP and money (best late-game loop)

- **Unlock (SOURCED, SY-23).** National Dex obtained and the Fight Area scene with Volkner/Flint done; then any time at the League. Teams are +16 levels: Aaron 69, Bertha 71, Flint 73, Lucian 75, Cynthia 78 (S001 `bosses.md`).
- **EXP per run (SOURCED).** 26 opposing Pokémon give about **76,900 EXP** in total (computed from species base-EXP yields S088 and the rematch parties S001; trainer x1.5), shared among the Pokémon that took part. The first story run is about 59,500.
- **Money per run (SOURCED).** Prize = last level x 4 x class multiplier (Elite Four 30, Champion 50): 8,280 + 8,520 + 8,760 + 9,000 + 15,600 = **50,160**, or **100,320 with an Amulet Coin** held by a battling Pokémon (S001 `src/battle/battle_script.c:3646`, `include/data/trainer_class_prize_mul.h`).
- **Time (BUDGET, A1).** About 5 trainers x 6 minutes plus walking in and healing: 30 to 35 minutes per run for a prepared team.
- **Done when:** the planned EXP, Piano (10 wins) or money target is reached. **If skipped:** money is slower from other sources; the story does not need it.

## RT-06 Top Trainer Café and the rival's weekend battle

- **Source.** S074, S003 WE020, S001 `bosses.md`. Three or four of the 13 leaders and partners appear each day, one fight each per day, five Pokémon at levels 61 to 66; the rival fights on Saturday and Sunday (his top level 65, later 85 as E4 rematches are won; S001 shows "Survival Area 1" max 65 and "Survival Area 2" max 85).
- **EXP (SOURCED).** Two sample teams (Buck and Cheryl) give about 25,000 EXP for 10 Pokémon at one participant: roughly 2,500 per fight-Pokémon.
- **Budget.** 10 to 15 minutes per daily visit for 3 to 4 fights. **Done when:** 50 Battleground battles won (Resort House Reception Set, optional context only).

## RT-07 Resort House and other side goals (context only)

- Hatching 30 eggs, 300,000 steps, planting 50 berries, beating the E4 10 times, beating 50 Café trainers: all decorative. Not scheduled. They fall out of RT-13, RT-14 and RT-05 if those are done.

---

## EV training (all optional; skipping leaves low stats but no blocked content)

### RT-10 Vitamins to 100 EVs (BP, near free)

- **Rate (SOURCED).** +10 EVs per vitamin, up to 100 EVs per stat; 1 BP each in the Frontier (S001 `src/item_use_pokemon.c:22`, `src/scrcmd_battle_tower.c:466`). So 100 EVs = 10 BP; two stats per Pokémon = 20 BP; six Pokémon = 120 BP.
- **Order.** Use vitamins **before** battle EVs on that Pokémon (a stat already over 100 refuses vitamins).
- **Time.** About 1 minute per Pokémon at the Use-item menu. **Done when:** two stats at 100 EVs.

### RT-11 Battle EVs to 252 (SOURCED mechanics, BUDGET time)

- **Per-KO EV (SY-04).** (species yield + 4 if Power item) x2 if Pokérus x2 if Macho Brace. The 252 target needs 152 more EVs after vitamins in the second pass.
- **KOs needed for 152 EVs after vitamins, by yield (computed):**

| Setup | Yield 1 | Yield 2 | Yield 3 |
|---|---|---|---|
| No item | 152 | 76 | 51 |
| Power item (+4) | 31 | 26 | 22 |
| Macho Brace (x2) | 76 | 38 | 26 |
| Power item + Pokérus | 16 | 13 | 11 |

  Without vitamins, 252 EVs need 252 / (per-KO EV) KOs, e.g. 50 KOs with a Power item at yield 1.
- **Where (SOURCED, species yields S088 and encounter tables from the S001 digest).** Averages assume every encounter is defeated.

| Stat | Spot | Species and yield | Level |
|---|---|---|---|
| Attack | Super Rod in any lake or river route (e.g. Routes 203, 204, 208, 209; Lake Verity/Valor/Acuity) | Gyarados (2), Seaking (2): 2.0 per bite | 30 to 55 |
| Special Attack | Surf at Sendoff Spring | Golduck (2) only: 2.0 per fight; Lake/Eterna/Route 203 surf mix Psyduck (1) and Golduck (2): 1.6 | 20 to 40 |
| Speed | Surf in Victory Road B1F (Floatzel 2, Golbat 2) 2.0; Mt. Coronet cave surf 1.6; Routes 227/228 surf (Poliwhirl 2) 1.8 | | 30 to 55 |
| Defense | Iron Island B3F cave (Steelix 2, Graveler 2) 1.7; Iron Island B1F/B2F 1.5 to 1.6; Route 214 (Graveler 2) | | 30 to 35 |
| HP | Great Marsh surf (Wooper 1, Quagsire 2) 1.6; Super Rod at Eterna City / Mt. Coronet (Whiscash 2) 1.2 | | 20 to 55 |
| Special Defense | Surf on Routes 226/230 (Tentacruel 2) 1.2; Route 218 to 222 surf (Tentacool 1, Tentacruel 2) 1.0 | | 20 to 55 |

- **Time (BUDGET, A3).** One KO at A3 is about 1 minute, so 31 KOs with a Power item at yield 1 is about 30 minutes; at average 2 EVs per encounter (Super Rod Attack) with a Power item, 152 EVs is about 13 KOs or 15 minutes. Roughly **15 to 30 minutes per stat per Pokémon** with a Power item, an hour or more without.
- **How to keep it quick.** Put the Pokémon being trained on the lead with Exp. Share as backup; or hold Exp. Share on the target and fight with another lead so the target's own level does not matter (it must be below 100 to gain EVs). Use Repel to avoid unrelated species when the area mixes yields.
- **Done when:** the Pokémon's stat graph/Pokétch Counter shows the planned totals (no direct EV readout in Platinum except the Effort Ribbon woman). **If skipped:** use the first 100 EVs from vitamins only and accept about 31 fewer points per stat at Level 50.

### RT-12 Pokérus (luck only)

- **Odds (SOURCED).** 3 chances in 65,536 per non-link battle (S001 `src/pokemon.c:4146`), about 1 in 21,845. At A3, expected 21,845 battles: not plannable. The route should **not depend on it**. If one appears, hold it in the party for its 1 to 4 days to infect the team (1 in 3 spread chance per battle to party neighbours), then keep it (a cured Pokémon still doubles EVs). **Done when:** n/a (opportunistic).

---

## Breeding, IVs and natures (all optional)

### RT-13 Day Care and Ditto

- **Ditto source (SOURCED).** The Trophy Garden Ditto only (S048; the garden's daily pair rolls once per real day when you talk to the butler: `res/field/maps/pokemon_mansion_office/scripts.s`, `src/overlay006/trophy_garden_daily_encounters.c`). A new species replaces the older of the two shown each day, chosen at random from the other 14 of the 16 listed. A specific species (Ditto): mean **14 days**, half within 10, 90 percent within 31 (computed, simulation of the code's rule, 20,000 runs).
- **Encounter odds (BUDGET).** The garden's rare slots are rare (S003 says about 5 percent); budget 10 to 30 minutes of grass per catch once the species is available.
- **Skipped means:** no Ditto breeding; same-species breeding still works for the baby Dex entries.

### RT-14 Eggs per step (SOURCED)

- **Production (S001 `src/overlay005/daycare.c:816` to `960`).** Every 256 steps one roll: 70 percent (same species, different ID; unobtainable here), **50 percent** (same species own pair, or different species with different ID), **20 percent** (different species with the same ID, or Ditto with a same-ID partner; this is the Ditto case here). Expected steps per egg: **512** at 50 percent, **1,280** at 20 percent. An egg waits at the Day Care until collected; only one at a time.
- **Hatching (SOURCED).** Counter = species `hatch_cycles` (S088) x 255 steps (230 on 12 calendar days); a Flame Body or Magma Armor carrier in the party halves it. Examples: Magikarp 5 cycles (about 1,530 steps), Togepi 10, Feebas 20, Riolu and Magmar/Elekid 25, Eevee 35, Gible/Bagon/Larvitar/Beldum/Dratini/Munchlax/Chansey 40 (about 10,455 steps; about 5,200 with Flame Body). Up to 5 eggs can hatch in parallel in the party, so the hatch time shares across them.
- **Budget (A2).** A 40-cycle species hatched alone: about 30 minutes without Flame Body, 15 with. With five eggs in the party at once: about 2,100 steps per hatched egg, about 6 minutes (3 with Flame Body). Egg production at 20 percent is 1,280 steps per egg, so with Ditto the bottleneck is hatching, not production, for 40-cycle species.
- **Done when:** the target baby species or good Pokémon has hatched. **If skipped:** baby Pokédex entries stay missing (about 17 species); no breeding-based IVs/natures.

### RT-15 IV and nature breeding for a Frontier Pokémon (optional)

- **Nature (SOURCED).** Everstone on the female/Ditto: 50 percent per egg to copy that nature (S001 `Daycare_GetParentToInheritNature`). Expected 2 eggs per desired nature once a parent has it; otherwise 1 in 25 per egg.
- **IVs (SOURCED mechanism, BUDGET plan).** Each egg copies 3 IVs from the parents (SY-06); the rest are random (about 1 in 32 chance each of being 31). Parents with good IVs are needed; the code's quirk means HP is never the second pick and HP/Defense are never the third.
- **Budget.** A reasonable result (31 in the 2 to 3 stats that matter and a good nature) in about 20 to 30 eggs: about 2 to 3 hours total with Flame Body. **If skipped:** use the first catch/gift; Frontier odds drop slightly (a missing 31 IV is 15 points at Level 50).

---

## Frontier and Pokédex fills

### RT-20 Battle Points per streak (SOURCED)

BP per won round in Single mode, plus 20 BP when you win the Brain battle (S001 `src/overlay104/battle_*.c` earned-BP functions, `src/battle_tower.c:706`). Rounds are 7 battles (Hall: 10). A streak to gold passes through the silver Brain at battle 21 and the gold Brain at 49 (Hall: 50 and 170).

| Facility | Per-round BP (rounds 1, 2, 3 ... ) | BP for a clean run to gold | Battles |
|---|---|---|---|
| Battle Tower | 3, 3, [Brain 20], 4, 5, 5, [Brain 20] | **60** | 49 |
| Battle Factory | 5, 5, [Brain 20], 5, 7, 7, [Brain 20] | **69** | 49 |
| Battle Castle | 3, 3, [Brain 20], 4, 5, 5, [Brain 20] | **60** | 49 |
| Battle Arcade | 2, 2, [Brain 20], 2, 4, 4, [Brain 20] | **54** | 49 |
| Battle Hall | rounds 1 to 17 (10 battles each): 1, 1, 1, 2, [Brain 20 at round 5], 2, 3, 3, 3, 4, 4, 6, 6, 8, 8, 10, [Brain 20 at round 17] | **102** | 170 |

- **Total for one clean run of all five (gold prints):** about **345 BP** over 366 battles (4 x 49 + 170). Tower beyond 49: 7 BP per round (about 1 BP per battle).
- **Time (BUDGET, A1).** 366 battles x 2 minutes = about 12 hours for all five gold runs, plus the Tower's further 51 battles for the 100-streak star (RT-23) = about 14 hours, plus an allowance of about 50 percent for retries. Estimate **18 to 21 hours of Frontier play** end to end.
- **BP vs needs (EG-05):** a clean run pays about half the full shopping list; more BP comes from repeated Tower streaks (about 1 BP per battle) or lost-then-restarted runs.
- **Done when:** each facility's gold print is on the Frontier Record. **If a streak fails:** restart that facility's streak (silver and gold each need the Brain battle at the stated win count; there is no partial credit).

### RT-21 Poké Radar species (SOURCED list, BUDGET time)

- **Setup.** Rowan gives the Radar after the National Dex (SY-12). about 31 Radar-only species (S047). Per S003, the Radar-exclusive species share a 12 percent slot per area. Each use of the Radar needs 50 steps to recharge (A2: about 10 seconds of walking).
- **Budget.** Expected about 8 to 9 Radar uses per target species when it is one of the area's Radar species (1 in 8.3 at 12 percent), about 10 to 15 minutes including the catch and moving between patches; a 12-species area takes about 2 hours if the slot rate is split. Choose patches by shake type (hard shake = rarer species). **Done when:** the species is caught. **If skipped:** that species is missing from the Dex.

### RT-22 Swarms (SOURCED mechanics, computed calendar time)

- **Mechanics (SOURCED).** 22 swarm locations and species (S046; S001 `src/overlay006/swarm.c`); one is chosen per real day, uniformly, from a stored sequence; the rival's sister names it (SY-13). Swarm species replace two grass slots on that route.
- **Calendar time (computed, uniform daily draw).** One specific species: mean **22 days**, 90 percent within 50 days. All 22: mean **81 days**, median 76, 90 percent within 115 days. Five specific species: mean 51 days, 90 percent within 85 days.
- **Per-swarm effort (BUDGET).** About 10 to 20 minutes on the named route to catch the one species wanted.
- **Planning consequence.** Full Dex needs a daily "ask the sister" micro-step spread across many days or several dozen days of waiting. Schedule it alongside other phases; for species the team needs earlier (Larvitar for Tyranitar, Beldum for Metagross), choose alternative team members instead of waiting. **If skipped:** swarm-only species (Doduo, Zigzagoon, Cubone, Larvitar, Phanpy, Dunsparce, Snubbull, Spoink, Drowzee, Delibird, Voltorb, Farfetch'd, Skitty, Natu, Makuhita, Krabby, Spinda, Beldum, Pinsir, Corsola, Electrike, Slakoth, and their evolutions) stay missing.

### RT-23 Battle Tower streak of 100 (Trainer Card star)

- **Requirement (SOURCED).** A streak of 100 in any of Single, Double, Multi, Link Multi or Wi-Fi (S001 `src/trainer_case.c:104`). The Single streak includes the Palmer fights at 21 and 49.
- **Battles.** 100 battles in a row: 100 x A1 = about 3.5 hours with no losses; 51 of them beyond the gold print at opponent IVs near 31 (S001 `src/battle_tower.c:966`).
- **Budget.** Treat as 2 to 3 attempts of the 51-battle extension after the 49 streak; about 5 to 8 hours total. **If skipped:** one Trainer Card star is lost; nothing else.

### RT-24 Honey trees: Munchlax, Heracross (SOURCED odds, BUDGET calendar time)

- **Rolls (SOURCED, SY-14).** Slather, wait 6 hours, harvest. On a normal tree: 70 percent common table, 20 percent uncommon, 10 percent nothing; Heracross is 5 percent of the uncommon table = **1 percent per slather**. On each of your four Munchlax trees (set by your Trainer ID): Munchlax 1 percent, nothing 9, common 20, uncommon 70; Heracross = 5 percent of 70 = **3.5 percent per slather**. Re-slathering the same tree twice in a row keeps the old roll 90 percent of the time, so alternate trees (S001 `src/overlay005/honey_tree.c:140` to `190`).
- **Calendar time (computed).** Munchlax: expected about 100 slather-and-harvest rolls on Munchlax trees. With four such trees harvested together every 6 or more real hours, that is about 25 sessions, i.e. about 12 to 25 real days if you can slather morning and evening. Heracross: 3.5 percent per Munchlax-tree roll or 1 percent elsewhere; expected about 29 Munchlax-tree rolls (7 sessions), or 100 rolls on normal trees. Both are the same sessions: slather all Munchlax trees every time.
- **Cost.** Honey is 100 each from the Floaroma Meadow stall; each session costs 4 Honey (400); money is no issue after RT-05.
- **How to find your Munchlax trees.** A Munchlax tree's rare rolls shake the tree the maximum number of times; the four trees come from the four bytes of the Trainer ID taken modulo 21 (S001 `IsMunchlaxTree`); the owner's Trainer ID is on the Trainer Card. The step cannot name the trees until the save exists.
- **Done when:** Munchlax caught (Snorlax by happiness; level up with high happiness) and Heracross caught. **If skipped:** Munchlax, Snorlax and Heracross stay missing from the Dex (3 species).

### RT-25 Trophy Garden species (computed calendar time)

- Six species on the garden's daily list have no other source in this game: Jigglypuff, Meowth, Plusle, Minun, Castform and Ditto (checked against the per-map encounter digest from S001; Clefairy, Cleffa and Marill are wild elsewhere, Chansey is wild on Routes 209/210, Eevee is a gift, and Igglybuff, Azurill, Bonsly, Mime Jr. and Happiny come from breeding). To see all 6 at least once: mean **34 days**, median 31, 90 percent within 55 days (computed from the code's daily draw: one new species per day from the 16 listed, never repeating the two on show; 40,000 simulated runs). Plus 10 to 30 minutes per catch (RT-13). Igglybuff, Azurill, Bonsly, Mime Jr. and Happiny also need the Jigglypuff/Marill/Sudowoodo/Mr. Mime/Chansey parents and incenses (SY-06).
- **If skipped:** those species are missing.

### RT-26 Soft-resetting one-time Pokémon for nature/IVs (optional, skippable)

- **Per-attempt odds (SOURCED).** 25 natures with equal chance. With `k` acceptable natures, per-attempt success = k/25, expected attempts = 25/k, and the chance of success within 15 attempts: k=3 → 85 percent, k=5 → 96.5 percent, k=8 → 99.7 percent (computed). IVs: a given stat is 31 with 1/32 chance; do not filter on IVs for one-time Pokémon beyond obviously poor results.
- **Budget (A4).** 2 minutes per attempt including catching: 10 to 30 attempts is 20 to 60 minutes per legendary. Cap at 15 attempts and keep the best result as the fallback. **If skipped:** keep the first catch.
- **Catch odds (SOURCED, S001 formula, S003):** statics have a catch rate of 3 (birds, Heatran, Cresselia, Uxie/Mesprit/Azelf, Giratina), 30 (Dialga, Palkia). Quick Ball turn 1 is x4; Dusk Ball x3.5 at night or in caves; False Swipe plus Sleep/Paralysis is the standard setup. A Master Ball removes the problem for one target.
- **Roamers.** Save before the event that releases the roamer (the three birds when you talk to Oak in Eterna; Cresselia on Fullmoon Island; Mesprit at Lake Verity), since nature/IVs are set at that moment (S003 WE027/WE028); use the Pokétch Marking Map to find them afterwards.

### RT-27 Super Contest Master Rank (Trainer Card star, BUDGET)

- **Requirement (SOURCED).** Win a Master Rank Super Contest in any one of the five categories (S001 `src/trainer_case.c:104`). The contests run in Hearthome (S079).
- **Budget.** No rates captured. Plan: 30 minutes of Poffin cooking and 30 to 60 minutes of contests per rank, so about 3 hours from Normal to Master for one Pokémon. Treat as an optional late task; the owner can skip it and lose that star.

### RT-18 Shard supply for Move Tutors (BUDGET)

- **Cost (SOURCED).** 8 shards per move (S001 `res/pokemon/move_tutors.json`); a typical team of six wants 6 to 10 tutor moves: **48 to 80 shards**, in the colours each move needs.
- **Sources.** The daily Great Marsh shard boy, the Underground digging, hidden items and wild Pokémon with Pickup/held shards (S073, S075).
- **Budget.** Assume 1 shard per 3 minutes of Underground digging (not measured), so 1 hour for 20 shards; combine with daily shard gifts. **If skipped:** use TMs and BP-shop moves only.

### RT-19 Money (SOURCED, via RT-05)

- Spend lines are small: Poké Balls (₽200 to ₽1,000), Revives, Honey (₽100), Great Marsh entry (₽500), Poffins (₽6,400 each), Repels. The only large line is optional Resort House furniture. **Plan:** hold an Amulet Coin from the time it is found in Amity Square, and run the E4 rematch once or twice (RT-05) if funds fall short.

### RT-28 Frontier Hall (170 wins), BUDGET detail

- 17 types x 10 ranks; 10 battles per round; one Pokémon throughout (S063). Same A1 budget: about 6 hours for 170 battles. Facing weaker types first (S003 tip) reduces losses. A lost round resets that streak at the same facility; the Pokémon must not be swapped between rounds.

---

## Planned time totals (derived, BUDGET unless marked)

Use only to size phases; none of these is a limit.

| Block | Hours | Basis |
|---|---|---|
| Story levelling beyond what trainers give | 0 to 3 | RT-01, RT-04 |
| E4 + Café + Pokémon Center fights, as a loop | 0 to 4 | RT-05, RT-06 |
| EV spreads for six Pokémon (optional) | 6 to 12 | RT-10, RT-11 (about 30 min per stat) |
| Ditto and breeding (optional) | 2 to 6 | RT-13 to RT-15 |
| Soft-resets (optional) | 3 to 8 | RT-26 (about 10 targets) |
| Legendary hunts without resets | 2 to 4 | SY-28 |
| Frontier runs for five gold prints | 12 to 15 | RT-20, A1 |
| Tower to 100 | 4 to 8 | RT-23 |
| Contest Master | 3 to 4 | RT-27 |
| Radar fills | 4 to 8 | RT-21 |
| Daily swarm/garden checks | 1 to 2 minutes per day for about 120 days | RT-22, RT-25 |
| Honey sessions | 5 minutes per session for about 15 to 25 days | RT-24 |

## Sources used (see `systems.md`, `endgame.md` for the full lists)

S001 (all code/data paths above), S046, S047, S048, S074, S075, S079, S082, S088 (species data), S089 (Frontier sets); computed values (swarm/garden calendar time, EXP and money per rematch run, BP totals, EV KO counts) are derived by arithmetic from those sources and the simulation described in each entry.
