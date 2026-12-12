# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (Blaze and Thunder v2.3, Anarch16sync, itch.io build); no mods.
- Current stage: Stage 4 in progress (started 2026-12-11): handbook, 00-setup, l1 and eh being written in batches; then l2 and hh.
- Last updated: 2026-12-11
- Completed:
  - Stage 0 scaffold and intake (approved 2026-12-10).
  - Stage 2 delta research:
    - patch built and checked (device-compat.md BT-DC1);
    - sources recorded (source-manifest.md P01–P03, B01);
    - delta.md (BT-00 to BT-08, area table, bugs);
    - chapters.md (chapter lists per mode, every map);
    - rates.md (BR-01 to BR-09);
    - coverage.json (167 items);
    - to-confirm.md (7 open);
    - gate.md.
- Current task: Stage 4 writing. Phase research passes go in research/phase-notes/<phase-id>.md. Sound Room tracks 85, 97, 99, 100 excluded.
- Relevant research files / claim IDs:
  - Vanilla research owns everything not in delta.md: ../../fire-emblem-blazing-blade/research/.
  - No design doc exists. The ROM is the authority (BT-00). Private reads:
    - source-notes/rom-code.md (BT-05)
    - rom-enemies.md (BT-06)
    - rom-events.md (BT-07)
    - rom-data.md (BT-08)
  - Tools are in source-notes/tools/. The patched ROM is rebuilt from P01 (source-manifest.md).
- Open gaps and consequences: to-confirm.md (Emblem gifts, Farina in Eliwood mode, New Resolve arena, Dread Isle/19xx fog, gem bands, Eliwood's sword rank, Dragon Axe source). None blocks the route skeleton.
- Sources or private captures unavailable: RetroAchievements search (B01 paste, open).
- Next bounded investigation: in the phase passes, read each map's Hard positions and wave turns from rom-enemies.md and rom-events.md (re-run the tools with --text for detail).
- Search/time budget and stopping condition: Stage 2 used the author's thread, the itch pages, web searches for third-party guides (none found), and four bounded ROM reads (armies, events, code, tables). Stopped when every area of the vanilla research had a status.
- Gate / owner checkpoint status: intake approved 2026-12-10; research gate passed 2026-12-11; Stage 3 skeleton approved 2026-12-11.

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.
