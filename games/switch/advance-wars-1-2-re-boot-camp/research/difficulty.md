# Difficulty: what "max difficulty" means here

Original notes from the private source library, no web fetches. Claim IDs (SYS-nn) point into [systems.md](systems.md). Source shorthand and agreement markers are explained at the top of that file. S010 = Wars World News; S022 = Ludo.guide (derived from S052; its "(2)" pages are Challenge); S053-S057 = GBA guides by other authors (S054 and S056 give the scoring formulas, S055 the AW2 CO stats; GBA only, general sections read); S020/S021 = GBA Let's Plays (**GBA only, unconfirmed for RBC**).

## 1. Definition

The hardest mode in the game is **Challenge**, offered separately for the AW1 campaign and the AW2 ("Black Hole Rising") campaign. The three campaign difficulties are Casual, Classic and Challenge (S010 c0-campaign-overview). Challenge changes:

| Aspect | Casual | Classic | Challenge | Source / agreement |
|---|---|---|---|---|
| Unit placements | easier than Classic | standard | harder than Classic | S010, 1 source |
| Time limits | longer than Classic | standard | "may be shorter"; in the tables they are **mixed** (section 4) | S010, 1 source |
| Fog of War | not listed | not listed | may be present | S010, 1 source |
| Map layouts (AW2) | standard | standard | alternative layouts | S010; S022 `2-orange-dawn`, `25-sea-fortress-2`; GBA S021 p029 agrees. 2 sources RBC |
| Reset Turn | available (+ menu) | available | **disabled** | exists: S052, S051, S010; Challenge lock: S010 only (SYS-81) |
| Coin multiplier | 1.0x | 1.1x | 2.0x | S010, 1 source (SYS-40) |
| Save file | shared with Classic | shared with Casual | own save, own high scores | S010, 1 source (SYS-09) |
| Scoring | normal | normal | AW1: Power and Technique automatic 100 (S010; **leans true** after the GBA check: S057 says the GBA Advance Campaign counts speed only, and two of S052's three contrary passages are copied Classic text; one Challenge-specific S052 line still disagrees, SYS-23, SYS-112); AW2: Power 100 at 5% kills and Technique 100 under 30% losses, Power floor 50 (SYS-24; **no GBA counterpart**, S054 says the GBA Hard Campaign kept the normal rules, SYS-114) | S010, 1 source; GBA S057 supports the AW1 rule |

Consequence for scoring: Challenge is more lenient on Power and Technique (if S010 is right) and no more lenient on Speed (same formula). If the AW1 rule holds, only Speed can cost an S rank: the 20-point S budget is spent on days over the limit at 100/(3 x limit) per day, so the S edge is about 1.6 x the limit in days (derived, SYS-26). **Planning rule:** route AW1 Challenge for Speed and never take a slower line for Power or Technique, but keep the cheap habits (build on the last turns, join doomed units, mass kills on the final turn) until the first AW1 Challenge results screen settles it. For AW2 Challenge, **plan to the Classic Power (10%) and Technique (20%) rules**, because S010's lenient pair has no GBA support; if it holds, the plan simply has slack.

Owner scope: "max difficulty always" means every campaign map S-ranked **on the Challenge save**. Casual or Classic clears are only the unlock and shop gate.

## 2. How each Challenge campaign unlocks and what it costs

| Step | AW1 Challenge | AW2 Challenge | Agreement |
|---|---|---|---|
| Gate | beat The Final Battle (Rivals and the skipped alternates are not needed) | beat the AW2 campaign (Final Front) | S052 m14, S010 unlockables, S033. 3 sources AW1, 2 sources AW2 |
| Price | 1 coin | 2 coins | S052 m14; S010 "Point" and S033 "credit" are the same currency (SYS-42) |
| Where bought | Hachi's Shop (Hachi appears after the second campaign mission) | same | S033, S032 |
| First availability | after the Final Battle (S033's "all 24 missions" means through mission 24; resolved) | after Final Front (mission 34); the AW2 campaign itself can be started at once (SYS-05) | S052 m14; S033 |
| Medal and rewards | Gold AW campaign medal, Reward Artwork 3 for clearing it | Gold AW2 medal, Reward Artwork 4, plus Hawke's wallpaper needs "Sea For All" in the AW2 Challenge | S010, 1 source |

The AW2 Challenge campaign contains missions that do not exist in Classic (section 5). It has its own copy of the lab-map secret (Test of Time) that opens through Andy's Time (SYS-17).

## 3. Route impact

1. **Two full Casual/Classic clears come first**, then the two Challenge campaigns. Plan the order as AW1 Classic, AW1 Challenge, AW2 Classic, AW2 Challenge, or both Classic runs first. The AW2 campaign can be started early by confirming the spoiler prompt (SYS-05); Style 2 for Versus and War Room unlocks the moment it starts (SYS-06), which helps any War Room plan that needs Super CO Powers.
2. **Classic vs Casual claim (Classic's 1.1x beats Casual's 1.0x).** Checked. The multipliers are as stated (S010, the only source), so Classic is 10% higher per map. But (a) the coin base per campaign map is not documented (SYS-41); (b) the shop needs roughly 32,000 coins in total (SYS-44) and Challenge pays 2.0x, so the Casual-or-Classic difference is small against the Challenge payout; (c) Casual and Classic share one save and swap freely (SYS-09), so there is no lock-in. Recommendation: **start on Classic and drop to Casual for any map that blocks you**, since it costs nothing and S ranks are not needed on either. This is a recommendation, not a sourced fact.
3. **Unlock gates that need no rank.** No source ties any unlock to an S rank on a campaign map. Only the War Room Gold medal (15 S ranks) is rank-gated (SYS-48). So Classic clears can be sloppy.
4. **Challenge branches and alternates repeat.** Both AW1 branches (Andy and Max), the three per-CO variants of Captain Drake, Naval Clash, Wings of Victory and Battle Mystery, Rivals and the Final Battle CO choice all have Challenge limits (S010), so all 37 AW1 rows plus 34 AW2 rows need S ranks: 71 maps. Presumably the same "skipped maps open after finishing" rule applies on the Challenge save (S010 only states it for AW1 generally), but this is not confirmed.
5. **No Reset Turn means every Challenge turn is final.** The owner's save rules forbid emulator save states, so a mistake means a soft reset (core Restart) back to the last in-game save. Whether the game autosaves at mission start or turn end is not in any source. S052 m06 documents an in-battle Save item, Yield (counts as a loss) and Exit Map (quits with no results screen and autosaves, marked unique to RBC); no restart-mission item is listed. If Exit Map overwrites the mission-start state it is not a safe retry, so confirm in play before the route relies on it (SYS-82).
6. **War Room** (30 maps x two styles, each with its own scores, SYS-32) is separate: fog off, 1000 G funding, so it is a Speed/Power/Technique exercise without the Challenge handicaps. S052 m15 has playthroughs for both rule sets (29 maps each), so both styles are real play targets. The Gold medal needs 15 S ranks; "every map in both styles" would be 60. Scope to confirm with the owner.
7. **Medals needing online play** (Online medals, sharing design maps) cannot be earned in an emulator without the service (SYS-48). Needs an owner decision on whether they count towards 100%.

## 4. Speed limits: Classic vs Challenge

From S010 aw-speed-limits and aw2-speed-limits. S052 matches every AW1 Classic limit but Max Strikes (Max) (7 vs 6) and The Final Battle with Andy (13 vs 12), and disagrees on Cleanup, Toy Box, Final Front and Rain of Fire (Challenge) (SYS-31); everything else is 1 source. GBA check: S054 states Cleanup's GBA limit as 8 days, backing S010 over S052's 5 (GBA only). The GBA limits for other AW2 maps are not stated in S053-S055, and S057's AW1 Advance Campaign day counts differ from RBC's (SYS-116), so they are no cross-check. Days to clear for the full 100 Speed points; limits of 34 or more get one extra day (SYS-28). `Delta` = Challenge minus Classic. Challenge is longer on 15 of 37 AW1 rows (counting the Final Battle) and 13 of 31 comparable AW2 rows, and shorter on 8 and 9 respectively, so "may be shorter" understates it: the bigger Challenge maps usually allow more days.

**AW1** (Casual / Classic / Challenge / delta), only rows where Challenge differs from Classic:

| Map | Cas | Cla | Chal | Delta | | Map | Cas | Cla | Chal | Delta |
|---|---|---|---|---|---|---|---|---|---|---|
| Tank Ops | 8 | 7 | 8 | +1 | | Captain Drake (Sami) | 12 | 11 | 18 | +7 |
| Copter Tactics | 3 | 3 | 5 | +2 | | Naval Clash (Max) | 9 | 9 | 8 | -1 |
| It's War | 10 | 8 | 9 | +1 | | Naval Clash (Sami) | 12 | 12 | 9 | -3 |
| Gunfighter | 11 | 10 | 15 | +5 | | Wings of Victory (Andy) | 8 | 8 | 7 | -1 |
| Air Ace | 7 | 7 | 8 | +1 | | Wings of Victory (Max) | 7 | 7 | 6 | -1 |
| Olaf's Navy | 6 | 6 | 8 | +2 | | Wings of Victory (Sami) | 9 | 9 | 8 | -1 |
| Blizzard Battle | 10 | 8 | 10 | +2 | | Battle Mystery (Andy) | 12 | 12 | 7 | -5 |
| Sami's Debut | 9 | 9 | 13 | +4 | | Andy Times Two | 10 | 8 | 7 | -1 |
| Kanbei Arrives | 6 | 6 | 7 | +1 | | Enigma | 20 | 18 | 22 | +4 |
| Mighty Kanbei | 8 | 7 | 8 | +1 | | Final Battle: Andy 12; Kanbei 12 Classic and 15 Challenge; others 13 Classic and 15 Challenge | | | | |
| Divide & Conquer | 12 | 8 | 10 | +2 | | Rivals | 21 | 21 | 35* | +14 (36 effective) |
| Sonja's Goal | 12 | 12 | 9 | -3 | | | | | | |

Same in both: Fog of War 6, Max Strikes (Andy) 7, Max Strikes (Max) 6, Max's Folly 6, Sniper 7, Olaf's Sea Strike 11, History Lesson 7 (Casual 12), Kanbei's Error 11, Sami Marches On 10, Captain Drake (Andy) 11, Captain Drake (Max) 6, Naval Clash (Andy) 10, Battle Mystery (Max) 11, Battle Mystery (Sami) 8.

**AW2** (only rows where Challenge differs from Classic; "--" = map absent on that difficulty):

| Map | Cas | Cla | Chal | Delta | | Map | Cas | Cla | Chal | Delta |
|---|---|---|---|---|---|---|---|---|---|---|
| Cleanup | 8 | 8 | -- | gone | | Factory Blues | 15 | 18 | 21 | +3 |
| Flak Attack | 8 | 8 | -- | gone | | Silo Scramble | 19 | 19 | 18 | -1 |
| Lash Out | 7 | 7 | -- | gone | | Show Stopper | 25 | 23 | 38* | +15 (39 effective) |
| Border Skirmish | 8 | 8 | 10 | +2 | | Sensei's Return | 18 | 18 | 22 | +4 |
| Orange Dawn | 7 | 6 | 34* | +28 (35 effective) | | Duty & Honor | 14 | 14 | 12 | -2 |
| Andy's Time | 12 | 12 | 17 | +5 | | A Mirror Darkly | 12 | 12 | 10 | -2 |
| Mountain Ops | -- | -- | 19 | new | | Foul Play | 15 | 12 | 13 | +1 |
| Sea For All | -- | -- | 8 | new | | The Hunt's End | 25 | 21 | 27 | +6 |
| POW Rescue | -- | -- | 17 | new | | Sinking Feeling | 15 | 15 | 17 | +2 |
| Liberation | 18 | 15 | 12 | -3 | | To The Rescue | 14 | 11 | 12 | +1 |
| Toy Box | 20 | 18 | 27 | +9 | | Rain of Fire | 22 | 22 | 29 | +7 |
| Reclamation | 17 | 17 | 20 | +3 | | Great Sea Battle | 25 | 25 | 21 | -4 |
| T-Minus 15 | 15 | 15 | 13 | -2 | | Hot Pursuit | 21 | 21 | 20 | -1 |
| Nature Walk | 15 | 15 | 12 | -3 | | Neotanks!? | 14 | 14 | 12 | -2 |

Same in both: Test of Time 7, Tanks!!! 8, Two Week Test 15 (always 100, SYS-30), Sea of Hope 18, Sea Fortress 8 (Casual 10), Drake's Dilemma 16 (Casual 22), Navy Vs. Air 28, Danger Times Nine 9, Final Front 25.

## 5. Challenge map and mission differences

**AW2 Challenge roster.** Cleanup, Flak Attack and Lash Out (the Orange Star tutorial missions) do not exist in Challenge; Mountain Ops, Sea For All and POW Rescue replace them (S010 aw2-speed-limits; S052 m0 contents lists 34 missions in each campaign with the same split; 2 sources). The Orange Star chapter of Challenge is Border Skirmish, Orange Dawn, Andy's Time, then Mountain Ops, Sea For All, POW Rescue and Test of Time (Test of Time reached by capturing a city in Andy's Time; SYS-17). GBA only (S021 p029): the replacement mapping was POW Rescue for Flak Attack, Mountain Ops for Lash Out and Sea For All for Cleanup, and Border Skirmish became the first mission under fog. RBC's roster matches the GBA Hard campaign's, so GBA Hard notes are a fair guide to the shape, but not to the details.

**Per-mission notes (S022 Challenge pages, 1 source each, derived from the YoyoYoshi walkthrough).**

| Mission (Challenge) | What differs from Classic |
|---|---|
| AW1 Tank Ops | two of your starting infantry become mechs |
| AW1 Olaf's Sea Strike (Andy) | more Olaf units; no 2 HP transport copter |
| AW1 History Lesson (Max) | one fewer submarine, an extra tank and infantry, two more mechs (side not stated) |
| AW1 Andy Times Two | no APC for you, more Clone Andy units |
| AW1 Enigma | Fog of War added |
| AW1 Final Battle | your three COs keep their starting units; Sturm gets many more |
| AW2 Orange Dawn | much larger map (GBA only: War Room style, no pre-deployed units, a laser cannon) |
| AW2 Duty & Honor | you start with an extra medium tank and two anti-air |
| AW2 A Mirror Darkly | central tanks become medium tanks, the east artillery goes, more Lash units |
| AW2 Foul Play | far more Adder units |
| AW2 Sea Fortress | map turned vertical, more units on both sides |

Full per-mission differences now come from S052 (see the stages files). Per-mission difficulty stars (e.g. Duty & Honor six stars, Kanbei Arrives four to six) appear in S022 but vary between pages.

## 6. Open questions (status after S052, 2026-12-17)

Resolved: 5 (gate scope), 8 (mostly), and the Challenge roster (section 5). Open ones carry over to the gate list.

1. **Reset Turn.** It exists (S052 m05 "reset the current turn" from the + menu; S051) and is off in Challenge (S010, 1 source). Still unknown: War Room and Versus availability, and what it restores (unit counts for Technique, CO meter). Open.
2. **Retry plumbing under Challenge.** S052 m06 documents Save, Yield (a loss) and Exit Map (leaves with no results screen and autosaves). No restart-mission item is listed. Unknown whether Exit Map overwrites the mission-start state, whether a loss screen offers a retry, and what an emulator soft reset returns to. Blocks the zero-loss retry policy; test on the first Challenge mission.
3. **AW1 Challenge scoring.** S010 says Power and Technique are automatically 100; S052's AW1 Challenge text discusses both as live scores (SYS-23). **Partly settled (GBA check, SYS-112):** the GBA Advance Campaign counted speed only (S057), and two of the three S052 passages are copies of its Classic text, so the evidence leans to S010. Whether RBC kept the rule is still unconfirmed; route for Speed, keep the cheap Power and Technique habits, and read the first AW1 Challenge results screen.
4. **Coin payouts** per campaign map and per rank, replay rules, and the 1.1x and 2.0x base. S052 only confirms that campaign and War Room wins pay coins. Needed to check the 34,150-coin estimate (SYS-44) and the purchase order. Open.
5. **Challenge unlock scope. Resolved:** the Challenge Campaign is bought after beating The Final Battle (S052 m14, S033), so Rivals and the alternates are not required; Challenge Campaign 2 after Final Front. Still open: whether Nell and Hachi need Rivals and the hidden missions (SYS-47).
6. **Do Challenge clears unlock COs, shop items and wallpapers?** S010's Hawke wallpaper needs Sea For All in the AW2 Challenge, so at least that item comes from Challenge; S038 says COs do not need the hard mode. Whether Challenge clears also satisfy the ordinary mission conditions, and which Test of Time grants the Orange Star Neotank, is unconfirmed.
7. **The 34+ day rule** (SYS-28, SYS-29): S052 does not mention it. Open; confirm on the asterisked maps.
8. **Speed-limit audit** (SYS-31). S052 now checks the AW1 Classic table (two differences) and gives different day counts for Cleanup, Toy Box, Final Front and Rain of Fire (Challenge). Read the limits off each mission's info screen before routing.
9. **Per-map fog list** for Classic and Challenge: belongs to the stages files.
10. **Online-only medals and sharing design maps:** candidate exclusions in [coverage-items.md](coverage-items.md); owner decision.
11. **War Room scope:** 30 maps in two styles = 60 S-rank targets (SYS-32). Each style keeps its own scores; the Gold medal needs only 15 S ranks. The owner's "every War Room map" default is both styles.
