# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (Fire Emblem 7 Legacy v1.1.0, TheSmithPlays team); no mods.
- **Steam Deck retarget (2026-12-13):** target is now the Steam Deck; Odin research kept in odin-compat.md (vanilla packs) or the device-compat.md history. 00-setup rewritten for RetroArch on Steam + mGBA DLC: Menu Toggle on L3, Reset Content on R3, new step 00-setup-keyboard-lockdown (keyboard keys cleared in retroarch.cfg), clean exit via Close Content + Quit RetroArch (never Exit Game), app-switching rewritten (verify; to-confirm.md). Shared findings SD-01 to SD-14 in ../../fire-emblem-sacred-stones/research/device-compat.md. game.json device filled, unverified.
- Current stage: Stage 5 review done 2026-12-11; status complete. Next: owner play-testing (to-confirm.md lists the open checks).
- Last updated: 2026-12-11
- Completed:
  - Stage 0 scaffold and intake (approved 2026-12-10).
  - Stage 2 delta research: patch built and checked (device-compat.md), sources preserved (source-manifest.md P01–P05), delta.md (area table, LG-01 to LG-07, bugs), chapters.md (all three tales), rates.md, coverage.json (162 items), to-confirm.md, gate.md.
- Current task: none. Stage 5 review 2026-12-11: seven parallel readers (handbook, l1+eh-01–04, eh-05–13, eh-14–21, hh-01–11, hh-12–22, hh-23–33) plus a cross-phase pass. Main fixes: Bartre trained to level 10 by 17H, promoted there and fielded again in 28H–31H for Karla; Member Card goes to Florina in Hector's tale and back to Legault in Eliwood's; Pale Flower fortress chests settled from the ROM; Hard Mode bonus values (+3 Ch 11–12, +4 13x, +5 elsewhere); lord promotion and Heaven Seals stated as ROM-settled; missing risk/missable/affects added; spoiler leaks (Linus, Geitz, Uhai) closed; Short Bows double, not triple; track 97 dropped from the Sound Room done line; handbook 04 allows Restart Chapter for route-gating goals; Dracoshield spelled one way. Earlier cross-phase fixes: phase-notes/fixes-2026-12-11.md.
- Relevant research files / claim IDs:
  - Vanilla research owns everything not in delta.md: ../../fire-emblem-blazing-blade/research/.
  - Version note: the only full doc is v1.0 (LG-03); the v1.1 changelog (P03) and the ROM (P05) override it.
  - ROM reads: LG-06 enemy armies (private source-notes/rom-enemies.md), LG-07 events (private source-notes/rom-events.md). Tools in source-notes/tools/; the patched ROM is rebuilt from P01 (source-manifest.md).
  - Private doc extracts per tale: source-notes/doc-lyn.md, doc-eliwood.md, doc-hector.md.
- Skeleton: 61 phases following vanilla l2/eh/hh, one map per phase where a pair ran over 90 min, 19xH in two; Lloyd in eh, Linus in hh; about 65h30 (skeleton-coverage.md).
- Open gaps and consequences: none open (to-confirm.md). Starting gold, gem bands, Emblem Seal, Link Arena, track 90 and the final-chapter chests settled from the ROM 2026-12-11; the owner set aside the difficulty hand-off and Lyn rank targets.
- Sources or private captures unavailable: the v1.1 Google Doc (HTTP 410 on export; owner task T1, skipped by the owner 2026-12-11). RetroAchievements search (L01 paste, open).
- Next bounded investigation: none before the gate. In the phase passes, read each map's images (P02) for positions.
- Search/time budget and stopping condition: Stage 2 used the doc, the changelog, the FEU thread and two bounded ROM reads. Stage 4 phase passes work from the library; read P02 map images for positions.
- Gate / owner checkpoint status: intake approved 2026-12-10; research gate presented 2026-12-11; gate passed 2026-12-11 (T1 skipped).

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.
