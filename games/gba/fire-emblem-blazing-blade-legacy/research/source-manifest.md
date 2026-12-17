# Source manifest — FE7 Legacy v1.1

This is a version pack (`research-and-sourcing.md` → Version groups). Base-game sources (Fire Emblem Wiki, Serenes Forest, the two LPs, the FE7 decompilation) live in the vanilla pack's manifest (`../../fire-emblem-blazing-blade/research/source-manifest.md`) and are read from its library, never captured again. This manifest lists only Legacy's own sources.

## Private library

- This pack's `research/source-notes/` (git-ignored): `cap/feu/` (FEU thread), `cap/github/` (release notes, the doc PDF and its extracted map images in `img/`), `doc-lyn.md`, `doc-eliwood.md`, `doc-hector.md` (chapter extractions from P02), `rom-enemies.md` (ROM enemy read), `tools/` (PDF image extractor, ROM readers; Node `.cjs`), `raw/` (owner paste files).
- The P02 doc text was captured during the versions survey and stays in the vanilla pack: `../../fire-emblem-blazing-blade/research/source-notes/cap/other/fe7-legacy-doc-v1.1.txt`. **Its file name is wrong: it is the v1.0 text** (see P02).
- ROMs are outside the repo: `C:/Users/Duncan Levings/Downloads/legacy-work/` holds the clean ROM (unzipped from the owner's download) and the patched copy. Never copied into the repo.
- Restore: re-download the GitHub release and PDF (URLs below), re-run `tools/pdfimg.cjs`, re-patch with any BPS patcher. FEU: `https://feuniverse.us/t/34555.json` plus `/t/34555/posts.json?post_ids[]=…`.
- Availability: present on the owner's PC (2026-12-11).

## Sources

### P01 — Patch file and readme

- Owner's download `Fire.Emblem.7.Legacy.V1.1.Patches.zip` (SHA-1 `ff655fea8f4324768666aceb9e8c52d1f329d5b8`) → `FE7 Legacy V1.1.bps` (**BPS**) and `Patching Instructions/` (README in several formats).
- Source CRC32 `2a524221` = the clean US ROM (vanilla V26). Target CRC32 `63f7b4d6`.
- Patched 2026-12-11 with a throwaway Node BPS applier (session scratchpad, not kept): target CRC32 matches the patch footer; output 19,477,044 bytes, SHA-1 `5d5c79f61460b4cd00f00505c518d6df2fc09755`. Header unchanged (`FIREEMBLEME`, `AE7E01`).
- Readme capture: vanilla pack `cap/owner-downloads/fe7-legacy-v1.1-README.txt`.
- Used for: LG-01, device-compat.md.

### P02 — "FE7 Legacy by TSP" design doc (official, the hack team's own)

- URL: https://github.com/thesmithplays/FireEmblemLegacy/raw/main/FE7%20Legacy%20by%20TSP.pdf (PDF export of the team's Google Doc). Last commit to the PDF: 2025-10-09, so it is the **v1.0** doc. The live Google Doc (https://docs.google.com/document/d/1NJh9DqqKv7DK41ukvpfnqRTphNN_hftbmQ1VOZxJ2Ec) was updated for v1.1 (P03) but doesn't export without sign-in (HTTP 410, 2026-12-11): owner task T1.
- 403 pages: QoL and balance changes (pp. 3–6), every playable unit (pp. 7–37), weapons (pp. 38–50), items (pp. 51–55), Lyn's tale (pp. 56–95), Eliwood's tale (pp. 96–237), Hector's tale (pp. 238–~400), credits and patch list (last pages).
- Capture: text (vanilla pack `cap/other/fe7-legacy-doc-v1.1.txt`, misnamed, 7,161 lines); PDF and 175 extracted images (`cap/github/FE7-Legacy-by-TSP.pdf`, `cap/github/img/p<page>-<n>.png`). The images are Normal and Hard map screenshots; boss stat tables are not embedded as large images and are missing from the text.
- Reviewed: pp. 1–58 in full (main session); Lyn, Eliwood and Hector chapter sections in full by three bounded readers (`doc-lyn.md`, `doc-eliwood.md`, `doc-hector.md`), checked against the vanilla research; credits patch list.
- Missing: boss stat tables, enemy level tables, map objectives on most pages (images or absent). Enemy levels come from P05 instead.
- Shared origins: P02, P03 and P05 all come from the hack team, so they are one origin. P05 is the game itself, so a doc claim that matches P05 is confirmed, and P05 wins a conflict.
- Used for: delta.md (LG claims), chapters.md.

### P03 — GitHub releases (v1.0.0 2025-10-08, v1.1.0 2026-01-20)

- https://github.com/thesmithplays/FireEmblemLegacy/releases (API capture `cap/github/releases.md`, full text of both release notes).
- v1.1 changelog: the authority for every change since the doc (P02). Reviewed in full.
- Used for: LG-03 and every row marked "v1.1".

### P04 — FEU discussion thread

- https://feuniverse.us/t/34555, "SmithPlays Fire Emblem: I Made The PERFECT Fire Emblem 7 Romhack Discussion", 106 posts (2025-10-12 to 2025-10-24, then closed).
- Capture: `cap/feu/34555.md`, all posts as text (2026-12-11). Reviewed in full.
- Content: mostly reception and crediting arguments. Gameplay facts are few (players' reports on Crazed Beast's HHM enemies, three Short Bows, the merged Pale Flower map with snow, Light part 1's extra Druids and Heroes, a hidden Iron Axe chest for Hector in Crazed Beast). The team never posted there. Single-player reports, used only as leads.

### P05 — Patched ROM (read in place)

- The P01 output, compared byte for byte with the clean ROM (vanilla V26). FE7 US decompilation (vanilla S014, github.com/7ucina/fireemblem7u: `symbols.ld`, `src/soundroom.c`, `src/events/chNN.c`, constants) gives the vanilla meaning of each table.
- Reads so far: soft-reset routine (LG-02), Sound Room table (LG-04), 61 of 208 4 KB code blocks in the first 0xD0000 changed (patches hook code). Chapter enemy groups for all 48 chapter ids per mode: `source-notes/rom-enemies.md` (LG-06; tools `source-notes/tools/rom-enemies*.cjs`, rebuild by running them on the two ROMs). Event questions (branches, recruits, turns): `source-notes/rom-events.md` (LG-07).

### D01–D04 — Game data (2026-12-17)

- D01 patched ROM (= P05), D02 clean US ROM, D03 the v1.1 BPS, D04 decomp extracts in `legacy-work/decomp/`. Hashes, tables and checks: data.md. Generator and audit: `source-notes/tools/gen-data.cjs`, `fe7-tables.cjs`, `link-content.cjs`, `audit-data.cjs`; output `data/*.json`, private cache `source-notes/cache/`.

### L01 — RetroAchievements search for a Legacy set (owner paste)

- https://retroachievements.org/gameSearch?title=Legacy. Blocked for agents (site rule, vanilla registry). Paste file `source-notes/raw/L01-ra-legacy-search-p01.md`, awaiting paste. A web search (2026-12-11) found no Legacy set; not conclusive.

A full capture is not proof of full review. Different URLs that repeat the same underlying evidence do not count as independent sources.
