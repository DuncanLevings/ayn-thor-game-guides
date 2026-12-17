# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (unpatched US ROM; FE7 Plus as an optional mod)
- **Steam Deck retarget (2026-12-13):** target is now the Steam Deck; Odin research kept in odin-compat.md (vanilla packs) or the device-compat.md history. 00-setup rewritten for RetroArch on Steam + mGBA DLC: Menu Toggle on L3, Reset Content on R3, new step 00-setup-keyboard-lockdown (keyboard keys cleared in retroarch.cfg), clean exit via Close Content + Quit RetroArch (never Exit Game), app-switching rewritten (verify; to-confirm.md). Shared findings SD-01 to SD-14 in ../../fire-emblem-sacred-stones/research/device-compat.md. game.json device filled, unverified.
- Current stage: Stage 4 (writing). Skeleton approved by the owner 2026-12-10, including the FE7 Plus run split (l2 standalone, eh required under Plus)
- Last updated: 2026-12-17 (game data retrofit)
- Completed: versions survey (versions.md; owner chose all four proposed packs, 2026-12-10); Stage 0 scaffold of all four packs
- Current task: guide complete 2026-12-11. Stage 5 review done (all runs and the handbook); owner decisions applied: Bartre promoted at Chapter 17 in hh with Serra and Lucius deployed on more maps, spoiler tags on recruit and boss names in every run and the handbook, the unconfirmed Lloyd fallback dropped, Florina carries Wallace to Lundgren in l1–l3 (map data check in the l*-04 notes). Next: owner device check and play verification (research/to-confirm.md: l2-04 Battle History, track 90).
- **Game data retrofit (2026-12-17):** owner's US ROM read and FE7 Plus (JP) applied locally; tables decoded and validated (data.md). Databases in data/ (units 44, classes 68, items 139, chapters 48), linked from 240 steps and 6 handbook topics. Text audit in audit.md: 8 FE7 Plus boss-stat fixes; owner items added to to-confirm.md. Generator and audit: source-notes/tools/gen-data.cjs, audit.cjs (re-run after content edits).
- Relevant research files / claim IDs: gate.md; versions.md; device-compat.md (DC-01–15); stages.md; difficulty.md (DF-01–10); missables.md (MS-01–04); systems.md (SYS-01–35); coverage-notes.md (CV-01–10); endgame.md (END-01–05); rates.md (RT-01–07); mods.md. Sources in source-manifest.md. This pack owns the research shared by the group.
- Open gaps and consequences:
  - RetroAchievements: base set read (87 achievements, coverage.json, coverage-notes.md); hack sets unknown (V22); hash list not pasted (low impact)
  - Romhacking.net FE7 listings: unchecked (paste file V23, low priority). "Blazing Blade +" = FE7 Plus (settled)
  - FE7 Plus: settled, JP patch without Fixed (mods.md)
- Sources or private captures unavailable: romhacking.net, retroachievements.org, reddit (blocked; owner paste files V21–V24). The FE7 Legacy Google Doc doesn't export without sign-in; its PDF copy on GitHub was read instead
- Next bounded investigation: none before the gate. Gaps carried to phase passes: per-map items cross-read, Lyn Hard enemy data, weapon-EXP values, extended-epilogue trigger, Eliwood Hard second source, DC-15 save slots
- Search/time budget and stopping condition: batch 1 stopped once all four core sources were fully captured and the chapter structure, unlocks and side-chapter conditions were drafted
- Gate / owner checkpoint status: intake approved 2026-12-10 (all four packs); research gate next

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.
