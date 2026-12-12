# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (The Lightning Hack v1.0, Apr 2026 build, CrimsonFox, `[LEM-HMB]` patch, random growths). No mods.
- **Current stage: Stage 4 writing. Run 1 complete (00-setup, all handbook topics, l1-01 to l1-07, eh-01 to eh-26). Next: Run 2 (l2-01 to l2-07, then hh-01 to hh-33).**
- Last updated: 2026-12-11
- Completed:
  - Stage 0 scaffold and intake (approved 2026-12-10).
  - Stage 2 delta research (2026-12-11):
    - patched the base and LEM-HMB variants, with checksums in source-manifest.md P01;
    - read the FEU thread and the credits file in full;
    - ROM reads of code, data tables, events and armies against the clean ROM (private notes in `source-notes/`).
  - Committed: delta.md, chapters.md, rates.md, device-compat.md, gate.md, to-confirm.md, coverage.json (164 items), sources.md.
- Current task: none. Next is l2-01, adapting the l1 text for the Hector run (Nils to Lv 5).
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
- Next bounded investigation: eh-01 and eh-02 phase research (rom-enemies 0x0C, 0x0E, 0x0F, 0x10; rom-data §7 shops for Ch 11–13; vanilla eh-01, eh-02 notes).
- Search/time budget and stopping condition: Stage 2 used four parallel ROM readers (~2.5 h total) and a short web search for walkthroughs and an RA set. Stopped once every delta.md area had ROM evidence.
- Gate / owner checkpoint status: intake approved 2026-12-10; research gate passed 2026-12-11.

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.

## Stage 4 findings (2026-12-12)
- Class table corrections: Hunters are foot archers (Mov 5, no mounted flag; Ranger is mounted). Lyn's unpromoted Lord has no +30 crit flag; Blade Lord does. Thoron isn't brave. Carreau poisons (item effect 1). delta.md and chapters.md corrected.
- Not every map uses the generic class swaps: Lyn Ch 3, 4, 6 and 7x still field Mercenaries, Archers, Soldiers and Cavaliers. Phases use per-map rom-enemies lists.
- Lyn's-tale items don't carry into the main tale, so the Energy Ring is used in Ch 10 (Lucius) and the Master Seal promotes Kent or Sain. Lyn's gem from Run 1 is likely Red or none: eh gold plans must not assume a White Gem.
- Sain and Kent join with reavers they can't swap (Lance-only Sain, Sword-only Kent).
- eh-01 to eh-15 (2026-12-12): Dorcas rejoins in Ch 11 carrying a second Energy Ring (unused so far; a later eh phase assigns it). Hand Axes are sold only in Ch 20 before the Lloyd map. The lords' total level is checked at the Ch 22 save too. Eliwood keeps his A support for Ninian (C and B only with Hector). On Eliwood Hard, Lloyd has a Silver Sword (Light Brand is Hector Hard only) and Cameron has no Ridersbane (chapters.md corrected). Dart is collected in eh-08, Isadora in eh-12.
- eh-16 to eh-26 (2026-12-12): the second Energy Ring goes to Pent (Ch 25). Heaven Seals need the lord at Lv 10+ (rom-data §6). A promoted Hector (Great Lord) takes ×3 from anti-armour weapons. Sonia's Ocean Seal promotes Legault; the Ch 22 Ocean Seal is for Matthew. Added a promotion-planning step at the Lloyd map (eh-15-ch23-promote). The 29x flier shop step carries a verify pointing at the existing to-confirm entry. Athos is collected in eh-25.
