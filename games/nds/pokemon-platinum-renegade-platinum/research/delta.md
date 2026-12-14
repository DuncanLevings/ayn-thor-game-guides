# Delta map — Renegade Platinum v1.3.0 vs vanilla Platinum

Written 2026-12-13 (Stage 2). The base pack `games/nds/pokemon-platinum/` owns the shared research; this file records only what Renegade Platinum (RP) changes, with RP's own evidence. Claim IDs are **RD-nn**. Base claims are cited by path, e.g. `pokemon-platinum/research/systems.md` SY-09.

**Evidence.** S200 is the hack author's own documentation (v1.3.0, the latest release, 16/04/2019): 16 text files, cited as `<File>:<line>` (FP = Forum Post, FAQ, PG = Patching Guide, CL = Changelog, EC = Evolution Changes, MC = Move Changes, TC = Trade Changes, NPC = NPC Changes, TyC = Type Changes, IC = Item Changes, SE = Special Events, TP = Trainer Pokemon, WP = Wild Pokemon, PC = Pokemon Changes). Private digests in `source-notes/notes/` hold the full tables.

**Status words.** *unchanged* (S200 covers the area and says it is unchanged, or the base claim does not depend on anything S200 changes) · *changed* · *new* · *removed* · *verify* (S200 is silent; the check that would settle it is named). Silence in S200 is never taken as "unchanged": those areas are marked verify and go to the ROM check (RD-90).

## Version, patches and options (RD-01 to RD-06)

- **RD-01 Version.** v1.3.0 is the final release. Two base patches: `RenegadePlatinum3541.xdelta` for the early US cartridge dump ("3541", Rev 0) and `RenegadePlatinum4997.xdelta` for the later one ("4997/4998", Rev 1); both produce the same RP ROM (PG:24-33, PG:66-69). The base pack's ROM is `Pokemon - Platinum Version (USA) (Rev 1).nds`, and the 4997 patch applies to it cleanly: **confirmed 2026-12-13**, every window's checksum matched. Fingerprints: vanilla Rev 1 SHA-1 `0862ec35b24de5c7e2dcb88c9eea0873110d755c`; Renegade Platinum v1.3.0 SHA-1 `d4ee068b7e0a19a848436369f145e3154afe13ca` (104,923,028 bytes); with the Speed-up patch SHA-1 `b26f7412bbd3309a1638c571864ea0b6cb71d20e` (22 bytes differ). Saves are compatible across RP versions; save states are not (FAQ:24-28).
- **RD-02 Default build ("Complete").** Without extra patches RP is the "Complete" version: every custom Pokémon change on, shiny rate 1/512 (CL:9-13).
- **RD-03 Optional patches** (apply on top of the RP ROM; checksum validation off when stacking more than one; PG:71-104). These are the version's mods for the owner to pick (intake):
  | Patch | What it changes | Effect on the guide |
  |---|---|---|
  | ClassicVersion | Removes the custom (non-canon) stat, type and ability changes; Pokémon match Ultra Sun/Moon. Fairy type, movesets, TMs, evolutions stay (PC:30-38, TyC:8-11) | 123 stat changes, 29 type changes and 34 ability grants revert; 19 Classic-only ability rows apply instead (`notes/RP-pokemon-changes.md` §2). Team suggestions and boss plans that rely on a custom typing (Flygon Bug/Dragon, Mismagius Ghost/Fairy…) need a `when` variant |
  | Shiny_Rate_1_4096 / _1_8192 | Shiny odds 1/4096 or 1/8192 instead of 1/512; Poké Radar shiny patches unaffected (PG:88-96, FAQ:54-62) | Only shiny-related achievements and text |
  | SpeedUpPatch | Instant text, no HP/EXP bar animation, 30 FPS cap lifted to 60 (FP:93-99, PG:101-104) | Shorter battles; Deck performance at 60 FPS unchecked (RD-80) |
- **RD-04 Difficulty levers.** RP adds no difficulty menu. The in-game options are the vanilla ones (`pokemon-platinum/research/difficulty.md`); "max" stays **Battle Style: Set**. RP's difficulty is built in: every trainer uses the boss AI (FP:21); bosses have 6 Pokémon with high IVs, custom sets, held items and sometimes natures (FP:27-31); first-round Elite Four and Champion pick one of four teams at random (FP:29). No level caps or rules are added (owner intake: none self-imposed).
- **RD-05 Obedience.** Traded and gift Pokémon always obey, whatever the badges (CL:18, TC:9). Vanilla's badge obedience rule (SY-07/SY-23 notes) is *removed*.
- **RD-06 Known bugs** (FP:179-187): Union Room lady has no text; Moonblast unusable under Heal Block; evolving Wailord next to a Regi room disables the Regi warp until the map reloads; Dawn/Lucas pay ₽0; Rowan's briefcase event may misbehave right after the Distortion World. The guide routes around the Wailord one (evolve elsewhere) and the briefcase one (take the starters early, RD-20).

## Battle system and Pokémon (RD-07 to RD-15)

| Base claim | Status | RP change and evidence |
|---|---|---|
| SY-01 Battle basics, types | **changed** | **RD-07 Fairy type** replaces ??? (TyC:6-9). All Pokémon get their Gen 6+ Fairy typing in both builds; Rotom formes take their Gen 5+ second type (not Ghost) (TyC:9-10). Type chart: the vanilla 111-row matchup table in overlay 16 is byte-identical in RP; RP's Fairy matchups are added by code hooks (overlay 16 has 11 three-byte call-site edits) and were not located in a bounded search. The guide uses the Gen 6+ Fairy matchups the author states (TyC:6-9); the first Fairy fight in play confirms it. Complete adds 29 custom typings (TyC:14-48), e.g. Charizard Fire/Dragon, Flygon Bug/Dragon, Luxray Electric/Dark, Milotic Water/Fairy, lake trio Psychic/Fairy |
| SY-01 Move data | **changed** | **RD-08** (ROM: `pl_waza_tbl.narc` changed) All moves use Ultra Sun/Moon numbers (MC:6-8); Curse is Ghost; Charm, Moonlight, Sweet Kiss are Fairy. 11 moves replaced (Barrage→Draining Kiss, Brine→Scald, Constrict→Icicle Crash, Horn Drill→Drill Run, Lunar Dance→Moonblast, Luster Purge→Dazzling Gleam, Mist Ball→Disarming Voice, Sand Tomb→Bulldoze, Submission→Play Rough, Twister→Hurricane, Volt Tackle→Wild Charge; MC:14-30). 22 moves re-tuned, e.g. Cut 60 Grass high-crit, Fly 100/100%, Strength 100, Rock Smash 60, Rock Climb Rock 80/95% (MC:32-124). Engine limits: Hurricane has no confusion, Scald does not thaw the target, Draining Kiss heals 50% |
| SY-02 Stats, natures, IVs | **changed (display)** | **RD-09** Base stats = Ultra Sun/Moon for all (PC:9). Complete adds 123 custom stat lines (e.g. Butterfree 395→450, Flygon 520→600, Tropius 460→535; `notes/RP-pokemon-changes.md` §3). The summary screen shows the nature's +/− stats (FP:56). IV mechanics unchanged in S200; a Hidden Power **type** teller is added in the Jubilife Trainers' School (NPC:16-22, CL:17) |
| SY-01 Abilities | **changed** | **RD-10** 241 species have ability changes: Hidden Abilities added as regular abilities (both builds), 34 brand-new grants in Complete (Weavile/Sneasel Technician, Metagross line Iron Fist, Lucario Adaptability), 48 slot flips because enemy trainers always use slot 1 (PC:26-34). Pelipper/Wingull Drizzle, Torkoal Drought (FP:33) |
| SY-03 Experience, Exp. Share, Lucky Egg | **changed** | **RD-11** Exp. Share is on Route 203, from Barry after the battle (IC:81; script check phase-notes/s02; vanilla gives it much later, MS-25). Lucky Egg in the Pokémon Mansion; Pelipper holds one 5% of the time (IC:105, PC:18). New **training NPC** (Solaceon Day Care, Cowgirl): Chansey/Blissey teams at Lv 35/45/55/65/75/85, unlocked by Maylene, reaching Celestic, Candice, Victory Road, Champion, Stark Mountain (NPC:69-86). Level curve is higher: E4 to the 70s (FP:21; table RD-30) |
| SY-04 EVs, vitamins, Power items | **changed** | **RD-12** The training NPC also fights Lv 10 teams that give 1/2/3 EVs of one chosen stat each (Low/Medium/High) (NPC:87-91). The Farmer next to her sells 15 of each EV-reducing berry for ₽5,000 (NPC:72). All six Power items are in Solaceon Town (IC:124-130). EV mechanics themselves unchanged (no S200 mention; verify caps on ROM is not needed: S200 changes no stat formula) |
| SY-05 Happiness | **changed** | Soothe Bell on Route 203 (IC:154). Base happiness changed for 8 species (PC "other" blocks). Budew, Chingling, Riolu evolve by happiness at any time (EC:65-67) |
| SY-06 Breeding | **changed** | **RD-13** Every species has egg cycle 0: eggs hatch almost at once (PC:12, FP:58). Breeding mechanics otherwise unchanged in S200 (no Destiny Knot / Power-item inheritance mentioned → vanilla Gen 4 rules stand, `pokemon-platinum/research/systems.md` SY-06; verify on ROM is not needed because no file is said to change them). Phione = Manaphy + Ditto (SE:505-511) |
| SY-07 Evolution | **changed** | **RD-14** No trade evolutions: plain trade → Lv 36 (Kadabra, Machoke, Graveler, Haunter); item trades → use the item like a stone (14 lines). 24 level changes (Onix line untouched; Omanyte/Kabuto/Lileep/Anorith/Trapinch/Skorupi 30, Aron 24/40, Spheal 24/40…). Eevee: Espeon Sun Stone, Umbreon Moon Stone, Leafeon Leaf Stone, Glaceon Ice Stone. Feebas: Prism Scale (EC:6-67) |
| SY-08 Catching, balls | **changed** | **RD-15** Poké Ball ₽50, Great ₽150, Ultra ₽300 (IC:23-27). Catch rate changed for 4 species (PC "other"). Shiny rate 1/512 default (RD-02) |

## Field, items and services (RD-16 to RD-19)

| Base claim | Status | RP change and evidence |
|---|---|---|
| SY-09 HMs and field moves | **changed** | **RD-16** Cut trees, Strength boulders (one exception in the Distortion World), Rock Smash rocks, fog and dark caves are removed; NPC roadblocks replace them. Surf, Waterfall and Rock Climb are still needed; Fly is still needed for travel but far more species learn it (FP:66-68). HM locations: Waterfall from Wake, Rock Climb from Candice (IC:194). Some areas open earlier than in vanilla (FP:67) |
| SY-10 TMs, tutors, relearner, deleter | **changed** | **RD-17** Each TM found gives 99 copies; an NPC at the Pokémon League refills them; TMs are not sold and cannot be sold (FP:70-72, IC:29-48). 6 TMs changed: TM55 Scald, TM57 Wild Charge, TM62 Bug Buzz, TM83 Hyper Voice, TM85 Dazzling Gleam, TM88 Hurricane. 44 TM and HM locations moved (table in `notes/RP-events-items.md` §4f). Move Relearner and the three tutors are free; all tutors sit in one house on Route 212 south; the Move Deleter is in Oreburgh (NPC:40-66). Vanilla's shard economy (RT-18) is *removed* |
| SY-11 Pokétch | **changed** | All 25 apps at once; the coupon quest is removed (FP:59). Vanilla MS-27 (Sunyshore apps) is *removed* |
| SY-12 Poké Radar | **changed** | Given by Rowan near the start (Sandgem) (FP:59, IC:339). 37 areas have a Radar-only species (WP rows "Poké Radar"; `notes/RP-wild-index.json`) |
| SY-13 Swarms, daily events | **changed / verify** | S200 lists no swarms; every species has a fixed wild, honey, Radar or event source (`dex-methods.md`). Whether the swarm news still runs is not stated: verify on ROM (RD-90), harmless either way. Vanilla's calendar-gated Pokédex grind (base gate Q2) is **gone**: no species needs a swarm, a daily Trophy Garden roll or an hours-long honey wait |
| SY-14 Honey trees | **changed** | Honey gives an encounter at once; tables are scripted per tree (FP:63, WP:14; 21 tree tables) |
| SY-15 Great Marsh | **changed** | New tables (WP:426-458). Safari mechanics: not mentioned → verify (RD-90) |
| SY-16 Trophy Garden | **changed** | Fixed table of baby Pokémon, Pikachu, Porygon, Eevee; Castform on the Radar (WP:324-330). No daily Mr. Backlot roll needed |
| Fishing | **changed** | A rod always hooks something; fixed levels Old 10 / Good 25 / Super 50. Old Rod Route 218, Good Rod Route 209, Super Rod Snowpoint (WP:10-12, FP:63, IC:326-348) |
| Bicycle | **changed** | From Mom at the start (FP:59, IC:320) |
| SY-19 Money and items | **changed** | **RD-18** Item locations reshuffled (IC:53-173). Evolution items: stones at Veilstone Dept. Store, held evolution items at the Game Corner or a new Snowpoint seller (₽10,000 each) (NPC:6-12, IC tables). Rare berries (Liechi, Salac…) from a new seller in the Route 208 Berry Master's house, ₽10,000 each, unlimited (NPC:62-68). Item Fanatic in Floaroma gives species items (Light Ball, Stick, Thick Club, Lucky Punch, Quick/Metal Powder, Deep Sea items) when that species is in the party (NPC:24-34). Amulet Coin in Amity Square (IC:56). ROM (RD-90): every Poké Mart and Dept. Store counter is unchanged except Dept. Store 3F, whose two counters sell the ten evolution stones (Ice Stone in the old Contest Pass slot), Oval Stone, Everstone and Hard Stone; prices unchanged except balls, TMs (₽0, unsellable), Plates, incenses and the held evolution items (₽0) (`notes/RP-marts.json`) |
| SY-18 Berries, Poffins, contests | **unchanged (files) / changed (pass)** | `contest/data/contest_data.narc` and every contest graphic are byte-identical; no Poffin or berry file changed (RD-90). Contest Pass item slot repurposed as the Ice Stone (IC:362; ROM: the Dept. Store sells it in that slot), so whether the Contest Hall still asks for a pass is checked in the Hearthome phase (scripts changed) |
| SY-17 Underground | **unchanged (files)** | Every Underground data file (`data/ug_*`, traps, fossils, radar) is byte-identical (RD-90). S200: the Underground still gives Plates and the Odd Keystone (SE:131, SE:554). DeSmuME needs bus-level timing for it (PG:56-58): the RetroArch core's `desmume_advanced_timing` defaults to enabled (base `source-notes/cap/steamdeck/libretro-docs-desmume.md:162`), so 00-setup says leave it on |
| SY-20, SY-21 Battle Frontier, BP | **unchanged** | The author states the Frontier is not changed (FP:23); TP has no Frontier section. Base EG-02 to EG-08 apply. ROM: `battle/b_tower/btdpm.narc` and `btdtr.narc` (opponent sets and trainers) and `frontier/script/fr_script.narc` are byte-identical (RD-90). Opponents' species still use RP's species table (stats, types, abilities), so their Pokémon play differently from vanilla |
| SY-22 Battleground | **changed** | All Gym Leaders, stat trainers, Barry, Dawn and Lucas at Lv 81-85; Battle Marathon adds Mars, Jupiter, Saturn, Cyrus (TP:1640-1669) |
| SY-23 Rematches | **changed** | Vs. Seeker from Dawn/Lucas on Route 207 (IC:351). Rematch tiers by badges, (C) Champion and (S) Stark Mountain, up to Lv 80 (TP:9-16; `notes/RP-bosses.md` §3). Elite Four round 2: Lv 83-89 (Champion Rayquaza 89) |
| SY-24 Pokédex, Pal Park | **changed** | **RD-19** All 493 obtainable on one cartridge (FP:12-17); the Pokédex shows accurate locations (CL:19). Pal Park becomes a story stop between Celestic and Canalave (FP:107, FAQ:74-78) |
| SY-25 Distortion World | **changed** | One Strength boulder kept (FP:66). Cyrus's legendary-pair battle is new (TP:1022) |
| SY-26 Day/night, weekdays | **changed** | Time-of-day happiness evolutions removed (RD-14). Morning/day/night tables still exist (WP). Choice Specs only in the morning (IC:68). Celestic glasses man gives all items regardless of time (CL:39). Clock rule (base Q3) still applies |
| SY-27 Super Contests | **unchanged (files)** | see SY-18 |
| SY-28 Legendaries | **changed** | see RD-21 to RD-24 |
| SY-29 Villa, Ribbon Society | **verify (in phase)** | not in S200; villa and ribbon sales are script-driven and the script archive changed (RD-90); checked in the Resort Area phase research |
| SY-30 Trainer Card stars | **changed** | National Dex star becomes reachable (RD-19). Underground flag star still needs other players (excluded). Others as base EG-12 |
| SY-31 Options | **unchanged** | no option added (S200 silent; RP changes text/graphics only, FP:74-80) |

## Gifts, trades and events (RD-20 to RD-25)

- **RD-20 Gifts** (SE:15-111, `notes/RP-events-items.md` §1a): random baby egg at the Trainers' School; Bulbasaur/Charmander/Squirtle Lv 5 (Jubilife PC interviewer, quiz + battle), Treecko/Torchic/Mudkip Lv 10 (Oreburgh PC), Chikorita/Cyndaquil/Totodile Lv 15 (Floaroma PC), all three of each set; the two unpicked Sinnoh starters from Rowan's briefcase; Eevee Lv 5 from Mom; Porygon Lv 22 (Eterna Galactic Building); all seven fossils at once (Eterna), revived in Oreburgh; Beldum Lv 10 from Steven (Oreburgh); Lapras Lv 35 (Pastoria); Manaphy Egg (Pokémon Mansion). Vanilla MS-05/MS-06 (Togepi, Riolu eggs) and MS-07 (one fossil by Trainer ID) are **replaced**: no fossil depends on Trainer ID parity.
- **RD-21 One-time statics:** Gengar Lv 20 (Old Chateau painting) and Gabite Lv 25 (Wayward Cave) are one-time (SE:117-141); both species are also obtainable otherwise, so neither is a Pokédex missable. Spiritomb Lv 30 needs the Odd Keystone (Route 208 man, hidden in Twinleaf, or Underground) (SE:126-132): vanilla MS-19's "needs other players" block is **gone**. Rotom Lv 20 repeatable at any time (SE:143-149).
- **RD-22 Legendaries after the Distortion World** (Lv 60, report to Rowan first, repeatable until caught): Articuno, Zapdos, Moltres, Raikou, Entei, Suicune in fixed portals/ledges (no roamers); Uxie, Mesprit, Azelf in their caverns; Regirock/Regice/Registeel with Relicanth and Wailord in the party (SE:155-321). Vanilla roamer claims (MS-14, MS-16) are **replaced**.
- **RD-23 Post-game chain** (SE:188-503): Mewtwo Lv 70 (Mysterious Invitation from the Battleground nurse); Lugia Lv 70 (three birds in the party + Silver Wing from Oak in Eterna); Ho-Oh Lv 70 (three beasts + Rainbow Wing); Dialga then Palkia Lv 70 (Adamant/Lustrous Orb); Heatran Lv 68 (after Stark Mountain and Buck's grandfather; catching it gives the Magma Stone); Regigigas Lv 70 (three Regis in the party); Cresselia Lv 68; Latias/Latios Lv 68 (Soul Dew from Steven after the Magma Stone, Cresselia caught first); Kyogre/Groudon/Rayquaza Lv 70 (orbs from Steven with the three Regis in inventory after Latias/Latios); Giratina Lv 70 (story, else Turnback Cave). Dialga, Palkia, Heatran, Regigigas and a Turnback Giratina return only after another Elite Four win if beaten or fled (SE:449-493).
- **RD-24 Mythicals** (SE:200-576): Mew Lv 40 (berry/item chain over Routes 203, 209, Pastoria, Route 201); Celebi Lv 40 (GS Ball from the Celestic shrine, eight portal fights in Eterna Forest); Jirachi Lv 40 (five-step party chain, Solaceon Ruins); Deoxys Lv 70 (Veilstone meteorites, post-game); Darkrai Lv 68 (Member Card from Route 217, Lunar Wing from Cresselia); Shaymin Lv 30 (Oak's Letter, after the Route 224 Dawn/Lucas fight); Arceus Lv 80: after the credits, 16 Plates from Type Master trainers (fought with **one** Pokémon of their type) or the Underground, then a Pokédex complete except the mythicals, then the Azure Flute (SE:547-576). Vanilla MS-22 ("unobtainable here") is **removed**.
- **RD-25 Trades** (TC:6-47): Oreburgh Ponyta→Spheal "Gaia"; Floaroma Cherubi→Skorupi "Spike"; Eterna Snorunt→Chatot "Macaw"; Route 226 Magikarp→Magikarp "Foppa" (all 31 IVs, Adamant, Starf Berry). Each has fixed IVs, nature and item. Vanilla MS-08 trades are **replaced**; still one-time each.

## Story flow and stages (RD-30 to RD-33)

- **RD-30 Structure unchanged except where listed.** The author keeps Platinum's story flow (FP:6). Base `stages.md` ST-01 to ST-57 remain the map order, with these RP changes:
  | Base stage | Change | Evidence |
  |---|---|---|
  | ST-02/03 | Dawn/Lucas battles on Route 202 and in Jubilife (new); Poké Radar from Rowan; Eevee from Mom; Bicycle at the start | TP:30-35, 123-128; SE:45-52; IC:320, 339 |
  | ST-05 | Steven (Beldum) and the Move Deleter in Oreburgh; Treecko/Torchic/Mudkip gift; Spheal trade | SE:83-101, NPC:36-38, TC:14 |
  | ST-08 | Cheryl battle in Eterna Forest (new) | TP:187, 197-201 |
  | ST-09/10 | Gardenia is away on arrival: detour to Route 216 (in vanilla open only after six badges) before the gym; after the Galactic building, talk to the Bike Shop owner to pass Route 206 | FP:103-105, FAQ:66-70, TP gym levels |
  | ST-12 | Mira battle in Wayward Cave (new); Gabite static | TP:346, SE:134 |
  | ST-13 | Dawn/Lucas on Route 207 (gives the Vs. Seeker); Elite Four Aaron on Route 208 (new, Lv 31-32) | TP:316-342, 373-385; IC:351 |
  | ST-22→25 | Pal Park between Celestic and Canalave: battle Darach, get an item (Tea) to pass the Canalave guard | FP:107, FAQ:74-78, TP:792-800, IC:349 |
  | ST-22 | Dawn/Lucas on Route 210 north | TP:694-731 |
  | ST-26 | Riley battle on Iron Island (new) | TP:821-843 |
  | ST-39 | Arcade Star Dahlia battle in Sunyshore | TP:1061-1068 |
  | ST-36/37 | Cyrus uses Dialga/Palkia (Lv 70, 0 IVs) before his team | TP:1022-1035 |
  | ST-45 | Marley battle in Victory Road east; Dawn/Lucas on Route 224 | TP:1132-1199 |
  | ST-51 | Buck battle on Route 227; six starred Ace Trainers on Routes 225-230 must be beaten to enter Stark Mountain | TP:1469-1594 |
  | ST-54 | Steven battle (Lv 88-89) after the League | CL:16, TP:89-97 |
- **RD-31 Boss ladder and level curve** (TP; `notes/RP-bosses.md` §1-2). Highest level per boss: Roark 16, Mars (Windworks) 19, Cheryl 20, Gardenia 26, Jupiter 27, Mira 28, Dawn/Lucas (207) 30, Aaron (208) 32, Fantina 33, Barry (Hearthome) 33, Saturn 34, Maylene 39, Barry (Pastoria) 42, Wake 44, Dawn/Lucas (210) 45, Cyrus (Celestic) 46, Darach 48, Barry (Canalave) 49, Riley 50, Byron 53, Saturn/Mars (lakes) 53, Candice 56, Cyrus (HQ) 58, Spear Pillar 58-59, Cyrus (Distortion) 60, Volkner 62, Dahlia 63, Marley 66, Dawn/Lucas (224) 70, Barry (League) 71, Elite Four 72-75, Cynthia 78. Post-game: Stark Mountain trainers 76-78, Buck 78, Battleground 81-85, Elite Four round 2 84-89, Steven 89. All are single battles in TP (no doubles marks); the Distortion World legendary pair is a 2-Pokémon entry (check in play whether it is a double).
- **RD-32 Starter-variant rule.** TP lists Barry, Dawn and Lucas with one team per starter line without saying how the line is picked. Vanilla rule (base S001): Barry takes the starter strong against yours, Dawn/Lucas the one weak to yours. With Chimchar: Barry uses the Piplup line. **Settled 2026-12-13** (phase-notes/s01): arm9 code is vanilla apart from the shiny threshold, so the rule holds.
- **RD-33 Wild levels** rise faster than vanilla: e.g. Route 216 20-23 trainers before Gardenia; Sendoff Spring/Lake Valor 53-54 post-Distortion; Surf tables 20-60 (WP area headers). The full per-area table is `notes/RP-wild-index.json`.

## Missables (base `missables.md`)

| Base | RP status |
|---|---|
| MS-01 starter, MS-02 names | unchanged (but all starters obtainable, RD-20) |
| MS-03 Eevee, MS-04 Porygon | changed source (RD-20), still one-time gifts; species also wild in Trophy Garden |
| MS-05/06 Togepi, Riolu eggs | **replaced** by the random baby egg (RD-20) |
| MS-07 fossil | **replaced**: all seven fossils given |
| MS-08 trades | **replaced** (RD-25) |
| MS-09 Master Ball | unchanged rule; source not in S200 → verify |
| MS-10/11/12/17 Giratina, Turnback, Dialga/Palkia, Heatran | **changed**: respawn needs another Elite Four win (RD-23) |
| MS-13/14/15/16 lake trio, Cresselia, birds | **changed**: static, repeatable until caught (RD-22, RD-23) |
| MS-18 Rotom | **changed**: repeatable any time (RD-21) |
| MS-19 Spiritomb | **changed**: Odd Keystone sources in single player (RD-21) |
| MS-20 Drifloon Fridays | **verify**: S200 is silent about the Valley Windworks Friday event; Drifloon is wild elsewhere (`dex-methods.md`), so not a Pokédex missable |
| MS-22 event legendaries | **removed** (RD-23, RD-24) |
| MS-23 Lake Valor HP Up, MS-24 Turnback item, MS-26 Galactic items | item tables reshuffled (IC); per-area check during phase research |
| MS-25 Exp. Share | **changed**: Route 203 (RD-11) |
| MS-27 Pokétch apps | **removed** (all apps at the start) |
| MS-28 event-only items | **changed**: Secret Key, Member Card, Oak's Letter, Azure Flute, Gracidea obtainable (IC:312-352) |
| **New** | Gengar and Gabite statics one-time (RD-21); Manaphy Egg offered once (SE:513-519); Lugia/Ho-Oh need the birds/beasts in the **active party**; Arceus needs the full Pokédex; Type Masters need one Pokémon of their type |

## Endgame, rates and post-game (base `endgame.md`, `rates.md`)

- **RD-40 Frontier endgame** (EG-02 to EG-08): rules unchanged (RD-18 note). The team choice changes: RP's buffed species, Fairy typings and new moves widen the shortlist (EG-04 must be redone with RP data in Stage 4). Frontier opponents use RP species data (verify RD-90).
- **RD-41 Rates.** RT-01 levelling: higher level curve; training NPC (RD-11) is the fast, intended EXP grind, up to Lv 85 Blissey teams post-Stark Mountain. RT-05 Elite Four rematch still works (Lv 83-89 teams). RT-11 EVs: the training NPC's High option gives 3 EVs per Pokémon per stat, from a Lv 10 team (planning budget in Stage 3). RT-13 to RT-15 breeding: eggs hatch at once (egg cycles 0), Ditto source per `dex-methods.md`. RT-18 shards: **removed**. RT-22, RT-24, RT-25 calendar grinds: **removed**. RT-26 soft resets: unchanged; all event Pokémon can be shiny (SE:9).
- **RD-42 Optional level-100 grind** (owner wants one, as in vanilla): training NPC Lv 85 tier + Lucky Egg + Exp. Share; Elite Four round 2 as the alternative. Rates measured in Stage 3/4 planning budgets.

## Device (base `device-compat.md`)

- **RD-80** Same runtime as vanilla (PD-01 to PD-20: RetroArch + DeSmuME core, left/right layout, L3 menu, R3 reset, lockdown, `.dsv` saves). RP-specific: keep "Enable Advanced Bus-Level Timing" on for the Underground (RD SY-17 row); the RP ROM gets its own `.dsv` (never reuse the vanilla save); if the SpeedUpPatch is chosen, check full speed in battles at 60 FPS on the Deck (adds to PD-20's on-device list). RP's sprites and Gen 6 icons need nothing extra.

## Checked against files (RD-90)

Done 2026-12-13 on the patched ROM (S202). Tools in `source-notes/tools/` (`vcdiff.cjs`, `romdiff.cjs`, `marts.cjs`, `personal.cjs`, `typechart.cjs`), results in `source-notes/notes/RP-romdiff.json` and `RP-marts.json`.

- **File diff.** Of 464 files (file system, arm9, arm7, overlays), 429 are byte-identical to vanilla, 34 changed, 1 removed (an unused duplicate personal archive). Changed: species data, evolutions, learnsets, moves, items, encounters, Pokédex locations, trade data, trainers and parties, scripts, map events, text, some graphics, arm9 and overlays 11, 16, 21, 73 (small call-site edits). **Byte-identical**, so unchanged: contest data and graphics, Battle Tower/Frontier opponent sets, trainers and scripts, every Underground file, all other overlays (field, Safari, Poffin, Pokétch, bag, PC and so on).
- **Species spot-check** (`personal.cjs`): Flygon 90/110/85/100/130/85 Bug/Dragon Compound Eyes/Levitate; Butterfree 450 BST Tinted Lens/Compound Eyes; Weavile Technician; Charizard Fire/Dragon; Milotic Water/Fairy; Azelf Psychic/Fairy: all match S200. Totals vs vanilla: 146 species with any stat change (S200 lists only the custom ones; the rest are Ultra Sun/Moon updates), 49 with a type change, 243 with an ability change. Trade evolutions now have a Lv 36 or use-item method added next to the old trade method; Eevee has all seven stone methods.
- **Marts and prices** (`marts.cjs`): see the SY-19 row.
- **Type chart**: see SY-01.
- **S200 mirror check.** The GitHub copy of the documentation matches the zip's own files except for formatting, a few typo fixes and one extra line (Giratina always holds a Griseous Orb, PC:18); the zip copy is kept in `source-notes/docs-official/`.
- **Still open, moved to phase research** (script archive changed, so file identity can't settle them): the starter-variant rule (RD-32), whether Cyrus's Dialga/Palkia fight is a double, the Contest Pass check, the villa and Ribbon Society sales, the Master Ball source, the Friday Drifloon event, and the order of the new story events. Each is settled from the scripts or in play in the phase that holds it, or flagged `verify` with what was tried.
