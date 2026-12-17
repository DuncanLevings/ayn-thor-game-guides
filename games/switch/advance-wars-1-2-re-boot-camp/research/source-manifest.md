# Source manifest

The private library lives in `research/source-notes/` (git-ignored). It is on the owner's PC only and has no backup yet. If it's lost, re-capture from the URLs below. Each source's capture path is `source-notes/raw/<ID>-*.md`, with an index in `source-notes/` where noted.

Capture method, 2026-12-17: the agents' fetch tool returns structured extractions, not verbatim text. Data tables were extracted row by row; prose is summary-level. Treat every capture as `extraction` unless marked `raw` (owner paste).

Abbreviations: RBC = Re-Boot Camp (Switch); AW1 and AW2 = the GBA originals.

## Starting links

| ID | Source | Status |
|---|---|---|
| S001 | Nintendo US store page — https://www.nintendo.com/us/store/products/advance-wars-1-plus-2-re-boot-camp-switch/ | not captured; store page only, no manual exists |
| S002, S003 | Wars World News campaign and War Room overviews | superseded by S010 |
| S004 | Perfectly Nintendo update tracker — https://www.perfectly-nintendo.com/?p=571731 | read 2026-12-17: only 1.0.0 exists. Used in `../intake.md` |
| S005 | GameBanana mod 676577 (360p video mod), read through the API | read 2026-12-17: description, files, archive tree; install text not read. Used in `../intake.md`, `device-compat.md` |
| S006 | Switch emulator project pages, listed in `device-compat.md` → Sources | read 2026-12-17. Relay R01 adds Reddit and YouTube reports |

## Core sources

| ID | Source | Version | Capture | Reviewed | Missing | Used by |
|---|---|---|---|---|---|---|
| S010 | Wars World News AW12R section — https://www.warsworldnews.com/wp/category/aw12r/ | RBC | extraction, 32 files, index `S010-index.md` | captured 2026-12-17; not yet reviewed into research files | Pre-release media (video only). No per-mission pages exist. No coin reward table or War Room coin rate | scoring, speed limits for every map and mode, CO data, unlocks, shop |
| S020 | LP Archive "Advance Wars" — Paul.Power and Sockerbagarn, https://lparchive.org/Advance-Wars (2012) | AW1 (GBA) | extraction, 106 parts, text only | captured; not yet reviewed | Screenshots | AW1 branch structure, Advance Campaign, side missions |
| S021 | LP Archive "Advance Wars 2" Hard Campaign — Paul.Power, https://lparchive.org/Advance-Wars-2 (2009–10) | AW2 (GBA) | extraction, 51 of 52 parts | captured; not yet reviewed | Update 8 (Mission 7, Sea For All): 404 on the site. Normal campaign only through the two "Spot The Difference" parts | AW2 hard campaign, labs, normal-vs-hard differences |
| S022 | Ludo.guide "Advance Wars" — teroqim, https://www.ludo.guide/guide/advance-wars/m0 | RBC | extraction, 71 pages | captured; not yet reviewed | About 30 missions across the four campaigns | pointers only: condensed from S052, so **not independent of it** |
| S023 | Retro Dodo hard missions — https://retrododo.com/how-to-win-all-missions-in-advance-wars-re-boot-camp/ | RBC | extraction | captured | Covers 13 AW1 missions only | AW1 Challenge tips |
| S030–S035 | Gameranx RBC articles: S rank, Rivals, Hachi's Shop, Advance/Challenge Campaign, Black Hole Rising, War Room | RBC | extraction (summary), index `S030-S041-index.md` | captured | — | unlock conditions, scoring overview |
| S039 | Retro Dodo all missions — same URL family as S023 | RBC | extraction (summary) | captured | — | AW1 Challenge tips |
| S040 | Game Infinitus CO unlocks — https://gameinfinitus.com/guides/how-to-unlock-all-cos-in-advance-wars-12-re-boot/ | RBC | extraction (summary) | captured | — | CO unlock missions |
| S041 | Wikipedia — https://en.wikipedia.org/wiki/Advance_Wars_1%2B2:_Re-Boot_Camp | RBC | extraction (summary) | captured | — | release facts |

## Blocked (paste list or relay)

| ID | Source | Block | Paste file |
|---|---|---|---|
| S036 | Attack of the Fanboy unlockables | 403 | **raw**, pasted 2026-12-17 |
| S037 | TouchTapPlay "All changes in RBC" | 403 | **raw**, pasted 2026-12-17 (short, general) |
| S038 | TouchTapPlay "unlock all characters" | 403 | **raw**, pasted 2026-12-17 |
| S050 | GameFAQs RBC guide list | 403 | **raw**, pasted 2026-12-17: one RBC guide (S052), plus the GBA guide lists |
| S051 | Advance Wars Fandom wiki, RBC page | 402 | **raw**, pasted 2026-12-17 |
| S052 | YoyoYoshi (Bobby Yu), RBC "Guide and Walkthrough" v3.6, 2026-10-29, GameFAQs: all four campaigns turn by turn, units, COs, unlockables, War Room | 403 | **raw**, owner paste 2026-12-17: `raw/S052-yoyoyoshi-rbc-walkthrough-p01.md`, complete (chapters m01–m17). Exact FAQ URL not recorded |

Also blocked, not yet requested: StrategyWiki, warswiki.org, Neoseeker, GameSpot, Supercheats (403); cheatcodes.com (522); the Wars World News forum (503). GBA text mirrors on gopherproxy.meulie.net timed out; they're mirrors of GameFAQs, so they need the owner's OK before use.

Candidate list with access codes: `source-notes/walkthrough-candidates.md`.

## Known differences between RBC and the GBA originals

From S022 and the candidate review: RBC renumbers AW1 (three new opening missions, Rivals is mission 25), changes how Rivals unlocks, and its Challenge maps differ from Classic. So GBA sources (S020, S021) count only for branch structure and conditions that an RBC source confirms. No source compares maps.

## Second-source candidates (owner pastes requested 2026-12-17)

S050 (pasted) shows that GameFAQs has only one RBC guide, S052. Second sources must come from GBA guides by other authors. Each counts only for facts an RBC source shows are unchanged.

| ID | Guide (GameFAQs, GBA) | Why | Paste file |
|---|---|---|---|
| S053 | lars, AW2 Guide and Walkthrough v1.4 | AW2 normal campaign, mission by mission (S021 covers only the hard campaign) | **raw**, pasted 2026-12-17 |
| S054 | Translucent_Air, AW2 S-Rank Walkthrough v0.23 | fastest S-rank plans, including the hard campaign | **raw**, pasted 2026-12-17 (Clark James) |
| S055 | Xenesis, AW2 CO Stats FAQ v3.0 | CO and damage numbers, second source for S010 | **raw**, pasted 2026-12-17 |
| S056 | kikutaro, AW1 War Room S-Rank Guide v1.2 | War Room S-rank plans | **raw**, pasted 2026-12-17 (Carl Woll) |
| S057 | fatgamecat, AW1 Guide and Walkthrough vFinal | AW1 normal and hard campaigns; second source beside S020 | **raw**, pasted 2026-12-17 (Matthew Emirzian) |

YoyoYoshi's own GBA guides are not independent of S052, so they aren't requested.

## Second pass (2026-12-17): leads, WWN re-reads, owner pastes, damage data

Origin rule: **S065-S069 and S090-S091 are Wars World News pages, the same origin as S010.** They re-read or extend S010 and are never a second source for an S010 claim. S060 is never a source. All fetch captures below are summaries (extraction), the owner pastes are raw.

| ID | Source | Version | Capture | Origin and independence | Used by |
|---|---|---|---|---|---|
| S060 | Owner's AI-search answers to TC-01 to TC-23 (`raw/S060-owner-search-answers-p01.md`) | RBC (claims) | owner chat paste; citation links, no evidence quotes | **Leads only, never counted.** Cited pages are listed in the file as capture candidates | `to-confirm.md` as "lead (S060)" |
| S061 | Game Rant, unlockable COs (https://gamerant.com/advance-wars-1-plus-2-re-boot-camp-unlockable-cos-sonja-mission-rivals-how-to/) | RBC | extraction, partial | independent of S010 | CO unlock list (matches SYS-46) |
| S062 | Gameranx, how to get an S rank (https://gameranx.com/features/id/464212/article/advance-wars-12-re-boot-camp-how-to-get-s-rank/) | RBC | extraction, partial | independent (Gameranx, same site as S030-S035) | scoring overview |
| S063 | Gameranx, how to unlock the War Room (https://gameranx.com/features/id/463915/article/advance-wars-12-re-boot-camp-how-to-unlock-the-war-room/) | RBC | extraction, partial | independent (Gameranx) | War Room unlock |
| S064 | Gamereactor cadet guide (https://www.gamereactor.eu/advance-wars-12-reboot-camp-cadet-guide-strategical-tips-and-tricks-1260093/) | RBC | extraction, partial | independent | coins, Reset Turn, Challenge save |
| S065 | WWN AW12R category index and shop table (https://www.warsworldnews.com/wp/category/aw12r/) | RBC | extraction, partial | **same origin as S010** | shop prices (re-read) |
| S066 | WWN Unlockables and Secrets, re-read (https://www.warsworldnews.com/wp/aw12r/game-aw12r/unlockables-and-secrets-rbc/) | RBC | extraction, partial; full copy is `S010-unlockables-and-secrets.md` | **same origin as S010** | medals, Free Play, shop |
| S067 | WWN War Room overview (https://www.warsworldnews.com/wp/aw12r/warroom-aw12r/w0-00-war-room-overview/) | RBC | extraction, partial | **same origin as S010** (W0-00 again) | War Room rules |
| S068 | WWN War Room speed limits (https://www.warsworldnews.com/wp/aw12r/warroom-aw12r/w0-01-war-room-speed-limits/) | RBC | extraction | **same origin as S010** (W0-01 again; all 30 rows identical) | `warroom.md` section 8 |
| S069 | WWN campaign overview, re-read (https://www.warsworldnews.com/wp/aw12r/campaign-aw12r/c0-campaign-overview/) | RBC | extraction, partial; full copy is `S010-c0-campaign-overview.md` | **same origin as S010** | coin multipliers, Challenge scoring |
| S070 | Reddit r/Advance_Wars, "A simple guide to rankings in AW Reboot Camp" thread (https://www.reddit.com/r/Advance_Wars/comments/1368dwd/), 2023 | RBC | **raw** owner paste, comments only (the guide itself is a video) | independent of S010 and S052 | no-S-rank unlock claim, Technique trick, scoring-army rule |
| S071 | GameFAQs RBC cheats page (https://gamefaqs.gamespot.com/switch/323666-advance-wars-1-plus-2-re-boot-camp/cheats) | RBC (lines from the second "Advance Wars Cheats" heading on are GBA leftovers; only the GBA unlock text is quoted as GBA) | **raw** owner paste | independent; contributor-written | medal conditions, CO unlocks, lab cities, Day 1 Extra Funds bug |
| S072 | GameFAQs board topic 80422699, replaying missed missions | RBC | **raw** owner paste | independent; two or three players | replay, alternates, Challenge and Reset Turn |
| S073 | GameFAQs board topic 80476118, unlockables and replay value | RBC | **raw** owner paste | independent; several players | Challenge-only Gallery images, CO choice, unlock scope |
| S074 | Advance Wars Fandom, List of war room maps by time limit (https://advancewars.fandom.com/wiki/List_of_war_room_maps_by_time_limit) | **GBA** (AW1, AW2, Dual Strike) | **raw** owner paste | independent, other-version only | `warroom.md` section 8 comparison |
| S090 | WWN AW2 damage chart (https://www.warsworldnews.com/wp/aw2/game-aw2/damage-chart/) | **GBA AW2** | extraction (summariser reproduced the table; cell errors possible) | **WWN origin**, GBA-era data; says nothing about RBC | `systems.md` SYS-131 |
| S091 | WWN AW1 damage table (https://www.warsworldnews.com/wp/aw/game-aw/damage-table/), last updated 2014 | **GBA AW1** | extraction, lossy (orientation garbled) | **WWN origin**, GBA-era data | SYS-131 diff only |
| S092 | AWBW unit list (https://awbw.amarriner.com/units.php) | AW2 plus AWBW extras | extraction; the damage page from the same fetch was misaligned and **discarded** | independent, other-version | SYS-131 unit stats |
| S093 | WebSearch result digests, 2026-12-17 | RBC | digest only, no page opened | secondary; one cited page is dead (HTTP 410) | Reset Turn, replay, shop timing (supporting only) |

Owner-lead check notes: `source-notes/owner-leads-check.md`. Not reached: IGN wiki, DualShockers, TheGamesCabin (410), StrategyWiki, MyGamingTutorials, warswiki.org (blocked or failed; no workaround tried).
