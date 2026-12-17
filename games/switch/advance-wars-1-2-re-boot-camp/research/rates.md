# Rates: time budgets, S-rank retries and coins

Phase-0 research file, 2026-12-17, written from the private source library only (no web). Build 1.0.0, Switch. Claim IDs `SYS-nn` are in [systems.md](systems.md); mission IDs follow [coverage-items.md](coverage-items.md) and the stages files ([AW1](stages-aw1.md), [AW2](stages-aw2.md), [War Room](warroom.md)).

**Rule for this file.** Time is never `verify`. Every minute figure below is a `budget`: a planning number built from a sourced day limit and the stated assumptions. A figure is `sourced` only when a source states it. Nothing in the library gives real play time for Re-Boot Camp (RBC), so the only sourced time facts are in-game day counts and limits, plus two GBA anecdotes (section 1). The budgets are for the Stage 3 phase estimates and are replaced by measured times once the owner has played a few maps (section 7).

## 1. What is sourced

| Fact | Value | Source | Marker |
|---|---|---|---|
| Speed limits per map (days for 100 Speed) | tables in the stages files and [difficulty.md](difficulty.md) section 4 | S010 (S052 agrees on most AW1 Classic rows) | `sourced`, limits of 34+ get one extra day (SYS-28, SYS-29) |
| Field Training clear days | Troop Orders and Cities & Terrain won by day 3 | S052 m07 | `sourced` (days only) |
| Two Week Test | survive 14 days, always 100/100/100 | S010, S052 | `sourced` (days fixed, so no retries are planned) |
| Day a mission ends in S052's own run | Cleanup day 4, Test of Time (Classic) day 4, Orange Dawn (Classic) day 5, Border Skirmish (Classic) day 7 | S052 turn-by-turn | `sourced` (days only); they are well under the limits, so budget days below are cautious |
| Real play time of a hard fogged naval mission | "almost 30 minutes" on a first attempt with hidden-unit mistakes | S023 (GBA, Retro Dodo, mission 19) | GBA only, one data point; used as a sanity check on the Classic naval rows |
| Raw footage of one very long hard mission | 2 h 15 min, a "serious grind" | S020 p085, p089 (GBA, a recorded Let's Play with retries) | GBA only; the upper-bound feel for a mission that needs many attempts |
| Coins earned | War Room win pays the map's point total (up to 300) as coins; campaign pays coins times a mode multiplier (Casual 1.0, Classic 1.1, Challenge 2.0) | S010 war-room-overview, c0-campaign-overview; S052 m06 | `sourced` for the rule, **no coin figure per map in any source** (SYS-41) |

Not in any source: wall-clock time per in-game day, animation and AI-turn length, the coin base per campaign map, whether replays pay.

## 2. Model (all `budget`)

For every mission the budget is `days x minutes-per-day x factor + 3 minutes of briefing, CO pick and results`.

- **Minutes per in-game day** by the map's difficulty stars (S052's rating, 1 to 10): 1 star 1.0, 2 stars 1.5, 3-4 stars 2.5, 5-6 stars 3.5, 7 or more stars 5.0. Fog adds 0.5. War Room, which starts from properties and 1000 G funding and builds big armies, uses 2.5 (limit up to 15 days), 3.5 (16 to 25) and 4.5 (over 25). Assumption: the owner moves at a deliberate pace, never skips enemy-turn animations except through the game's own fast options, and keeps the game's text prompts short.
- **Classic first clear** (only the unlock matters, no S rank): days = 0.75 x limit, rounded up; a 1.2 factor for first-time learning. Limits of 34 or more days are budgeted as 20 days; the longest sourced Classic limit is 28 (Navy Vs. Air), so this does not arise in Classic.
- **Challenge S-rank run**: days = 0.85 x limit, rounded up (an S rank needs a finish near the limit); factor 1.3 for planning on the hardest mode, with Reset Turn disabled (SYS-81). Limits of 34 or more are budgeted as 20 days (GBA record for Orange Dawn is 15, S054).
- **War Room S-rank run**: days = 0.85 x limit (22 if the limit is 34 or more); factor 1.3; Style 2 costs 0.8 x Style 1 because the map is already learned; Power and Technique have to be perfect too (no Challenge leniency, SYS-21, SYS-22).
- Hidden missions and per-CO versions are budgeted as ordinary maps of their stars and limit.
- **Check against S023:** the Classic 18A Captain Drake row (5 stars, 11-day limit) comes to 54 minutes, against the GBA anecdote of about 30 minutes for a comparable fogged naval mission with mistakes. The budget is intentionally on the cautious side because the owner has not played the game.

## 3. S-rank retry budget (planning assumption)

An S rank needs 280 of 300, which leaves 20 points (SYS-25, SYS-26). Failures are expected from a missed day, a lost unit or too few kills in the best turn. Retrying means a soft reset and reloading the in-game save (never a state), so each extra attempt costs a reload (2 minutes) plus on average half a run, because most failed runs are seen failing before the end and are abandoned early. Reset Turn is off on Challenge.

| Difficulty stars | Expected attempts per S rank | Applies to |
|---|---|---|
| 1 to 3 | 1.5 | tutorial-like and small maps, most Casual-style missions |
| 4 to 5 | 2.0 | standard missions |
| 6 to 7 | 2.5 | big fogged or multi-army maps |
| 8 or more | 3.0 | Enigma-class and the Challenge finale maps |
| War Room, limit up to 15 | 1.5 | |
| War Room, limit 16 to 25 | 2.0 | |
| War Room, limit over 25 | 2.5 | |
| Two Week Test (auto 100) | 1.0 | |

Total for a map = `run + (attempts - 1) x (0.5 x (run - 3) + 2)`. The overall retry overhead comes to about 70 percent on top of a clean Challenge run (section 6). If the first results screens show the AW1 Challenge Power and Technique lenience is real (SYS-23), cut the AW1 Challenge retries by about a third.

## 4. Per-mission budgets

Day limits are S010 in-game limits; `*` marks 34 or more days, which gets one extra day (SYS-28). Stars are S052's, with the Challenge star where S052 gives a different one. All minute figures are `budget`.

### AW1 Classic first clears (37 maps)

| ID | Mission | Limit (S010) | Stars | Days budget | Minutes (`budget`) |
|---|---|---|---|---|---|
| C-AW1-1-CL | Tank Ops! | 7 | 1 | 6 | 10 |
| C-AW1-2-CL | Copter Tactics! | 3 | 1 | 3 | 7 |
| C-AW1-3-CL | Fog of War | 6 | 2 | 5 | 15 |
| C-AW1-4-CL | It's War! | 8 | 2 | 6 | 14 |
| C-AW1-5-CL | Gun Fighter! | 10 | 2 | 8 | 17 |
| C-AW1-6-CL | Air Ace! | 7 | 2 | 6 | 14 |
| C-AW1-7A-CL | Max Strikes! (Andy) | 7 | 2 | 6 | 14 |
| C-AW1-7M-CL | Max Strikes! (Max) | 6 | 3 | 5 | 18 |
| C-AW1-8A-CL | Max's Folly | 6 | 3 | 5 | 18 |
| C-AW1-8M-CL | Sniper! | 7 | 3 | 6 | 25 |
| C-AW1-9A-CL | Olaf's Navy! | 6 | 3 | 5 | 21 |
| C-AW1-9M-CL | Blizzard Battle | 8 | 4 | 6 | 21 |
| C-AW1-10A-CL | Olaf's Sea Strike | 11 | 4 | 9 | 35 |
| C-AW1-10M-CL | History Lesson | 7 | 4 | 6 | 25 |
| C-AW1-11-CL | Sami's Debut! | 9 | 3 | 7 | 28 |
| C-AW1-12-CL | Kanbei Arrives | 6 | 4 | 5 | 18 |
| C-AW1-13-CL | Mighty Kanbei! | 7 | 5 | 6 | 28 |
| C-AW1-14-CL | Kanbei's Error? | 11 | 4 | 9 | 30 |
| C-AW1-15-CL | Divide & Conquer! | 8 | 4 | 6 | 25 |
| C-AW1-16-CL | Sami Marches On! | 10 | 5 | 8 | 41 |
| C-AW1-17-CL | Sonja's Goal! | 12 | 4 | 9 | 35 |
| C-AW1-18A-CL | Captain Drake! (Andy) | 11 | 5 | 9 | 41 |
| C-AW1-18M-CL | Captain Drake! (Max) | 6 | 4 | 5 | 21 |
| C-AW1-18S-CL | Captain Drake! (Sami) | 11 | 5 | 9 | 41 |
| C-AW1-19A-CL | Naval Clash! (Andy) | 10 | 4 | 8 | 27 |
| C-AW1-19M-CL | Naval Clash! (Max) | 9 | 4 | 7 | 24 |
| C-AW1-19S-CL | Naval Clash! (Sami) | 12 | 6 | 9 | 46 |
| C-AW1-20A-CL | Wings of Victory! (Andy) | 8 | 5 | 6 | 28 |
| C-AW1-20M-CL | Wings of Victory! (Max) | 7 | 5 | 6 | 28 |
| C-AW1-20S-CL | Wings of Victory! (Sami) | 9 | 6 | 7 | 37 |
| C-AW1-21A-CL | Battle Mystery! (Andy) | 12 | 5 | 9 | 46 |
| C-AW1-21M-CL | Battle Mystery! (Max) | 11 | 5 | 9 | 41 |
| C-AW1-21S-CL | Battle Mystery! (Sami) | 8 | 5 | 6 | 28 |
| C-AW1-22-CL | Andy Times Two | 8 | 5 | 6 | 28 |
| C-AW1-23-CL | Enigma! | 18 | 7 | 14 | 87 |
| C-AW1-24-CL | The Final Battle! | 13 | 8 | 10 | 63 |
| C-AW1-25-CL | Rivals! | 21 | 7 | 16 | 99 |
| | **Total AW1 Classic** | | | | **1144 min (19.1 h)** |

### AW2 Classic first clears (34 maps)

| ID | Mission | Limit (S010) | Stars | Days budget | Minutes (`budget`) |
|---|---|---|---|---|---|
| C-AW2-01-CL | Cleanup | 8 | 1 | 6 | 10 |
| C-AW2-02-CL | Border Skirmish | 8 | 1 | 6 | 10 |
| C-AW2-03-CL | Orange Dawn | 6 | 1 | 5 | 9 |
| C-AW2-04-CL | Flak Attack | 8 | 2 | 6 | 14 |
| C-AW2-05-CL | Lash Out | 7 | 2 | 6 | 14 |
| C-AW2-06-CL | Andy's Time | 12 | 2 | 9 | 19 |
| C-AW2-07-CL | Test of Time | 7 | 3 | 6 | 25 |
| C-AW2-08-CL | Liberation | 15 | 4 | 12 | 39 |
| C-AW2-09-CL | Toy Box | 18 | 3 | 14 | 45 |
| C-AW2-10-CL | Tanks!!! | 8 | 2 | 6 | 14 |
| C-AW2-11-CL | Reclamation | 17 | 2 | 13 | 26 |
| C-AW2-12-CL | Neotanks?! | 14 | 4 | 11 | 36 |
| C-AW2-13-CL | T Minus 15 | 15 | 3 | 12 | 39 |
| C-AW2-14-CL | Two-Week Test | 15 | 4 | 14 (`sourced`) | 45 |
| C-AW2-15-CL | Nature Walk | 15 | 4 | 12 | 46 |
| C-AW2-16-CL | Factory Blues | 18 | 5 | 14 | 62 |
| C-AW2-17-CL | Silo Scramble | 19 | 3 | 15 | 48 |
| C-AW2-18-CL | Showstopper | 23 | 5 | 18 | 89 |
| C-AW2-19-CL | Sensei's Return | 18 | 3 | 14 | 45 |
| C-AW2-20-CL | Sea of Hope | 18 | 5 | 14 | 62 |
| C-AW2-21-CL | Duty & Honor | 14 | 4 | 11 | 36 |
| C-AW2-22-CL | A Mirror Darkly | 12 | 4 | 9 | 30 |
| C-AW2-23-CL | Foul Play | 12 | 5 | 9 | 41 |
| C-AW2-24-CL | The Hunt's End | 21 | 5 | 16 | 70 |
| C-AW2-25-CL | Sea Fortress | 8 | 5 | 6 | 28 |
| C-AW2-26-CL | Drake's Dilemma | 16 | 4 | 12 | 39 |
| C-AW2-27-CL | Sinking Feeling | 15 | 6 | 12 | 53 |
| C-AW2-28-CL | Danger Times Nine | 9 | 6 | 7 | 37 |
| C-AW2-29-CL | To The Rescue | 11 | 5 | 9 | 41 |
| C-AW2-30-CL | Navy vs Air | 28 | 5 | 21 | 91 |
| C-AW2-31-CL | Rain of Fire | 22 | 5 | 17 | 74 |
| C-AW2-32-CL | Great Sea Battle | 25 | 7 | 19 | 117 |
| C-AW2-33-CL | Hot Pursuit | 21 | 7 | 16 | 99 |
| C-AW2-34-CL | Final Front | 25 | 8 | 19 | 117 |
| | **Total AW2 Classic** | | | | **1570 min (26.2 h)** |

### AW1 Challenge S-rank runs (37 maps)

| ID | Mission | Limit (S010) | Stars | Days | One clean run (min) | Attempts | Total with retries (min, `budget`) |
|---|---|---|---|---|---|---|---|
| C-AW1-1-CH | Tank Ops! | 8 | 3 | 7 | 26 | 1.5 | 32 |
| C-AW1-2-CH | Copter Tactics! | 5 | 3 | 5 | 19 | 1.5 | 24 |
| C-AW1-3-CH | Fog of War | 6 | 3 | 6 | 26 | 1.5 | 33 |
| C-AW1-4-CH | It's War! | 9 | 4 | 8 | 29 | 2 | 44 |
| C-AW1-5-CH | Gun Fighter! | 15 | 4 | 13 | 45 | 2 | 68 |
| C-AW1-6-CH | Air Ace! | 8 | 4 | 7 | 26 | 2 | 39 |
| C-AW1-7A-CH | Max Strikes! (Andy) | 7 | 4 | 6 | 23 | 2 | 34 |
| C-AW1-7M-CH | Max Strikes! (Max) | 6 | 3 | 6 | 23 | 1.5 | 28 |
| C-AW1-8A-CH | Max's Folly (Andy) | 6 | 5 | 6 | 30 | 2 | 46 |
| C-AW1-8M-CH | Sniper! (Max) | 7 | 5 | 6 | 34 | 2 | 52 |
| C-AW1-9A-CH | Olaf's Navy! (Andy) | 8 | 4 | 7 | 30 | 2 | 46 |
| C-AW1-9M-CH | Blizzard Battle! (Max) | 10 | 6 | 9 | 44 | 2.5 | 78 |
| C-AW1-10A-CH | Olaf's Sea Strike (Andy) | 11 | 4 | 10 | 42 | 2 | 64 |
| C-AW1-10M-CH | History Lesson (Max) | 7 | 4 | 6 | 26 | 2 | 40 |
| C-AW1-11-CH | Sami's Debut! | 13 | 5 | 12 | 65 | 2 | 99 |
| C-AW1-12-CH | Kanbei Arrives! | 7 | 6 | 6 | 30 | 2.5 | 54 |
| C-AW1-13-CH | Mighty Kanbei! | 8 | 7 | 7 | 49 | 2.5 | 86 |
| C-AW1-14-CH | Kanbei's Error? | 11 | 7 | 10 | 68 | 2.5 | 120 |
| C-AW1-15-CH | Divide & Conquer! | 10 | 5 | 9 | 50 | 2 | 75 |
| C-AW1-16-CH | Sami Marches On! | 10 | 5 | 9 | 50 | 2 | 75 |
| C-AW1-17-CH | Sonja's Goal! | 9 | 7 | 8 | 60 | 2.5 | 106 |
| C-AW1-18A-CH | Captain Drake! (Andy) | 11 | 6 | 10 | 49 | 2.5 | 86 |
| C-AW1-18M-CH | Captain Drake! (Max) | 6 | 6 | 6 | 34 | 2.5 | 61 |
| C-AW1-18S-CH | Captain Drake! (Sami) | 18 | 8 | 16 | 107 | 3 | 215 |
| C-AW1-19A-CH | Naval Clash! (Andy) | 10 | 6 | 9 | 44 | 2.5 | 78 |
| C-AW1-19M-CH | Naval Clash! (Max) | 8 | 6 | 7 | 35 | 2.5 | 62 |
| C-AW1-19S-CH | Naval Clash! (Sami) | 9 | 7 | 8 | 60 | 2.5 | 106 |
| C-AW1-20A-CH | Wings of Victory! (Andy) | 7 | 6 | 6 | 30 | 2.5 | 54 |
| C-AW1-20M-CH | Wings of Victory! (Max) | 6 | 7 | 6 | 42 | 2.5 | 74 |
| C-AW1-20S-CH | Wings of Victory! (Sami) | 8 | 8 | 7 | 53 | 3 | 107 |
| C-AW1-21A-CH | Battle Mystery! (Andy) | 7 | 6 | 6 | 34 | 2.5 | 61 |
| C-AW1-21M-CH | Battle Mystery! (Max) | 11 | 5 | 10 | 49 | 2 | 73 |
| C-AW1-21S-CH | Battle Mystery! (Sami) | 8 | 7 | 7 | 49 | 2.5 | 86 |
| C-AW1-22-CH | Andy Times Two! | 7 | 7 | 6 | 42 | 2.5 | 74 |
| C-AW1-23-CH | Enigma! | 22 | 9 | 19 | 127 | 3 | 254 |
| C-AW1-24-CH | The Final Battle! | 15 | 8 | 13 | 88 | 3 | 176 |
| C-AW1-25-CH | Rivals! | 35* | 8 | 17 | 114 | 3 | 228 |
| | **Total AW1 Challenge** | | | | 1752 | | **3038 min (50.6 h)** |

### AW2 Challenge S-rank runs (34 maps)

| ID | Mission | Limit (S010) | Stars | Days | One clean run (min) | Attempts | Total with retries (min, `budget`) |
|---|---|---|---|---|---|---|---|
| C-AW2-01-CH | Border Skirmish | 10 | 3 | 9 | 38 | 1.5 | 48 |
| C-AW2-02-CH | Orange Dawn | 34* | 4 | 17 | 58 | 2 | 88 |
| C-AW2-03-CH | Andy's Time | 17 | 3 | 15 | 52 | 1.5 | 65 |
| C-AW2-04-CH | Mountain Ops | 19 | 4 | 17 | 58 | 2 | 88 |
| C-AW2-05-CH | Sea for All | 8 | 3 | 7 | 26 | 1.5 | 32 |
| C-AW2-06-CH | POW Rescue | 17 | 4 | 15 | 62 | 2 | 93 |
| C-AW2-07-CH | Test of Time | 7 | 5 | 6 | 34 | 2 | 52 |
| C-AW2-08-CH | Liberation | 12 | 8 | 11 | 75 | 3 | 150 |
| C-AW2-09-CH | Toy Box | 27 | 4 | 23 | 78 | 2 | 117 |
| C-AW2-10-CH | Tanks!!! | 8 | 4 | 7 | 26 | 2 | 39 |
| C-AW2-11-CH | Reclamation | 20 | 4 | 17 | 58 | 2 | 88 |
| C-AW2-12-CH | Neotanks?! | 12 | 5 | 11 | 53 | 2 | 80 |
| C-AW2-13-CH | T Minus 15 | 13 | 5 | 12 | 58 | 2 | 87 |
| C-AW2-14-CH | Two-Week Test | 15 | 6 | 14 (`sourced`) | 67 | 1 | 67 |
| C-AW2-15-CH | Nature Walk | 12 | 6 | 11 | 60 | 2.5 | 106 |
| C-AW2-16-CH | Factory Blues | 21 | 7 | 18 | 120 | 2.5 | 211 |
| C-AW2-17-CH | Silo Scramble | 18 | 4 | 16 | 55 | 2 | 83 |
| C-AW2-18-CH | Showstopper | 38* | 7 | 17 | 125 | 2.5 | 219 |
| C-AW2-19-CH | Sensei's Return | 22 | 5 | 19 | 89 | 2 | 135 |
| C-AW2-20-CH | Sea of Hope | 18 | 7 | 16 | 107 | 2.5 | 188 |
| C-AW2-21-CH | Duty & Honor | 12 | 6 | 11 | 53 | 2.5 | 94 |
| C-AW2-22-CH | A Mirror Darkly | 10 | 5 | 9 | 44 | 2 | 66 |
| C-AW2-23-CH | Foul Play | 13 | 7 | 12 | 81 | 2.5 | 143 |
| C-AW2-24-CH | The Hunt's End | 27 | 8 | 23 | 153 | 3 | 306 |
| C-AW2-25-CH | Sea Fortress | 8 | 6 | 7 | 35 | 2.5 | 62 |
| C-AW2-26-CH | Drake's Dilemma | 16 | 7 | 14 | 94 | 2.5 | 165 |
| C-AW2-27-CH | Sinking Feeling | 17 | 8 | 15 | 101 | 3 | 202 |
| C-AW2-28-CH | Danger Times Nine | 9 | 9 | 8 | 60 | 3 | 121 |
| C-AW2-29-CH | To The Rescue | 12 | 8 | 11 | 75 | 3 | 150 |
| C-AW2-30-CH | Navy vs Air | 28 | 7 | 24 | 159 | 2.5 | 279 |
| C-AW2-31-CH | Rain of Fire | 29 | 8 | 25 | 166 | 3 | 332 |
| C-AW2-32-CH | Great Sea Battle | 21 | 9 | 18 | 120 | 3 | 241 |
| C-AW2-33-CH | Hot Pursuit | 20 | 10 | 17 | 114 | 3 | 228 |
| C-AW2-34-CH | Final Front | 25 | 10 | 22 | 146 | 3 | 293 |
| | **Total AW2 Challenge** | | | | 2700 | | **4718 min (78.6 h)** |

### War Room S-rank runs (30 maps x 2 styles)

Limits are S010 effective days (35*, 40* shown with the +1 day of SYS-28; budget days use a 22-day cap for limits of 34 or more). Style 2 base time is 0.8 x Style 1 (same map already learned).

| ID | Map | S1 limit | S2 limit | Days S1 / S2 | Attempts | S1 total (min) | S2 total (min) |
|---|---|---|---|---|---|---|---|
| WR-01-S1 / S2 | Spann Island | 10 | 12 | 9 / 11 | 1.5 | 41 | 39 |
| WR-02-S1 / S2 | Moji Island | 14 | 14 | 12 / 12 | 1.5 | 53 | 42 |
| WR-03-S1 / S2 | Duo Falls | 18 | 18 | 16 / 16 | 2 | 114 | 91 |
| WR-04-S1 / S2 | Sole Harbor | 19 | 19 | 17 / 17 | 2 | 121 | 97 |
| WR-05-S1 / S2 | Pivot Isle | 16 | 16 | 14 / 14 | 2 | 101 | 81 |
| WR-06-S1 / S2 | Land's End | 18 | 18 | 16 / 16 | 2 | 114 | 91 |
| WR-07-S1 / S2 | Kita Straight | 25 | 25 | 22 / 22 | 2 | 155 | 124 |
| WR-08-S1 / S2 | Point Stormy | 17 | 17 | 15 / 15 | 2 | 107 | 86 |
| WR-09-S1 / S2 | Ridge Island | 18 | 18 | 16 / 16 | 2 | 114 | 91 |
| WR-10-S1 / S2 | Mial's Hope | 22 | 22 | 19 / 19 | 2 | 135 | 108 |
| WR-11-S1 / S2 | Bounty River | 35* | 35 | 19 / 19 | 2.5 | 201 | 161 |
| WR-12-S1 / S2 | Toil Ferry | 21 | 21 | 18 / 18 | 2 | 128 | 102 |
| WR-13-S1 / S2 | Twin Isle | 23 | 23 | 20 / 20 | 2 | 142 | 113 |
| WR-14-S1 / S2 | Dire Range | 33 | 33 | 29 / 29 | 2.5 | 303 | 242 |
| WR-15-S1 / S2 | Egg Islands | 29 | 29 | 25 / 25 | 2.5 | 262 | 210 |
| WR-16-S1 / S2 | Terra Maw | 40* | 40 | 19 / 19 | 2.5 | 201 | 161 |
| WR-17-S1 / S2 | Stamp Islands | 23 | 23 | 20 / 20 | 2 | 142 | 113 |
| WR-18-S1 / S2 | Rivers Four | 27 | 27 | 23 / 23 | 2.5 | 241 | 193 |
| WR-19-S1 / S2 | Ring Islands | 28 | 28 | 24 / 24 | 2.5 | 252 | 202 |
| WR-20-S1 / S2 | Last Mission | 30 | 30 | 26 / 26 | 2.5 | 272 | 218 |
| WR-21-S1 / S2 | Pay Dirt | 27 | 27 | 23 / 23 | 2.5 | 241 | 193 |
| WR-22-S1 / S2 | Long Road | 24 | 24 | 21 / 21 | 2 | 148 | 119 |
| WR-23-S1 / S2 | Nest Egg | 20 | 21 | 17 / 18 | 2 | 121 | 102 |
| WR-24-S1 / S2 | The Trident | 20 | 20 | 17 / 17 | 2 | 121 | 97 |
| WR-25-S1 / S2 | Banker Hills | 21 | 21 | 18 / 18 | 2 | 128 | 102 |
| WR-26-S1 / S2 | Missile Plains | 18 | 18 | 16 / 16 | 2 | 114 | 91 |
| WR-27-S1 / S2 | Lost Basin | 35* | 21 | 19 / 18 | 2.5 | 201 | 102 |
| WR-28-S1 / S2 | Risky Vale | 21 | 21 | 18 / 18 | 2 | 128 | 102 |
| WR-29-S1 / S2 | The Ring | 28 | 26 | 24 / 23 | 2.5 | 252 | 193 |
| WR-30-S1 / S2 | Strong Land | 30 | 30 | 26 / 26 | 2.5 | 272 | 218 |
| | **Total War Room** | | | | | **4925** | **3884** |

## 5. Coins

### 5.1 What the shop costs (itemised from [coverage-items.md](coverage-items.md), prices agree between S010 and S052 m14, SYS-43)

| Group | Items | Coins |
|---|---|---|
| COs | 13 x 900, 3 x 1,000 (Nell, Hachi, Sturm) | 14,700 |
| Wallpapers and artworks | 20 x 200 | 4,000 |
| Music | 67 x 150 | 10,050 |
| Maps | 21 x 100 | 2,100 |
| Map cases (Classic Case, Bonus Case) | 2 x 1,200 (S052 only) | 2,400 |
| Challenge Campaign 1 and 2 | 1 + 2 | 3 |
| Dossier, Alt. Colors, Extra Parts | 3 x 300 | 900 |
| **Total** | 131 purchases | **34,153** |

If the five case maps that show 100 in S010 must also be bought alone, add 500 (34,653; SYS-44). Free unlocks cost nothing. The Gold shop medal (MED-17) needs every item, so the full total is in scope. The only early coin needs are 1 and 2 coins for the two Challenge Campaigns, which any first clear pays for.

### 5.2 What is earned

- War Room: a win pays the map's point total as coins (S010). An S rank (280 to 300) pays about 290. Whether a replay pays again, whether Style 1 and Style 2 pay separately, and whether a lost or abandoned run pays are unknown (WR-G1).
- Campaign: coins times 1.0, 1.1 or 2.0. The base per map is **not in any source**, and S052 m14 and m15 only say that campaign and War Room wins pay coins. The GBA sources use a different system (S053: AW2 shops with points, GBA only) and give no usable payout for RBC.
- Derived break-even: if every first S-rank War Room run (60 slots) pays 290, that is about 17,400 coins. The campaign would then need to add about 16,750 coins. Across 71 Classic clears (x 1.1) and 71 Challenge clears (x 2.0) that is a total weight of 220, so a campaign base of **about 76 coins per map or more** closes the gap with no grind. A score-linked base (the map's 300-point total, as War Room) would give about 41,000 from the Challenge clears alone.

### 5.3 Scenarios (all unknown, labelled as such)

| Scenario | Coins from route | Gap to 34,153 | Dedicated grind? |
|---|---|---|---|
| A. Campaign pays its point total x multiplier (like War Room), replays and first clears both pay | about 19,500 Classic + 41,000 Challenge + 17,400 War Room = about 78,000 | none (surplus) | no |
| B. Campaign base about 100 per map, first clear only, War Room first win per slot | 7,800 + 14,200 + 17,400 = about 39,400 | none | no |
| C. Campaign base about 50 per map | 3,900 + 7,100 + 17,400 = about 28,400 | about 5,800 | likely about 6 h |
| D. Campaign pays only a token amount, War Room pays each slot once | about 17,400 | about 16,800 | about 20 h |
| E. War Room pays only the first win per map (30 maps, not 60) and campaign is token | about 8,700 | about 25,500 | about 30 h |

**Conclusion:** a dedicated coin grind is **not likely needed** (A and B are the natural readings of the sourced multipliers, and a 2.0x Challenge payout would be pointless if the base were tiny), but it cannot be ruled out until the first payouts are seen. The 71 Challenge S ranks and 60 War Room S ranks are required anyway, so the coins come from required play.

### 5.4 Coin grind budget (contingency, labelled `budget`)

Planned grind time in the base route: **0 hours**. Reserve if the first measurements show a shortfall:

- Method: replay the cheapest known S-rank War Room map (Spann Island, limit 10 or 12 days, about 20 minutes once the plan is known) for about 290 coins. That is about 14.5 coins per minute, so **about 70 minutes per 1,000 coins short**.
- Reserve table: 5,000 short about 6 h; 10,000 short about 12 h; 17,000 short about 20 h; the whole 34,153 about 40 h.
- Assumes a replay of an already S-ranked War Room map pays again (WR-G1 is unknown; if it does not, the only coin source is first clears and the route cannot be tuned at all). If Casual or Classic campaign replays pay more per minute than 14.5, use those instead.
- Decision point and measurement: write down the coin total after the first Field Training run, the first Classic campaign clear, the first Challenge S rank and the first War Room S rank (the shop shows the balance). The coin change per map decides between scenarios A to E. Put a coin check after AW1 Classic, after AW2 Classic and after each Challenge campaign, and buy items in the order that serves the route (endgame.md section 4); the order never changes the total.
- Buying order does not matter for the total, so purchases that the S-rank route needs come first: Challenge Campaigns (1 and 2 coins), the COs the route uses, and the War Room maps that are sold only in the shop (MAP-01 to MAP-10, 100 each, needed for WR-21 to WR-30).

## 6. Totals (all `budget`)

| Block | Maps | Minutes | Hours |
|---|---|---|---|
| Field Training (3 missions, tutorial) | 3 | 35 | 0.6 |
| AW1 Classic first clears | 37 | 1144 | 19.1 |
| AW2 Classic first clears | 34 | 1570 | 26.2 |
| **Classic total** | 71 | 2714 | 45.2 |
| AW1 Challenge S ranks, retries included | 37 | 3038 | 50.6 |
| AW2 Challenge S ranks, retries included | 34 | 4718 | 78.6 |
| **Challenge total** | 71 | 7756 | 129.3 |
| War Room Style 1 S ranks | 30 | 4925 | 82.1 |
| War Room Style 2 S ranks | 30 | 3884 | 64.7 |
| **War Room total** | 60 | 8809 | 146.8 |
| Shop visits, menus, Design Maps medal, bookkeeping (about 14 sessions x 5 min, plus 10 min for the Design Maps map) | | 80 | 1.3 |
| Coin grind (contingency, not in the base) | | 0 (reserve up to 1,200) | 0 (reserve up to 20) |
| **Overall base budget** | | 19394 | 323.2 |

Per campaign or mode, as the owner will see it:

- AW1 campaign, Classic then Challenge: 19.1 h + 50.6 h = 69.7 h.
- AW2 campaign, Classic then Challenge: 26.2 h + 78.6 h = 104.8 h.
- War Room, both styles: 146.8 h (about 82.1 h for Style 1 alone).

A clean first Challenge run with no retries would be about 1752 + 2700 = 4452 minutes (74 h) for the two Challenge campaigns, so the retry budget adds about 55 h.

## 7. Sensitivity and what to measure

- Every figure scales with the minutes-per-day assumption. At 0.7 times the budget, the total is about 70 percent of it; at 1.4 times, about 140 percent. Plan the phases against the base figure and keep phases under about 90 minutes by splitting long maps at day boundaries with an in-game save (Stage 3 rule).
- **First measurements to take:** (1) minutes per in-game day on a 2-star, a 4-star and a 6-star map; (2) coins paid by the first Classic clear, Challenge S rank and War Room S rank; (3) whether a campaign mission can be replayed and still pays; (4) whether an early Exit Map or soft reset costs coins or a save; (5) Challenge AW1 Power and Technique behaviour (SYS-23). Replace the per-day figures and the retry table with these, then recompute.
- **Skippable time.** If Challenge clears also satisfy shop unlock conditions (open question, SYS-45 and difficulty.md 6), some Classic alternates may be skipped, which would save part of the Classic total. The base route does not assume it.
