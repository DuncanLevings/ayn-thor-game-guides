# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (Reforged v1.0.4 on the US ROM, Lunatic, no mods, both routes + Creature Campaign, Iron Mode undecided)
- Current stage: **Stage 1 intake approved 2026-12-09.** Stage 2 waits for the patch file (T1).
- Last updated: 2026-12-09
- Completed: Stage 0 scaffold; versions survey (../../fire-emblem-sacred-stones/research/versions.md); intake questions answered (../intake.md); FEU thread first post and newest post read (V1, notes below).
- Current task: Stage 2 start. Blocked on the patch file (owner downloading it; owner task T1 in ./relay/requests.md).

## What V1 says (first post + newest post only, 2026-12-09)

- Latest changelog entry v1.0.4 (Lucan/Alice supports, fixes, balance); entries undated. Newest post (July 2026) only points to the Reforged Discord. Thread has about 500 posts; pages 2–26 unread.
- Download: Dropbox `Sacred-Stones-Reforged-1.0.ups`; no base ROM or checksum stated.
- Features named: condition-based skill stacking (not RNG), free-roam world-map districts with shops and fishing (800 G), Rausten statue Halo Band (10,000 G), two added chapters, new classes/skills/reaver weapons, new and moved recruits (e.g. Lute in Ch 4, Mina optional), "Save Glen" secret event (Eirika route), Riev joins in the Creature Campaign, new CGs and animations. Boss skills go to the player on Lunatic. Iron Mode = "enforced Iron Man rules", details unstated.
- Not stated: difficulty details, Valni/Lagdou changes, emulator notes, known bugs. No spoiler doc or stat sheet published.

## Reuse plan for the base pack

Rule (research-and-sourcing.md → Version groups): the base pack owns shared research; this pack records every area as unchanged / changed / new / removed in `delta.md`, each with Reforged's own evidence. "Not in the changelog" is not evidence. Adapted text is allowed only where delta.md marks content unchanged.

**Carries over as-is (cite base claim IDs, no re-research):**
- Device and emulator setup: RetroArch + mGBA, lockdown, Reset Content on R3, Close Content exit, UPS soft-patching naming (base DC-01 to DC-14). Re-check only that the patched ROM boots and that Reforged keeps the vanilla soft-reset combo and save/Suspend/Copy code (DC-04, SYS-51, SYS-56).
- Engine mechanics that hacks rarely touch, *pending a spot check of the code*: hit/true hit, damage, doubling, support rules, rescue, weapon EXP (SYS-08, SYS-57 etc.). Skill-system hacks often hook battle calc, so each formula claim is marked "unchanged" only after checking Reforged's documentation or the patched ROM's code at the vanilla routine addresses.
- Method: the fireemblem8u decomp (base S014) as the map of vanilla code and data layouts, and the base pack's read-only ROM decoders (scratchpad Python, never kept in the repo): 20-byte UnitDefinition entries, class table entries of 0x54 bytes (bases at 0x0B–0x12, caps 0x13–0x19), item table, chapter data and event-info tables, map change layers, shop lists.
- Coverage scaffolding: the base pack's coverage-plan approach (E / P / CC playthrough split, route-split save copy, Q1–Q6 decisions) as the starting template, re-confirmed at the research gate.

**Re-read from the patched ROM (never assumed from vanilla):** class bases, growths and caps; playable unit bases, growths, levels and gear; item stats and uses; every chapter's maps, enemy units (Lunatic tables), reinforcements, events, chests, villages, shops and secret shops; recruit conditions; skills (assignment and effects); promotion options; Valni and Lagdou floors and Creature Campaign recruits; supports. New content (added chapters, districts, fishing, statue, new units/classes) is mapped fresh.

**Method changes for a hack:** Reforged is likely built with FEBuilderGBA / the skill system, which repoints tables. Locate each table through the pointers the vanilla code loads (decomp addresses of the literal pools), not the vanilla table offsets. Check for expanded tables (more classes, items, chapters) and for Lunatic data stored apart from Hard. Vanilla text-reading helpers apply if the text table is repointed but uncompressed format is unchanged; check before relying on them.

**Files:** patch the US ROM copy outside the repo (e.g. `C:/Users/Duncan Levings/Downloads/reforged-work/`). Never copy the ROM, the patch or the patched ROM into the repo. Record checksums of the clean ROM, the UPS and the patched ROM in source-manifest.md.

## Next bounded tasks (patch in hand)

1. When T1 arrives: patch, checksum, boot-check the version string; record the patch as source R-S01 with checksums.
2. Iron Mode: read its behaviour (thread search + ROM/code) and present it to the owner (intake item still open).
3. Read thread pages 2–26 for changelog details, Lunatic notes, Iron Mode, bugs/softlocks (especially late Valni/Lagdou), emulator reports; check the Discord for a changelog/spoiler doc (relay if blocked).
4. Start `delta.md`: table locator pass, then class/unit/item diff against vanilla, then chapter list (two added chapters).
5. RetroAchievements set for Reforged (base relay R02 hub, blocked).

- Search/time budget and stopping condition: task 3 about 30 minutes of thread reading; stop at the end of the thread.
- Open gaps and consequences:
  - Patch file not yet in hand (owner task T1). Blocks all ROM work.
  - Iron Mode behaviour unknown; owner decides after Stage 2 finding.
  - Whether a newer build than v1.0.4 exists (Discord only).
- Sources or private captures unavailable: none blocked yet. Base pack blocks (romhacking.net, retroachievements.org) apply to any Reforged pages there.
- Gate / owner checkpoint status: Stage 1 intake approved by the owner 2026-12-09 (Iron Mode decision deferred to a Stage 2 finding).

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.
