# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (The Lightning Hack v1.0, Apr 2026 build, CrimsonFox, `[LEM-HMB]` patch, random growths). No mods.
- **Current stage: Stage 3 route skeleton written 2026-12-11 (74 phases, 16 handbook topics, about 84h50; research/skeleton-coverage.md). Waiting for the owner checkpoint.**
- Last updated: 2026-12-11
- Completed:
  - Stage 0 scaffold and intake (approved 2026-12-10).
  - Stage 2 delta research (2026-12-11):
    - patched the base and LEM-HMB variants, with checksums in source-manifest.md P01;
    - read the FEU thread and the credits file in full;
    - ROM reads of code, data tables, events and armies against the clean ROM (private notes in `source-notes/`).
  - Committed: delta.md, chapters.md, rates.md, device-compat.md, gate.md, to-confirm.md, coverage.json (164 items), sources.md.
- Current task: owner checkpoint on the Stage 3 skeleton. After approval, Stage 4 writes phases in play order, each with its own research pass from chapters.md, delta.md and the private ROM notes.
- Relevant research files / claim IDs:
  - Vanilla research owns everything not in delta.md: ../../fire-emblem-blazing-blade/research/.
  - The ROM is the authority (LT-00). Private reads:
    - source-notes/rom-code.md (LT-05; its "Main-session corrections" section overrides §2's effectiveness list)
    - rom-data.md (LT-08)
    - rom-events.md (LT-07, including the 31x shop follow-up)
    - rom-enemies.md (LT-06)
- Key findings: see delta.md. In short:
  - The Str/Mag split decides attack and defence by the weapon's magic flag.
  - LEM-HMB means vanilla bonus values on every Hard mode.
  - Armies and flow are vanilla.
  - 19xx needs Nils Lv 5.
  - Fiora gets a second talker (Eliwood). Karla can be recruited through Karel's talk.
  - Hard mode has more deploy slots in 12 chapters.
  - A new flier-only secret shop in 31x.
  - All modes and all Sound Room tracks are open from the start.
  - The save format is incompatible with vanilla saves.
- Open gaps and consequences: to-confirm.md (31x shop access, Hold L, gem bands). B01 RetroAchievements paste is open.
- Sources or private captures unavailable: RetroAchievements search (B01). The playthrough a player linked in P02 post 39 wasn't captured or found.
- Next bounded investigation: Stage 4 phase research for 00-setup and l1-01 (enemy kits per map from rom-enemies.md; Lyn gem bands from rom-data §3).
- Search/time budget and stopping condition: Stage 2 used four parallel ROM readers (~2.5 h total) and a short web search for walkthroughs and an RA set. Stopped once every delta.md area had ROM evidence.
- Gate / owner checkpoint status: intake approved 2026-12-10; research gate passed 2026-12-11.

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.
