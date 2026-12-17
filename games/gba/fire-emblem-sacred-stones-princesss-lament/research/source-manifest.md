# Source manifest

## Private library

- Location: source-notes/ (git-ignored)
- Backup/restore: not configured
- Availability: not checked

Keep credentials and private access links out of this file. If captures are unavailable, record the limit and use existing original research summaries before re-fetching.

## Sources

Base sources (S001–S017, V1–V16) live in the base pack: ../../fire-emblem-sacred-stones/research/source-manifest.md and versions.md. Never capture them again here. Lament IDs use the prefix L-.

### L-S01 — The Princess's Lament FEU thread (base V2)

- URL: https://feuniverse.us/t/fe8-the-princesss-lament-a-sacred-stones-rebalance-rewrite-overhaul-expansion-extravaganza/18764
- Author: SaintRubenio (hack author); replies by players
- Game edition, platform and patch: GBA, patch over the US ROM (OP), versions 1.1 to 1.17 posted in the thread; 1.17 (2023-07-27, post #271) is the last release post
- Accessed: 2026-12-10
- Capture status: **raw**, complete: Discourse raw export of all 351 posts (#1 to #356 by number, last post 2026-10-14), `source-notes/cap/feu/raw-18764-p1..p4.md`, joined in `all.md`; topic JSON `t18764.json`. Restore: `curl https://feuniverse.us/raw/18764?page=N` for N = 1.., 1.5 s apart. Images not captured.
- Reviewed sections: first post in full (features, download, bugs and notes, supports list, patch list); every author release post 1.1 to 1.17 located (only #13, #234, #271 read in full); keyword sweep for version, difficulty, hard mode, postgame, Creature Campaign, tower/ruins, arena; posts #13, #20, #42, #59, #138, #202, #330 to #356 read in full.
- Findings used at intake (state.md): latest version 1.17; Easy mode removed (patch list), Normal and Hard remain, author tested on Hard (#42), no hard-mode bonuses by design (#20); no route split, both twins played; Tower of Valni and Lagdou Ruins removed (#13, #138), arena and skirmishes disabled (#336 to #338, patch list); supports mostly unwritten (OP list, #335); Dropbox link alive (2026-12-10: 302 to a 3,187,119-byte `The Princess's Lament.zip`; #352 reports the file looked mislabelled).
- Batch 1 (2026-12-10): every author release post 1.1–1.17 extracted in full to private `source-notes/release-notes-raw.md` and used for LM-B1 to LM-B8. #352–#356 read.
- Next action: read bug reports only for named gaps.

### L-S02 — Lament v1.17 UPS patch and author guide (Dropbox download)

- Source: the author's Dropbox link in L-S01 #1, downloaded 2026-12-10 with owner approval: `C:/Users/Duncan Levings/Downloads/The Princess's Lament.zip`, 3,187,119 bytes, SHA-1 `94d70b510363fa46ce51532c52ed4750f4d7c7e1`. Not copied into the repo.
- Contents (extracted to `C:/Users/Duncan Levings/Downloads/lament-work/`): `The Princess Lament v1.17.ups` (5,507,978 bytes, SHA-1 `3cb1dea5076582b308922c8cda785e604a06cfcd`, dated 2023-07-27) and `Recruitment and Gaiden Guide.pdf` (110,453 bytes, dated 2022-12-27, so written for an early version; check against 1.17).
- Base ROM: the UPS input checksum matches the clean US ROM (16,777,216 bytes, SHA-1 `c25b145e37456171ada4b0d440bf88a19f4d509f`).
- Patched copy: `C:/Users/Duncan Levings/Downloads/lament-work/FE8-Lament-1.17.gba`, 24,379,604 bytes, SHA-1 `fce9a2b6f79db543995e8f5dcef456ec64a9eee8`; UPS output checksum verified. Header game code unchanged (BE8E). Applied with the Reforged pack's `source-notes/tools/ups.js`. Never copied into the repo.
- Reviewed sections (batch 1, 2026-12-10): PDF read in full (4 pages: recruitment by chapter, gaiden unlocks, secret character), summarised in delta LM-09. ROM: table literals (LM-02), chapter titles 0x00–0x5F, chapter flow from ending scripts (LM-07), character table diff vs vanilla (LM-08), soft-reset routine and code-block diff (LM-04). Private tools `source-notes/tools/{fe8,chread,flow,locate,ups}.js`.
- Batch 2 (2026-12-10): chapter dumps for all 35 story chapter IDs (`source-notes/rom/ch-*.txt`, chread.js with talk lists and NarrowFont names); ending/opening condition listings with `tools/cond.js` for 0x05, 0x07, 0x0B, 0x0D, 0x0F, 0x11, 0x12, 0x17, 0x3C, 0x3E; chapter data +0x14 and +0x70–0x93 for all story chapters vs vanilla; post-game recruit table 0xD801C. Base decomp (S014) `gamecontrol.c`, `savemenu.c` used for the post-game entry path. Claims LM-17 to LM-20.
- Batch 3 (2026-12-10): every talk script in all story chapters scanned for Set Unit Status calls (`tools/stattalks.js`), setter disassembled at 0x15DFB8 (`tools/thumb.js`); character/class table reads for Salvador, Klimt, Lorell, Avery, Drau and the secret character; chapter data goal/status text and end turns plus loot/boss summary for all story chapters (`tools/chsum.js` → `source-notes/rom/chapter-summary.txt`). Claims LM-21 to LM-23.
- Batch 4 (2026-12-10): item and class tables diffed against vanilla (`tools/itemdiff.js`, inline class diff); character table read for all player entries (`tools/units.js`); battle/death quote tables and Ch 10 ending traced for flag 0xA1; Ch 11 ending dialogue for the Salvador/Klimt choice; every chapter's opening/ending scanned for GIVE commands with conditions (`tools/giftctx.js`); support data tables read; support code region diffed. L-S03 (Serenes LP) pages 1–2 read in the built-in browser (author posts and chapter facts, Prologue–Ch 9); not stored locally beyond notes. Claims LM-24 to LM-29.
- Batch 5 (2026-12-10): promotion branch table (0x95DFA4) for trainees; support gain routine disassembled at 0x284B0–0x28508 and diffed; Ch 25 opening and ending scripts; save region 0xA0000–0xA8000 diffed and save-type string checked; Sound Room table at 0x1617700 read (80 entries) and chapter music fields scanned; every vanilla recruit located in the chapter dumps; thread re-read for post-game, save and epilogue reports. Claims LM-30 to LM-36, LMIS-01 to LMIS-25, LR-01 to LR-09.
- Chapter 5 village follow-up (2026-12-10), LM-L05-VILLAGES: read the actual preparation formation at ROM 0x10FED14 via event-info +0x28/+0x2C, map 31/terrain config 16, Paladin/Brigand movement costs and turn-2 REDAs. Calculated shortest terrain routes: Seth 10 movement from default formation to Dragonshield village; Harold 8 and companion 9, against 8/5 Move respectively. Traced relocated AI2 table through 0x5A91D8 → 0x157A0A4, entry 4 → unchanged script 0x5A8510, and compared relevant code against vanilla. Reused shared S014 bmunit/eventscr/events_udefs; newly preserved `src/cp_{data,script,phase,order,decide,utility}.c` once in the **base pack's** private `source-notes/cap/decomp/`. These are the game's same underlying implementation, not independent walkthrough corroboration. See `phase-notes/l05.md` for offsets, route and static-analysis limits.

### L-S03 — Serenes Forest screenshot LP (Shaky Jones), relay R01

- URL: https://forums.serenesforest.net/index.php?/topic/98016-rubens-ridiculous-romhack-rebalance-rant-fe-the-princesss-lament-lp/ (linked by the author, L-S01 #223)
- Status: **readable in the built-in browser** (curl gets 403; the browser pane loads it normally, 2026-12-10). Relay R01 withdrawn.
- Coverage: 2 pages, 36 posts, March 3 to 17, 2023 (one 2025 reply); ironman run on an early 1.1x version; **stops around Ch 9**. Mostly screenshots (about 1,400 images); text is commentary. Not captured yet.
- Use: partial second source for the Prologue to Ch 9 only (unit base changes, early-chapter maps). Capture those pages into `source-notes/raw/` when batch 2 reaches the early chapters.
- Handbook pass (2026-12-10): in-game class and item descriptions read from the patched ROM (class table +0x2, item table +0x2 text IDs via fe8.js tR) into private `source-notes/rom/classes-desc.txt` and `items-desc.txt` (with item Mt/Hit/Wt/Crt/uses). Combat formulas from the base pack's decomp `bmbattle.c` (no skill system or formula patch in Lament's patch list, LM-01).

### L-D01 — Game data (patched ROM and clean ROM, decoded)

- Files, hashes, tools, decoded tables and validation: research/data.md. Same files as L-S02; clean US ROM used only for validation. Databases in data/ are generated from it by `source-notes/tools/gen-data.js`.
- Validation sources: Fire Emblem Wiki vanilla lists and chapter pages already captured in the base pack (`../../fire-emblem-sacred-stones/research/source-notes/cap/few`), decomp files in the base and FE7 packs. Nothing newly fetched.
- Accessed: 2026-12-17.
