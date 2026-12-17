# Source manifest — Fire Emblem 7: Blaze and Thunder v2.3

This is a version pack (`research-and-sourcing.md` → Version groups). Base-game sources (Fire Emblem Wiki, Serenes Forest, the two LPs, the FE7 decompilation) live in the vanilla pack's manifest (`../../fire-emblem-blazing-blade/research/source-manifest.md`) and are read from its library, never captured again. This manifest lists only Blaze and Thunder's own sources.

## Private library

- This pack's `research/source-notes/` (git-ignored):
  - `cap/itch/`: the itch devlog list, the hotfix post and the comments page (2026-12-11).
  - `rom-enemies.md`: enemy armies per chapter and mode, from the ROM (BT-06).
  - `rom-events.md`: chapter flow, recruits, gifts and villages, from the ROM (BT-07).
  - `rom-code.md`: battle formulas, Hard Mode Bonus, stealing, supports, saves and modes (BT-05).
  - `rom-data.md`: the item, class, character and shop tables (BT-08).
  - `tools/`: Node readers. `rom-enemies*.cjs` and `rom-events.cjs` were copied from the Legacy pack; `rom-data.cjs` is new.
  - `raw/`: owner paste files.
- The survey captures stay in the vanilla pack: the FEU thread is at `../../fire-emblem-blazing-blade/research/source-notes/cap/feu/22331.md`, and the itch page at `cap/owner-downloads/blaze-and-thunder-itch-page.html`.
- ROMs stay outside the repo, never copied in. `C:/Users/Duncan Levings/Downloads/bt-work/` holds the patched ROM and the tool outputs. The clean ROM is in `../legacy-work/rom/`.
- Restore: re-download the patch from itch (P01) and apply it to the clean US ROM with any UPS patcher. The output must have CRC32 `2b59a944`. Then re-run the tools on both ROMs.
- Availability: present on the owner's PC (2026-12-11).

## Sources

### P01 — Patch file, unlock save and itch page (the author's own)

- Download page: https://anarch16sync.itch.io/fe-blaze-and-thunder (read 2026-12-10). It offers two files: **`Fire Emblem 7 - Blaze and Thunder v2.3`** (1.9 MB) and **`Unlocked Modes Save`** (32 kB). Its feature list is the short changelog. It says this build keeps the forced tutorial and the Hard Mode lock, and offers the save file to unlock mode select.
- Patch: `Fire Emblem 7 Blaze and Thunder.ups` (UPS, SHA-1 `1fbb92ced85a3f26957e1fecea74a360abedcee1`). Its source CRC32 is `2a524221`, the clean US ROM (vanilla V26), and its target CRC32 is `2b59a944`.
- Patched 2026-12-11 with a throwaway Node UPS applier (scratchpad, not kept). The output CRC32 matches the patch footer. The ROM is 18,626,168 bytes, SHA-1 `ba30132b744a7410c1e4cbbac27c419584e5ba4f`. Header unchanged (`FIREEMBLEME`, `AE7E`).
- Unlock save: `FE7_Blaze-Thunder_v2.sav` (32 KiB battery save, header `AGB-FE7`, SHA-1 `f276962c393bd2fffbce5dccf585590751a5176f`). It is an in-game save file, not an emulator save state, so save discipline allows it. Its contents: BT-05 (rom-code.md §8).
- Devlog (`cap/itch/`): one post, "Quick hotfix" (2025-12-12). It fixes Four-Fanged Offense (Linus) on Hard, where the opening event looped endlessly. The comments page has no posts.
- Used for: BT-01, device-compat.md, delta.md.

### P02 — FEU thread "Blaze and Thunder: a FE7 Unbalance patch" (the author's changelog)

- https://feuniverse.us/t/22331, 64 posts from 2023-10-19 to 2026-11-02. The thread is now titled "[Complete]".
- Capture: vanilla pack `cap/feu/22331.md`, all 64 posts as text (2026-12-10). Reviewed in full 2026-12-11.
- Version history from the author's posts:
  - v1 (2023-10-19), then updates 1–3 (Oct–Nov 2023).
  - An optional "EX" variant (2025-10-26).
  - **V2, a rebuild from a clean ROM (2025-12-07)**, which replaced everything before it. It reworked Lyn Hard, stealing, crits and Hector-mode ambush reinforcements, and re-locked the modes.
  - Fixes: the Four-Fanged Offense loop (2025-12-12), Eliwood animations (2026-09-23), village flags in New Resolve and both Four-Fanged Offense maps (2026-10-15).
- Posts before V2 (1–37) describe older builds. They are leads only for v2.3, and the ROM decides.
- Players' reports, all single-player leads: Pent can die on turn 1 of Living Legend on Hard; Lloyd moves and is very strong; Battle Before Dawn is very hard for Jaffar and Nino; Vaida moves at random; Crazed Beast bosses move. Most of these date from v1.
- Used for: delta.md (which changes to look for in the ROM), and BT-B bugs.

### P03 — Patched ROM (read in place)

- The P01 output, compared byte for byte with the clean ROM (vanilla V26). The FE7 US decompilation (vanilla S014, github.com/7ucina/fireemblem7u) gives the vanilla meaning of each table and function.
- Layout: the chapter, asset, character and class tables are at the vanilla addresses. The item table moved to 0x0902D650 and the text table to 0x0904F058. 38 of the 208 4 KB code blocks below 0xD0000 differ.
- Reads: enemy armies (`rom-enemies.md`), events (`rom-events.md`), code (`rom-code.md`), data tables (`rom-data.md`).

### D01 — Data readers and generated databases (2026-12-16)

- Patched ROM P03, rehashed: SHA-1 matches P01's output. Read in place by `source-notes/tools/bt-rom.cjs` and `rom-enemies.cjs`; `gen-data.cjs` writes `data/*.json`. Details, checks and gaps: data.md.
- Used for: the four databases, audit.md.

### D02 — Decoder validation source (vanilla pack library)

- Serenes Forest tables for FE7 (characters, classes, weapons), captured in `../../fire-emblem-blazing-blade/research/source-notes/cap/sf/`, compared with the clean ROM by `validate-decoders.cjs` (2026-12-16; results in data.md). Not captured again.

### B01 — RetroAchievements search for a Blaze and Thunder set (owner paste)

- https://retroachievements.org/gameSearch?title=Blaze. Blocked for agents (site rule, see the registry). Paste file `source-notes/raw/B01-ra-blaze-search-p01.md`, awaiting your paste.
- A web search (2026-12-11) found no set for this hack, but that isn't conclusive.

### Searched, nothing found (2026-12-11)

- Web searches for walkthroughs, Let's Plays, Reddit threads and videos of Blaze and Thunder found only the FEU thread and the itch page. **No third-party walkthrough exists.** The two-source rule for maps is met by the vanilla pack's two LPs (for everything the hack keeps) plus the ROM (P03) for everything it changes.

A full capture is not proof of full review. Different URLs that repeat the same underlying evidence do not count as independent sources. P01 and P02 share one origin (the author). P03 is the game itself and wins any conflict.
