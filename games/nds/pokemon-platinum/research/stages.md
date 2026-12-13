# Stages — Pokémon Platinum (DS, US)

- Date: 2026-12-13 (Stage 2, batch 2)
- Sources: S002 (Bulbapedia walkthrough, Parts 1–26 plus the titans, E4-rematch and Battleground sub-pages), S003 (Drayano's GameFAQs guide v1.60, main walkthrough MW001–MW075 and aftermain WE000–WE043), S001 (pret/pokeplatinum decompilation: per-map digest, trainer data, map scripts). Private library paths are in `source-manifest.md`.
- Method: S002 and S003 cross-checked location by location. Every level, item placement and party below comes from S001 game data, which wins on numbers. Where the walkthroughs disagree with each other or with S001, a `Conflict:` line says which wins and why.
- Notation: `[S002 P4]` = S002 Part 4; `[S003 MW020]` / `[S003 WE010]` = S003 section codes; `[S001 map_folder]` = S001 map folder (digest or scripts). "Trainers Lv a–b (n)" = placed trainers on that map, lowest to highest party level, n trainers. "Land"/"Surf" = wild level ranges. Rival parties depend on the starter: the ace is always the rival's starter line (the one strong against yours); the other slots swap between Floatzel/Roserade/Rapidash lines accordingly.
- Double battles: listed only when S001 scripts start the fight with two opponents or a partner (`StartTagBattle` or a two-trainer `StartTrainerBattle`), or the trainer data has the double flag.

---

## Story

### ST-01 — Twinleaf Town, Route 201, Lake Verity (first visit)
- Maps: `twinleaf_town`, `route_201`, `verity_lakefront`, `lake_verity_low_water` (first visit)
- Do: name player and rival; Route 201 cutscene with Rowan; pick a starter (Turtwig, Chimchar or Piplup, Lv 5 [S001 route_201 `GivePokemon` Lv 5]); forced first rival battle; go home for Running Shoes; rival drags you to Lake Verity (Cyrus speech, no catching yet).
- Battles: rival Lv 5, single Pokémon (the starter strong against yours). Win or lose, story continues [S003 MW001].
- Wild: Route 201 land 2–3; Lake Verity land 2–4. No Poké Balls yet.
- Items: free Potion from the Mart worker on Route 201 [S002 P1, S003 MW003]; hidden TinyMushroom at Verity Lakefront [S001 verity_lakefront].
- Later: hidden Odd Keystone in Twinleaf pond (needs Surf) [S001 twinleaf_town hidden; S002 P11, S003 MW049]. Lake Verity grass TM38 Fire Blast once the lake is revisited with Surf [S001 lake_verity].
- Sources: [S002 P1] [S003 MW001, MW002] [S001 twinleaf_town, route_201, verity_lakefront]

### ST-02 — Sandgem Town (and the Route 219 stub)
- Maps: `sandgem_town`, `sandgem_town_pokemon_research_lab`, `route_219` (land strip south of town)
- Do: Rowan's lab gives the Pokédex; TM27 Return outside [S001 sandgem_town script gives a TM]. Return to Twinleaf: Mom gives the Journal, rival's mother gives the Parcel for Jubilife.
- Items: Antidote on Route 219's beach [S001 route_219 items]; the rest of Route 219 needs Surf (see ST-24).
- Sources: [S002 P1] [S003 MW003] [S001 sandgem_town, route_219]

### ST-03 — Route 202, Jubilife City, Trainers' School
- Maps: `route_202`, `jubilife_city`, `trainers_school`, `route_218_gate_to_jubilife_city`
- Do: counterpart (Dawn/Lucas) catching tutorial, 5 Poké Balls; Looker gives the Vs. Recorder; deliver the Parcel to the rival in the Trainers' School (Town Map); Pokétch campaign (three clowns, coupons, Pokétch).
- Trainers: Route 202 Lv 5 (3). Wild: Route 202 land 2–4 (Shinx first appears).
- Items: Route 202 Potion; Jubilife Potion, hidden Stardust; Trainers' School X Attack [S001]. Quick Claw from a Condominiums resident [S002 P2, S003 MW005]. Old Rod from the fisherman in the Route 218 gate [both].
- Conflict: S002 places the Quick Claw in the Condominiums; S003 in "the building above the market". Same NPC described differently; no S001 check needed for routing beyond "Condominiums".
- Sources: [S002 P2] [S003 MW004, MW005] [S001 route_202, jubilife_city, trainers_school]

### ST-04 — Route 203 and Oreburgh Gate
- Maps: `route_203`, `oreburgh_gate_1f`
- Battles: rival at the start of Route 203: Starly Lv 7 + starter Lv 9 [S001 rival_route_203_*]. Single.
- Trainers: Route 203 Lv 4–8 (5); Oreburgh Gate 1F Lv 7–9 (2). Wild: Route 203 land 4–7 (Abra here); Gate 1F land 5–8.
- Gifts/items: HM06 Rock Smash from a Hiker in the Gate (field use needs the Coal Badge) [both]. Route 203 Repel, Poké Ball, X Defend [S001].
- Later: Gate B1F needs Rock Smash (ST-06), Surf and Strength for its deeper items (see ST-27).
- Sources: [S002 P2] [S003 MW007] [S001 route_203, oreburgh_gate_1f, rival_route_203_*]

### ST-05 — Oreburgh City, Oreburgh Mine, Route 207 (south), Oreburgh Gym
- Maps: `oreburgh_city`, `oreburgh_mine_b1f`, `oreburgh_mine_b2f`, `route_207` (lower part), `oreburgh_city_gym`, `mining_museum`
- Do: find Roark in the Mine, then beat him in the Gym. Coal Badge = Rock Smash in the field.
- Gym: Roark — Geodude 12, Onix 12, Cranidos 14 (ace) [S001 leader_roark]. Gym trainers Lv 9–11 (2). Reward TM76 Stealth Rock.
- Trainers: Mine B2F Lv 6–9 (2). Wild: Mine B1F 4–8, B2F 5–9; Route 207 land 5–8 (Machop, Ponyta, Geodude).
- Trade: Abra (nicknamed, holds Oran Berry) for a Machop, girl in the north house [S001 npc_trades/kazza_abra; S002 P2, S003 MW008]. Machop is catchable on Route 207 or in the Mine.
- Gifts: Dusk Ball (northwest house 2F, free), Great Ball (east house 2F, youngster, free: no friendship check), Heal Ball (north house 2F collector: only needs a Geodude in the party), Super Potion from a worker [S001 oreburgh_city_northwest_house_2f/scripts.s:23; east_house_2f:21; north_house_2f:22; S002 P2, S003 MW008].
- Items: Dire Hit, Yellow Shard; hidden Pearl and Heart Scale on the slag heap [S001 oreburgh_city]; Mine Poké Ball (B1F), Escape Rope + Potion (B2F) [S001].
- Fossils: Mining Museum revives fossils at Lv 20 [S001 mining_museum `GivePokemon` Lv 20]; fossils come from the Underground (Explorer Kit, ST-09).
- Conflict: S003 says the Mine has 1F/B1F; S001 names the floors B1F/B2F. Naming only; S001 wins.
- Settled: the Heal Ball is real and S002 is right (Geodude in the party); the Great Ball needs nothing. S003's Pearl man is not in these scripts and is unconfirmed (low stakes).
- Sources: [S002 P2, P3] [S003 MW008–MW011] [S001 oreburgh_city, oreburgh_mine_b1f/b2f, oreburgh_city_gym, leader_roark]

### ST-06 — Oreburgh Gate B1F, Jubilife (Galactic), Route 204, Ravaged Path
- Maps: `oreburgh_gate_b1f`, `jubilife_city`, `route_204_south`, `ravaged_path`, `route_204_north`
- Do: return to Jubilife; Galactic grunts confront Rowan at the north exit → tag battle.
- Battles: DOUBLE (tag) with the counterpart (their starter Lv 13) vs grunts Stunky 11 + Glameow 11 [S001 jubilife_city `StartTagBattle`; galactic_grunt_jubilife_city_1/2]. Reward afterwards: Fashion Case [S002 P3]; S003 says the Fashion Case and a TV invitation [S003 MW013].
- Pokétch Company president: Memo Pad app at 1 badge (Marking Map at 3, Link Searcher at 5, Move Tester at 7) [S003 WE031]. S002 ties them to named badges (Coal, Relic, Fen, Icicle), which in Platinum's order are badges 1, 3, 5, 7 — consistent.
- Jubilife TV: lottery, Mystery Gift phrase, starter mask accessory [both].
- Trainers: Route 204 south Lv 7–8 (3); Route 204 north Lv 9–11 (4, 2 are doubles, the Twins). Wild: Route 204 S land 3–6, N land 8–11; Ravaged Path 3–6 (Zubat, Psyduck).
- Items: Gate B1F (Rock Smash): TM70 Flash, Big Pearl [S001 oreburgh_gate_b1f]; Route 204 S Parlyz Heal; Ravaged Path TM39 Rock Tomb, Potion; Route 204 N Awakening, TM09 Bullet Seed [S001].
- Later: Surf → Route 204 S Sea Incense, HP Up; Ravaged Path TM03 Water Pulse, Luck Incense [S001 route_204_south, ravaged_path; S002 P11, S003 MW049]. Cut → TM78 Captivate on Route 204 [S002 P5]; TM78 is an NPC gift, not a ball: the Ace Trainer on Route 204 north (x 191, z 676, east of the Cut tree at x 181) gives it for free, so Cut is needed to reach her [S001 route_204_north/scripts.s:15-24, events.json].
- Sources: [S002 P3] [S003 MW012–MW014] [S001 jubilife_city scripts, route_204_*, ravaged_path, oreburgh_gate_b1f]

### ST-07 — Floaroma Town, Floaroma Meadow, Valley Windworks
- Maps: `floaroma_town`, `floaroma_meadow`, `valley_windworks_outside`, `valley_windworks_building`, `route_205_south` (south bank)
- Do: beat two grunts robbing the Honey seller in Floaroma Meadow → Works Key and 10 Honey; open the Windworks, beat the door grunt and interior grunts, then Mars. After: Route 205 north opens, Looker hints at Eterna.
- Battles: Meadow grunts Stunky 13; Zubat 11 ×2. Windworks outside grunt Glameow 13; inside Zubat 13 and Glameow 11 + Stunky 11 [S001 galactic_grunt_floaroma_meadow_1/2, valley_windworks_1–3]. Commander Mars: Zubat 15, Purugly 17 (ace, Oran Berry) [S001 commander_mars_valley_windworks]. All single.
- Static: Drifloon Lv 15 at the Windworks on Fridays after Mars is beaten [S001 valley_windworks_outside `StartLegendaryBattle` Drifloon 15; S002 P4, S003 MW016]. One per Friday.
- Gifts: Sprayduck and a daily Berry (flower shop); TM88 Pluck from a girl (answer that you like Berries) [both]; Gracidea only with an event Shaymin (excluded) [S001 floaroma_town; S003 WE043].
- Wild: Windworks land 9–12 (Shinx, Buizel, Shellos, Pachirisu). Honey tree outside the Windworks [S003 MW016].
- Items: Windworks Potion [S001]. Meadow ground items need Surf/Fuego approach (ST-23).
- Later: Surf → TM24 Thunderbolt, Electirizer, hidden Max Elixir at the Windworks [S001 valley_windworks_outside; S002 P11, S003 MW049].
- Sources: [S002 P3, P4] [S003 MW015, MW016] [S001 floaroma_meadow, valley_windworks_*, commander_mars_valley_windworks]

### ST-08 — Route 205, Eterna Forest (with Cheryl)
- Maps: `route_205_south`, `eterna_forest`, `route_205_north`
- Do: Cheryl joins at the forest entrance: every battle is a double with her Chansey (Lv 20) as partner, full heal after each battle; catching only works with one wild left. She leaves at the north exit and gives a Soothe Bell.
- Trainers: Route 205 S Lv 10–15 (8); Eterna Forest Lv 11–17 (8, fought as doubles while Cheryl is with you); Route 205 N Lv 8–17 (3 Fishermen, only if spoken to). Wild: 205 S land 9–12; forest land 10–14 (only Buneary location; Gastly; Moss Rock for Leafeon); 205 N land 12–15. Surf on both route halves 20–40.
- Items: 205 S Heal Ball, X Sp. Def, Super Potion, Repel, hidden Stardust; forest Antidote, Parlyz Heal, Net Ball, Green Shard, Ether, Potion, hidden Insect Plate; 205 N Guard Spec., hidden Super Potion [S001]. Berries on both halves [both]. Rest house on 205 S heals [both].
- Conflict: S002 puts the Ether and Insect Plate in the Cut-only revisit list; S003 puts them with the Old Chateau trip. S001 places both in `eterna_forest` (the Insect Plate as a hidden item). Either way they are reachable after Cut; S001 wins on placement.
- Sources: [S002 P4] [S003 MW017–MW019] [S001 route_205_*, eterna_forest, cheryl_eterna_forest]

### ST-09 — Eterna City and Eterna Gym
- Maps: `eterna_city`, `eterna_city_gym`, `eterna_city_condominiums_1f`, `eterna_city_underground_man_house`, `eterna_city_herb_shop`, `cycle_shop`
- Do: rival leads you to the statue (Cyrus scene); Cynthia gives HM01 Cut. Beat Gardenia → Forest Badge (Cut in the field). Galactic Building is next.
- Gym: Gardenia — Turtwig 20, Cherrim 20, Roserade 22 (ace) [S001 leader_gardenia]. Gym trainers: three (Aroma Lady Jenna Budew 15–17, Lass Caroline Cherubi/Roselia 17, Aroma Lady Angela Roselia 19; a fourth, Beauty Lindsay, is not placed) [S001 eterna_city_gym scripts; trainers-not-on-maps]. Reward TM86 Grass Knot.
- Gym trainers (settled): three, as both walkthroughs say. The map holds only Lass Caroline, Aroma Lady Jenna and Aroma Lady Angela; Beauty Lindsay is a leftover trainer flag set on the Gardenia win and has no person in the gym [S001 eterna_city_gym/events.json; scripts.s:80]. Fix the line above: ignore Lindsay.
- Gifts: Explorer Kit (Underground; fossil type by Trainer ID) [S002 P4, S003 MW020]; Friendship Checker app (Pokémon Center woman); TM67 Recycle from the woman on Condominiums 2F, unconditional [S001 eterna_city_condominiums_2f/scripts.s:10]; Name Rater.
- Trade: Chatot (holds Leppa Berry) for a Buizel [S001 npc_trades/charap_chatot].
- Items: hidden Draco Plate (north of statue); Super Potion; TM46 Thief (behind the Galactic building, Cut) [S001 eterna_city]. Moon Stone hidden on the water edge (Surf) [S001 eterna_city hidden MOON_STONE; S002 P11, S003 MW024].
- Sources: [S002 P4] [S003 MW020, MW021] [S001 eterna_city, leader_gardenia]

### ST-10 — Team Galactic Eterna Building, Bicycle, Togepi Egg, Old Chateau
- Maps: `team_galactic_eterna_building_1f`–`4f`, `cycle_shop`, `eterna_forest_outside`, `old_chateau*`
- Do: clear the building (poster stairs are the right ones), beat Jupiter; the bike-shop owner is freed and gives the Bicycle. Cynthia gives a Togepi Egg (needs a free party slot) [S001 eterna_city `GiveEgg` Togepi].
- Battles: grunts Lv 16–20 [S001 galactic_grunt_team_galactic_eterna_building_*]; Commander Jupiter: Zubat 21, Skuntank 23 (ace, Sitrus) [S001]. Single.
- Items: 2F X Speed; 3F X Special; 4F Revive, Blue Shard, Up-Grade [S001].
- Old Chateau (optional, Cut path from Route 205 north/Eterna Forest): Rotom Lv 20 from the TV, at night [S001 old_chateau_back_middle_west_room `StartWildBattle` Rotom 20]. S002 says 8 PM–3:59 AM; S003 says after 8 PM. Wild Gastly 14–17 only. Items: Rare Candy, Big Pearl, hidden Honey (dining area); Old Gateau (side rooms); Dread Plate; TM90 Substitute [S001]. Outside: TM82 Sleep Talk, Silver Powder [S001 eterna_forest_outside].
- Conflict: S002 calls Rotom's appliance forms unavailable; S003 says the forms need the Secret Key event. Agree: forms are event-only (excluded).
- Sources: [S002 P5] [S003 MW022, MW023] [S001 team_galactic_eterna_building_*, old_chateau_*, commander_jupiter_team_galactic_eterna_building]

### ST-11 — Route 211 west (Eterna side) and the Mt. Coronet west entrance
- Maps: `route_211_west`, `mt_coronet_1f_north_room_1` (part reachable now)
- Do: optional side trip east of Eterna (S003 visits it now; S002 only later on the way to Snowpoint). Strength blocks the way further into the mountain.
- Trainers: Lv 14–18 (3). Wild: land 13–16; Coronet room 13–16.
- Items: TM12 Taunt (under the bridge, Rock Smash), hidden Great Ball [S001 route_211_west]; hidden Moon Stone (Surf) is mapped under `eterna_city` in S001. Coronet entrance: Ice Heal, hidden Energypowder and Stardust per S003 MW024; S001 lists in this room Rare Candy, TM69, Escape Rope, TM02, Ice Heal plus hidden Red Shard, Star Piece, Stardust, Energypowder, Nugget — most behind Strength or the post-game tunnel (ST-30, ST-44).
- Conflict: S002 P14 lists TM77 Psych Up on "Route 211"; S003 MW049 puts it on its "Route 211 West revisit" from Celestic. S001 has no TM77 ball on either 211 map (a gift from a person, both agree), so no conflict on substance; S003 names the Celestic side "Route 211 West", S001 calls that side `route_211_east`. This file uses S001 names.
- Sources: [S002 P14] [S003 MW024, MW049] [S001 route_211_west, mt_coronet_1f_north_room_1]

### ST-12 — Route 206 (Cycling Road) and Wayward Cave
- Maps: `route_206`, `route_206_cycling_road_north_gate`, `route_206_cycling_road_south_gate`, `wayward_cave_1f`, `wayward_cave_b1f`
- Do: ride the Cycling Road south (Bicycle required). Wayward Cave is optional.
- Gifts: Exp. Share in the north gate when the Pokédex shows 35+ seen [S001 route_206_cycling_road_north_gate script checks seen count < 35]; Flag accessory in the south gate [S002 P5, S003 MW025].
- Conflict: S002 says 35 seen; S003 says "around 30" and is unsure. S001 wins: 35.
- Wayward Cave main (entrance off Route 206, needs Flash optional and Rock Smash): Mira joins near the NE corner (her Kadabra Lv 26) — doubles, full heal after battles, no reward [S001 mira_wayward_cave; both]. Trainers Lv 17–22 (10). Items: TM32 Double Team, Revive, Escape Rope, hidden Yellow/Green/Blue/Red Shards, Great Ball, Super Potion [S001 wayward_cave_1f].
- Wayward Cave hidden entrance (under the Cycling Road, no Strength): only wild Gible (17–20); items TM26 Earthquake, Grip Claw, Max Ether, Rare Candy, hidden Stardust and Dusk Stone [S001 wayward_cave_b1f]. Bike ramps needed.
- TM26 location (settled): the ball is on the `wayward_cave_1f` map at x 56, z 55, one tile from the stairs (x 55, z 54) that lead up from the B1F hidden section. So it is the first thing you see after climbing back out of B1F, which matches the walkthroughs' "end of the hidden part" [S001 wayward_cave_1f/events.json LOCALID_ITEM_TM26 and warp WARP_WAYWARD_CAVE_B1F_2; wayward_cave_b1f warp 1F_1].
- Route 206: trainers Lv 17–21 (9). Wild land 16–19 (Gligar, Ponyta, Machop, Geodude). Items: Poison Barb, PP Up (Cut), Burn Heal, Super Repel; hidden Ether, TinyMushroom [S001 route_206].
- Sources: [S002 P5] [S003 MW025, MW026] [S001 route_206*, wayward_cave_*]

### ST-13 — Route 207, Mt. Coronet south (pass-through), Route 208
- Maps: `route_207`, `mt_coronet_1f_south`, `route_208`, `route_208` Berry Master house
- Do: counterpart gives the Vs. Seeker and Dowsing Machine app near the Coronet entrance; walk through Coronet 1F (Cyrus scene) to Route 208.
- Trainers: Route 207 Lv 17–22 (6). Route 208 ordinary trainers Lv 18–23; Fisherman Cody (Barboach/Gyarados 33, needs Surf) and Hiker Alexander (Graveler 38, Probopass 40, needs Rock Climb) are out of reach until later [S001 route_208].
- Conflict: S003 gives the two late Route 208 trainers as Lv 31 and 35. S001 wins: 33 and 38–40.
- Wild: Route 207 land 5–8; Coronet 1F south 17–20; Route 208 land 17–20 (Ralts).
- Gifts: Odd Keystone from the Black Belt in the bushes (S002) / "fighter in the bushes" (S003); Berry Searcher app; daily Berry from the Berry Master; Mulch sold by his wife [both].
- Items: Route 207 Poké Ball, Super Potion, Revive; hidden Rare Candy, Great Ball, Poké Ball, Revive [S001]. Route 207 Iron and Timer Ball sit on the ledge reached from Coronet 2F (Surf, Strength, Rock Climb; ST-35) [S002 P16]. Coronet 1F south: Protein and Dawn Stone (Surf), hidden Stardust, Energypowder, Revive. Route 208: Great Ball, Ether (Rock Smash), Carbos (Waterfall, ST-39), hidden TinyMushroom, Star Piece (Rock Climb) [S001].
- Sources: [S002 P5, P6] [S003 MW027–MW029] [S001 route_207, mt_coronet_1f_south, route_208]

### ST-14 — Hearthome City, Amity Square, Contest Hall, Hearthome Gym
- Maps: `hearthome_city`, `hearthome_city_northwest_house` (Bebe), `amity_square`, `contest_hall_lobby`, `hearthome_city_gym_*` (Platinum gym; the `dp_gym` folders are unused leftovers)
- Do: Fantina is at the Contest Hall, then goes to the Gym. Beat her → Relic Badge (Defog in the field; HM05 comes in ST-16).
- Gym: Fantina — Duskull 24, Haunter 24, Mismagius 26 (ace, Sitrus) [S001 leader_fantina]. Gym trainers Lv 20–24 (6). Reward TM65 Shadow Claw.
- Conflict: S003 MW031 describes her team as "Drifblim/Duskull/Mismagius-style". S001 wins: no Drifblim; Haunter instead (S002 lists Duskull, Haunter, Mismagius correctly).
- Gifts: Eevee Lv 20 from Bebe, any time, needs a free slot [S001 `GivePokemon` Eevee 20]; Poffin Case (Fan Club chairman); Glitter Powder and Tuxedo/Dress at the Contest Hall; Shell Bell from the Ace Trainer on the 2F of the southeast Hearthome house, free and unconditional [S001 hearthome_city_southeast_house_2f/scripts.s:14].
- Amity Square (lead must be an allowed "cute" Pokémon; your first-stage starter line qualifies): TM45 Attract, TM43 Secret Power, Spooky Plate, Amulet Coin [S001 amity_square]; daily accessory/Berry from the walker [both].
- Items: hidden Big Mushroom [S001 hearthome_city].
- Sources: [S002 P6] [S003 MW030, MW031] [S001 hearthome_city*, amity_square, leader_fantina]

### ST-15 — Route 209 (rival), Hallowed Tower, Lost Tower
- Maps: `route_209_gate_to_hearthome_city`, `route_209`, `route_209_lost_tower_1f`–`5f`
- Battles: rival in the Hearthome gate — Staravia 25, two of Roselia/Buizel/Ponyta 23, starter 27 (ace) [S001 rival_route_209_*]. Single.
- Conflict: S003 lists five rival Pokémon (Staravia, Roselia, Buizel, Ponyta + starter). S001 wins: four; only the two types not covered by his starter appear.
- Trainers: Route 209 Lv 20–23 (10, 4 are doubles: Twins and a Young Couple). Joggers only in the morning [S003]. Wild land 17–20 (Chansey, Ralts).
- Gifts: Good Rod from the fisherman by the Hearthome entrance [both].
- Static: Spiritomb Lv 25 at the Hallowed Tower after placing the Odd Keystone and talking to 32 people in the Underground [S001 route_209 `StartWildBattle` Spiritomb 25; both on the conditions]. Odd Keystone sources: Route 208 Black Belt, hidden in Twinleaf pond, Underground [S002 P6].
- Items: Great Ball, Hyper Potion, Calcium, Ether, TM47 Steel Wing (Cut), TM19 Giga Drain (Surf); hidden Stardust, Great Ball, Revive, Super Repel [S001 route_209].
- Lost Tower (optional): trainers 2F Lv 19–21, 3F Lv 19–23, 4F Lv 23 (4 double); wild Gastly/Zubat/Golbat 17–22. Items 2F Oval Stone, hidden Honey; 3F Revive; 4F TM27 Return (second copy), hidden Great Ball [S001]. 5F ladies give Cleanse Tag and Spell Tag; upper floors need Defog (ST-16) [S002 P7, S003 MW033].
- Fog (settled): floors 3F, 4F and 5F have fog weather (1F and 2F do not). Only the two 5F ladies are gated: they give nothing until Defog has been used while standing on the 5F map itself (a flag set only there), so Defog used on 3F or 4F does not count. Fog on 3F–4F is only a visibility penalty [S001 route_209_lost_tower_*/header.json weather; res/field/scripts/field_moves.s:371; route_209_lost_tower_5f/scripts.s:13,42].
- Sources: [S002 P6, P7] [S003 MW031–MW033] [S001 route_209*, rival_route_209_*]

### ST-16 — Solaceon Town and Solaceon Ruins
- Maps: `solaceon_town`, `solaceon_town_pokemon_news_press`, Day Care house, `solaceon_ruins_*`
- Do: Solaceon Ruins hold HM05 Defog in the deepest room. Seeing at least one wild Unown here is required for the Sinnoh Dex [both].
- Gifts: Pokémon History app (Ruin Maniac), Seal Case (east house), Day-Care Checker app (after first deposit) [both]. Pokémon News Press daily request [S002 P7].
- Wild: Unown Lv 20–30 throughout the Ruins (28 forms: 26 letters in rooms, ! and ? via Maniac Tunnel completion) [S001 solaceon_ruins_*; S002 P7, P9].
- Items: town PP Up (ledge), Rare Candy, hidden Big Mushroom [S001 solaceon_town]; Ruins final room HM05 Defog, Mind Plate, Odd Incense, Nugget [S001 solaceon_ruins_room_7]; hidden Fire Stone, Water Stone, Thunderstone in dead ends [S001]. Green Shard from a man when shown HM05 [S002 P7].
- Trainers: one in Ruins room 3, Lv 19–23 [S001].
- Sources: [S002 P7] [S003 MW034] [S001 solaceon_*]

### ST-17 — Route 210 south (Café Cabin) and Route 215
- Maps: `route_210_south`, `cafe`, `route_215`
- Do: Psyduck block Route 210 north (cleared in ST-22); go east to Route 215 (constant rain).
- Trainers: 210 S Lv 23–33 (11, 4 doubles); Café Lv 25 (3); 215 Lv 21–26 (8). Wild: 210 S land 18–21 (Scyther, Chansey); 215 land 19–22 (Abra/Kadabra, Lickitung, Scyther).
- Gifts: TM51 Roost (girl on the hill, 210 S); TM66 Payback (Black Belt on 215) [both]. Moomoo Milk sold at the Café.
- Items: 210 S Max Repel, Super Repel, Nest Ball, Hyper Potion, hidden Full Heal, Ultra Ball ×2, Rare Candy, Hyper Potion [S001]. 215: Hyper Potion, Full Heal, Max Ether, TM34 Shock Wave (Cut), Fist Plate, HP Up; hidden Revive, Ultra Ball, Iron [S001].
- Sources: [S002 P7, P8] [S003 MW035, MW036] [S001 route_210_south, cafe, route_215]

### ST-18 — Veilstone City, Veilstone Gym, Galactic Warehouse (HM02 Fly)
- Maps: `veilstone_city`, `veilstone_city_gym`, `veilstone_store_*`, `veilstone_city_northeast_house`, `game_corner`, `veilstone_city_galactic_warehouse`
- Gym: Maylene — Meditite 28, Machoke 29, Lucario 32 (ace, no held item) [S001 leader_maylene]. Gym trainers Lv 23–28 (4). Reward TM60 Drain Punch; Cobble Badge = Fly in the field.
- After the Gym: counterpart's Pokédex stolen → DOUBLE (tag) with counterpart (Clefairy 25, Kadabra 25, their starter 27) vs grunts Zubat 24 + Stunky 26 and Zubat 24 + Croagunk 26 [S001 veilstone_city `StartTagBattle`; galactic_grunt_veilstone_city_1/2; dawn/lucas_veilstone_city_*]. HM02 Fly inside the Warehouse [S001 veilstone_city_galactic_warehouse].
- Gifts: Porygon Lv 25 (house by the Center, free slot) [S001 `GivePokemon` Porygon 25]; Coin Case (clown quiz); TM63 Embargo; Counter app (store 2F); Sticky Barb (store 5F, S002 only) [both].
- Items: Full Incense (Rock Climb), Rare Candy, Star Piece; hidden Calcium, PP Up, Star Piece; Warehouse Dusk Stone [S001].
- Sources: [S002 P8] [S003 MW037, MW038] [S001 veilstone_*, leader_maylene]

### ST-19 — Route 214, Maniac Tunnel, Valor Lakefront, Route 213
- Maps: `route_214`, `ruin_maniac_cave_short` / `ruin_maniac_cave_long` / `maniac_tunnel`, `valor_lakefront`, `restaurant`, `grand_lake_route_213_*`, `route_213`
- Do: pass through toward Pastoria. Lake Valor itself is closed until ST-28.
- Trainers: 214 Lv 21–30 (9); 213 Lv 25–35 (9). Seven Stars Restaurant: daily DOUBLE battles against fixed pairs [S001 restaurant two-trainer battles]. Wild: 214 land 21–24 (Rhyhorn, Houndour); Valor Lakefront 25–28 (Girafarig); 213 land 23–26 (Chatot, Wingull); Ruin Maniac cave 21–25 (Hippopotas).
- Gifts: TM92 Trick Room (clown, Route 213 house); White Flute for returning the Suite Key (hidden near the hotel gate, Dowsing) [S001 route_213 hidden SUITE_KEY; both]. Footprint Ribbon at Dr. Footstep's house for a max-friendship lead [S003 MW040].
- Items: 214 Rare Candy (Surf), Max Repel, Red Shard, Big Root, Magmarizer; hidden Carbos, Big Mushroom, Razor Fang [S001]. Maniac cave TM28 Dig. Valor Lakefront Ultra Ball, TM85 Dream Eater and Iron (Rock Climb), hidden Sun Stone, PP Up, Big Mushroom [S001]. 213: TM40 Aerial Ace (Rock Smash), Yellow Shard, Max Revive, Water Stone, TM05 Roar, PP Up, Protein; hidden HP Up, Pearls ×4, Big Pearls ×2, Heart Scales ×2, Hyper Potion, Max Revive [S001].
- Conflict: S002 puts the Magmarizer "north of the Ruin Maniac"; S003 says on the floor. Both agree it's on Route 214 [S001 route_214]; no conflict on substance.
- Maniac Tunnel: grows as you see more Unown forms; links to Solaceon Ruins for ! and ? Unown [S002 P9]. Settled: it counts Unown forms seen (not caught), and Route 214's warps are chosen by that count: under 10 seen → the short Ruin Maniac cave, 10–25 → the long cave, 26 or more → Maniac Tunnel (the 26 forms needed for the long Unown chain). Seeing a form in the wild is enough [S001 route_214/scripts.s:11-17; src/pokedex.c:150; ruin_maniac_cave_long/scripts.s:17].
- Sources: [S002 P9] [S003 MW039, MW040] [S001 route_214, route_213, valor_lakefront, ruin_maniac_cave_*, maniac_tunnel]

### ST-20 — Pastoria City, Great Marsh, Pastoria Gym, Galactic chase
- Maps: `pastoria_city`, `pastoria_city_gym`, `great_marsh_1`–`6`, `pastoria_city_observatory_gate_*`
- Battles: rival outside the Gym — Staravia 34, two of Roselia/Buizel/Ponyta 32, starter 36 (ace) [S001 rival_pastoria_city_*]. Single.
- Conflict: S003 says the rival fight is "outside the Pastoria Gym" after the Great Marsh; S002 says "before the gym". Same event.
- Gym: Crasher Wake — Gyarados 33, Quagsire 34, Floatzel 37 (ace, Sitrus) [S001 leader_wake]. Gym trainers Lv 27–33 (6). Reward TM55 Brine; Fen Badge = Surf in the field.
- Conflict: S002 flagged its own "top Pokémon Lv 37" as suspicious. S001 confirms Floatzel Lv 37; S002 stands.
- After the Gym: grunt sets off a bomb at the Great Marsh; chase him to Valor Lakefront → grunt Croagunk 31 [S001 galactic_grunt_valor_lakefront]; Cynthia gives the SecretPotion [S003 MW043; S002 P11 assumes it].
- Gifts: Macho Brace (show male and female Combee); Move Reminder (Heart Scale); daily Berry; Parasol Lady mask [both]. Matchup Checker app after catching 5 in the Marsh [S003 MW042].
- Great Marsh: $500, 30 Safari Balls / 500 steps. Wild 26–31 (Wooper, Quagsire, Tropius, Yanma, Tangela, Bibarel); daily species seen through the binoculars come from a separate table [S001 `encounters_great_marsh_lookout.json`, not digested]. Items: Yellow/Blue/Green/Red Shards, Poké Balls, Great Balls; hidden Rare Candy, Toxic Plate (area 2), Leaf Stone, Hyper Potion, Big Mushroom, Max Repel [S001 great_marsh_1–6].
- Items: Pastoria Mystic Water (Surf), hidden Zinc [S001].
- Sources: [S002 P9, P10] [S003 MW041–MW043] [S001 pastoria_*, great_marsh_*, leader_wake, rival_pastoria_city_*]

### ST-21 — Route 212 (south and north), Pokémon Mansion, Trophy Garden
- Maps: `route_212_south`, `route_212_north`, `pokemon_mansion*`, `trophy_garden`
- Do: optional now (S003 travels it north from Pastoria; it connects to Hearthome). Read the book on Mr. Backlot's desk — the only way to see Manaphy for the Sinnoh Dex [S003 MW046; S002 P21].
- Trainers: 212 S Lv 24–31 (12); 212 N Lv 23–27 (8; Policemen at night). Mansion: Maid challenge (five Clefairy within a turn limit) unlocks Lady Celeste's Blissey Lv 35 holding a Rare Candy [S001 trainers-not-on-maps lady celeste; S003 MW046].
- Wild: 212 S land 23–26 (Croagunk, Quagsire); 212 N land 21–24 (Kirlia, Marill); Trophy Garden 21–24 (Pikachu, Pichu) before the National Dex.
- Gifts: Soothe Bell from a Maid (second copy). Shard Move Tutor in a house on 212 S [both].
- Items: 212 S Full Heal, TM84 Poison Jab (Surf), TM62 Silver Wind, Zinc, Hyper Potion, TM06 Toxic, Revive, Elixir, Blue Shard; hidden Max Ether, Dawn Stone, Full Heal, Rare Candy, Hyper Potion, Max Repel, Ultra Ball, Big Mushroom [S001]. 212 N Rose Incense (Surf), TM11 Sunny Day (Cut), Elixir, Green Shard, Iron (Surf); hidden Ultra Ball, Pearl [S001]. Mansion: Luxury Ball, hidden Protein (maids' room), TM87 Swagger (office) [S001].
- Conflict: S002 lists TM11 on "Route 212 south / Mansion exterior"; S003 on 212 north. S001 places TM11 on `route_212_north`; S001 wins.
- Sources: [S002 P10] [S003 MW044–MW046] [S001 route_212_*, pokemon_mansion_*, trophy_garden]

### ST-22 — Route 210 north, Celestic Town (Cyrus), HM03 Surf, Route 211 east
- Maps: `route_210_north`, `celestic_town`, `celestic_town_cave`, `celestic_town_north_house`, `route_211_east`
- Do: use the SecretPotion on the Psyduck; Cynthia hands over the Old Charm for her grandmother. In Celestic, beat the grunt, give the Old Charm, then Cyrus in the ruins → HM03 Surf.
- Battles: grunt Houndour 32, Golbat 30 [S001 galactic_grunt_celestic_town]; Cyrus: Sneasel 34, Golbat 34, Murkrow 36 (ace, Sitrus) [S001 galactic_boss_cyrus_celestic_town_ruins]. Single.
- Conflict: S002 names only Sneasel. S003's three-Pokémon list matches S001; S001 wins.
- Trainers: 210 N Lv 29–36 (11, 2 doubles; Ninja Boys only when adjacent); 211 E Lv 28–34 (4). Wild: 210 N land 27–30 (Swablu, Scyther; fog); 211 E 27–30 (Bronzor, Chingling).
- Gifts: glasses by time of day (Choice Specs morning, BlackGlasses day, Wise Glasses night) [S002 P11]; Analog Watch app (SW house); Great Ball for a friendly lead [S002 P11].
- Items: 210 N Smoke Ball, TM30 Shadow Ball, Zinc (Rock Climb), Red Shard, Wave Incense (Waterfall); hidden Shiny Stone (Rock Climb), Meadow Plate (Waterfall) [S001]. Celestic Dragon Fang, hidden King's Rock [S001]. 211 E TM29 Psychic (Rock Climb), Carbos, hidden Calcium [S001].
- Later: Grandma Wilma (Draco Meteor tutor) on 210 N needs Rock Climb [both].
- Sources: [S002 P11, P14] [S003 MW047–MW049] [S001 route_210_north, celestic_town*, route_211_east]

### ST-23 — Surf backtracking, Fuego Ironworks, Floaroma Meadow (north)
- Maps: `fuego_ironworks_outside`, `fuego_ironworks_building`, `floaroma_meadow`, plus the Surf spots listed under ST-01, ST-06, ST-07, ST-09, ST-13, ST-15, ST-19, ST-21
- Do: optional. Fuego Ironworks is reached by surfing up from the Route 205 south bridge/Windworks river. Spin-tile puzzle to Mr. Fuego: a Star Piece on first meeting, then repeatable Star Piece → four-shard swaps [S002 P11; S001].
- Trainers: Ironworks Lv 32–35 (3). Wild outside: land 28–31 (Magmar, Magnemite, Floatzel, Gastrodon); Surf 20–40.
- Items: Ironworks TM35 Flamethrower, Calcium, Rock Incense, Fire Stone, all four Shards, hidden Star Piece and Protein; outside hidden Ultra Ball, Big Mushroom [S001]. Floaroma Meadow Miracle Seed, Leaf Stone, Ultra Ball, Rare Candy; hidden Honey ×6, Max Revive, PP Up, Hyper Potion, Revive, Full Heal [S001 floaroma_meadow].
- Star Piece swap (settled, real): Mr. Fuego gives one free Star Piece on the first talk. After that, each Star Piece you hand over returns one Red, one Blue, one Yellow and one Green Shard, repeatable, one at a time or ten at once [S001 fuego_ironworks_building/scripts.s:15-110].
- Sources: [S002 P11] [S003 MW049, MW050] [S001 fuego_ironworks_*, floaroma_meadow]

### ST-24 — Routes 219, 220, 221 (optional Surf trip south of Sandgem)
- Maps: `route_219`, `route_220`, `route_221`, `route_221_house`, `pal_park_lobby` (closed until the National Dex)
- Trainers: 219 Lv 31–33 (2); 220 Lv 30–35 (7); 221 Lv 30–36 (6). Wild: 221 land 28–31 (Sudowoodo, Girafarig); Surf 20–40.
- Gifts: Level House on Route 221 — daily request for a Pokémon of a stated level; rewards cycle Black Belt → Expert Belt → Focus Sash [both].
- Items: 219 hidden Zinc (filed under 220 in S001); 220 Carbos, Splash Plate, Max Repel, hidden Big Pearl; 221 Protein, TM81 X-Scissor, Ultra Ball, Pure Incense; hidden Hyper Potion, Big Mushroom, Ultra Ball, Carbos, Max Revive [S001].
- Conflict: S003's item list (IL) puts the Splash Plate on Route 219; S003 WE034 and S002 P12 say Route 220. S001 wins: Route 220.
- Sources: [S002 P12] [S003 WE034] [S001 route_219, route_220, route_221]

### ST-25 — Route 218 and Canalave City (rival)
- Maps: `route_218`, `route_218_gate_to_canalave_city`, `canalave_city`
- Do: reach Canalave by Surf from Jubilife's west gate. Rival blocks the bridge.
- Battles: rival — Staraptor 36, Heracross 37, two of Floatzel/Roserade/Rapidash 35, starter 38 (ace) [S001 rival_canalave_city_*]. Single.
- Conflict: S003 lists six rival Pokémon here; S001 wins: five.
- Trainers: 218 Lv 29–34 (4). Wild: 218 land 28–31 (Mr. Mime only here); Canalave Surf 20–40.
- Gifts: Pokédex form/gender page from Rowan's aide in the gate [both]; TM48 Skill Swap (first house) [both]; Move Deleter.
- Items: 218 Rare Candy, Hyper Potion, X Accuracy [S001]; Canalave TM89 U-turn (Surf south), hidden Big Pearl [S001].
- Sources: [S002 P12] [S003 MW051, MW052] [S001 route_218, canalave_city, rival_canalave_city_*]

### ST-26 — Iron Island (Riley, HM04 Strength, Riolu Egg)
- Maps: `iron_island`, `iron_island_house`, `iron_island_1f`, `iron_island_b1f_left_room`, `iron_island_b1f_right_room`, `iron_island_b2f_left_room`, `iron_island_b2f_right_room`, `iron_island_b3f`, `iron_island_iron_ruins`
- Do: ferry from Canalave. Riley gives HM04 Strength on arrival. He partners you in B2F (his Lucario Lv 41; doubles; full heal). Beat two grunts together, then he gives a Riolu Egg if you have a free slot [S001 iron_island_b2f_left_room `GiveEgg` Riolu; both].
- Battles: DOUBLE vs grunts Zubat/Houndour/Golbat 34 and Glameow/Stunky/Croagunk 34, Riley as partner [S001 two-trainer battle; galactic_grunt_iron_island_1/2].
- Trainers: B1F Lv 34–37 (2); B2F left Lv 33–38 (8, doubles while Riley is with you); B2F right Lv 34–37 (2). Wild 30–35 (Graveler, Onix, Steelix in the lower floors).
- Items: B1F left Protector, Yellow Shard; B1F right Max Repel, Escape Rope, Revive, hidden Star Piece; B2F left Ultra Ball, Dusk Ball, Max Potion, HP Up, Red Shard, Magnet (labelled Nugget in the files), hidden Iron Plate and Star Pieces ×2; B2F right Elixir, TM23 Iron Tail, hidden Star Piece; B3F Shiny Stone; Iron Ruins Metal Coat, hidden Nugget; outside hidden Star Piece [S001].
- Magnet (settled): the B2F left-room ball listed above as "Nugget" is a Magnet. The digest read it from the script label `IronIslandB2FLeftRoom_Nugget`, but the script sets ITEM_MAGNET; so replace "Nugget" with "Magnet" in the B2F left list [S001 res/field/scripts/visible_items.s:2063; iron_island_b2f_left_room/events.json:288].
- Excluded: Registeel in the Iron Ruins needs an event Regigigas (ST-55).
- Sources: [S002 P13] [S003 MW053] [S001 iron_island*, riley_iron_island]

### ST-27 — Canalave Gym (Byron) and Canalave Library
- Maps: `canalave_city_gym`, `canalave_library_1f`–`3f`
- Gym: Byron — Magneton 37, Steelix 38, Bastiodon 41 (ace, Sitrus) [S001 leader_byron]. Gym trainers Lv 34–40 (7). Reward TM91 Flash Cannon; Mine Badge = Strength in the field.
- Conflict: S003 lists Bronzor in Byron's team. S001 wins: no Bronzor (S002 matches S001).
- Then: rival takes you to the Library; the lake explosion sends you to Lake Valor (ST-28) [both].
- Strength backtracking: Oreburgh Gate B1F TM01 Focus Punch, Earth Plate, TM31 Brick Break (Rock Smash + Strength; Surf for the B1F trainer Lv 34) [S001 oreburgh_gate_b1f; S002 P13, S003 MW063].
- Conflict: S002 P5 says TM31 Brick Break is a Cut/Bike/Rock Smash revisit; S003 MW049 says the B1F boulder needs Strength. Same map [S001 oreburgh_gate_b1f]. Not settled (gap 9: the repo has no collision data, and Serebii's page lists only that Surf, Strength and Rock Smash all appear in the gate). Harmless: you carry both by then, so plan it as a Strength and Rock Smash revisit.
- Sources: [S002 P13] [S003 MW054] [S001 canalave_city_gym, leader_byron]

### ST-28 — Lake Valor (drained) and Valor Cavern (Saturn)
- Maps: `lake_valor_drained`, `valor_cavern`
- Battles: grunts Golbat 37; Croagunk/Glameow/Stunky/Houndour 33; Glameow 35 + Murkrow 35 [S001 galactic_grunt_lake_valor_1–3]; Commander Saturn: Golbat 38, Bronzor 38, Toxicroak 40 (ace, Sitrus) [S001 commander_saturn_valor_cavern]. Single. Azelf already taken.
- Items: TM25 Thunder (also on the refilled lake); hidden HP Up — only while the lake is drained [S001 lake_valor_drained hidden HP_UP; S002 P13 calls it permanently missable].
- Wild: none while drained [S002 P13; S001 lake_valor_drained has no encounters].
- Sources: [S002 P13] [S003 MW055] [S001 lake_valor_drained, valor_cavern]

### ST-29 — Lake Verity (Mars)
- Maps: `lake_verity`
- Battles: four grunts Lv 33–37 on the map [S001 lake_verity trainers]. Both walkthroughs say two double battles with the counterpart's help (S003: the first is forced). Commander Mars: Golbat 38, Bronzor 38, Purugly 40 (ace, Sitrus) [S001 commander_mars_lake_verity]. Mars is single.
- Grunts (settled): four single-battle grunts (Croagunk 37; Glameow 33, Golbat 33, Murkrow 36; Stunky 35, Houndour 35; Houndour 34, Glameow 36), none flagged double. The game turns two single trainers into one 2-vs-2 double battle whenever both have you in sight at once and you have two Pokémon able to fight. Grunts 1 and 2 face each other on one row (sight 6 each; both see you between them), and grunts 3 and 4 on a row to the north (sight 4 each). Walk between a facing pair and you fight both at once; approach from outside the overlap and you fight one [S001 src/trainer_encounter.c:84-108; lake_verity/events.json grunt positions and sight; res/trainers/data/galactic_grunt_lake_verity_*.json double_battle false].
- Items: TM38 Fire Blast in the west grass (Surf) [S001 lake_verity; S002 P14].
- Sources: [S002 P14] [S003 MW056] [S001 lake_verity, commander_mars_lake_verity]

### ST-30 — Mt. Coronet north passage (Route 211 west entrance to Route 216)
- Maps: `mt_coronet_1f_north_room_1`, `mt_coronet_1f_north_room_2`, `mt_coronet_b1f`, `mt_coronet_iceberg_ruins` (event room)
- Do: Strength and Rock Smash puzzles; no party change until Snowpoint per S002 (prepare for 216/217).
- Wild: north room 2 and B1F 32–35 (Bronzor, Graveler, Meditite, Chingling, Golbat). Feebas: B1F lake, four tiles that change daily, any rod [both].
- Items: north room 1 Rare Candy, TM69 Rock Polish, Escape Rope, Ice Heal; hidden Star Piece, Stardust, Energypowder, Red Shard, Nugget (TM02 Dragon Claw here is behind the post-game tunnel, ST-44); north room 2 hidden Yellow Shard; B1F Revive, Soft Sand, Light Clay (Surf), Max Elixir, Full Restore, Ultra Ball, hidden Star Piece, Rare Candy, Blue Shard, Green Shard; Iceberg Ruins NeverMeltIce, hidden Nugget [S001].
- Excluded: Regice (event Regigigas, ST-55).
- Sources: [S002 P14] [S003 MW057] [S001 mt_coronet_1f_north_room_1/2, mt_coronet_b1f, mt_coronet_iceberg_ruins]

### ST-31 — Route 216, Route 217 (HM08 Rock Climb), Acuity Lakefront
- Maps: `route_216`, `route_216_house`, `route_217`, `route_217_northeast_house`, `route_217_west_house`, `acuity_lakefront`
- Do: snow slows movement; no bike. Pick up HM08 Rock Climb on Route 217 (field use after the Icicle Badge). Maylene cameo [both].
- Trainers: 216 Lv 36–42 (9); 217 Lv 35–40 (9; ninjas hide in snow). Wild: 216 land 32–35 (Snover, Sneasel, Graveler); 217 and Acuity Lakefront 32–35 (Swinub, Snover, Sneasel; Snorunt at night on the Lakefront).
- Gifts: Icicle Plate from the hiker after taking HM08; Spell Tag from a woman in a house [both]. Rest cabin on 216.
- Items: 216 TM13 Ice Beam, Mental Herb, HP Up, Max Potion (Rock Climb path), Full Heal, Revive, hidden PP Up; 217 HM08, Iron, TM07 Hail, Blue Shard, Ultra Ball, Rare Candy, hidden Iron, Max Revive, Ultra Ball ×2, Revival Herb, Max Repel, Protein, Max Potion, Full Heal, Nugget; Acuity Lakefront Ultra Ball, Reaper Cloth (Rock Climb) [S001].
- Conflict: S003 lists the Icy Rock (Glaceon) on 217 as a rock to level up near; S002 calls it an item ("Icy Rock near the house"). It is a map feature, not an item; S001 has no Icy Rock ball. S003 wins.
- Sources: [S002 P14, P15] [S003 MW058–MW060] [S001 route_216, route_217, acuity_lakefront]

### ST-32 — Snowpoint City and Snowpoint Gym
- Maps: `snowpoint_city`, `snowpoint_city_west_house`, `snowpoint_city_gym`
- Gym: Candice — Sneasel 40, Piloswine 40, Abomasnow 42, Froslass 44 (ace, Sitrus) [S001 leader_candice]. Gym trainers Lv 39–44 (6). Reward TM72 Avalanche; Icicle Badge = Rock Climb in the field.
- Trade: Haunter (holds Everstone) for a Medicham [S001 npc_trades/gaspar_haunter]. Shard Move Tutor (top-right house) [both].
- Items: Ultra Ball, hidden Rare Candy [S001]. Snowpoint Temple is closed until post-game (ST-55).
- Sources: [S002 P15] [S003 MW061, MW062] [S001 snowpoint_city*, leader_candice]

### ST-33 — Lake Acuity and Rock Climb backtracking
- Maps: `lake_acuity_low_water`, `lake_acuity`, plus Rock Climb spots
- Do: climb the Lakefront ledge; Jupiter has already beaten the rival and taken Uxie (cutscene, no battle).
- Items: TM14 Blizzard (Surf, NE grass) [S001]. Wild: lake 38–41 once refilled.
- Rock Climb pick-ups (optional): Route 208 Star Piece; Veilstone Full Incense; Valor Lakefront TM85, Iron, Sun Stone; Route 213 TM05, HP Up, Protein, Coin Toss app (Rich Boy, S002) ; Route 210 N Zinc, Shiny Stone; Route 211 E TM29, Calcium; Route 216 TM13, Mental Herb, HP Up, Max Potion; Acuity Reaper Cloth; Draco Meteor tutor on 210 N [S002 P15; S003 MW063; items confirmed in S001 per stage].
- Pokétch president (settled): by badges, one app per talk: Memo Pad at 1 badge, Marking Map at 3, Link Searcher at 5, Move Tester at 7. "Three talks" in S003 MW063 is wrong [S001 poketch_co_1f/scripts.s:24-61].
- Sources: [S002 P15] [S003 MW063] [S001 lake_acuity*]

### ST-34 — Veilstone Galactic Warehouse and Galactic HQ
- Maps: `veilstone_city_galactic_warehouse`, `galactic_hq_1f`–`4f`, `galactic_hq_b1f`, `galactic_hq_b2f`, `galactic_hq_hall`, `galactic_hq_control_room`, `galactic_hq_laboratory`
- Do: Looker opens the warehouse; take the Galactic Key; warp-panel maze; Cyrus on 4F gives the Master Ball after the battle; Saturn in the control room; press the switch to free Uxie, Mesprit and Azelf.
- Battles: grunts Lv 37–42 [S001 galactic_grunt_galactic_hq_*]; Cyrus: Sneasel 44, Crobat 44, Honchkrow 46 (ace, Sitrus) [S001 galactic_boss_cyrus_galactic_hq]; Saturn: Golbat 42, Bronzor 42, Toxicroak 44 (ace, Sitrus) [S001 commander_saturn_galactic_hq]. All single.
- Items: 1F TM49 Snatch, Dubious Disc, hidden PP Up; 2F Revive, Green Shard, hidden Poké Doll, Max Potion; 3F TM21 Frustration, Max Elixir, Protein, hidden Elixir, Rare Candy, Nugget; 4F hidden Razor Claw; B2F TM36 Sludge Bomb, Galactic Key, Zinc; laboratory Full Restore [S001].
- Conflict: S003 MW064 puts Zinc, TM49, Dubious Disc, TM36 and the Galactic Key in the "warehouse"; S001 files them under `galactic_hq_1f`/`b2f` (the warehouse building map holds only Dusk Stone and HM02). Location naming only; S001 wins. S003's "reported" hidden Razor Claw is confirmed by S001 (4F).
- Sources: [S002 P15] [S003 MW064, MW065] [S001 galactic_hq_*]

### ST-35 — Mt. Coronet ascent to the summit
- Maps: `mt_coronet_1f_south`, `mt_coronet_2f`, `mt_coronet_3f`, `mt_coronet_outside_south`, `mt_coronet_4f_rooms_1_and_2`, `mt_coronet_4f_room_3`, `mt_coronet_outside_north`, `mt_coronet_1f_tunnel_room`, `mt_coronet_5f`, `mt_coronet_6f`
- Do: enter from Route 207; needs Surf, Strength, Rock Smash, Rock Climb. Looker gives the Black Flute on 2F [both]. Lower summit has constant hail.
- Battles: grunts Lv 38–43 (3F Murkrow 43, Stunky 43; 4F, tunnel room ×3, 5F ×2, 6F) [S001 galactic_grunt_mt_coronet_*]. Single.
- Wild: 2F–6F 36–41 (Bronzong, Graveler, Medicham, Machoke, Chimecho, Clefairy); outside 36–40 (Absol, Abomasnow).
- Items: 1F south Protein, Dawn Stone (Surf); 2F Max Revive, Max Repel, TM80 Rock Slide, Escape Rope, hidden Star Piece, Red Shard; Route 207 ledge Iron, Timer Ball; 3F hidden Max Repel; outside hidden Star Pieces ×2, Stardust or Blue Shard, Max Potion/Full Restore, Moon Stone, Revival Herb, Energy Root; 4F hidden Sun Stone, Full Heal, Max Revive, Heal Powder, Yellow Shard, Stardust, Ultra Ball; 4F room 3 hidden Max Elixir; tunnel room hidden Green Shards ×2, Stardust, Heal Powder, Max Potion, Rare Candy; 5F hidden Full Restore, Rare Candy; 6F none in S001 [S001].
- Floor naming (settled): the hidden Full Restore (x 27, z 16) and Rare Candy (x 27, z 23) are on the map `mt_coronet_5f`; `mt_coronet_6f` has none. Every Coronet map carries the same location name "Mt. Coronet" with no floor number, so the walkthroughs' "6F" is their own numbering of the same room [S001 mt_coronet_5f/events.json hidden_item entries; mt_coronet_*/header.json locationName].
- Later: Adamant Orb, Lustrous Orb, Stone Plate on 4F need Waterfall (ST-39/ST-43).
- Sources: [S002 P16] [S003 MW066, part 2 top] [S001 mt_coronet_*]

### ST-36 — Spear Pillar
- Maps: `spear_pillar`
- Battles: DOUBLE vs grunts Croagunk 39 + Croagunk 43 and Stunky 41 + Glameow 41 [S001 spear_pillar two-trainer battle]; then MULTI (rival as partner: Munchlax 40, Staraptor 42, Heracross 42, two of Floatzel/Roserade/Rapidash 40, starter 44) vs Mars (Bronzor 44, Golbat 44, Purugly 46) and Jupiter (Bronzor 44, Golbat 44, Skuntank 46) [S001 `StartTagBattle`; commander_*_spear_pillar; rival_spear_pillar_*]. Rival heals you afterwards.
- Event: Cyrus calls Dialga and Palkia (both marked seen) [S001 spear_pillar `SetSpeciesSeen` Dialga; both]; Giratina drags Cyrus away; follow Cynthia.
- Sources: [S002 P17] [S003 §067] [S001 spear_pillar]

### ST-37 — Distortion World (Cyrus, Giratina)
- Maps: `distortion_world_1f`–`b7f`, `distortion_world_giratina_room`
- Do: gravity platform puzzles with Cynthia; push Strength boulders on B5F into the holes the lake trio mark on B6F; Surf on sideways water. No wild Pokémon [both; S001 no encounters].
- Battles: Cyrus: Houndoom 45, Honchkrow 47, Crobat 46, Gyarados 46, Weavile 48 (ace, Sitrus) [S001 galactic_boss_cyrus_distortion_world]. Single. Cynthia heals afterwards.
- Static: Giratina (Origin Forme) Lv 47 [S001 distortion_world_giratina_room `StartGiratinaOriginBattle` 47]. If knocked out, it returns in Turnback Cave (Altered Forme) after the next Hall of Fame entry [S001 pokemon_league_hall_of_fame shows Turnback Giratina if not caught].
- Conflict: S003 says catching Giratina is mandatory before the National Dex. S002 and S001 only require it to be seen; the National Dex check is seen-based (210 Sinnoh seen) [S001 sandgem lab script; S002 P21]. S001/S002 win: catching is not required for the unlock, but it is in the 100% scope.
- Items: none in S001 events.
- Sources: [S002 P17] [S003 §068] [S001 distortion_world_*]

### ST-38 — Sendoff Spring, Sandgem report, the lake trio
- Maps: `sendoff_spring`, `spring_path`, `sandgem_town_pokemon_research_lab`, `verity_cavern`, `valor_cavern`, `acuity_cavern`, `lake_valor`, `lake_acuity`, `lake_verity`
- Do: exit at Sendoff Spring (Turnback Cave blocked by Cynthia until post-game); report to Rowan in Sandgem, which unlocks the way to Sunyshore (Route 222 opens) [both].
- Statics: Azelf Lv 50 (Valor Cavern) and Uxie Lv 50 (Acuity Cavern) [S001 `StartLegendaryBattle` 50]. Mesprit Lv 50 appears in Verity Cavern, then roams Sinnoh [S001 roaming_pokemon.c Mesprit 50]; track it with the Marking Map app.
- Respawn: an uncaught Azelf or Uxie, and a knocked-out roaming Mesprit, come back after each new Hall of Fame entry [S001 pokemon_league_hall_of_fame `SetHallOfFameVictoryFlagsAndVars`].
- Wild: Sendoff Spring 37–40 (Dusclops, Chingling); Lake Valor and Lake Acuity 38–41.
- Items: Lake Valor TM25 Thunder; Lake Acuity TM14 Blizzard (if not taken earlier) [S001].
- Sources: [S002 P18] [S003 §069] [S001 valor_cavern, acuity_cavern, sendoff_spring, roaming_pokemon.c]

### ST-39 — Route 222, Sunyshore City, Vista Lighthouse, Sunyshore Gym, HM07 Waterfall
- Maps: `route_222`, `route_222_west_house`, `route_222_east_house`, `sunyshore_city`, `sunyshore_market`, `vista_lighthouse`, `sunyshore_city_gym_room_1`–`3`
- Do: Flint sends you to Volkner in the Vista Lighthouse; Volkner returns to the Gym. After the badge, Jasmine gives HM07 Waterfall [both; S001 sunyshore_city gives an HM].
- Gym: Volkner — Jolteon 46, Raichu 46, Luxray 48, Electivire 50 (ace, Sitrus) [S001 leader_volkner]. Gym trainers Lv 42–48 (8). Reward TM57 Charge Beam; Beacon Badge = Waterfall in the field, all Pokémon obey.
- Trainers: 222 Lv 40–45 (11), west-house Poké Kid double Lv 42 [S001]. Wild: 222 land 38–41 (Electabuzz only here, Luxio, Magneton); Surf 30–50.
- Gifts: TM56 Fling (Rich Boy); Net Ball for a large Remoraid; three Pokétch apps by lead nature (Serious, Naive, Quirky) at the Rock Climb house; Effort Ribbon for a max-EV Pokémon; Julia's daily ribbons [both].
- Items: 222 Full Restore, Carbos, Quick Ball, PP Up; hidden Full Restore, PP Up, TinyMushroom, Ultra Ball, Big Mushroom, Pearl, Heart Scales ×2 [S001]. Sunyshore Thunderstone; hidden Carbos, Zap Plate [S001].
- Waterfall pick-ups: Route 208 Carbos; Route 210 N Meadow Plate, Wave Incense; Mt. Coronet 4F Adamant Orb, Lustrous Orb, Stone Plate [S001; S002 P19, S003 §072].
- Sources: [S002 P18, P19] [S003 §070–§072] [S001 route_222*, sunyshore_*, leader_volkner]

### ST-40 — Route 223 and Victory Road
- Maps: `route_223`, `pokemon_league` (south Center), `victory_road_1f`, `victory_road_2f`, `victory_road_b1f`
- Do: Surf and Waterfall up Route 223; Victory Road needs Surf, Strength, Rock Smash, Rock Climb, Waterfall, Bicycle. The east door on 1F stays shut until post-game (ST-45).
- Trainers: 223 Lv 40–45 (13); VR 1F Lv 43–48 (6); 2F Lv 45–50 (5, 2 doubles); B1F Lv 44–50 (5, 2 doubles). Wild: VR 40–44 (Gabite, Steelix, Rhydon, Magneton); 223 Surf 30–50.
- Items: 223 TM18 Rain Dance, Ultra Ball, Dive Ball, Rare Candy, hidden Heart Scales ×2; VR 1F Rare Candy, Max Repel, TM41 Torment, Razor Claw, Zinc, hidden Ultra Ball, Max Revive, Nugget; 2F TM79 Dark Pulse, Max Elixir, Full Restore, TM71 Stone Edge, hidden Full Restore, Rare Candy; B1F TM59 Dragon Pulse (Waterfall), Ultra Ball, Calcium, hidden Heart Scale, Max Elixir [S001].
- Sources: [S002 P19] [S003 §073, §074] [S001 route_223, victory_road_*]

### ST-41 — Pokémon League (rival, Elite Four, Champion)
- Maps: `pokemon_league`, `pokemon_league_north_pokecenter_1f`, `pokemon_league_aaron_room`, `_bertha_room`, `_flint_room`, `_lucian_room`, `_champion_room`, `pokemon_league_hall_of_fame`
- Battles (all single, no leaving between rooms except by losing):
  - Rival (inside the north Center): Staraptor 48, Heracross 48, Snorlax 49, two of Floatzel/Roserade/Rapidash 47, starter 51 (ace) [S001 rival_pokemon_league_*]
  - Aaron: Yanmega 49, Scizor 49, Vespiquen 50, Heracross 51, Drapion 53 (ace)
  - Bertha: Whiscash 50, Gliscor 53, Hippowdon 52, Golem 52, Rhyperior 55 (ace)
  - Flint: Houndoom 52, Flareon 55, Rapidash 53, Infernape 55, Magmortar 57 (ace)
  - Lucian: Mr. Mime 53, Espeon 55, Bronzong 54, Alakazam 56, Gallade 59 (ace)
  - Champion Cynthia: Spiritomb 58, Roserade 58, Togekiss 60, Lucario 60, Milotic 58, Garchomp 62 (ace, Sitrus; 4 Full Restores) [S001 elite_four_*, champion_cynthia]
- Conflict: S002's note wavers between Gastrodon and Milotic for Cynthia; S001 wins: Milotic.
- Conflict: S003 says the rival fight is "before the receptionist" outdoors; S001 runs it in the north Pokémon Center. Same fight; S001 wins on location.
- Items: hidden Sky Plate outside [S001 pokemon_league]. League Mart sells Full Restores, Hyper Potions etc. [S003].
- Result: Hall of Fame (first entry); Spring Path to Turnback Cave opens [S001 pokemon_league_hall_of_fame enables Spring Path]. Every new Hall of Fame entry respawns uncaught statics and defeated roamers (see ST-38, ST-43, ST-53).
- Sources: [S002 P20] [S003 §075] [S001 pokemon_league*]

---

## Post-game

Unlock chain at a glance (each line needs the one above unless noted):
1. Hall of Fame (ST-41) → Spring Path / Turnback Cave open; Snowpoint ship to the Fight Area; Victory Road east door; E4 can be re-challenged; Dialga/Palkia quest can start (no National Dex needed).
2. See all 210 Sinnoh Dex entries → National Dex and Poké Radar in Sandgem (ST-42) → swarms, Trophy Garden rotation, Great Marsh national species, Pal Park, Fullmoon Island, Fight Area blockade lifted (Routes 225/230), Snowpoint Temple entry.
3. Pal Park lobby visit → Oak moves to Eterna → roaming Articuno/Zapdos/Moltres (ST-47).
4. Fight Area (ST-48) → Routes 225–230, Survival/Resort Areas (ST-49, ST-50) → Route 227 and Stark Mountain (ST-51) → Charon arrested → Battleground opens, E4/Champion rematch teams switch on (ST-52, ST-54) → talk to Buck in the Battleground, then Heatran (ST-53).
5. Battle Frontier (ST-56) is open from the first Fight Area visit.

### ST-42 — National Dex, Poké Radar, swarms, Trophy Garden, Great Marsh, Pal Park
- Maps: `twinleaf_town_player_house_*`, `sandgem_town_pokemon_research_lab`, `sandgem_town_counterpart_house_1f`, `trophy_garden`, `great_marsh_*`, `pal_park_lobby`, `pal_park`
- Do: with all 210 Sinnoh entries seen, visit Rowan; Oak upgrades to the National Dex and Rowan gives the Poké Radar [S001 sandgem lab `SetNationalDexEnabled`; both]. Hard-to-see entries: Rotom (ST-10), Unown (ST-16), Manaphy (Mansion book, ST-21), Dialga/Palkia (seen at ST-36), Mesprit/Azelf/Uxie (ST-38), Giratina (ST-37).
- Swarms: daily, announced by the counterpart's sister in Sandgem [both]. Trophy Garden: daily rare species after talking to Mr. Backlot [both]. Great Marsh adds National-Dex species [S002 P21].
- Pal Park (Route 221, Surf): Trainer Counter app; Kitchen Timer (show Snorlax), Color Changer (then show Kecleon) [both]. GBA migration needs a GBA slot (not on the owner's setup; see coverage-research).
- Pal Park gate (settled): two workers block the Route 221 entrance until the National Dex is on; no other check at the door. S002's "after the Elite Four" is the same event in practice, since the National Dex comes after the Hall of Fame [S001 route_221/scripts.s:11-16].
- Sources: [S002 P21, P22] [S003 WE000, WE022–WE025, WE034] [S001 sandgem_town_pokemon_research_lab, pal_park_lobby]

### ST-43 — Dialga and Palkia (Spear Pillar)
- Maps: `celestic_town_north_house`, `mt_coronet_4f_rooms_1_and_2`, `mt_coronet_6f`, `spear_pillar_dialga`, `spear_pillar_palkia`
- Chain: Hall of Fame → talk to the Celestic elder (sets the unlock) → carry or hold the Adamant Orb for Dialga, then the Lustrous Orb for Palkia [S001 celestic_town_north_house sets `FLAG_UNLOCKED_DIALGA_PALKIA_SPEAR_PILLAR` only if game completed; mt_coronet_6f checks the orbs]. Orbs and Stone Plate are on Coronet 4F behind Waterfall [S001 mt_coronet_4f_rooms_1_and_2].
- Statics: Dialga Lv 70, Palkia Lv 70 [S001 `StartLegendaryBattle` 70]. Dialga first; Palkia's portal appears once Dialga is caught or fought [S001 mt_coronet_6f].
- Respawn: either one not caught comes back after the next Hall of Fame entry [S001 hall_of_fame script].
- Conflict: S003 WE030 says the National Dex is not needed; coverage-research lists it as a prerequisite. S001 checks only game completion, the elder talk and the orb. S003/S001 win.
- Also: Mt. Coronet tunnel past the former Galactic guard: TM02 Dragon Claw, hidden Nugget [S001 mt_coronet_1f_north_room_1; S002 P22, S003 WE030]; Super Rod Dratini line in Coronet water (S003).
- Excluded: Arceus / Hall of Origin needs the Azure Flute event [S001 spear_pillar checks the item].
- Sources: [S002 P22] [S003 WE030] [S001 as listed]

### ST-44 — Turnback Cave and the Distortion World return
- Maps: `spring_path`, `sendoff_spring`, `turnback_cave_entrance`, `turnback_cave_pillar_*`, `turnback_cave_pillar_room`, `turnback_cave_giratina_room`, `distortion_world_turnback_cave_room`
- Do: Spring Path opens at the first Hall of Fame [S001]. Turnback Cave: random rooms; reach three pillar rooms before running out of rooms; Defog helps (S002).
- Wild: pillar 1 rooms 15–18, pillar 2 rooms 25–28, pillar 3 rooms and Giratina room 35–38 (Gastly → Haunter, Duskull/Dusclops, Chingling/Chimecho, Bronzor/Bronzong) [S001].
- Static: Giratina Altered Forme Lv 47 if it was not caught in ST-37 [S001 turnback_cave_giratina_room]; it reappears after each Hall of Fame until caught.
- Reward item in the last room, by the rooms-visited counter [S001 turnback_cave_giratina_room script]: exactly 3 → Reaper Cloth; fewer than 15 → Rare Bone; otherwise Stardust.
- Conflict (Turnback item): S003 WE036 prints "Spirit Cloth" for the 3-room prize and flags its own list as disagreeing; S002 says Reaper Cloth. S001 wins: `ITEM_REAPER_CLOTH`. "Spirit Cloth" is not an item.
- Thresholds (settled): the counter starts at 0 on the entrance and gains 1 for every pillar room and ordinary room entered; the entrance and the Giratina room add nothing, and the pillar sign shows it. The item is chosen by that value when you take it: 3 → Reaper Cloth, 4–14 → Rare Bone, 15 or more → Stardust. The walkthroughs' "16–30" is one too high at the lower edge [S001 src/scrcmd.c:6085 InitTurnbackCave; res/field/maps/turnback_cave_entrance/scripts.s:15; turnback_cave_pillar_room/scripts.s; turnback_cave_giratina_room/scripts.s:66]. Only exactly three rooms (every room a pillar room) gives the Reaper Cloth, so it needs luck; reaching the 3rd pillar always leads to the Giratina room, and a counter of 30 before that sends you back to the entrance and resets it.
- Distortion World return (portal in the Giratina room): the Griseous Orb is a visible ball in `distortion_world_turnback_cave_room` at tile x 89, z 55, about 27 tiles west and 19 north of where you arrive (portal x 116, z 74); it is defined in the Distortion World field code, not the map events [S001 src/overlay009/ov9_02249960.c:13888; res/field/scripts/visible_items.s entry 321, ITEM_GRISEOUS_ORB].
- Sources: [S002 P22, P23] [S003 WE036] [S001 turnback_cave_*, distortion_world_turnback_cave_room]

### ST-45 — Victory Road east section (Marley) and Route 224
- Maps: `victory_road_1f_room_1`, `victory_road_1f_room_2`, `victory_road_1f_room_3`, `route_224`, `seabreak_path` (event only)
- Do: the 1F east door opens after the Hall of Fame (settled: both are needed. A Collector NPC stands on the east door tile (x 45, z 33) until the game is completed and the National Dex is on, then disappears [S001 victory_road_1f/scripts.s:11-14; events.json]). Marley partners you (her Arcanine Lv 59; doubles; full heal) and leaves at the exit [S001 marley_victory_road; both].
- Trainers: room 2 Lv 51–57 (14; Ace Trainers Arthur and Clarice only after Marley leaves, per S002). Route 224 Lv 53–60 (8). Wild: VR rooms 47–50 (Gabite, Steelix, Dewgong, Azumarill); Route 224 land 49–52.
- Items: VR room 2 Nugget, Full Restore, Dusk Stone, Leftovers (Surf), hidden Heart Scale, HP Up, Ultra Balls ×2, Rare Candy; Route 224 Razor Claw, Rare Candy, Destiny Knot, Repeat Ball, PP Max (Surf), Ultra Ball, Up-Grade, hidden Rare Candy, Pearls ×2, Heart Scale, Big Pearl, Zinc, Ultra Ball [S001].
- Excluded: Shaymin (Oak's Letter event; Route 224 tablet, Seabreak Path, Flower Paradise) [S001 route_224 checks the item].
- Sources: [S002 P23] [S003 WE018] [S001 victory_road_1f_room_*, route_224]

### ST-46 — Fullmoon Island (Cresselia)
- Maps: `canalave_city_sailor_eldritch_house`, `fullmoon_island`, `fullmoon_island_forest`
- Chain: Hall of Fame + National Dex → the sailor's son in Canalave has nightmares [S001 script checks both] → sailor ferries you → Cresselia (Lv 50) flees and roams; pick up the Lunar Wing [S001 fullmoon_island_forest item] → give it to the boy.
- Respawn: a knocked-out roaming Cresselia resets after the next Hall of Fame entry [S001].
- Excluded: Newmoon Island / Darkrai needs the Member Card event [S003 WE040; S001 newmoon_island_forest Darkrai 50].
- Sources: [S002 P22] [S003 WE028] [S001 canalave_city_sailor_eldritch_house, fullmoon_island*, roaming_pokemon.c]

### ST-47 — Roaming Articuno, Zapdos, Moltres
- Maps: `pal_park_lobby`, `eterna_city_south_house`
- Chain: National Dex → visit the Pal Park lobby (Oak leaves for Eterna) [S001 pal_park_lobby clears the Eterna-Oak flag] → talk to Oak in Eterna's south house: Up-Grade and the three birds start roaming, Lv 60 each [S001 eterna_city_south_house; roaming_pokemon.c].
- Respawn: knocked-out birds reset after the next Hall of Fame; Oak can reactivate them [S001].
- Sources: [S002 P22] [S003 WE027] [S001 as listed]

### ST-48 — Fight Area (Snowpoint ship)
- Maps: `snowpoint_city` harbour, `fight_area`, `fight_area_mart`, `battle_frontier_gate_to_fight_area`
- Do: board at Snowpoint after the Hall of Fame (Cynthia sees you off) [S001 snowpoint_city]. Rival drags you toward the Frontier.
- Battles: MULTI with the rival (Staraptor 53, Heracross 53, Snorlax 54, two of Floatzel/Roserade/Rapidash 52, starter 56) vs Volkner (Luxray 56, Jolteon 56, Electivire 58) and Flint (Houndoom 56, Flareon 56, Magmortar 58) [S001 fight_area `StartTagBattle`; leader_volkner_fight_area, elite_four_flint_fight_area, rival_fight_area_*]. Can be declined to prepare (S002).
- Gate: an Ace Trainer and Black Belt block Routes 225/230 until the National Dex [S001 fight_area `FightArea_RemoveBlockade`; S003 S016].
- Gifts: Super Rod (fisherman), Scope Lens (lady in the Mart) [both; S001 fight_area gives the Super Rod].
- Sources: [S002 P24] [S003 WE001] [S001 fight_area, snowpoint_city]

### ST-49 — Route 225, Survival Area, Route 226
- Maps: `route_225`, `route_225_house`, `survival_area`, `survival_area_south_house`, `route_226`, `route_226_house`
- Trainers: 225 Lv 51–56 (8); 226 Lv 53–59 (5). Wild: 225 land 47–50 (Fearow, Raticate, Machoke); 226 47–50 (Wingull); Surf 35–55.
- Gifts: TM42 Facade (Survival Area house); Fresh Water (225 house); third shard Move Tutor (Rock Climb from Route 226); Meister's house — foreign Pokédex entries and the German Magikarp (holds Lum Berry) for a Finneon [S001 npc_trades/foppa_magikarp; both].
- Items: 225 Razor Fang (Rock Climb), Rare Candy, HP Up, Lax Incense (Cut), Dubious Disc (Surf), Dawn Stone, Revive, Green Shard, hidden Rare Candy, Big Mushroom, Leaf Stone, Ultra Ball; Survival Area Rare Candy, Red Shard, hidden PP Up; 226 TM53 Energy Ball, Carbos, Lagging Tail, hidden Heart Scale, TinyMushroom, Big Mushroom, PP Max, Rare Candy (filed under 227 in S001) [S001].
- Conflict: S003 lists a Red Shard on Route 226; S001 places a Red Shard in the Survival Area. S001 wins.
- Sources: [S002 P24] [S003 WE002–WE004] [S001 route_225, survival_area, route_226]

### ST-50 — Routes 228, 229, 230 and the Resort Area
- Maps: `route_228`, `route_228_north_house`, `route_228_rock_peak_ruins`, `route_229`, `resort_area`, `villa`, `resort_area_ribbon_syndicate_1f`, `route_230`
- Trainers: 228 Lv 54–58 (8); 229 Lv 54–56 (4); 230 Lv 51–54 (6). Wild: 228 land 49–52 (constant sandstorm; Hippowdon, Cacnea, Dugtrio); 229 47–50 (Ledian, Volbeat, Illumise); 230 47–50; Resort Area Super Rod up to Lv 100 per S001 table.
- Gifts: starter ultimate moves tutor (228 north house, max friendship) [both]; two Nuggets from the man on 229, both on one talk (the second only if the bag has room; otherwise he says no more) [S001 route_229/scripts.s:13-26]; Villa (free; furniture purchases) [both]; Ribbon Syndicate entry with a ten-ribbon Pokémon [S002 P26: "10 different Ribbons on party"; S003 WE007: "one Pokémon with 10 ribbons"].
- Conflict: Ribbon Syndicate requirement wording differs (party vs one Pokémon). S001 counts distinct ribbon types held by anyone in the party (`ScrCmd_CountPartyRibbons`), entry at 10. S002 wins.
- Items: 228 Protector, Iron, Shiny Stone, Shed Shell, TM37 Sandstorm, hidden Calcium, Full Restore, Star Piece, Rare Candy, Max Repel, PP Max; Rock Peak Ruins Hard Stone, hidden Nugget; 229 Reaper Cloth (Cut), Full Restore, Protein, hidden Thunderstone; Resort Area Nugget, hidden Nugget; 230 Rare Candy, Blue Shard, hidden Ultra Ball, Water Stone [S001].
- Excluded: Regirock (Rock Peak Ruins) needs an event Regigigas (ST-55).
- Sources: [S002 P26] [S003 WE005–WE008] [S001 route_228*, route_229, resort_area, route_230]

### ST-51 — Route 227 and Stark Mountain (Galactic remnants)
- Maps: `route_227`, `route_227_house`, `stark_mountain_outside`, `stark_mountain_room_1`, `stark_mountain_room_2`, `stark_mountain_room_3`
- Do: Buck asks you to guard the Magma Stone. At the entrance, Mars then Jupiter back to back; Buck partners you through the large room (his Claydol Lv 63; doubles; full heal; no Rock Climb while he follows, per S002); Looker arrests Charon in the back room.
- Battles: Mars — Bronzong 58, Golbat 58, Purugly 60 (ace); Jupiter — Bronzong 58, Golbat 58, Skuntank 60 (ace) [S001 commander_*_stark_mountain]. Single, back to back.
- Trainers: 227 Lv 56–61 (4); Stark outside Lv 60 (1); room 2 Lv 55–61 (16, doubles while Buck is with you). Wild: 227 and outside 51–54; rooms 51–55 (Magcargo, Slugma, Rhydon, Weezing).
- Items: 227 Charcoal, Zinc, Yellow Shard, hidden Star Piece, Max Repel; outside Life Orb (Rock Climb), Max Elixir; room 1 Full Heal, Escape Rope, PP Up, Full Restore, hidden Star Piece; room 2 TM50 Overheat (Strength), Calcium, Max Revive, Rare Candy, Iron Ball, Max Elixir, Nugget, Ultra Ball, hidden Stardust, Iron, Flame Plate, Max Revive, Star Piece, Ultra Ball, Fire Stone [S001].
- Sources: [S002 P24, P25] [S003 WE009, WE010] [S001 route_227, stark_mountain_*]

### ST-52 — Battleground (Survival Area) and weekend rival
- Maps: `battleground`, `survival_area`
- Opens after Charon's arrest [S001 survival_area hides the warp until then]. Four trainers a day, each once per day, drawn from the eight Gym Leaders and five partners [both; S001 battleground daily flags].
- Parties (S001 rematch / battleground files): Roark ace Tyranitar 65; Gardenia Roserade 65; Fantina Gengar 65; Maylene Lucario 66; Wake Ludicolo 65; Byron Aggron 65; Candice Glaceon 65; Volkner Electivire 65 (each 5 Pokémon, Lv 61–66). Partners: Cheryl Blissey 65, Mira Alakazam 65, Riley Lucario 65, Marley Arcanine 65, Buck Claydol 65 (5 Pokémon, Lv 61–65) [S001].
- Rival outside on Saturdays and Sundays, once a day: Lv 59–65 (starter ace 65) while League victories are under 20, then Lv 79–85 (ace 85) [S001 survival_area `GetLeagueVictories` < 20]. S002 matches (20 Hall of Fame records); S003's "levels scale with E4 rematches" is looser. S001 wins.
- Sources: [S002 P25, Battleground sub-page] [S003 WE020] [S001 battleground, survival_area, leader_*_rematch, *_battleground, rival_survival_area_*]

### ST-53 — Heatran (Stark Mountain back room)
- Maps: `stark_mountain_room_3`
- Conditions [S001 stark_mountain_room_3]: game completed, National Dex, talked to Buck in the Battleground, Charon event done. Heatran Lv 50 [S001 `StartLegendaryBattle` 50].
- Conflict: S002 says you must talk to both Buck and his grandfather; S003 says Buck. S001 only checks the Buck flag; S001 wins (talking to the grandfather is harmless).
- Respawn: if knocked out, returns after the next Hall of Fame (still needs the Buck talk) [S001 hall_of_fame script].
- Sources: [S002 P25, P26] [S003 WE010] [S001 stark_mountain_room_3, battleground]

### ST-54 — Elite Four and Champion rematches
- Rematch teams switch on once Charon is arrested [S001 league room scripts branch on `FLAG_ARRESTED_CHARON_STARK_MOUNTAIN`]. Before that, repeat runs use the first-run teams.
- Parties: Aaron 65–69 (Drapion 69); Bertha 66–71 (Rhyperior 71); Flint 68–73 (Magmortar 73); Lucian 69–75 (Gallade 75); Cynthia 74–78 (Garchomp 78) [S001 *_rematch]. Same species as the first run.
- Conflict: S003 WE019 says the stronger teams start after the National Dex and the Fight Area battle, about 16 levels higher. S002's sub-page says after Stark Mountain. S001 wins: after Charon's arrest; the level gap is +16 across the board.
- Sources: [S002 E4 rematch sub-page] [S003 WE019] [S001 pokemon_league_*_room, elite_four_*_rematch, champion_cynthia_rematch]

### ST-55 — Snowpoint Temple and the Regi trio (out of scope on one cartridge)
- Maps: `snowpoint_temple_1f`–`b5f`, `route_228_rock_peak_ruins` / `rock_peak_ruins`, `iceberg_ruins`, `iron_ruins`
- Temple entry: National Dex + Hall of Fame [S001 snowpoint_city guard]; Regigigas Lv 1 on B5F needs Regirock, Regice and Registeel in the party [both; S001 snowpoint_temple_b5f]. Regis (Lv 30 each) need an event Regigigas [S001 ruins scripts; S002 titans sub-page; S003 WE039]. Excluded per coverage-research group D.
- Temple wild 47–51 (Golbat, Sneasel, Smoochum/Jynx); items Calcium (B1F), hidden Full Restore (B3F), Full Heal (B4F) [S001]. The item run is doable without the Regis.
- Conflict: S003 places a Calcium on B2F too; S001 has one Calcium (B1F) and a hidden Full Restore on B3F. S001 wins.
- Sources: [S002 P22, titans sub-page] [S003 WE029, WE039] [S001 snowpoint_temple_*]

### ST-56 — Battle Frontier (Fight Area)
- Maps: `battle_frontier`, `battle_tower*`, `battle_factory`, `battle_arcade`, `battle_castle`, `battle_hall`
- Open from the first Fight Area visit. Five facilities, silver and gold print per Brain; streak targets Tower/Factory/Arcade/Castle 21 and 49, Hall 50 and 170 [S003 WE011–WE016; coverage-research §3].
- Battle Hall print rule (settled): only the Singles challenge counts. The streak is the number of consecutive Singles wins in the saved active streak, not per Pokémon or per type (you may pick a different Pokémon when you continue); a loss or deleting the saved streak resets it. Hall Matron Argenta is the 50th battle (silver) and the 170th (gold), each the last fight of a 10-battle round, and the print is handed over when that round ends. So silver = 50 consecutive Singles wins, gold = 170; S003's 60 is wrong. Doubles and Multi never produce prints. Argenta's Pokémon are at the highest level in your party with max IVs, and the win is worth 20 BP [S001 include/constants/battle_frontier.h:56-57; src/overlay104/frscrcmd_battle_hall.c:262-270; src/overlay104/battle_hall_helpers.c:1171-1181; res/field/maps/battle_hall/scripts.s:596-623; res/field/frontier_scripts/frontier_scripts_battle_hall.s:803-804,1411-1437; src/overlay104/battle_hall.c:360].
- Conflict: S003 calls the second print "Coloured Print" (it is the gold print, `GoldPrintAdded`); the other facilities' streaks were not re-read here.
- Sources: [S002 P24] [S003 WE011–WE016] [coverage-research §3]

### ST-57 — Completion and leftovers
- National Dex diploma: Game Freak office in the Valor Lakefront hotel; needs the full owned count, not reachable on one cartridge (coverage-research §2.4) [S002 P26, S003 MW039].
- Remaining post-game loops: Battleground daily, rival weekends, E4 rematches (Piano furniture after 10 E4 wins, S003 WE033), Villa furniture, Pokémon Center day-of-week battles (S003 WE021).
- Event-only, excluded: Darkrai, Shaymin, Arceus, Regigigas/Regis, Rotom appliance forms, Manaphy/Phione.
- Sources: [S002 P26] [S003 WE021, WE033, WE038–WE042]

---

## Gaps

Things only one walkthrough states that S001 could not confirm (data not in the digest or scripts not read), locations without data, and open conflicts. None blocks route design; each goes to the phase that uses it.

1. Settled: Turnback Cave counts every pillar and ordinary room, not the entrance or Giratina room; 3 → Reaper Cloth, 4–14 → Rare Bone, 15+ → Stardust (ST-44) [S001 src/scrcmd.c:6085; turnback_cave_giratina_room/scripts.s:66].
2. Settled: the four grunts are singles that merge into a double when two facing grunts both see you with two usable Pokémon; pairs are 1+2 and 3+4 (ST-29) [S001 src/trainer_encounter.c:84; lake_verity/events.json].
3. Settled: three gym trainers (Caroline, Jenna, Angela); Lindsay is an unplaced leftover (ST-09) [S001 eterna_city_gym/events.json].
4. Settled: TM26 is on the `wayward_cave_1f` map beside the stairs up from the hidden B1F section (ST-12) [S001 wayward_cave_1f/events.json].
5. Settled: the hidden Full Restore and Rare Candy are on `mt_coronet_5f`; the walkthroughs' 6F is their own naming (ST-35) [S001 mt_coronet_5f/events.json].
6. Settled: Unown forms seen, not caught; <10 short cave, 10–25 long cave, 26+ Maniac Tunnel (ST-19) [S001 route_214/scripts.s:11].
7. Settled: fog on 3F–5F; only the 5F ladies need Defog, used on 5F itself (ST-15) [S001 field_moves.s:371; route_209_lost_tower_5f/scripts.s:13].
8. Settled: real. One free Star Piece, then each Star Piece → one of each of the four Shards, repeatable (ST-23) [S001 fuego_ironworks_building/scripts.s:60-110].
9. Not settled: whether TM31 Brick Break (ST-27) is reachable with Rock Smash alone or needs Strength. Tried: S001 oreburgh_gate_b1f events (TM31 at x 23, z 10; Strength boulders only at x 8, so far west; Rock Smash rocks at x 28 and 38 along the route), digest, Serebii pokearth Oreburgh Gate page [S100] (lists the three moves but not which item needs which). Left: no collision map in the repo to trace the route. No effect on the plan: carry Strength and Rock Smash anyway.
10. Settled: TM78 is a free gift from the Ace Trainer on Route 204 north, behind the Cut tree (ST-06) [S001 route_204_north/scripts.s:15].
11. Settled: the "Nugget" ball in Iron Island B2F left room is actually a Magnet, the digest read the script label (ST-26) [S001 res/field/scripts/visible_items.s:2063]. Side finding: Galactic HQ 2F's "Revive" ball is a Max Revive (same file).
12. Settled: Heal Ball needs a Geodude in the party; Great Ball (Oreburgh east house), Shell Bell (Hearthome southeast house 2F), TM67 (Eterna Condominiums 2F) are unconditional; Route 229 gives two Nuggets on one talk (ST-05, ST-14, ST-09, ST-50) [S001 the five scripts named in those entries].
13. Settled: one app per talk by badges: Memo Pad 1, Marking Map 3, Link Searcher 5, Move Tester 7 (ST-33) [S001 poketch_co_1f/scripts.s:24].
14. Settled: needs both the Hall of Fame and the National Dex; a Collector blocks the east door until both (ST-45) [S001 victory_road_1f/scripts.s:11].
15. Settled: the Route 221 workers block Pal Park until the National Dex is on (ST-42) [S001 route_221/scripts.s:11].
16. Settled: Hall silver print = 50th consecutive Singles win (Argenta), gold = 170th (ST-56) [S001 include/constants/battle_frontier.h:56-57; src/overlay104/frscrcmd_battle_hall.c:262].
17. Settled: a visible ball in `distortion_world_turnback_cave_room` at x 89, z 55 from the field code (ST-44) [S001 src/overlay009/ov9_02249960.c:13888].
18. Locations with no S001 digest data (no encounters, items or placed trainers): Sandgem, Floaroma Town, Spear Pillar, Distortion World floors, the lake caverns, Spring Path, Fight Area, Vista Lighthouse, Battleground, Stark Mountain room 3, Fullmoon Island (outside the forest), Seabreak Path. Their events come from scripts cited per stage.
19. Systems the walkthroughs mention but this file does not map room by room: Underground (S003 WE037 is empty; S002 covers fossils and Spiritomb talk count only), honey trees (S003 WE017; tree list in S001 `encounters_honey_tree.json`, not digested), Great Marsh daily lookout species, swarms, Poké Radar, Trophy Garden species, Pokémon Center weekday battles (S003 WE021, two days unknown), Contest ranks. These belong in `systems.md`.
20. Coverage-research disagreements found while checking S001 (for whoever next edits that file; not changed here): Dialga/Palkia need no National Dex (ST-43); static legendaries and roamers do respawn after each Hall of Fame for all of Giratina, Uxie, Azelf, Dialga, Palkia, Heatran, Regigigas, Mesprit, Cresselia and the birds (ST-38); Rotom is Lv 20, Spiritomb Lv 25, Drifloon Lv 15; the Day Care is in Solaceon, not on Route 209.

Sources added in this pass: S100 = Serebii Sinnoh Pokéarth, Oreburgh Gate page (`www.serebii.net/pokearth/sinnoh/4th/oreburghgate.shtml`, read once, no gating detail). All other answers are S001 (commit 518e406).
