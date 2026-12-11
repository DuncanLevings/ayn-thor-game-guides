# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (Sacred Trilogy 2.1.3 Full on the US ROM, Hard / Classic, fixed growths, no mods, both routes + Creature Campaign)
- Current stage: **Stage 3 route skeleton written 2026-12-10, awaiting the owner checkpoint** (research gate passed 2026-12-10)
- Last updated: 2026-12-10
- Completed: Stage 0 scaffold; versions survey (../../fire-emblem-sacred-stones/research/versions.md); Stage 1 intake; FEU thread captured in full (T-S01); 2.1.3 Full patch downloaded and applied (T-S02); source conflict on added chapters settled (FEU first post: one new chapter, 19x; the Serenes text is the outdated 2021 one). **Batch 1** (2026-12-10): FEU release notes extracted (private release-notes-raw.md); ROM tables located; text decoder; chapter list and per-map dumps (private rom/); Hard level bonus, soft reset and save type read; author Google Sheets captured (T-S05); delta.md area table and TM-01 to TM-15. **Batch 2** (2026-12-10): units, Magic split, classes and promotions, skill table and scroll encoding, supports, items, Ore and scroll locations checked (delta TM-16 to TM-23). **Batch 3** (2026-12-10): Tower/Ruins/Creature Campaign, Sound Room, written supports, fixed growths, Survey, missables TMIS-01 to -21, rates.md (TR-01 to TR-10); no second source exists (TM-29). **Batch 4** (2026-12-10): promoted-enemy bonus (TM-30), learnsets (TM-31), secret-weapon retries (TM-32), device-compat.md, coverage-plan.md, gate.md.
- Relevant research files / claim IDs:
  - Group: one of four Sacred Stones packs sharing `variant.of = fire-emblem-sacred-stones`.
  - Shared research: the vanilla pack owns it. Record only differences in `delta.md` (research-and-sourcing.md → Version groups).
  - Models: the Lament pack's `research/` (delta.md, chapters.md, gate.md, private `source-notes/tools/` ROM readers, copied here).
- Open gaps and consequences:
  - RetroAchievements: none exist (owner, 2026-12-10, O1 closed); coverage from the 100% audit alone.
  - Theme family is `fire-emblem`, shared by all four packs.
  - The patched ROM is 33.3 MB: Stage 2 checks it boots in mGBA on the device.
- Sources or private captures unavailable: none blocking (RA page T-S04 checked by the owner).
- Next: owner approval of the skeleton (71 phases, about 85h, `skeleton-coverage.md` class plan); then Stage 4 from 00-setup and the handbook. Stub generator: `source-notes/tools/skeleton.js` (rewrites phases/*.md stubs and game.json phases; never rerun once steps are written).
- Gate / owner checkpoint status: intake approved; research complete, gate awaiting owner.

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.
