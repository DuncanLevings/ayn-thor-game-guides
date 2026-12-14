# Achievements — Pokémon Platinum (US Rev 1)

Methods for the 101 RetroAchievements in `coverage.json` (`achievements`), written 2026-12-13. Checklist content only (no account, no Hardcore). Everything is paraphrased; the raw list is private (`source-notes/raw/S070-retroachievements-platinum-p01.md`). Stage IDs are `stages.md` (ST-nn). Claim IDs: `systems.md` (SY-nn), `missables.md` (MS-nn), `endgame.md` (EG-nn), `rates.md` (RT-nn). Evidence paths are in S001 (the decompilation, commit 518e406, folder `research/source-notes/cap/pokeplatinum`) unless stated. New sources are S120 to S124 at the end.

Owner rules applied: starter Chimchar; the console clock is never changed; daily and calendar content is kept as daily, skippable steps; every achievement possible on one cartridge is kept as optional and skippable, except "Shiny Hunter" (excluded, AC-055).

## Verdict summary

- **Method written, doable on one cartridge, no clock change:** 95 of 101 (AC-055 excluded by the owner; AC-064 to AC-066, AC-068 and AC-070 impossible, settled 2026-12-13 for the Regis). Of the earlier 98, nine carried a flagged open point or a definition risk (AC-064 to AC-066, AC-086, AC-089, AC-090, AC-092, AC-099, AC-100), all listed in `to-confirm.md`.
- **Impossible on one cartridge (recommend `excluded` in coverage.json):** AC-068 (Shaymin tablet) and AC-070 (Arceus flute); both need a Mystery Gift item. See their entries.
- **Impossible only as worded, partial otherwise:** AC-089 (fully furnish the Underground base) depends on what "fully" means: 10 slots are reachable alone, 15 are not. AC-090 depends on which traps the set calls multiplayer. Both are flagged in `to-confirm.md`.
- **Needs a firmware setting, not a clock change:** AC-100 (birthday). The console owner birthday is a normal DS profile setting, not the clock; the DeSmuME core's built-in firmware fixes it at June 23 with no option. See AC-100.
- **Calendar-fixed (real date, no clock change):** AC-101 (Diamond Dust, 10 dates a year), AC-100 (one date a year).
- **Biggest time sinks** (budgets, not verify flags): AC-025 (20 Hall of Fame entries), AC-085 (20 Super Contest ribbons on one Pokémon), AC-094 (seals: 7 weekdays plus 28 Unown forms), AC-092 (100 accessories, daily massage and Amity Square draws), AC-091 (₽2,500,000 and five count gates), AC-084 (8 real days), AC-018 to AC-022 (13 daily Battleground draws), AC-077 (daily random level), AC-073 (daily lottery digit), AC-028 (100-win Tower streak).

## Correction to an earlier claim

`missables.md` MS-09 says the Jubilife TV Master Ball needs a "six-digit match". The script awards it on **five** matching digits (the compared ID is the 16-bit Trainer ID, at most five digits). AC-073 gives the corrected odds.

---

## Story and league (AC-001 to AC-009)

Each is the ordinary story step. No side conditions.

| AC | Achievement | Earliest | Method | Missable? | Reliance / evidence |
|---|---|---|---|---|---|
| AC-001 | Mine Diamonds | ST-05 | Win the Oreburgh Gym (Roark) for the Coal Badge. | No | ST-05; S001 `oreburgh_city_gym` |
| AC-002 | Like Clockwork | ST-09 | Win the Eterna Gym (Gardenia), Forest Badge. | No | ST-09 |
| AC-003 | Gone to the Gym | ST-18 | Win the Veilstone Gym (Maylene), Cobble Badge. | No | ST-18 |
| AC-004 | Wrangling with Wake | ST-20 | Win the Pastoria Gym (Crasher Wake), Fen Badge. | No | ST-20 |
| AC-005 | Fear of the Dark | ST-14 | Win the Hearthome Gym (Fantina), Relic Badge. | No | ST-14 |
| AC-006 | Mine All Day | ST-27 | Win the Canalave Gym (Byron), Mine Badge. | No | ST-27 |
| AC-007 | Candice What?! | ST-32 | Win the Snowpoint Gym (Candice), Icicle Badge. | No | ST-32 |
| AC-008 | High Voltage | ST-39 | Win the Sunyshore Gym (Volkner), Beacon Badge. | No | ST-39 |
| AC-009 | And the Winner is... | ST-41 | Beat the Elite Four and Cynthia; first Hall of Fame entry. | No | ST-41 |

## Battleground rematches (AC-010 to AC-022) and rival (AC-023)

- **Earliest:** ST-52 (Battleground opens after Charon is arrested and Buck is spoken to; the gym leaders only appear after the Hall of Fame and National Dex stages, ST-48 to ST-51). SY-22.
- **Daily draw (S001 `res/field/maps/battleground/scripts.s:25-90`, `src/scrcmd.c:6761-6830`).** On the first entry of each real day the game picks four slots. Slot 1 is always a gym leader (one of 8, uniform). Slots 2 and 3 are further gym leaders, but each can come up empty. Slot 4 is one of the five partners (Cheryl, Riley, Marley, Buck, Mira) and is hidden until the matching flag is set (`FLAG_TRAVELED_WITH_CHERYL`, `FLAG_RECEIVED_RIOLU_EGG_FROM_RILEY`, `FLAG_TRAVELED_WITH_MARLEY`, `FLAG_BUCK_LEFT_BATTLEGROUND`, `FLAG_TRAVELED_WITH_MIRA`). Each present trainer is fought once per day. A declined trainer can be asked again the same day.
- **Budget (arithmetic mine, not a fact):** about 1 to 3 leaders a day, so the eight leaders take roughly 8 to 12 visit-days and the five partners about 11 (one random partner a day, coupon-collector). Visits can be done on the days a step already passes the Survival Area. Skip behaviour: each missed trainer just waits for a later draw.

| AC | Achievement | Method |
|---|---|---|
| AC-010 | Roark | Beat Roark when he is in today's four. |
| AC-011 | Gardenia | Same. |
| AC-012 | Maylene | Same. |
| AC-013 | Crasher Wake | Same. |
| AC-014 | Fantina | Same. |
| AC-015 | Byron | Same. |
| AC-016 | Candice | Same. |
| AC-017 | Volkner | Same. Volkner and Flint are first forced in the Fight Area scene (SY-23, ST-48) before rematches. |
| AC-018 | Cheryl | Needs the travel with Cheryl (ST-08). Beat her when slot 4 shows her. |
| AC-019 | Buck | Needs Buck to have left the Battleground (the Heatran step, ST-53). Slot 4. |
| AC-020 | Marley | Needs the Marley escort (ST-45). Slot 4. |
| AC-021 | Riley | Needs the Riolu Egg from Riley (ST-26, MS-06). Slot 4. |
| AC-022 | Mira | Needs the Mira escort through Wayward Cave (ST-12; S001 `wayward_cave_1f/scripts.s`, flag `FLAG_TRAVELED_WITH_MIRA`). Slot 4. |

Teams are five Pokémon at Lv 61 to 66 (SY-22; S001 `decomp-digest/bosses.md`). The 13 are repeatable, not missable. Order matters only for the flags above: do the escorts and the Riolu Egg before the Battleground opens, or the partner slot stays hidden.

### AC-023 Let's Show the World How Good We Are (rival, Survival Area)
- **Earliest:** ST-52. **Method:** talk to the rival outside the Café on a **Saturday or Sunday** (host-clock weekday); one fight per day (`FLAG_DAILY_DEFEATED_SURVIVAL_AREA_RIVAL`). With fewer than 20 league victories his team is the "Survival Area 1" set (Staraptor 61, Roserade 59 or Floatzel 59, Heracross 61, Rapidash 59, Snorlax 63, then his starter at Lv 65). Evidence: S001 `survival_area/scripts.s:105-170`, `decomp-digest/bosses.md`. Repeatable weekly.

### AC-024 Rematch of the Century (second league win)
- **Earliest:** ST-54. **Method:** after the Volkner and Flint scene (ST-48), re-challenge the Elite Four and Cynthia (SY-23, RT-05). A win enters the Hall of Fame again. Repeatable. The second win is the whole condition.

### AC-025 Thanks for Playing, I Guess... (rival, final team)
- **Earliest:** ST-52 plus 19 more league wins. **Condition:** `GetLeagueVictories` reads the Hall of Fame entry count; the rival uses his "Survival Area 2" team from **20 entries**. The Chimchar-line version of that team is Staraptor 81, Roserade 79, Heracross 81, Rapidash 79, Snorlax 83, Empoleon 85 (hold Sitrus Berry). Evidence: S001 `survival_area/scripts.s:153-170`, `src/scrcmd.c:6259`; `decomp-digest/bosses.md` "rival survival area 2 chimchar".
- **Method:** repeat the AC-024 loop until the Hall of Fame holds 20 entries, then beat him on a Saturday or Sunday. The same loop pays the Piano (10 entries, SY-29) and AC-091.
- **Budget:** about 19 more E4 runs, RT-05 gives per-run time; the largest single time block in this file. **If skipped:** only this achievement and the Piano (10) are lost.

---

## Battle Frontier (AC-026 to AC-038)

Earliest: ST-56 (Frontier opens from the first Fight Area visit, ST-48). Prints, BP and team rules: SY-20, EG-02 to EG-08, RT-20, RT-23, RT-28. Brains appear only in Single mode at the 21st and 49th battle (Hall: 50th and 170th). Streaks are saved; a loss ends the streak.

| AC | Achievement | Method and numbers | Evidence |
|---|---|---|---|
| AC-026 | Tower Silver Print | Beat Tower Tycoon Palmer at the **21st** win of a Single streak. Also gives the Ability Ribbon (AC-086). | SY-20; `src/battle_tower.c:813-827` |
| AC-027 | Tower Gold Print | Beat Palmer again at the **49th** win (Heatran, Cresselia, Regigigas). Also the Great Ability Ribbon. | SY-20, EG-08 |
| AC-028 | 100-win Tower streak | 100 wins in a row in **Single**. Includes the 21st and 49th. Also Trainer Card star 3. | RT-23, EG-12; `src/trainer_case.c:104` |
| AC-029 | Factory Silver Print | Beat Thorton at the 21st win (Factory uses rentals; no team needed). | SY-20, EG-08 |
| AC-030 | Factory Gold Print | 49th win. | EG-08 |
| AC-031 | 30 swaps in one Factory streak | Swap one rental after each win and reach 30 swaps; a Gold run (49 wins) passes it. A swap is offered once per won battle. Count swaps as you go. | EG-08 item 1; not decoded further (S003 note) |
| AC-032 | Hall Silver Print | **50 wins in a row** in Hall Singles; Argenta is the 50th. | SY-20; `src/overlay104/frscrcmd_battle_hall.c:262-270` |
| AC-033 | Hall Gold Print | **170 wins in a row** (17 types x 10 ranks), one Pokémon throughout. | RT-28 |
| AC-034 | Castle Silver Print | Beat Darach at the 21st win. | SY-20 |
| AC-035 | Castle Gold Print | 49th win. | EG-08 item 4 |
| AC-036 | 1,500 Castle Points at once | CP are kept across the streak and shown in the CP menu. Per battle you earn (S001 `src/overlay104/battle_castle.c:451-545`): 3 per living Pokémon, plus 3 per Pokémon at full HP (2 at half or more, 1 below), plus 1 per Pokémon without status, plus 8 / 6 / 4 if the team lost at most 5 / 10 / 15 PP, plus 7 per opponent you chose to face at +5 levels. Maximum about 50 for a 3-Pokémon team; a clean no-spend fight is about 27 to 30. So about 50 wins without spending, or about 30 wins using the +5 option. **Do not spend CP** (healing, previews). Best done as the Silver or Gold run extended. | `battle_castle.c:451`; EG-08 item 4 |
| AC-037 | Arcade Silver Print | Beat Dahlia at the 21st win. | SY-20 |
| AC-038 | Arcade Gold Print (1CC) | 49th win. | EG-08 item 3 |

**Order that saves time (recommendation, EG-08):** Factory first (no team), then Tower, Arcade, Castle, Hall. Because Tower, Castle and Factory runs reach 49 wins anyway, take AC-031 and AC-036 inside those runs.

---

## Legendaries, roamers and special catches (AC-039 to AC-056)

Legendary resets are optional and allowed (owner rule, `intake.md`); soft reset only before the fight (MS reset notes). The resettable ones respawn after each new Hall of Fame entry (missables.md "Hall of Fame reset rules").

| AC | Achievement | Earliest | Method and conditions | Missable? | Reliance |
|---|---|---|---|---|---|
| AC-039 | Giratina | ST-37 | Catch it after defeating Cyrus in the Distortion World (Altered Forme Lv 47 at Turnback Cave if missed). | Resettable | MS-10, ST-44 |
| AC-040 | Dialga | ST-43 | Post-game, Hall of Fame, Celestic elder, then the Adamant Orb on Spear Pillar's blue portal. | Resettable | MS-12, ST-43 |
| AC-041 | Palkia | ST-43 | Same with the Lustrous Orb and the pink portal. Only one of the two Orbs is needed per attempt. | Resettable | MS-12 |
| AC-042 | Heatran | ST-53 | Stark Mountain back room, after the Charon scene and speaking to Buck; retried on the spot after a blackout. | Resettable | MS-17 |
| AC-043 | Uxie | ST-38 | Lake Acuity cave once the Galactic HQ lake trio is freed. | Resettable | MS-13 |
| AC-044 | Mesprit | ST-38, ST-47 | It roams after the first meeting (Lake Verity cave); track it with the Pokétch Marking Map. Reset before the encounter that starts the roaming. | Resettable (only if KO'd) | MS-14, SY-28 |
| AC-045 | Azelf | ST-38 | Lake Valor cave. | Resettable | MS-13 |
| AC-046 | Cresselia | ST-46 | Fullmoon Island (needs the Hall of Fame and the National Dex), then it roams. | Resettable | MS-15 |
| AC-047 | Articuno | ST-47 | Talk to Oak in Eterna after the Pal Park lobby visit (AC-072); roams; Marking Map. | Resettable | MS-16 |
| AC-048 | Zapdos | ST-47 | Same. | Resettable | MS-16 |
| AC-049 | Moltres | ST-47 | Same. | Resettable | MS-16 |

### AC-050 Balloon Boy (Drifloon, Friday)
- **Earliest:** ST-07 (Valley Windworks outside). **Method:** on a **Friday** (host-clock weekday), go outside the Windworks and interact with the Drifloon; it is a Lv 15 fixed battle. One try per Friday if it flees or faints; it stays after a flee. Weekly. S001 `valley_windworks_outside/scripts.s:146`; MS-20.

### AC-051 totally_not_a_virus.exe (Rotom)
- **Earliest:** ST-10 (after the Eterna Galactic Building). **Method:** Old Chateau, second-floor back room TV, **20:00 to 03:59** (host clock). Lv 20. One attempt per day (`FLAG_DAILY_BATTLED_OLD_CHATEAU_ROTOM`); stops after a catch. MS-18. Evidence: `old_chateau_back_middle_west_room/scripts.s:11-35`.

### AC-052 Royal Reel-In (level 100 Magikarp, Resort Area)
- **Earliest:** ST-50. **Needs:** the Super Rod (Fight Area fisherman, ST-48) and the Resort Area water.
- **Odds (S001 `res/field/maps/resort_area/encounters.json`, `src/overlay006/wild_encounters.c`):** the Super Rod table has five Magikarp slots with level ranges 40 to 60, 30 to 70, 20 to 80, 10 to 90 and **1 to 100**. A hooked fish picks the slot 40 / 40 / 15 / 4 / **1** percent (`GetRodEncounterSlot`, Super Rod). Inside the last slot the level is uniform from 1 to 100, so about 1 in 100 for Lv 100. A lead Pokémon with **Hustle, Vital Spirit or Pressure** forces maximum level half the time (`GetWildMonLevel`), which makes it about 50.5 percent per last-slot fish, roughly 1 Lv 100 Magikarp per 200 hooked fish. Without such a lead about 1 per 10,000.
- **Method:** put a Hustle, Vital Spirit or Pressure Pokémon first (check the Summary screen), fish with the Super Rod at the Resort Area, catch the Lv 100 Magikarp. It is a normal catch (Magikarp catch rate 255). Budget only, luck-driven; not a verify.
- **Skip:** none lost but this achievement.

### AC-053 Not You Again! (Feebas)
- **Earliest:** ST-30 (Mt. Coronet B1F lake, needs Surf). **Method:** four water tiles in the B1F lake hold Feebas on a given day; they are re-drawn each real day from the day's shared number (`src/overlay006/feebas_fishing.c`). On a Feebas tile each cast has a 50 percent chance; any rod works; Lv 10 to 20. The tiles are four from four equal groups of the lake's 528 fishable tiles, so check the whole lake: fish each tile region until a bite shows Feebas. Daily, no deadline.

### AC-054 Glutton for Honey (Munchlax)
- **Earliest:** ST-07 (Honey from the Floaroma Meadow stall; trees from ST-08 onward). **Method:** slather Honey on a **Munchlax tree** and return 6 to 24 hours later (RT-24). Exactly four of the 21 trees are Munchlax trees, chosen by the full 32-bit Trainer ID (which the owner cannot read, SY-14), so slather several. A Munchlax tree has a 1 percent Munchlax chance per slather, and a 3-shake slathering marks a Munchlax roll. About 100 slatherings, cheap in Honey (₽100 each). Spread over several visits. SY-14, RT-24.

### AC-055 Shiny Hunter — **excluded by the owner** (research gate Q4). No method.

### AC-056 Learning to Interrobang (Unown ! or ?)
- **Earliest:** ST-19 (Route 214), after ST-16 (Solaceon Ruins).
- **Gate (S001 `route_214/scripts.s:11-35`, `src/pokedex.c:150`):** the Route 214 Ruin Maniac cave warp depends on Unown forms **seen**: under 10 it is a short cave, 10 to 25 a long cave, **26 or more the Maniac Tunnel**, which leads to the secret Solaceon Ruins room. So first see all 26 letters.
- **The 26 letters (S001 `solaceon_ruins_*/encounters.json`, `src/overlay006/wild_encounters.c:116-140`):** the 12 dead-end side rooms offer only the 20 letters A, B, C, G, H, J, K, L, M, O, P, Q, S, T, U, V, W, X, Y, Z. The six main-path rooms each offer one letter: room 2 F, room 3 R, room 4 I, room 6 N, room 5 E, room 7 D (the path spells F-R-I-E-N-D in play order). Seeing a form in the wild counts; catching is not needed.
- **The ! and ?:** only the secret room (`solaceon_ruins_maniac_tunnel_room`) offers the last table, `!` or `?`, Lv 20 up, land rate 10 (low, so budget steps). Catch one.
- **Skip:** loses AC-056 and the two seals in AC-094.

---

## Trades and gifts (AC-057 to AC-063)

All four trades keep the NPC's fixed IVs and OT; the Pokémon you give is lost (MS-08). One-time each, no deadline. The OT IDs below also help the lottery (AC-073).

| AC | Achievement | Earliest | Give / get / where | OT ID |
|---|---|---|---|---|
| AC-057 | Wait a Few More Levels! | ST-05 | Give a Machop, get Abra (Kazza, Oran Berry): Oreburgh City house N of the Mart. | 25643 |
| AC-058 | The Pitch Perfect Bird | ST-10 | Give a Buizel, get Chatot (Charap, Leppa Berry): Eterna Condominiums 1F. | 44142 |
| AC-059 | Can't Wait to Have a Gengar... Right? | ST-32 | Give a Medicham, get Haunter (Gaspar, Everstone): Snowpoint City W house. Medicham needs a trained Meditite (evolves at Lv 37). | 19248 |
| AC-060 | Omelette du Fromage | ST-49 | Give a Finneon, get the German Magikarp (Foppa, Lum Berry): Route 226 house (Meister). | 53277 |
| AC-061 | Evolution Methods Not Included! | ST-14 | Hearthome City NW house, Bebe: Lv 20 Eevee; needs a free slot; one only (`FLAG_RECEIVED_HEARTHOME_CITY_NORTHWEST_HOUSE_EEVEE`). | n/a |
| AC-062 | No Gambling Required | ST-18 | Veilstone City house N of the Pokémon Center: Lv 25 Porygon; needs a free slot. | n/a |
| AC-063 | An Aura is Emanating | ST-26 | Iron Island B2F left room, Riley gives the Riolu Egg; take 5 or fewer Pokémon in; he waits if the party is full. | n/a |

Evidence: S001 `res/npc_trades/*.json`; MS-03, MS-04, MS-06, MS-08. The Abra and Haunter you receive differ in OT from you, so they feed the lottery.

---

## "Memory" examinations and Pal Park (AC-064 to AC-072)

| AC | Achievement | Earliest | What triggers it | Verdict |
|---|---|---|---|---|
| AC-064 | Regirock | ST-50 | Rock Peak Ruins (Route 228 cave). Post-game (`FLAG_GAME_COMPLETED`). Walk onto each of the 8 lit tiles; when all are lit the statue examination shows the Regirock text. The fight itself needs a Pokémon that has the fateful-encounter Regigigas in the party, which is not obtainable (MS-22). | Examining and stepping: possible. See `to-confirm.md` (AC-064 to AC-066). |
| AC-065 | Regice | ST-30 | Mt. Coronet Iceberg Ruins; same mechanics. Reached from the north passage (ST-30) once the Hall of Fame flag is set. | Same. |
| AC-066 | Registeel | ST-26 | Iron Island Iron Ruins; same mechanics (ST-26, needs Iron Island access). | Same. |
| AC-067 | Regigigas | ST-55 | Snowpoint Temple 1F statue. The temple opens after the Hall of Fame and National Dex stages (ST-42); the statue message is a plain examination (`snowpoint_temple_1f/scripts.s`). | Possible. |
| AC-068 | Shaymin | n/a | Oak's line "examine this stone tablet" on Route 224 plays only when the player has Oak's Letter and the Shaymin distribution event is active (S001 `route_224/scripts.s:12-24`: `CheckItem ITEM_OAKS_LETTER`, `CheckDistributionEvent DISTRIBUTION_EVENT_SHAYMIN`). Oak's Letter comes from Mystery Gift only. | **Impossible on one cartridge.** Recommend `excluded`. |
| AC-069 | Darkrai | ST-25 | Canalave City, the locked door message "The door is tightly shut" (`CanalaveCity_Door`, an unconditional event message). Walk to the door and read it. | Possible. |
| AC-070 | Arceus | n/a | The Azure Flute needs the Azure Flute item (S001 `src/main_menu/main_menu_util.c:554` gives it only via Mystery Gift) and an active Arceus distribution event; the "failed" message is the flute's wrong-place reply. | **Impossible on one cartridge.** Recommend `excluded`. |
| AC-071 | Spiritomb | ST-15 | The Route 208 Black Belt gives the Odd Keystone free (ST-13, `route_208/scripts.s:34`). Examine the broken tower on Route 209 (Hallowed Tower) holding it; the prompt "perfect fit for the Odd Keystone" appears. Answering No keeps the Keystone; the Spiritomb itself needs 32 other players (MS-19). | Possible. |
| AC-072 | Pal Park | ST-42 | Enter the Pal Park lobby on Route 221 (needs the National Dex). Oak's lobby speech is the trigger. No GBA cartridge needed to enter. | Possible. |

Notes: the Regi rooms need no Braille or item in S001; what the statue checks is `FLAG_GAME_COMPLETED` and the lit tiles. "Memory of Regirock/Regice/Registeel" wording in the set is "solve", so the likeliest trigger is the dot puzzle plus the statue; both are done in one visit (the dots only advance after the game is completed). The exact RA trigger is not visible to us (to-confirm).

## Daily, calendar and small-town gifts (AC-073 to AC-083)

### AC-073 Luck of the Draw (Jubilife TV lottery)
- **Earliest:** ST-03 (Jubilife TV 1F lottery man). **Method:** each real day (day rollover on the host clock) the game picks a 16-bit lucky number (`system_vars.c:241-255`). Talk to the lottery man; he compares its **last 1 to 5 digits** against the Trainer ID of **every non-Egg Pokémon you own, in the party or in any PC box** (`src/scrcmd_jubilife_lottery.c:25-100`). Prize by matching digits: 1 Ultra Ball, 2 PP Up, 3 Exp. Share, 4 Max Revive, **5 Master Ball**. One prize per day (`FLAG_DAILY_RECEIVED_LOTTERY_PRIZE`); you may re-read today's number without drawing. A prize that does not fit the bag is held and given next visit.
- **Odds:** any match wins an Ultra Ball, so the achievement is met by a last-digit match: 10 percent per day for each distinct last digit among your owned Pokémon's IDs. Your own Trainer ID gives one digit. The four NPC-trade Pokémon (AC-057 to AC-060) end in 3, 2, 8 and 7 (OT IDs 25643, 44142, 19248, 53277), so owning all of them plus yours gives up to five distinct digits, about 40 to 50 percent per day. Keep the traded Pokémon in a box. Without them it is about 10 percent per day, about 10 days of visits.
- **Missable:** no. Daily. **Budget:** calendar days only.

### AC-074 Getting the Scoop (Solaceon newspaper)
- **Earliest:** ST-16 (Solaceon Town, Pokémon News Press). **Method:** the editor names one random species you have **seen** that is in the Sinnoh Pokédex (`GetRandomSeenSpecies`, `src/scrcmd.c:5365`). Bring it **in your party the same calendar day** (the 1-day deadline counts real day changes, `src/unk_020559DC.c:96-104`), talk again, and he rewards three random Poké Balls and a Heart Scale. A failed day resets with a new assignment next time; one reward a day.
- **Easy start:** do it at the very first visit, when you have seen only a few species and own most of them, then the random pick is very likely a Pokémon you hold. The first talk also starts the first assignment (`FLAG_TALKED_TO_POKEMON_NEWS_PRESS_GYM_GUIDE`).
- **Missable:** no. Daily.

### AC-075 The Starlys and the Combees (Macho Brace)
- **Earliest:** ST-20 (Pastoria City middle house, bug catcher). **Method:** the first talk explains the task. On a later talk have **both a male and a female Combee in the party** (`CheckPartyCombeeGenderCount`); he gives the Macho Brace once (`FLAG_RECEIVED_PASTORIA_CITY_MIDDLE_HOUSE_MACHO_BRACE`). A female Combee is 12.5 percent of Combee (87.5 percent male). Combee come from honey trees (SY-14, RT-24) and the Great Marsh daily table is not needed. Needs a free bag slot. Evidence: `pastoria_city_middle_house/scripts.s:14-50`.
- **Missable:** no.

### AC-076 Friendship Is Great (Celestic Great Ball)
- **Earliest:** ST-22 (Celestic Town Pokémon Center 1F, man by the counter). **Method:** put the Pokémon with friendship **150 or more** first in the party (the check reads the first non-Egg Pokémon). He gives a Great Ball; once a day (`FLAG_DAILY_RECEIVED_CELESTIC_TOWN_POKECENTER_1F_GREAT_BALL`). Friendship 50 to 149 only gets a hint. Raise friendship by walking, levelling or the Veilstone massage (SY-05). Evidence: `celestic_town_pokecenter_1f/scripts.s:25-60`.

### AC-077 Lucky Number (Route 221 Black Belt)
- **Earliest:** ST-24 (Route 221 house, Surf south of Sandgem). **Condition (S001 `route_221_house/scripts.s:9-46`, `src/system_vars.c:267-272`):** each real day the man names a random level from **2 to 99** (uniform). If **any one party Pokémon is exactly that level**, he gives the next reward in a fixed cycle: **Black Belt first**, then Expert Belt, then Focus Sash, one per day (`FLAG_DAILY_RECEIVED_ROUTE_221_HOUSE_REWARD`). A full bag stores it.
- **Odds:** with six different levels in the party, about 6 in 98 per day. **Better:** keep a spare low-level Pokémon (a freshly hatched Lv 1 or a low catch) and raise it to today's level with Rare Candies after reading the number, or bring a team spread across levels. Reading the number is free. Budget is calendar days; skipping loses only this achievement.
- **Missable:** no.

### AC-078 Mysterious Plates (all 16 Plates)
- **Earliest:** ST-05 onward; the last ones are post-game. Each is a fixed pickup (S001 `decomp-digest/maps.md`, `res/field/maps/*`). "Hidden" ones need the Pokétch Dowsing Machine (or searching).

| Plate | Where | Stage | Notes |
|---|---|---|---|
| Insect | Eterna Forest, hidden | ST-08 | Cut path. |
| Spooky | Amity Square item | ST-14 | Lead must be an allowed small Pokémon. |
| Mind | Solaceon Ruins final room (item) | ST-16 | With HM05. |
| Fist | Route 215 item | ST-17 | |
| Toxic | Great Marsh area 2, hidden | ST-20 | Costs a Safari entry. |
| Draco | Eterna City, hidden north of the statue | ST-09 | |
| Dread | Old Chateau west back room (item) | ST-10 | Cut path; `FLAG_OBTAINED_OLD_CHATEAU_BACK_WEST_ROOM_DREAD_PLATE`. |
| Meadow | Route 210 north, hidden | ST-22 | Needs Waterfall (ST-39); revisit. |
| Earth | Oreburgh Gate B1F (item) | ST-27 backtrack | Strength and Rock Smash. |
| Splash | Route 220 (item) | ST-24 | Surf. |
| Iron | Iron Island B2F left room, hidden | ST-26 | |
| Icicle | Route 217 west house hiker, after you hold HM08 | ST-31 | Gift (`route_217_west_house/scripts.s:8-35`). |
| Zap | Sunyshore City, hidden | ST-39 | |
| Stone | Mt. Coronet 4F rooms (hidden) | ST-43 | Behind Waterfall. |
| Sky | Pokémon League outside, hidden | ST-41 | |
| Flame | Stark Mountain room 2, hidden | ST-51 | Post-game. |

All 16 are one-time pickups; none is missable once reachable. The Underground can also dig them, once each (SY-17). Coverage tracked in `coverage-research.md` section 6.

### AC-079 An Explosion of Luck (TM64 Explosion, Game Corner)
- **Correction to SY-19:** TM64 is **not** a prize-exchange item in S001. It is a gift from the Game Corner **coins clerk** after **ten straight slot-machine bonus rounds in one session** (S001 `game_corner/scripts.s:102-215`; `src/unk_0203D1B8.c:1519`; the in-game text says "ten straight bonus rounds"). The best streak is stored (`VAR_CONSECUTIVE_BONUS_ROUND_WINS`, needs 10); if the bag is full the gift waits (`FLAG_SAVED_GAME_CORNER_TM64`). Check the prize exchange list separately; this US Rev 1 map has the Game Corner.
- **Earliest:** ST-18 (Veilstone Game Corner). **Needs:** the Coin Case (Veilstone SE house clown, a 50 percent left/right guess (`GetRandom 2`) that can be retried) and coins (₽1,000 per 50, ₽10,000 per 500; case holds 50,000).
- **Method:** play a slot machine; line up sevens while Clefairy appears to start the bonus round; during the bonus round stop the reels in the order Clefairy points. 10 uninterrupted bonus rounds, then talk to the coins clerk. Skill plus luck; the slot RNG and hit rates were not decoded (S001 `src/overlay101/ov101_021D1A28.c`). Budget only.

### AC-080 Seven Star Special (Seven Stars Restaurant, 5 wins in one visit)
- **Earliest:** ST-19 (Grand Lake Hotel restaurant at Valor Lakefront). **Rules (S001 `restaurant/scripts.s:29-130`):** open **09:00 to 22:59** (outside it you are warped out). Each real day five of the nine trainer pairs are present (VAR 5); each pair is **one double battle** (two trainers, Lv 24 to 31), so the daily maximum is five battles. Defeated flags reset at the day change. A pair refuses you with only one Pokémon able to fight (`CountAliveMonsExcept`). **Beat all five without leaving the restaurant** (no blackout, no exit). Heal in the restaurant is not available; carry healing items.
- **Method:** enter at 09:00 or later, take all five double battles in a row. Daily; failed days just retry tomorrow. Level guide from the trainer list: Ismael 28, Harley 26, Roman 26, Kylie 26, Leonardo 27, Rebecca 27, Eugene 28, Alison 28, Esteban 26, Meredith 26, Emanuel 28 (plus Bronzor), Blythe 25, Darryl 26, Valerie 26, Kendrick 31, Gabriella 26, Emilio 27, Kaylee 26.

### AC-081 Clefairy Used Protect! (Mansion rich kids)
- **Earliest:** ST-21 (Pokémon Mansion, the west maid in the Trophy Garden side). **Method (S001 `pokemon_mansion/scripts.s:14-205`):** once per real day the west maid offers the "5-Maid Knockout Exact-Turn Attack Challenge". The five maids are single battles (Clefairy Lv 25, 27, 29, 31, 33). A target total of **5 to 9 turns** is drawn each day (shown before you accept; saying No costs nothing). Your **total turns across the five fights must equal the target exactly**; a turn is one move, item use or switch for both sides. The game shows your running total after the fourth maid. Hit it and you fight Rich Boy Liam or Rich Girl/Lady Celeste (Blissey Lv 35, holds Rare Candy).
- **Method tips:** if a fight is going too fast, spend a turn on an item or a switch to pad the count; if too slow, use a strong move. Accept only on a target you can reach: 5 needs every maid down in one turn each. A failed attempt locks the day (the Liam/Celeste trainer flags are set at the start) and retries tomorrow.
- **Missable:** no. Daily.

### AC-082 Footprints in the Sand (Footprint Ribbon)
- **Earliest:** ST-19 (Dr. Footstep's house, Route 213). **Method:** put a Pokémon with **friendship 255** first in the party (first non-Egg). Talk to him; he reads the footprints and gives the Footprint Ribbon (`footstep_house/scripts.s:14-420`). Friendship below 255 gives only a comment. Use the Veilstone massage (daily, +3), levelling and Soothe Bell (SY-05). The ribbon is given once per Pokémon.

### AC-083 Smogon Approved (Effort Ribbon)
- **Earliest:** ST-39 (Sunyshore market, woman near the seal shop). **Condition:** the first non-Egg Pokémon must have **510 total EVs** (`MAX_EVS_ALL_STATS`, `sunyshore_market/scripts.s:17-45`; SY-04). Use vitamins and Power items (RT-10, RT-11). One ribbon per Pokémon. No decay.

## Ribbons (AC-084 to AC-087)

### AC-084 Mood Swings (seven daily ribbons from Julia)
- **Earliest:** ST-39 (Sunyshore City, northeast house, Julia). **Method (S001 `sunyshore_city_northeast_house/scripts.s`):** the **first visit gives nothing** and only asks you to return tomorrow. After that, once per real day, her story gives a ribbon to the **first non-Egg Pokémon in the party**, by **weekday on the host clock**: Sunday Smile, Monday Alert, Tuesday Shock, Wednesday Downcast, Thursday Careless, Friday Relax, Saturday Snooze. A ribbon already held is not given twice. So you need the same Pokémon in the lead slot on seven different weekdays: **at least 8 real days** (first visit plus each weekday once). Then open its Summary and view the ribbon page.
- **Missable:** no; it only costs calendar days. Skipping loses AC-084 and counts toward AC-087's ten-ribbon entry.

### AC-085 Sinnoh's Got Talent (every contest ribbon on one Pokémon)
- **Earliest:** ST-14 (Hearthome Super Contest Hall); Master Rank is post-game work (RT-27). **Set:** 20 ribbons = 5 categories x 4 ranks (Normal, Great, Ultra, Master). A Pokémon can enter a rank only after it holds that many ribbons **in that same category** (rank index 0, 1, 2, 3; S001 `src/applications/party_menu/main.c:1127-1160`), so each category is four wins in order. All 20 on **one** Pokémon is the achievement.
- **Constraints worth planning:** every Poffin raises **sheen** and a Pokémon at sheen 255 refuses more; conditions cap at 255 (SY-18, SY-27). Cooked Poffins (smoothness floor 15) are the route; vendor Poffins run out of sheen first. Opponents' best result is 6 hearts in a category after the Hall of Fame, plus Fantina, Johanna or Jasmine in Master contests (SY-27, S112).
- **First wins also pay 20 accessories** (AC-092).
- **Budget:** about 3 hours per category from Normal to Master (RT-27 x 5), so about 15 hours plus Poffin work. The biggest ribbon block. One Master win sets Trainer Card star 4 (EG-12).

### AC-086 Jack of All Trades (every Battle Tower ribbon possible on one Pokémon)
- **The set (S001 `src/ribbon.c:396-440`, `src/battle_tower.c:813-861`):** six ribbons: Ability, Great Ability, Double Ability, Multi Ability, Pair Ability, World Ability. On one cartridge four are reachable:
  - **Ability:** beat Palmer in a Single streak at the 21st win (AC-026), with the Pokémon in your team.
  - **Great Ability:** beat Palmer again at the 49th win (AC-027).
  - **Double Ability:** reach a streak of **50** in Tower **Double** mode (`startingStreak + currentBattle >= 50`).
  - **Multi Ability:** streak of 50 in **Multi** mode with an NPC partner (Riley, Marley, Cheryl, Buck, Mira, EG-04/S003).
  - **Pair Ability** (link multi, another player) and **World Ability** (Wi-Fi) are impossible on one cartridge.
- **Method:** keep one Pokémon in every Tower run. The ribbon goes to each team member of the run that earned it. The achievement says "possible", so the four count; confirmed by S070 comments (owner paste 2026-12-13): players earned it with Single, Double and Multi runs. Needs Tower Single, Double and Multi runs of 50: about 150 battles at about 3.5 hours per 100 (RT-23).

### AC-087 Top Percent (Gorgeous Royal Ribbon)
- **Earliest:** ST-50 (Resort Area, Ribbon Syndicate). **Entry (S001 `resort_area_ribbon_syndicate_1f/scripts.s:26-42`):** the party must hold at least **10 ribbons** in total (`CountPartyRibbons`; ST-50 note). Ribbons from AC-082 to AC-085 and the Sinnoh Champion Ribbon cover it (count distinct ribbon types in the party).
- **Purchase (same file, `:60-140`):** the cashier sells ribbons to your **first non-Egg** Pokémon in sequence: **Gorgeous Ribbon ₽10,000, then Royal Ribbon ₽100,000, then Gorgeous Royal Ribbon ₽999,999**. Total ₽1,109,999. Each step needs the previous. View the ribbon page on the Summary while you are there. Repeatable gift for one Pokémon only; ₽1,109,999 comes from the E4 loop (RT-05, RT-19).

---

## Underground, villa, accessories, Pokétch, seals (AC-088 to AC-094)

### AC-088 Fortune IV (four items in one wall)
- **Earliest:** ST-09 (Explorer Kit from the Underground man in Eterna). **Method (S001 `src/underground/mining.c:1904-1930`):** each wall holds **2, 3 or 4 items with equal chance** (the very first wall always has 3). Dig until you reach a wall with four items on the status display, then recover all four before the wall collapses (wall points 196: pickaxe 4, hammer 8, SY-17). Items count whether spheres, shards or other finds. Expect one wall in three; each dig starts a fresh wall after the daily regeneration of spots. Repeatable, no deadline. Untried: whether the item count appears on screen before digging (mine reading says yes, `ctx->itemCount` is printed, `mining.c:1528`).

### AC-089 Home Away from Home (fully furnish the secret base)
- **Earliest:** ST-09 (Underground; the Eterna man's missions give the base furniture: Plain Table, Wooden Chair, Small Bookshelf, Buneary Doll, then a doll of your starter; Digger Drill from the bury-sphere mission, S001 `eterna_city_underground_man_house/scripts.s`). Buy more goods from the 8 goods vendors (their stock changes daily).
- **Capacity (S001 `src/underground.c:1112-1125`):** the placed-goods limit is **10** with no captured flags, **12** with the Bronze flag (1 captured) and **15** with Silver or better (3+). Capturing flags needs other players (SY-17). So **10 slots can be filled alone; 15 cannot.** If "fully furnish" means filling the current limit, it is doable (10 goods placed); if it means 15, it is impossible on one cartridge. The achievement text does not say; flagged in `to-confirm.md`. Work as if 10 and treat the rest as a later check.

### AC-090 Secret Squares (one of every single-player trap)
- **Traps in the code (S001 `generated/traps.txt`, `src/underground/traps.c:1238`):** 26 obtainable trap types (excluding unused dummy ids): Move Up, Right, Down, Left; Hurl Up, Right, Down, Left; Hole; Pit; Reverse; Confuse; Smoke; Big Smoke; Bubble; Flower; Alert 1, 2, 3, 4; Ember; Fire; Rock; Rockfall; Foam; Leaf. The Digger Drill is excluded by the achievement. All of them can be bought or dug alone.
- **Sources:** (1) Underground wall and floor spots (traps appear as mining spots and buried traps, `traps.c:1238`); (2) the 8 trap vendors (each stocks the Digger Drill plus a daily-random set, paid in spheres; the Underground seed advances with real days, `underground.c:231`, `vendors.c:125`); (3) the Underground man's missions give Move Up, Bubble and Leaf. A trap carrying cap is 40 (S120).
- **"Multiplayer traps":** the set excludes them but does not name them. The likeliest meaning is the four **Alert** traps, which broadcast a message to every connected player (`traps.c` alert task). Settled 2026-12-13 (S070 comments, owner paste): the excluded ids are Warp, Hi-Warp, Run, Fade, Slow and Radar traps plus the Digger Drill, none of them obtainable alone, so all 26 obtainable traps including the four Alert traps are needed.
- **Budget:** vendor stock and spot spawns change daily, so it is a calendar-days task (a few weeks of visits is typical; no rate decoded).

### AC-091 Millions Well Spent (every villa furniture)
- **Earliest:** ST-50. Full table and gates in SY-29 (total ₽2,500,000 for 20 pieces, S001 `villa/scripts.s:1687-1820`, `src/overlay005/ov5_021F6454.c:741-820`). Gates beyond money: Music Box needs the Rack; Piano needs **10 Hall of Fame entries** (AC-024 loop); Guest Set needs **50 Battleground battles**; Tea Set needs the Guest Set; Wall Clock needs **50 berries planted**; Masterpiece needs **30 Eggs hatched**; Chandelier needs **300,000 steps**; the Bust needs one win at each of the five Frontier facilities, and the silver Bust needs one silver print. Most gates overlap with AC-025, AC-018 to AC-022 (Battleground) and breeding; steps overlap with AC-096. Long calendar plus money; skip by not buying.

### AC-092 Beauty Queen (every accessory possible with your starter)
- **The set:** 100 accessories in S001 `include/constants/accessories.h`. With **Chimchar**, 95 are obtainable and 5 are not: Crown and Tiara (given only for a FireRed or LeafGreen cartridge in the GBA slot, `pal_park_lobby/scripts.s:495-520`), Comet (no source in S001; Mystery Gift), **Narrow Scale and Narrow Leaf** (found only by the Piplup or Turtwig line in Amity Square, `src/scrcmd_amity_square.c:35-50`). That last pair is exactly the "based on your starter" wording; the Chimchar line gives its own pool and the achievement is calibrated to that. A union computed from the code gives 95. The achievement-set definition is not visible, so the exact required count is flagged only by wording (to-confirm AC-092).
- **Where each group comes from:**
  - **Starter masks:** Jubilife TV 2F gives the mask of **your** starter (Chimchar Mask, `jubilife_tv_2f/scripts.s:26-61`); the Pastoria parasol lady gives the Piplup Mask for a Chimchar player (`pastoria_city/scripts.s:78-118`); the Veilstone Department Store 1F socialite gives the Turtwig Mask (`veilstone_store_1f/scripts.s:44-85`). One each, so all three masks are reachable.
  - **Jubilife fashion case gift:** 5 random fluffs and 5 random feathers or moustaches once (`jubilife_city/scripts.s:978-1000`; duplicates possible).
  - **Contest first wins:** 20 accessories, one per category and rank (barrettes, balloons, hats, stages; `src/contest.c:1321-1400`). They overlap AC-085.
  - **Floaroma flower shop:** 22 accessories (6 flowers, 3 specs, candy, confetti, parasol, umbrella, spotlight, cape, mike, surfboard, carpet, pipe, bed, mirror ball, photo board) for berries (1, 10, 50 or 100 each; `src/overlay007/accessory_shop.c:31-56`).
  - **Veilstone massage (ST-18):** once a day one random accessory of 16 (Pretty Dewdrop to Glitter Powder), the same list can repeat (`veilstone_city_southwest_house/scripts.s`, `scrcmd.c:5882`). 16 distinct take about 54 days on average (16 x H16, arithmetic mine).
  - **Amity Square (ST-14):** the follower finds an accessory by species pool with a 15 / 10 / 8 / 5 / 2 percent table; **pools** Chimchar line, Psyduck-Buneary-Drifloon, Pikachu-Clefairy-Pachirisu-Happiny, Jigglypuff-Skitty-Shroomish matter; a man gives one random item or one of seven accessories once a day (`scrcmd_amity_square.c:14-60,148-166`).
  - **One-offs:** Glitter Powder (Contest Hall lobby, `contest_hall_lobby/scripts.s:38`), Big Tree (Eterna Forest outside, for berries), Flag (Route 206 south gate).
- **Budget:** many calendar days (massage and Amity Square). Skip loses only this achievement.

### AC-093 App Enthusiast (every Pokétch app possible)
- 25 apps exist; **Stopwatch and Alarm Clock** appear in no S001 script and are Mystery Gift only (`res/field/scripts/common.s:587-588`, `src/scrcmd_mystery_gift.c:698-722`). The other **23 are obtainable** (the achievement says "possible"):
  - First batch (Jubilife, after the three coupons, ST-03): Digital Watch, Calculator, Pedometer, Party Status.
  - Pokétch Company president by badge count: Memo Pad (1), Marking Map (3), Link Searcher (5), Move Tester (7) (`poketch_co_1f/scripts.s:44-60`).
  - Friendship Checker: Eterna Pokémon Center. Dowsing Machine: Route 207 counterpart (ST-13). Berry Searcher: Route 208 Berry Master house. Day-Care Checker: Day Care (Solaceon). **Pokémon History: Solaceon man, needs 50 species seen.** Counter: Veilstone Department Store 2F vendor. Analog Watch: Celestic Town SW house. Coin Toss: Route 213 NE house (Grand Lake). **Matchup Checker:** catch 5 Pokémon in one Great Marsh visit (`pastoria_city_observatory_gate_1f/scripts.s:156-170`).
  - Sunyshore east house (ST-39), one per visit by nature: **Serious then Naive then Quirky** gives **Calendar, Dot Artist, Roulette** in that order, with that nature in the party each time.
  - Pal Park lobby (National Dex, ST-42): Trainer Counter (Oak), Kitchen Timer (show a Snorlax), Color Changer (then show a Kecleon).
- **Needs:** a Serious, a Naive and a Quirky Pokémon, a Snorlax (Munchlax from honey trees evolved by friendship) and a Kecleon (Great Marsh daily table). All inside the 100% scope.

### AC-094 Gotta Customize 'Em All! (every seal except Liquid, Burst, Twinkle)
- **The set (S001 `generated/seals.txt`):** 80 seals; excluding Liquid, Burst and Twinkle (never obtainable except Mystery Gift, S121) leaves **77**.
- **Seal Case:** the mother in the Solaceon east house gives the Seal Case and 5 random seals (ST-16, `solaceon_town_east_house/scripts.s:79-118`).
- **49 seals from the Sunyshore market (ST-39):** each **weekday** has its own stock of 7, ₽50 each (`include/data/mart_items.h:269-352`): Heart A to F, Star A to F, Line A to D, Smoke A to D, Electric A to D, Foamy A to D, Fire A to D, Party A to D, Flora A to F, Song A to G are all spread across the seven days. Buy on each of the **7 weekdays** (host clock). Minimum 7 real days.
- **28 seals from the Solaceon east house boy:** show him an Unown of each form (A to Z plus ! and ?), 10 seals per form on the first showing (`solaceon_town_east_house/scripts.s:12-60`). The "!" is the Shock Seal and "?" the Mystery Seal (S121). That needs a **caught** Unown of each form in your party at the time (28 catches, AC-056 route).
- **Budget:** 7 calendar days plus 28 Unown catches (the dead-end rooms give 20 letters with random spawns, rate 10 in the secret room). Skip loses this achievement.

---

## Catch-all, steps, badges and odd events (AC-095 to AC-101)

### AC-095 Gotta Catch 'Em All - Platinum (374)
- **Coverage claim:** the one-cartridge maximum with Chimchar is exactly **374** (382 species with all three starter lines, minus the six unchosen starters, minus one fossil line, `coverage-research.md` "Correction 2"). So the achievement has **zero slack**: every non-excluded `coverage.json` species must be caught. Spiritomb is excluded (MS-19), Pal Park species need a GBA slot, and the Dex completion step includes Feebas to Milotic (AC-053), the Poké Radar list (RT-21), swarms (RT-22), the Great Marsh and Trophy Garden (RT-25), honey trees (AC-054), fossil revival (the fossil matching the Trainer Card ID parity) and every static and roamer (AC-039 to AC-049). Details live in `coverage-research.md` section 2.

### AC-096 Running for the Hills (99,999 on the Pokétch step counter)
- **Earliest:** ST-03 (Pedometer). **Method (S001 `src/overlay005/field_control.c:735`, `src/applications/poketch/poketch_system.c:167-175`):** the Pedometer counts one per step on foot, on a Bicycle, or surfing (every field step), only after the Pedometer app is registered. The counter runs to 99,999 and **wraps to 0 on the next step**, so stop at 99,999 and look at the display. The reset button on the app zeroes it, so avoid pressing it. Do it beside the Egg-hatching walk (RT-14) and AC-091's 300,000 steps (game records, a separate counter). About 100,000 steps; do it as a loop near a Pokémon Center and fold it into the Egg-hatching walk.
- **Missable:** no.

### AC-097 Cleanliness Is Next to Champion-ess (all eight badges at maximum shine)
- **Earliest:** ST-39 (all eight badges), done after the Hall of Fame. **Rules (S001 `src/trainer_case_badge_dirt.c:13-43`, `include/trainer_case.h:15-19`):** each badge has a polish value up to **199**. At 190 or more it shows four sparkles. Every real day that passes removes **10** polish from every badge. Polish by rubbing the badge with the stylus (touch screen) on the Trainer Card. Because decay is 10 a day, do all eight in one sitting and check them on the Trainer Card before closing it. The achievement fires as soon as all eight are at maximum, so no later upkeep. The touch screen is the Deck's touch (PD-11 layout).
- **Missable:** no.

### AC-098 You've Met a Terrible Fate... (Old Chateau ghost)
- **Earliest:** ST-10 (Old Chateau dining area). **Method (S001 `old_chateau_dining_area/scripts.s:10-30`, `src/scrcmd.c:6322`):** every time you enter the dining area map, a 10-in-101 roll decides whether the old man appears; he then walks off and vanishes. No time or weather condition. Enter and leave the room until it triggers (about 9 entries on average). Repeatable.

### AC-099 Swamp Advertising (Croagunk laugh)
- **Earliest:** ST-20 (Pastoria City), possible before the Pastoria Gym is won and again after the Cynthia and Galactic scene at Valor Lakefront. **Method (S001 `pastoria_city/scripts.s:942-975`, `events.json` coord event):** a hidden step trigger in Pastoria City fires once per entry into the city map; there is a 10 percent chance (roll 90 to 99 of 100) that a Croagunk walks in and cries at you. The event is switched off from the moment you win the Pastoria Gym until the Valor Lakefront scene that follows it (`FLAG_BLOCK_PASTORIA_CITY_CROAGUNK_EVENT`, set in `pastoria_city_gym/scripts.s:68`, cleared in `valor_lakefront/scripts.s:118`), so try before the gym fight or after that scene. Step on the board's trigger tile, leave the map, return, repeat (about 10 tries). The exact tile is a map coordinate and is not recorded here; use the town board tile (to-confirm AC-099).

### AC-100 Where's My Cake At? (birthday talk)
- **Earliest:** after the Hall of Fame (ST-41) in Sandgem Town. **Condition (S001 `src/scrcmd.c:6061-6074`, `res/field/scripts/counterpart_talk.s:25-45`):** talk to the counterpart (Lucas or Dawn) on the day whose month and day equal the **DS owner profile birthday saved in the game**. The save copies the profile at **new game** (`src/game_start.c:152`, `src/system_data.c:29-39`) and again if the console identity or the RTC offset changes (which also starts a 24-hour time penalty, `GameTime_StartPenalty`).
- **Two plain facts:** (1) this is not a clock change; the owner birthday is the firmware profile setting. (2) The chosen DeSmuME libretro core (PD-02) with its built-in firmware has **no birthday option**: its default profile is **June 23** and the core only sets nickname and language (S123, S124; PD-03 and PD-06). So with the built-in firmware the talk only works on **June 23**, which is a real calendar date, so the earliest chance is June 23, 2027 (counterpart talk after the E4). A different date needs an external firmware file or a different DS emulator whose firmware settings allow a birthday, and that must be set **before starting the new game** (PD-03 recommends no external firmware; the Boot-into-BIOS path loads the firmware profile). **Owner decision (2026-12-13): keep June 23**, built-in firmware, no external firmware.
- **Missable:** no, once a year.

### AC-101 A Special Occasion (Diamond Dust in Snowpoint)
- **Earliest:** ST-32. **Condition (S001 `src/field_overworld_weather.c:17-420`, `res/field/maps/snowpoint_city/header.json`):** Snowpoint City's weather is read from a table by **calendar date**. It is Hailing (the "diamond dust" the TV announcer describes, `tv_programs_sinnoh_now.json`) on exactly **10 dates**: **Jan 12, Feb 27, Feb 29, Mar 15, Mar 31, Apr 22, Apr 30, Sep 2, Sep 20 and Oct 30** (Feb 29 only in a leap year). The rest of the year it snows. No time-of-day condition appears in the table.
- **Method:** be outdoors in Snowpoint City on one of those dates (the host clock) and stay at least **2 minutes**. Next dates after today (2026-12-13): **Jan 12, 2027**. The Pokétch Calendar helps; the Jubilife TV news flash also names the weather. No clock change needed. A time penalty (AC-100 note) forces the fixed January 2 weather for 24 hours, so keep the console identity stable.
- **Missable:** no.

---

## Open questions, in `to-confirm.md`

AC-064 to AC-066 (the Regi trigger), AC-068 and AC-070 (exclusion confirmation), AC-086 (Tower ribbon definition), AC-089 (fully furnish), AC-090 (multiplayer traps), AC-092 (accessory definition), AC-099 (exact tile), AC-100 (birthday and firmware). Each lists what was tried.

## Sources added

| ID | Source | Covers | Capture |
|---|---|---|---|
| S120 | Bulbapedia "Underground" (Sinnoh), read in the built-in browser | trap carry cap 40; multiplayer description (no trap list) | extraction only |
| S121 | Bulbapedia "Sticker" (Seal list, Generation IV) | Liquid, Burst and Twinkle seals unobtainable; letter, !, ? seals from Solaceon Unown | extraction only |
| S122 | Serebii `platinum/underground.shtml` | Eterna Underground Man missions; plate list | extraction only |
| S123 | libretro/desmume `desmume/src/firmware.cpp` (master) | default firmware profile birthday June 23 | extraction only |
| S124 | libretro/desmume `desmume/src/frontend/libretro/libretro.cpp` (master) | core sets only nickname and language | extraction only |

Web reads used: 7 content reads (S120 to S124 plus `Ball_Capsule` and the `NDSSystem.cpp` check that found nothing). Everything else is S001 (commit 518e406), with `res/text`, `res/pokemon/combee` and `res/pokemon/meditite` newly checked out into the private library (`git sparse-checkout add res/text res/pokemon/combee res/pokemon/meditite res/pokemon/species`).
