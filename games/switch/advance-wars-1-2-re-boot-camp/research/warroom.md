# War Room: maps, limits, opponents and scoring

Phase-0 research file, written from the private source library only (`source-notes/raw/`), no web. Wording is mine; facts and numbers come from the sources. Build 1.0.0, Switch.

Sources: **S010** = Wars World News W0-00 (overview and formulas) and W0-01 (speed limits), RBC, extraction. **S052** = YoyoYoshi RBC walkthrough, chapter m15 (War Room), RBC. **S056** = kikutaro, GBA AW1 War Room S-Rank Guide v1.2 (2002), GBA only. **S053** = lars, GBA AW2 walkthrough chapter 7 (time limits and opponents of all 30 maps), GBA AW2 only. **S020** = GBA Let's Play, intermission pages 053 and 056. **S057** = fatgamecat GBA AW1 guide (one line on War Room). GBA sources count only where an RBC source shows the fact unchanged.

## 1. Summary

- **30 maps**, playable in any order once unlocked (S010). 20 are the original GBA AW1 War Room maps (WR-01 to WR-20, S056 lists exactly those 20); 10 are GBA AW2 additions (WR-21 to WR-30, the shop maps).
- **Two styles** (S010). Style 1 = AW1 rules (AW1 CO powers; no Super CO Powers, Neotanks or Missile Silos). Style 2 = AW2 "Black Hole Rising" rules (Super CO Powers, Neotanks and Missile Silos allowed). Style 2 opens when the AW2 campaign is started (S010 unlockables). **Each style keeps its own high score** per map (S010).
- **60 vs 30:** 30 maps x 2 styles = **60 scoreable S-rank slots** if you want every map in both styles. S010 keeps the scores per style, and S052 m15 supplies 29 video playthroughs per style (Twin Isle is missing from both lists), which suggests both styles are real play targets. The Gold medal needs only 15 S ranks, and no source says whether that counts per map or per map and style (S010 medal table). The owner's call; default plan is 60.
- **Limits** differ between styles on only four maps: Spann Island (10 / 12), Nest Egg (20 / 21), Lost Basin (35* / 21), The Ring (28 / 26); the others have equal limits (S010 W0-01). Asterisks (Bounty River, Terra Maw, Lost Basin Style 1) are unexplained on the page; limits of 34 or more days give one extra day (S010 W0-00), so 35* and 40* behave as 36 and 41 (**verify**).
- **Opponents are not in any RBC source.** S010 and S052 do not name War Room opponents. Opponents below are GBA-only: S056 and S020 for AW1, S053 for AW2. They differ between the two GBA games on most maps, so the RBC opponent per style is unknown.
- **Coins:** S010 says the points total of a win is awarded as coins (so up to 300 for a perfect map); the page gives no rate or per-rank table. **No source gives a coin amount per map.** Campaign payouts carry multipliers (Casual 1.0, Classic 1.1, Challenge 2.0; S010 c0), which do not apply to War Room as far as S010 says. Shop maps cost 100 coins each; Special Case and Bonus Case 1,200 each (S052 m14).

## 2. Scoring: RBC vs GBA

| Item | RBC (S010) | GBA AW1 (S056, S020) | Note |
|---|---|---|---|
| Total | 300: Speed, Power, Technique 100 each | 1000: Speed 500, Technique 300, Power 200 (S056) | RBC is a rescale: the GBA penalties divided by 5, 3 and 2 give the RBC formulas |
| Speed | 100 - 100 (days - limit) / (3 limit) | penalty 5 x floor(100 (T - S) / (3 S)) | same rule; GBA rounds in steps |
| Power | 1000 x (kills in best turn / enemy units built); 100 at 10% | penalty 2 x (100 - floor(1000 K / E)) | same rule; transports and joined units count as one kill |
| Technique | 120 - 100 x lost / built; 100 at 20% lost | War Room 10%, campaign 20%; 3 points per extra percent (S056, S020, S057) | **Conflict:** RBC's page gives the campaign 20% for War Room too (WR-C1) |
| S rank | 280 to 300 (A 240, B 200, C 150) | S needs all three near full | same bands in S010 |
| Reward | points total as coins on a win | coins from points in AW1 | S053: AW2 shops with points, not coins (GBA only) |

- **Technique details (S056):** counts units you created including pre-deployed; a unit built by joining counts as one; a transport lost with cargo counts as one loss. Units that must be built for a perfect Technique: 10 at 1 lost, 19 at 2, 28 at 3 in a War Room map (46 at 5, 91 at 10). The 50-unit cap is why joining is used (S056 on Rivers Four).
- **Power details (S056):** kill the most units on one turn, usually the last; damaging expensive units does nothing; leave damaged units alive on the penultimate turn to finish them on the last.
- **CO power meter (S056, GBA):** meter rises 4 times faster from damage taken than dealt; first-use costs Sami 25,000; Andy, Max, Nell, Sonja, Grit, Olaf 30,000; Drake 40,000; Eagle, Kanbei 50,000; each use adds 20% of the base. For RBC checks see the systems file; not re-verified here.
- **Rules, every map (S010):** funding 1000 G per property; clear weather, no random; fog off; capture limit off; turn limit off; CO powers on.
- **S052 m15** adds only general advice: Speed is days (an HQ capture counts); Power is your best turn; Technique is percent lost, and joining damaged units stops a loss counting.

## 3. Conflicts and gaps

- **WR-C1 Technique threshold.** S010 W0-00 states 20% (formula 120 - 100 x lost/built) for War Room; S056, S020 and S057 (GBA) all state 10%. Likely an RBC change, or S010 copying the campaign line. **Open**: read the first War Room result screen. Until then plan for 10%.
- **WR-C2 Limits differ widely from GBA.** For the 20 AW1 maps S010 limits are longer than S056's on 9 of the 12 maps S056 gives a figure for, and equal on 3 (Spann Island, Kita Straight, Last Mission), and S010 Style 2 often differs from S053 (AW2 GBA) by large amounts (Egg Islands 29 vs 41, The Ring 26 vs 36). Do not import GBA limits; the RBC limits are S010 only. Matches with S053 (Moji 14, Kita 25, Long Road 24, Banker Hills 21, Strong Land 30, Last Mission 30) are chance or unchanged maps.
- **WR-C3 Opponents (RBC).** Unknown for both styles. S020 notes AW2 shuffled opponents so each 1v1 map got a different CO than AW1, so Style 2 may use the AW2 opponent.
- **WR-C4 Asterisks** on 35 and 40: unexplained on the page, but they mark the limits of 34 or more days, which get one extra day (resolved, TC-08; see section 8).
- **WR-G1** No coin figure per map; no replay or first-clear-only rule for coins.
- **WR-G2** Unlock of the first 20 maps is not itemised: S035 says War Room opens after the first campaign mission, S010 sells only the 10 shop maps. Treat the first 20 as available at the start (assumed).
- **WR-G3** Whether the Gold medal counts per map or per map and style (S010 only gives the 15 S rank count).
- **WR-G4** CO choice per map is free (S056 picks Sami, Max, Grit or Eagle by map); no RBC source restricts it.

## 4. Map table

Limits in days for 100 Speed. GBA columns: S056 = GBA AW1 guide (limits marked `?` are the author's own uncertain figure; `-` = no figure); S053 = GBA AW2 limit. Opponent columns are GBA only (see WR-C3). Unlock per S010 shop list.

| ID | Map | S010 Style 1 | S010 Style 2 | S056 GBA AW1 | S053 GBA AW2 | Opponent GBA AW1 (S056, S020) | Opponent GBA AW2 (S053) | Unlock | Marker |
|---|---|---|---|---|---|---|---|---|---|
| WR-01 | Spann Island | 10 | 12 | 10 | 10 | Olaf | Andy | start (assumed) | `3 sources (S010 + S056 + S053 GBA)` Style 1 |
| WR-02 | Moji Island | 14 | 14 | 13 | 14 | not in S056 | Adder | start (assumed) | `2 sources (S010 + S053 GBA)` Style 1 |
| WR-03 | Duo Falls | 18 | 18 | 13 | 16 | not in S056 | Max | start (assumed) | `1 source (S010)` |
| WR-04 | Sole Harbor | 19 | 19 | - | 18 | not in S056 | Drake | start (assumed) | `1 source (S010)` |
| WR-05 | Pivot Isle | 16 | 16 | - | 15 | not in S056 | Eagle | start (assumed) | `1 source (S010)` |
| WR-06 | Land's End | 18 | 18 | 12 | 15 | Olaf | Lash | start (assumed) | `1 source (S010)` |
| WR-07 | Kita Straight | 25 | 25 | 25 | 25 | not in S056 | Sami | start (assumed) | `3 sources (S010 + S056 + S053 GBA)` Style 1 |
| WR-08 | Point Stormy | 17 | 17 | 15 | 15 | Olaf | Olaf | start (assumed) | `1 source (S010)` |
| WR-09 | Ridge Island | 18 | 18 | - | 12 | not in S056 | Grit | start (assumed) | `1 source (S010)` |
| WR-10 | Mial's Hope | 22 | 22 | - | 25 | not in S056 | Sensei | start (assumed) | `1 source (S010)` |
| WR-11 | Bounty River | 35* | 35* | 22 | 27 | Sonja | Flak | start (assumed) | `1 source (S010)` |
| WR-12 | Toil Ferry | 21 | 21 | - | 20 | not in S056 | Hawke | start (assumed) | `1 source (S010)` |
| WR-13 | Twin Isle | 23 | 23 | - | 20 | not in S056 | Jess | start (assumed) | `1 source (S010)` |
| WR-14 | Dire Range | 33 | 33 | - | 32 | not in S056 | Colin | start (assumed) | `1 source (S010)` |
| WR-15 | Egg Islands | 29 | 29 | - | 41 | not in S056 | Kanbei | start (assumed) | `1 source (S010)` |
| WR-16 | Terra Maw | 40* | 40* | 19 | 32 | Sonja | Sonja | start (assumed) | `1 source (S010)` |
| WR-17 | Stamp Islands | 23 | 23 | 12 | 15 | Kanbei + Olaf | Drake + Eagle | start (assumed) | `1 source (S010)` |
| WR-18 | Rivers Four | 27 | 27 | ?20? | 20 | Max + Grit | Sonja + Lash | start (assumed) | `1 source (S010)` |
| WR-19 | Ring Islands | 28 | 28 | ?20? | 26 | Drake + Sonja | Olaf + Grit | start (assumed) | `1 source (S010)` |
| WR-20 | Last Mission | 30 | 30 | ?30? | 30 | Eagle + Sami | Andy + Nell | start (assumed) | `3 sources (S010 + S056 + S053 GBA)` Style 1 |
| WR-21 | Pay Dirt | 27 | 27 | - | 21 | GBA AW2 only | Colin | shop 100: Factory Blues (AW2) | `1 source (S010)` |
| WR-22 | Long Road | 24 | 24 | - | 24 | GBA AW2 only | Jess | shop 100: Great Sea Battle (AW2) | `2 sources (S010 + S053 GBA)` Style 1 |
| WR-23 | Nest Egg | 20 | 21 | - | 30 | GBA AW2 only | Sensei | shop 100: The Hunt's End (AW2) | `1 source (S010)` |
| WR-24 | The Trident | 20 | 20 | - | 25 | GBA AW2 only | Sami | shop 100: Great Sea Battle (AW2) | `1 source (S010)` |
| WR-25 | Banker Hills | 21 | 21 | - | 21 | GBA AW2 only | Hachi | shop 100: Factory Blues (AW2) | `2 sources (S010 + S053 GBA)` Style 1 |
| WR-26 | Missile Plains | 18 | 18 | - | 15 | GBA AW2 only | Sturm | shop 100: clear the AW2 campaign | `1 source (S010)` |
| WR-27 | Lost Basin | 35* | 21 | - | 41 | GBA AW2 only | Sami + Sonja | shop 100: The Hunt's End (AW2) | `1 source (S010)` |
| WR-28 | Risky Vale | 21 | 21 | - | 23 | GBA AW2 only | Max + Kanbei | shop 100: The Hunt's End (AW2) | `1 source (S010)` |
| WR-29 | The Ring | 28 | 26 | - | 36 | GBA AW2 only | Eagle + Drake + Jess | shop 100: Hot Pursuit (AW2) | `1 source (S010)` |
| WR-30 | Strong Land | 30 | 30 | - | 30 | GBA AW2 only | Flak + Lash + Adder | shop 100: Hot Pursuit (AW2) | `2 sources (S010 + S053 GBA)` Style 1 |

## 5. S056 perfect-score plans (GBA AW1, one line each)

S056 gives an overview for these nine maps (plans are GBA AW1 rules; Style 2 will need its own check). Walkthroughs exist only for Spann Island, Land's End, Point Stormy, Bounty River and Terra Maw. Moji Island, Duo Falls and Kita Straight show only limits; Sole Harbor, Pivot Isle, Ridge Island, Mial's Hope, Toil Ferry, Twin Isle, Dire Range and Egg Islands are listed as to-be-added and have no data.

- **Spann Island** (WR-01): Sami: four infantry day 1, capture the nearby cities, APC day 2, Mech day 3, Mech parked 2S 2W of Olaf's HQ by day 4, capture starts day 6 and ends day 7 while decoying his Tank away; log 10+ units built for Technique.
- **Land's End** (WR-06): Sami: capture the airport fast, fly a T-Copter to Olaf's HQ; do not damage Olaf too much so his blizzard power waits until the drop; keep a fighter near to freeze his B-Copters; fight north of the base by the water so his army leaves the HQ.
- **Point Stormy** (WR-08): Max: APC day 1 and infantry in the NE and SE bases, then mass Tanks, A-Air, fighters and bombers; T-Copter built day 11, loaded day 12, dropped day 13, HQ captured by day 15 (or two APCs reach the HQ by day 13).
- **Bounty River** (WR-11): Grit: capture land fast, two landers to Sonja's island with an APC decoy and a Medium Tank, use the CO Power to wipe her indirects, drop an APC no later than day 16, park a bait battleship in her port to refill the CO meter for a second power (Power score).
- **Terra Maw** (WR-16): Grit: capture the north port, build a sub then a lander (lander by day 11), carry APC and infantry to the HQ, defend with AA, Missile and Rocket; build many units late for Technique and kill (not just damage) for Power.
- **Stamp Islands** (WR-17): Eagle (3-army map): Kanbei first with a T-Copter and bombers (his properties flip when his HQ falls), then Olaf with bombers, fighters and Eagle's power; for 12 days an infantry must reach Olaf's HQ by T-Copter.
- **Rivers Four** (WR-18): Sami: beat Max first with three APCs of infantry to his HQ, then three fronts against Grit (west bait with joins, centre Rockets, east four Mechs a turn from Max's bases); keep to the 50-unit cap by joining; save before the final capture.
- **Ring Islands** (WR-19): Sami: lander and a couple of infantry to Drake's HQ and capture at once; Sonja falls to the territory lead; keep some enemy units alive so you can kill many in one turn for Power.
- **Last Mission** (WR-20): Any CO: T-Copter with an infantry to Eagle's HQ and capture immediately (Sami never fails), then overwhelm Sami with the territory lead.

**Agreement summary.** Limit matches S010 Style 1 on Spann Island (10), Kita Straight (25) and Last Mission (30, S056 uncertain); matches S053 on Moji Island (14), Long Road, Banker Hills, Strong Land and Last Mission. S056's opponent for Terra Maw (Sonja) equals S053's; Point Stormy (Olaf) equals both. None of the plans has an RBC check: treat them as ideas, not RBC-confirmed routes.

## 6. S052 video playthroughs (RBC), YouTube IDs

S052 m15 links an RBC playthrough for each map and style (`youtu.be/<id>`). "Advance Wars 1" list = Style 1, "Advance Wars 2" list = Style 2. Twin Isle has no entry in either list.

| ID | Map | Style 1 video | Style 2 video |
|---|---|---|---|
| WR-01 | Spann Island | e5ifFhJvJKg | G87VAm6f9Pc |
| WR-02 | Moji Island | fC4pA6N1qmI | MOlbXZDmnSk |
| WR-03 | Duo Falls | w5-dmD6SyT0 | BIC5ph6I6TU |
| WR-04 | Sole Harbor | erGeTJO1WM8 | UvMg7_ZA79U |
| WR-05 | Pivot Isle | 6VXGHxeYu5U | -IAALr-GRi0 |
| WR-06 | Land's End | OOApoP6lLMU | qli3LEPLX_U |
| WR-07 | Kita Straight | 0mzlaA_MBC0 | xi1TyPxFeQM |
| WR-08 | Point Stormy | zubd26CM9Rs | CGo2qDR6iFo |
| WR-09 | Ridge Island | c0smgSLOxiw | Xel6KmGVZFI |
| WR-10 | Mial's Hope | v7BqAsr5CMU | kweCijx7oRI |
| WR-11 | Bounty River | 12T9kGsgMQ8 | 3ZSqE26MqD8 |
| WR-12 | Toil Ferry | 8ahlH4LGuBs | ei4gpvKgFjk |
| WR-13 | Twin Isle | - | - |
| WR-14 | Dire Range | SRFBrcgnNx8 | lA9xX5W2Pn4 |
| WR-15 | Egg Islands | A6GohX0Epnc | XZrK24zPqfg |
| WR-16 | Terra Maw | DK2j1j2oLo0 | X9vjTvbulDU |
| WR-17 | Stamp Islands | EQ1eTGqzIQw | 982wjDfJ1Mc |
| WR-18 | Rivers Four | XnZdTb25AFE | YKkTncNSJt0 |
| WR-19 | Ring Islands | fsqSHBRydh4 | tem8DYztLIQ |
| WR-20 | Last Mission | 8MXrxhFKq7w | _C0Ljn8D-bI |
| WR-21 | Pay Dirt | 1UzF1BiLMk0 | bizcdjQAqgo |
| WR-22 | Long Road | gtzBiTvDgD8 | 5gBNxrO3p6Y |
| WR-23 | Nest Egg | qAGGXPHxFwM | S3aqKT1YVuY |
| WR-24 | The Trident | 6f8IdxqfpyU | gnYMgvRVddc |
| WR-25 | Banker Hills | CjR7LkGEOQM | CkfwujMfuPY |
| WR-26 | Missile Plains | DCnbBfgwjXs | p7pfrw8dVdE |
| WR-27 | Lost Basin | feA23Zxyolw | ndGf7RumG-s |
| WR-28 | Risky Vale | LxRRsNQvNs8 | Vf6Ny-QcFPk |
| WR-29 | The Ring | LIEa_dnWDls | yHXYZW7ykz4 |
| WR-30 | Strong Land | ND4Hw5c3AG0 | vJlEEJ_rWw0 |

## 7. Plan notes

- S rank needs Speed, Power and Technique all near 100: build many cheap units for Technique (join damaged units), plan one huge kill turn for Power, and stay inside the limit.
- Style 1 and Style 2 both need an S rank each if the goal is 60; Style 2 has Super CO Powers, so some Style 1 plans (Eagle, Sami) change.
- Candidate order: the 20 AW1 maps first (S056 has plans for 9), then the 10 shop maps once their AW2 missions are cleared.

## 8. Second pass: S068 and S074 against S010 W0-01 (2026-12-17)

**S068** is the Wars World News W0-01 page again (the same origin as S010): all 30 limits and both styles match the section 4 table row for row, so it is a re-read, not a second source. Asterisks are on Bounty River, Terra Maw and Lost Basin (Style 1); the page's footnote text was not captured. **S074** is the Fandom list of GBA War Room limits (AW1, AW2 and Dual Strike columns), another origin but GBA, so it counts only as a comparison. RBC Style 1 does not follow the AW1 column and Style 2 does not follow the AW2 column.

| Map | RBC S1 / S2 (S010, S068) | GBA AW1 / AW2 / DS (S074) | Verdict |
|---|---|---|---|
| Spann Island | 10 / 12 | 10 / 10 / 12 | S1 = AW1, S2 = DS |
| Moji Island | 14 / 14 | 14 / 14 / 16 | = AW1, AW2 |
| Duo Falls | 18 / 18 | 13 / 16 / 16 | RBC longer by 2 to 5 |
| Sole Harbor | 19 / 19 | 18 / 18 / 18 | RBC +1 |
| Pivot Isle | 16 / 16 | 15 / 15 / 15 | RBC +1 |
| Land's End | 18 / 18 | 12 / 15 / 15 | RBC longer |
| Kita Straight | 25 / 25 | 25 / 25 / 25 | same |
| Point Stormy | 17 / 17 | 15 / 15 / 20 | differs |
| Ridge Island | 18 / 18 | 9 / 12 / 12 | RBC longer |
| Mial's Hope | 22 / 22 | 14 / 25 / 25 | differs |
| Bounty River | 35* / 35* | 22 / 27 / 33 | RBC longer; asterisk |
| Toil Ferry | 21 / 21 | 17 / 20 / 24 | differs |
| Twin Isle | 23 / 23 | 20 / 20 / 27 | differs |
| Dire Range | 33 / 33 | 13 / 32 / 32 | RBC +1 on AW2, DS |
| Egg Islands | 29 / 29 | 22 / 40 / 23 | differs |
| Terra Maw | 40* / 40* | 19 / 32 / 32 | RBC longer; asterisk |
| Stamp Islands | 23 / 23 | 13 / 15 / 22 | RBC +1 on DS |
| Rivers Four | 27 / 27 | 20 / 20 / 28 | RBC -1 on DS |
| Ring Islands | 28 / 28 | 26 / 26 / 29 | RBC -1 on DS |
| Last Mission | 30 / 30 | 30 / 30 / 30 | same |
| Pay Dirt | 27 / 27 | - / 22 / 26 | RBC +1 on DS |
| Long Road | 24 / 24 | - / 24 / 24 | same |
| Nest Egg | 20 / 21 | - / 30 / 30 | differs |
| The Trident | 20 / 20 | - / 25 / 22 | differs |
| Banker Hills | 21 / 21 | - / 21 / 21 | same |
| Missile Plains | 18 / 18 | - / 15 / 15 | RBC longer |
| Lost Basin | 35* / 21 | - / 40 / 40 | differs; asterisk |
| Risky Vale | 21 / 21 | - / 23 / 23 | RBC -2 |
| The Ring | 28 / 26 | - / 35 / 35 | differs |
| Strong Land | 30 / 30 | - / 30 / 30 | same |

- **Agreement:** exact on six maps (Moji Island, Kita Straight, Last Mission, Long Road, Banker Hills, Strong Land). The other 24 differ in at least one style, so GBA limits cannot stand in for RBC limits (this confirms WR-C2). S010/S068 is still the only RBC source, so the limits stay at **1 source**; read each off the in-game info before routing.
- **GBA AW2 guide S053 against S074:** the two agree on 26 of 30 AW2 limits. S053 is one day higher on exactly the three maps where S074 gives 34 or more (Egg Islands 41 against 40, Lost Basin 41 against 40, The Ring 36 against 35); the fourth difference is Pay Dirt (21 against 22). That is the extra-day rule for 34 or more days already being applied in the GBA guide, which supports TC-08 (resolved).
- **Medals** (S066 and S071, independent): War Room Bronze = an A rank on one map, Silver = A ranks on seven, Gold = S ranks on 15 maps. Whether a map S-ranked in both styles counts once or twice is not stated, and is moot because the plan S-ranks all 30 maps in both styles.
- **Technique threshold (WR-C1)** stays open: S067 (same origin as S010) says 20%, the GBA guides say 10%; plan for 10%.
- **Maps at the start (WR-G2)** stays open: lead (S060) says six maps open (Spann Island, Duo Falls, Sole Harbor, Land's End, Point Stormy, Dire Range). The S010 shop list puts the other maps in the shop, so the "20 start open" assumption is unproven. Twin Isle is real (S010/S068, S074).

## 9. Relay R02 (2026-12-17)

Response: `relay/R02-war-room-plans.response.md`. It adds little:
- **No per-map text plans exist in the sources tried.** WWN's War Room index now has only the overview (W0-00) and speed limits (W0-01); the per-map URL was a 404. The GameFAQs list URL rendered another game. Reddit has one "S-rank every War Room map" thread with general advice only.
- **Technique under 20% (rounded down)** and **Power 10% (rounded up)** in one turn: WWN W0-00 again (same origin as S010/S067, so not a second source; WR-C1 unchanged).
- **Unlocked maps play in any order** (WWN W0-00).
- **Player advice (Reddit, one thread, lead quality):** Max suits most AW1-style maps; Sami's foot soldiers take front cities and snipe the AI HQ for fast wins; the general shape is take the contested forward base, build momentum, then kill several units in one turn. **Bounty River:** Grit and mass Battleships firing across the water (two commenters).
- Still open: opponent CO per map and style, map availability and prices (TC-15, TC-16).

Consequence: per-map War Room plans must come from the GBA plans (S056, 9 maps), the S052 videos (watched by the owner, not text) and general method. See state.md for the owner decision.
