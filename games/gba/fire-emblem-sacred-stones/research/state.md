# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md
- Current stage: **Stage 3 route skeleton written 2026-12-09; waiting for the owner checkpoint.** Next after approval: Stage 4 (01-basics, 02–03 handbook topics, 00-setup, then e01 onward, each with a phase-notes research pass)
- Last updated: 2026-12-09 (Stage 3)
- Completed: Stage 0 scaffold + Fire Emblem theme family (`fire-emblem`, shared by all four packs); versions survey (./versions.md); Stage 1 intake, owner-approved 2026-12-08 (../intake.md); Stage 2 batch 1: source discovery, private library captures, source manifest, device compatibility (./device-compat.md, claims DC-01 to DC-13). Stage 2 batch 2: ./stages.md, every map both routes + Valni, Lagdou, skirmishes, Creature Campaign (claims STG-*), conflicts X-01 to X-08 (X-03, X-04, X-04b, X-05 settled from the game's event scripts, S014). Stage 2 batch 3: ./systems.md (SYS-01 to SYS-48), ./missables.md (MIS-01 to MIS-51), ./difficulty.md (DIFF-01 to DIFF-13), ./endgame.md (END-01 to END-12), ./rates.md (RATE-01 to RATE-13, budgets); conflicts X-09 (Lagdou after Ch 19, settled) and X-10 (Hard EXP, low impact). Stage 2 batch 4: coverage.json collectibles (117) and ./coverage-plan.md (playthrough split E / P / CC); Lagdou floors 1–10 (STG-LAG-05 to 08); true hit (SYS-08), Link Arena Practice (SYS-49), Sound Room unlock saving (SYS-50, from the decompilation); exploit classification and owner questions Q1–Q6 in ./gate.md.
- Current task: owner review of the Stage 3 skeleton. Owner decisions in force: Ephraim run from a copy of the route-split save (Q1); copied save only as a fallback for timed goals (Q2); support log limited to Bonds of Trust + routed pairs (Q3); trigger Sound Room tracks 64/65 once on purpose then reset (Q4); strongest state = 12-unit final team, every unit optional (Q5); super trainees excluded (Q6).
- Stage 3 output: game.json phases (76: 00-setup, E e01–e29, P p01–p18, CC cc01–cc28) and handbook (18 topics, 18-sacred-stones-plus mod-only); a stub per phase and topic; game.json permadeath (zero-loss) and difficulty notes; planned step IDs and coverage map in ./skeleton-coverage.md (every non-excluded item mapped, totals: about 90 h 35, 59 h 20 without optional phases); RATE-14 strongest-state budget (8 Lagdou rounds); Ross takes the Pirate path in both saves (./coverage-plan.md).
- Stage 4 checks noted at Stage 3 (phase research, not verify flags): title-menu Copy for slot copies (Q1/Q2); whether Lagdou can be paused between floor 5 and 6 with Suspend (cc phases split climbs in halves); exact trigger for Sound Room 64/65 in e02; where each Sound Room track first plays (S003 sound room) and track 66; trainee promotion timing for Ross/Ewan; which Ch 15 Guiding Ring steal Knoll uses; spoiler wording in stub summaries.
- Relevant research files / claim IDs:
  - Versions survey and why this version was chosen: ./versions.md
  - Group: one of four Sacred Stones packs sharing `variant.of = fire-emblem-sacred-stones`; each has its own intake, research and route.
  - Base pack: its research is shared by the three hack packs. Keep claim IDs stable and note when a fact is likely to differ in a hack (research-and-sourcing.md → Version groups).
  - Sources and capture status: ./source-manifest.md (S001 Fire Emblem Wiki, S002 LP Archive, S003 Serenes Forest partial, S004 RA guide; S010–S015 runtime)
  - Device, reset, lockdown, saving: ./device-compat.md. Settled: emulator RetroArch + mGBA (DC-01); game soft reset A + B + Start + Select or L + R + A + B from the decompilation (DC-04); Reset Content on R3 (DC-05); no RetroAchievements (DC-09); always quit with Close Content (DC-11).
  - Sacred Stones Plus: ./mods.md (MOD-01 to MOD-07; owner chose MIX).
- Open gaps and consequences:
  - Plus MIX: readme gives categories, not numbers; MIX enemy levels follow the Japanese difficulty bonuses, which S001 lists (Difficulty, version differences). Plus release version/date unknown (romhacking.net blocked). Plus effects on Valni/Lagdou unstated (MOD-06).
  - coverage.json: all 114 RetroAchievements achievements in (from owner paste P10), no steps mapped yet. Route-shaping ones to settle in Stage 2/3: three 5-turn clears (Eirika 13, Ephraim 10, Ch 19), chapter-end rewards that need villages visited or green units alive (Ch 5, 6, 9 Eirika, 10 Ephraim, 17, 19), all 9 Ch 15 hidden items in one session, Myrrh level 15 before Ch 16 ends, 20 promotion classes and 8 S-rank legendary weapons across the two playthroughs, three hidden shops, three arena wins. S004 gives methods. Collectibles added in batch 4 (117); playthrough split in ./coverage-plan.md.
  - Hard enemy levels have one data source (S001; S003 chapter guides have no enemy lists, S002 played Eirika on Normal). Numbers are game data, so this is accepted as one official-grade source unless a conflict appears.
  - On-device checks for 00-setup: controller name, Hotkey Enable with Back, app switching (device-compat.md → Open).
- Sources or private captures unavailable:
  - romhacking.net hack 6494 (403), retroachievements.org (403, relay partial), strategywiki.org (403), gamefaqs (403), serenesforest.net (rate limit 1015; missing pages pasted by owner).
- Next bounded investigation: after approval, phase-notes for 00-setup and e01–e03 from the library (device-compat.md, stages.md STG-P to STG-03).
- Search/time budget and stopping condition: batch 2 works from the library only (no new fetches except a named gap); stop after all 30 chapters plus post-game areas are in stages.md with conflicts noted.
- Gate / owner checkpoint status: Stage 1 intake approved 2026-12-08; research gate approved 2026-12-09; Stage 3 skeleton presented 2026-12-09, awaiting approval

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.
