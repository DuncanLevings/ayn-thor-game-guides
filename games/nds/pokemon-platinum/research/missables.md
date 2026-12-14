# Missables — Pokémon Platinum (DS, US)

Stage 2, 2026-12-13. Own words. Evidence: `[S002 Part N]` Bulbapedia walkthrough, `[S003 §code]` Drayano guide, `[S001 path:line]` the decompilation (paths under `res/field/maps/<map>/` unless shown; `src/...` for code). Where S001 settles a fact it wins over the walkthroughs. No new web sources were needed this batch (S090–S099 unused).

**Status key:** **Permanent** = lost for good once the deadline passes. **Resettable** = a miss is undone by entering the Hall of Fame again (see "Hall of Fame reset rules"). **Soft** = no deadline, listed because the player makes a one-time choice or the item needs a free slot, bag room or a time window. Mod and version notes are out of scope here (vanilla).

## Hall of Fame reset rules (settled gap 1)

Every Hall of Fame entry (first win and every later Champion win; the Champion can be fought again once `FLAG_GAME_COMPLETED` is set) runs one routine that re-arms legendaries you did not catch [S001 pokemon_league_hall_of_fame/scripts.s:123-137]. Captured ones never return.

| Pokémon | After a non-capture (KO or fled), does it return after the next Hall of Fame? | Condition and where |
|---|---|---|
| Uxie, Azelf | Yes | Not caught. Back in their caves (Lake Acuity, Lake Valor) [S001 :130-131] |
| Giratina | Yes, in Turnback Cave (Altered form, Lv 47) | Not caught earlier, in either place [S001 :132] |
| Dialga, Palkia | Yes | Not caught. Spear Pillar rift state resets to untouched [S001 :126-127]. Also needs the orbs and the Celestic elder talk (MS-12) |
| Heatran | Yes | Not caught, and you have talked to Buck at the Battleground [S001 :128, :158-163; battleground/scripts.s:118] |
| Regigigas | Yes in the temple, but unreachable | Needs National Dex on; entry still needs the three Regis (event-only, MS-22) [S001 :129] |
| Mesprit, Cresselia | Yes, only if it was **knocked out** | A roamer that merely fled or was left alone keeps roaming. KO sets the "defeated" state; the Hall of Fame turns it back to ready and unhides it in its cavern or on Fullmoon Island [S001 :133-134; src/overlay006/roamer_after_battle.c:42-48] |
| Articuno, Zapdos, Moltres | Yes, only if KO'd | Each KO'd bird resets; talk to Oak in Eterna again to re-release it [S001 :135-137; eterna_city_south_house/scripts.s:52-75] |
| Darkrai, Shaymin, Arceus, Regirock, Regice, Registeel | Not touched by this routine | Event items (MS-22) |
| Rotom, Drifloon, Spiritomb | Not needed | Own daily or counter logic (MS-18 to MS-20) |

Practical rules for the route:
- A reset costs a full Elite Four run. **After Charon is arrested at Stark Mountain the League uses its rematch teams** (Aaron Lv 65-69 instead of 49-53; Cynthia Lv 74-78 instead of 58-62) for every later run [S001 pokemon_league_aaron_room/scripts.s:26-38, pokemon_league_champion_room/scripts.s:22-23; decomp-digest bosses.md]. Do the resets for Giratina, Uxie, Azelf, Dialga and Palkia before Stark Mountain; Heatran can only come after.
- Prefer soft reset before the fight over a failed fight (owner rule, `intake.md`); the Hall of Fame route is the safety net, not the plan.
- Losing a legendary battle (blackout) is retried on the spot for Heatran (`VAR_STARK_MOUNTAIN_ROOM_3_STATE` back to 1) [S001 stark_mountain_room_3/scripts.s:85-88] and for Dialga/Palkia (state only advances on a non-loss) [S001 spear_pillar_dialga/scripts.s:44-46]. Uxie and Azelf after a blackout: gone until the next Hall of Fame, the same as a knock-out (MS-13).

## Choices and gifts

### MS-01 Starter — Permanent
- What: Turtwig, Chimchar or Piplup from Rowan's briefcase, Lv 5. Only one line is ever available in-game; the other two lines are excluded in `coverage.json` (group E in `coverage-research.md`). The rival takes the one with the type advantage over yours [S002 Part 1; S003 §MW001].
- Where / deadline: Route 201, the moment you pick. Save first; soft reset gives different natures and IVs (reset combo L+R+Start+Select, `state.md`) [S001 route_201/scripts.s:286].
- If missed: no recovery; trading is out of scope.

### MS-02 Player name, rival name, gender — Permanent
- What: chosen at the start; none can be changed later [S002 Part 1; S003 §MW001]. Rival default Barry.
- Deadline: new game.

### MS-03 Eevee — Soft
- What: Lv 20 Eevee from Bebe, one only (`FLAG_RECEIVED_HEARTHOME_CITY_NORTHWEST_HOUSE_EEVEE`) [S001 hearthome_city_northwest_house/scripts.s:38-39].
- Where: Hearthome City, house NW of the Pokémon Center. Needs a free party slot or she waits.
- Deadline: none. Save first and soft reset for gender and nature. A second Eevee only via Trophy Garden (post-game, daily) [S002 Part 6; S003 §MW030, §WE024].

### MS-04 Porygon — Soft
- What: Lv 25 Porygon, one only [S001 veilstone_city_northeast_house/scripts.s:39-40]. House north of the Veilstone Pokémon Center; needs a free slot.
- Deadline: none. A second Porygon source is not documented; Porygon2/Porygon-Z need Up-Grade/Dubious Disc, which are plentiful.

### MS-05 Togepi egg — Soft
- What: Cynthia hands over a Togepi egg after the Eterna Galactic Building (`VAR_ETERNA_CITY_STATE` 4 to 5) [S001 eterna_city/scripts.s:1066-1090]. Needs a free slot (party under six); refusing or a full party leaves state 4, and Cynthia stays outside the Bike Shop to try again [S001 eterna_city/scripts.s:1131-1137; S002 Part 5; S003 §MW023].
- Deadline: none found. If missed: Togepi/Togetic/Togekiss also come via Poké Radar (post-game, `coverage-research.md`), but the egg is the intended source.

### MS-06 Riolu egg — Soft
- What: Riley gives it at the end of Iron Island's B2F left room [S001 iron_island_b2f_left_room/scripts.s:245]. With a full party Riley waits and you can talk again [S001 :394, :434]. Take five Pokémon in. [S002 Part 13; S003 §MW053]
- Deadline: none found. Riley is hidden once the egg is taken.

### MS-07 Fossil choice and revival — Soft
- What: the Oreburgh Mining Museum researcher revives one fossil at a time into a Lv 20 Pokémon, any of the six fossils or Old Amber you bring; revival state is stored in `VAR_REVIVED_POKEMON_SPECIES` [S001 mining_museum/scripts.s:28-60, :228]. Species table [S001 src/scrcmd_fossil.c:18-24].
- Supply is recurring (Underground mining), so no fossil is permanently missed. **Before the National Dex only Skull Fossil (odd Trainer ID) or Armor Fossil (even ID) can be mined; all other fossils appear only with the National Dex on** [S001 src/underground/mining.c:627-648 weights]. S002 Part 4 states the parity rule too.
- Deadline: none. A fossil you want for 100% (Omanyte, Kabuto, Aerodactyl, Lileep, Anorith, Cranidos, Shieldon) must be mined and revived once each; mining is solo.

### MS-08 NPC trades — Soft (one-time each)
- What: four fixed trades; the Pokémon you give is lost, the received one has fixed IVs and a fixed personality [S001 res/npc_trades/*.json]:
  - Abra (Kazza, holds Oran Berry) for a Machop: Oreburgh City house N of the Mart [S001 oreburgh_city_north_house_1f/scripts.s]
  - Chatot (Charap, holds Leppa Berry) for a Buizel: Eterna Condominiums 1F [S001 eterna_city_condominiums_1f/scripts.s]
  - Haunter (Gaspar, holds Everstone) for a Medicham: Snowpoint City W house [S001 snowpoint_city_west_house/scripts.s]
  - Magikarp (Foppa, German OT, holds Lum Berry) for a Finneon: Route 226 house (Meister) [S001 route_226_house/scripts.s]
- Deadline: none. [S002 Parts 2, 4, 15, 24; S003 §MW008]

### MS-09 Master Ball — Permanent if the pocket is full
- What: Cyrus gives one Master Ball after the Galactic HQ fight, **only if the Poké Ball pocket can hold it, with no retry** [S001 galactic_hq_4f/scripts.s:36-46, :60-62].
- Deadline: that moment. Have room before the fight. A Master Ball is also the top Jubilife TV lottery prize (all five digits of a Pokémon's ID number match, practically never) [S001 jubilife_tv_1f/scripts.s:116-146]. [S002 Part 15; S003 §MW065]

## Legendaries and one-time Pokémon

### MS-10 Giratina — Resettable
- What: Lv 47 at the end of Distortion World; the battle is Origin form. Any non-capture (KO or flee) ends the scene and Giratina is gone from there [S001 distortion_world_giratina_room/scripts.s:61-90]. Only a loss (blackout) lets you retry.
- Where it returns: Turnback Cave Giratina room (Altered, Lv 47) once Cynthia has left Sendoff Spring (MS-11) and the Hall of Fame has re-armed it [S001 turnback_cave_giratina_room/scripts.s:27-45; pokemon_league_hall_of_fame/scripts.s:180-182].
- If caught in either place: it never returns; the Turnback item (MS-24) and the Griseous Orb room open [S001 distortion_world_giratina_room/scripts.s:98-101; src/overlay009 `GriseousOrbItem`]. [S002 Part 17, 22; S003 §MW068, §WE036]

### MS-11 Turnback Cave access — Event-gated (not missable)
- Cynthia stands on the cave entrance tile at Sendoff Spring and is hidden by the Hall of Fame [S001 sendoff_spring/events.json (object 31,17; warp 31,16); pokemon_league_hall_of_fame/scripts.s:143]. S003 says the National Dex is needed; the script data shows only the Hall of Fame removes her. Treat as: after the first Hall of Fame.

### MS-12 Dialga and Palkia — Resettable
- What: Lv 70 each, Spear Pillar rifts. Conditions all in data: game completed, talk to the Celestic Town elder (he sets `FLAG_UNLOCKED_DIALGA_PALKIA_SPEAR_PILLAR` after the game is completed), then hold the Adamant Orb (Dialga) or Lustrous Orb (Palkia) in the bag or on a Pokémon; **no National Dex needed** (this corrects `coverage-research.md` §5) [S001 celestic_town_north_house/scripts.s:40-49; mt_coronet_6f/scripts.s:30-52; spear_pillar_dialga/scripts.s:34-47].
- Dialga's rift must be resolved (caught or state 1) before Palkia's warp appears; leave and re-enter the pillar. Any non-capture, non-loss result sets state 1 and the rift goes dead until the Hall of Fame [S001 mt_coronet_6f/scripts.s:36-46].
- Orbs are on Mt. Coronet 4F, reached by Waterfall [S001 mt_coronet_4f_rooms_1_and_2/events.json:187-206; S002 Part 19, 22; S003 §WE030].

### MS-13 Uxie and Azelf — Resettable
- What: Lv 50 statics in Lake Acuity and Lake Valor caverns. They exist only after Giratina (the Sandgem lab scene arms them) [S001 sandgem_town_pokemon_research_lab/scripts.s:111-115; acuity_cavern/scripts.s:20-45; valor_cavern/scripts.s:34-60].
- Non-capture: "disappeared" message; hidden until the Hall of Fame. Never caught: soft reset before the fight (statics keep the same personality per reset). Both are required for the National Dex "seen" count either way [S003 §069].
- Blackout: same as a knock-out. The script sets the map-local remove flag before the battle; the map reloads on return from battle while it is still set, so OnLoad sets the hide flag whatever the result (the knock-out path has no removal of its own, which shows OnLoad runs on battle return). The Hall of Fame clears the hide flag if not caught [S001 acuity_cavern/scripts.s:15-45, pokemon_league_hall_of_fame/scripts.s:131-177]. [S002 Part 18; S003 §MW055, §069]

### MS-14 Mesprit — Resettable (only if KO'd)
- What: Lv 50. Talk to it in Verity Cavern once; it flees and becomes a roamer (`ActivateRoamingPokemon`) [S001 verity_cavern/scripts.s:44]. Roamers also leave the map after any encounter and 30% of the time otherwise [S001 src/overlay006/roamer_after_battle.c:51-61].
- Deadline: none while it roams. KO'd: back in its cavern after a Hall of Fame. Caught: done. Fleeing keeps the roamer alive with its current HP [S001 roamer_after_battle.c:49-50]. Marking Map tracks it. [S002 Part 14, 18; S003 §069]

### MS-15 Cresselia — Resettable (only if KO'd)
- What: Lv 50, Fullmoon Island clearing; it flees and roams; the Lunar Wing is left behind [S001 fullmoon_island_forest/scripts.s:12-33]. Same KO and reset rules as Mesprit. Needs the Canalave sailor's son event [S002 Part 22; S003 §WE028].

### MS-16 Roaming birds — Resettable (only if KO'd)
- What: Articuno, Zapdos, Moltres Lv 60; Oak (house in Eterna City, south) releases all three at once and activates them (IVs and nature set then) [S001 eterna_city_south_house/scripts.s:45-47; S003 §WE027]. Save before talking for a reroll.
- KO'd bird: Hall of Fame resets it, talk to Oak again to re-release [S001 eterna_city_south_house/scripts.s:52-75]. Oak's visit needs the National Dex (post-game) [S002 Part 22].

### MS-17 Heatran — Resettable
- What: Lv 50, Stark Mountain back room. Appears only after Charon's arrest **and** after you talked to Buck in the Survival Area (`FLAG_TALKED_TO_BATTLEGROUND_BUCK`) [S001 stark_mountain_room_3/scripts.s:29, :78-100; battleground/scripts.s:118; S002 Part 25; S003 §WE010].
- Non-capture: gone until the next Hall of Fame (rematch League teams then, see rules above).

### MS-18 Rotom (Old Chateau) — Soft (daily)
- What: Lv 20, thump the TV in the second-floor back room between 20:00 and 03:59 (night and late night). One attempt per day (`FLAG_DAILY_BATTLED_...`, cleared by the date change); a flee or KO just means tomorrow; stops after a catch (`FLAG_CAUGHT_OLD_CHATEAU_ROTOM`) [S001 old_chateau_back_middle_west_room/scripts.s:12-35; src/script_manager.c:451; src/rtc.c:153-178]. Available right after the Eterna Galactic Building [S002 Part 5; S003 §MW022, §S004]. Appliance forms need the Secret Key event (excluded, MS-22).
- Deadline: none.

### MS-19 Spiritomb (Hallowed Tower) — Soft, but blocked without other players
- What: Lv 25 wild battle at Route 209 after using an Odd Keystone (consumed) and a Spiritomb counter of 32 [S001 route_209/scripts.s:44-82]. The counter is raised **only by talking to a different human player in the Underground** (once per player per session) [S001 src/underground/player.c:229-237; src/system_vars.c:274-279; no other writer]. After the battle the tower resets to zero and needs a new keystone; a KO or flee therefore just repeats the 32.
- Odd Keystone sources: Route 208 Black Belt (once), a hidden one in Twinleaf Town's pond tree (needs Surf), Underground mining (repeatable) [S001 route_208/scripts.s:32-37; include/data/field/hidden_items.h:223; src/underground/mining.c:611].
- Consequence: on a single DS/emulator Spiritomb is unreachable unless local wireless works (to-confirm.md, MS-19). The dex entry can still be "seen" (Cynthia's team). [S002 Part 6; S003 §MW032]

### MS-20 Drifloon (Valley Windworks) — Soft (Fridays)
- What: Lv 15, outside the Windworks building, only on Fridays after you finished the building (`VAR_VALLEY_WINDWORKS_STATE` ≥ 2). One try per day; any non-loss result uses that day's flag, so it comes back next Friday (`FLAG_DAILY_WON_AGAINST_...`) [S001 valley_windworks_outside/scripts.s:19-34, :137-153; S002 Part 4; S003 §MW016].
- Deadline: none. Plan around the weekday; changing the clock is a route choice, not assumed.

### MS-21 Spare static one-offs — Not missable
- Honey-tree Pokémon, Feebas tiles, Trophy Garden and Great Marsh rotations: recurring, no deadline (see Recurring below).

## Event-locked (excluded from 100%, listed so nobody plans on them)

### MS-22 Regigigas and the Regis, Darkrai, Shaymin, Arceus — Unobtainable here
- Regirock, Regice, Registeel need the 2008/2009 event Regigigas in the party (`CheckPartyHasFatefulEncounterRegigigas`) [S001 iceberg_ruins/scripts.s:31; S002 sub-page; S003 §WE039]. Without them Regigigas has no entry. Darkrai needs the Member Card, Shaymin Oak's Letter, Arceus the Azure Flute plus the distribution check [S001 newmoon_island_forest/scripts.s:15-17; flower_paradise/scripts.s:16-18; hall_of_origin/scripts.s:14]. Rotom's appliance forms need the Secret Key [S001 team_galactic_eterna_building_1f/scripts.s:93]. Matches `coverage-research.md` group D.

## Items

### MS-23 Lake Valor drained: hidden HP Up — Permanent
- What: one hidden HP Up, north-west corner of the drained Lake Valor [S001 lake_valor_drained/events.json:4 (`FLAG_OBTAINED_HIDDEN_LAKE_VALOR_DRAINED_HP_UP`)].
- Deadline: leaving Distortion World for Sendoff Spring; that scene sets `FLAG_GALACTIC_LEFT_LAKE_VALOR`, after which the cavern exit leads to the refilled lake [S001 sendoff_spring/scripts.s:46; valor_cavern/scripts.s:21-26]. Get it between the Canalave Library scene and Giratina.
- If missed: one HP Up lost; vitamins are also sold in the Veilstone Department Store and the Battle Frontier [S003 §S007]. [S002 Part 13; S003 §MW055]

### MS-24 Turnback Cave end item — Soft (repeatable)
- Settled gap 3. The item is shown after Giratina is caught and again each time you pass Sendoff Spring [S001 sendoff_spring/scripts.s:14-18; distortion_world_giratina_room/scripts.s:99-100].
- Reward by rooms visited: exactly 3 rooms = **Reaper Cloth**; 4 to 14 = Rare Bone; 15 and up = Stardust [S001 turnback_cave_giratina_room/scripts.s:63-80]. No item named Spirit Cloth exists in the item data (`res/items/data` has `reaper_cloth.json`; the S003 label is an error).
- Reaper Cloth is not missable: two other copies are on the Acuity Lakefront Rock Climb ledge and on Route 229 [S001 acuity_lakefront/events.json:49-53; route_229/events.json:118-122].

### MS-25 Exp. Share (Route 206 north gate) — Soft
- Needs **35** Pokémon seen (National Dex count), not 30 [S001 route_206_cycling_road_north_gate/scripts.s:88-93; S002 Part 5 agrees, S003 §MW025 was unsure]. Come back later if short; no deadline.

### MS-26 Galactic buildings' items — Not missable
- Eterna Galactic Building (X Speed, X Special, Revive, Blue Shard, Up-Grade) and Veilstone HQ/Warehouse items stay reachable: the warps carry no flag and no script closes them [S001 eterna_city/events.json warp 305,519; veilstone_city/events.json:555, :625-639]. Not proven against later cutscene doors; the digest lists them as plain items [decomp-digest maps.md]. Treat as soft; grab them in order anyway.

### MS-27 Pokétch apps from the Sunyshore scientist — Soft
- Calendar (Serious), Dot Artist (Naive), Roulette (Quirky); one app per matching nature in the party, each once [S002 Part 18; S003 §071, §WE031]. No deadline; needs a Pokémon of that nature.

### MS-28 Event-only items — Unobtainable
- Azure Flute, Secret Key, Member Card, Oak's Letter, Soul Dew, Cherish Ball, Stopwatch/Alarm Clock apps [S003 §S007]. Not in scope.

## Events that change after story points

- **Lake Valor** drained until Distortion World ends, then refilled (MS-23) [S001 valor_cavern/scripts.s:21-26].
- **League rematch teams** after Charon's arrest (see rules above) [S001 pokemon_league_champion_room/scripts.s:22-23].
- **Spear Pillar** is the Team Galactic scene until Distortion World is done; afterwards the Dialga/Palkia rifts (MS-12) [S001 mt_coronet_6f/scripts.s:8-21].
- **Mt. Coronet / Lakes / Stark Mountain** gates: Sunyshore opens after the Sandgem lab scene (`VAR_VALOR_LAKEFRONT_BLOCK_SUNYSHORE_STATE`) [S001 sandgem_town_pokemon_research_lab/scripts.s:111-115]; Battleground opens after Charon's arrest [S002 Part 25]. These are gates, not losses.
- **Cheryl, Mira, Riley, Marley, Buck** partner stretches (wild battles are doubles, partner heals you, wild catches only with one wild left); come back alone for catches [S002 Parts 4, 5, 13, 23, 25; S003 §MW018, §MW026].

## Recurring (not missable), with when

| What | When | Evidence |
|---|---|---|
| Rotom (MS-18) | night, once a day | above |
| Drifloon (MS-20) | Fridays | above |
| Pokémon Lottery (Master Ball chance) | once per day | [S002 Part 3] |
| Berry Master, flower shop, Pastoria, Amity Square gifts | daily | [S002 Parts 3, 6, 9] |
| Battleground and Top Trainer Café trainers; Barry | daily; Barry weekends only | [S002 Part 25; S003 §WE020] |
| Pokémon Center counter battles | by weekday | [S003 §WE021] |
| Daily swarm, Trophy Garden, Great Marsh rarities | daily | [S002 Parts 21-22; S003 §WE022, §WE024] |
| Feebas tiles (Mt. Coronet B1F) | reshuffle daily | [S002 Part 14; S003 §OI005] |
| Julia's ribbon | by weekday (none on the first visit) | [S002 Part 18] |
| Pokémon News Press request (Heart Scale in 24 h) | daily | [S002 Part 7] |
| Level House (Black Belt, Expert Belt, Focus Sash cycle) | daily | [S002 Part 12; S003 §WE034] |
| Joggers (morning only), policemen (night only) | time of day | [S003 §MW032, §MW045] |
| Honey trees | about 6 h after slathering | [S003 §WE017] |
| Mansion Blissey / Rare Candy steal | daily | [S003 §MW046] |
| Veilstone massage, Resort spa | daily | [S002 Parts 8, 26] |

## Settled gaps

**1. Do legendaries come back after the Hall of Fame?** Yes for every non-captured Uxie, Azelf, Giratina (in Turnback Cave), Dialga, Palkia and Heatran (if Buck was talked to), and for Mesprit, Cresselia and the three birds when they were knocked out (not when merely fled). Rules and evidence in the first table. [S001 pokemon_league_hall_of_fame/scripts.s:123-137, 158-205]. S002 Part 17 and S003 §WE036 agree on Giratina; neither mentions the rest.

**2. Levels.** Rotom Lv 20 [S001 old_chateau_back_middle_west_room/scripts.s:24]; Spiritomb Lv 25 [S001 route_209/scripts.s:78]; Drifloon Lv 15 [S001 valley_windworks_outside/scripts.s:146]. S003 §S004 says Drifloon 15; S002 Part 5 says Rotom 20.

**3. Turnback Cave.** Item: exactly 3 rooms visited = Reaper Cloth, 4-14 = Rare Bone, 15 or more = Stardust, so the "Spirit Cloth" wording is wrong and the S002 ranges (4-15, 16-30) are off by one at the boundary [S001 turnback_cave_giratina_room/scripts.s:63-80]. Reaching the Giratina room: each time you enter a room the game sets every door except the one you came through to the same next room: Giratina room once 3 pillar rooms have been seen; else back to the entrance once 30 rooms are visited; else a pillar room with 25% chance; else one of six plain rooms of the current set (set index = pillars seen) [S001 src/scrcmd.c:6085-6145 `ScrCmd_InitTurnbackCave`; res/field/maps/turnback_cave_pillar_room/scripts.s:12-17]. The three-pillar chain with nothing between is 1 in 64 (derived). Any door except the entry door works; the "rock pattern" hint in S002 does not affect which door leads on.

**Extra, settled while checking:**
- Dialga/Palkia do not need the National Dex (MS-12).
- Spiritomb needs 32 human Underground contacts (MS-19).
- Exp. Share threshold is 35 seen (MS-25).
- Fossil supply before the National Dex is limited to Skull or Armor by Trainer ID parity (MS-07).
