# Source manifest

## Private library

- Location: source-notes/ (git-ignored)
- Backup/restore: not configured
- Availability: present on the owner's PC (2026-12-10)

Keep credentials and private access links out of this file. If captures are unavailable, record the limit and use existing original research summaries before re-fetching.

## Sources

Base sources (S001–S017, V1–V16) live in the base pack: ../../fire-emblem-sacred-stones/research/source-manifest.md and versions.md. Never capture them again here. Sacred Trilogy IDs use the prefix T-.

### T-S01 — Sacred Trilogy FEU thread (base V3)

- URL: https://feuniverse.us/t/fe8-completed-the-sacred-trilogy-reskin-and-rebalance/5359
- Author: blood (hack author); replies by players
- Game edition, platform and patch: GBA, UPS patch over the US ROM; release posts from 2019 to 2.1.3 (#1726, 2026-04-10)
- Accessed: 2026-12-10
- Capture status: **raw**, complete: Discourse raw export of all 1,740 posts (#1 to #1767 by number, gaps are deleted posts; last post 2026-10-24), `source-notes/cap/feu/raw-5359-p1..p18.md`, joined in `all.md`; topic JSON `t5359.json`. Restore: `curl https://feuniverse.us/raw/5359?page=N` for N = 1..18, 2 s apart (the server sometimes answers "high load": retry). Images not captured; the first post's two Google Sheets links (class/skill data and promotions) not captured yet.
- Reviewed sections (intake, 2026-12-10): first post in full (features, QoL list, item guide by chapter, Tower and Ruins rewards, Survey odds); release posts #286 (2021 final-version rundown), #852 (two builds, growth choice moved into the Prologue, AI tweak removed), #1177, #1219 (2.0), #1244 (2.1), #1315 (2.1.1), #1387 (2.1.2), #1726 (2.1.3); #1725 (Wishblade flag bug), #1730–#1742; keyword sweep for difficulty, casual, version, emulator, save state, RetroAchievements.
- Findings used at intake: latest 2.1.3 (Full and Lite only); difficulty Easy/Normal/Hard × Classic/Casual; fixed growths chosen in the Prologue; one new chapter (19x: Anna, Jake); Hayden joins Ch 20; RA set 22463 (#1242); author recommends mGBA (#478, #878).
- Stage 2 use (batches 1–4): author posts, release notes 1.0–2.1.3, bug reports and the OP guide, cited by post number throughout `delta.md`, `rates.md` and `coverage-plan.md`.
- Next action: none planned; search `all.md` locally for later questions.

### T-S02 — Sacred Trilogy 2.1.3 Full UPS patch (Dropbox download)

- Source: the author's Dropbox folder linked in T-S01 #1, downloaded 2026-12-10 with owner approval: `C:/Users/Duncan Levings/Downloads/trilogy-work/Sacred Trilogy 2.1.3 Full Version.ups`, 18,946,687 bytes, SHA-1 `a97d3e755030c22462e724211e6dc4e81f3d8a0a`. The folder also holds the Lite build (not downloaded), `INSTRUCTIONS.txt` (read in the browser: two builds, author's pick Full) and a "Legacy Versions" subfolder. Not copied into the repo.
- Base ROM: UPS input checksum matches the clean US ROM (16,777,216 bytes, SHA-1 `c25b145e37456171ada4b0d440bf88a19f4d509f`).
- Patched copy: `C:/Users/Duncan Levings/Downloads/trilogy-work/FE8-Trilogy-2.1.3-Full.gba`, 33,291,636 bytes, SHA-1 `b7cf952841f95bbca4a78dad49a0cf7eb0f2390d`; UPS output checksum verified. Header game code unchanged (BE8E). Applied with `source-notes/tools/ups.js` (copied from the Lament pack). Never copied into the repo.
- Reviewed sections (batches 1–4): table locations, every chapter, Tower and Ruins floor (`rom/ch-*.txt`, `chapter-summary.txt`), units, classes and caps, items, skills, supports, written supports, Sound Room, difficulty bonuses, promoted-enemy bonus, save type, soft reset.
- Next action: Stage 4 per-chapter reads from the existing dumps.

### T-S03 — Sacred Trilogy Serenes Forest thread (base V4)

- URL: https://forums.serenesforest.net/topic/86929-fe8-100-completed-the-sacred-trilogy-reskin-and-rebalance/
- Status: readable in the built-in browser (curl gets 403). 26 pages, from 2019-03-28. First post is the 2021 final-version text, older than FEU's.
- Reviewed sections: first post opening (2026-12-10).
- Next action: none; FEU holds the current text and every bug report used. Read only if a Stage 4 question needs it.

### T-S04 — RetroAchievements set 22463

- URL: https://retroachievements.org/game/22463
- Status: blocked to the agent (Cloudflare challenge, 2026-12-10). **Owner checked it 2026-12-10: no achievements on the page** (the set announced in T-S01 #1242 was never published). Owner task O1 closed.

### T-S05 — Author's Google Sheets (linked in T-S01 OP)

- URLs: https://docs.google.com/spreadsheets/d/1oeXwIH2tn0Y30FXr0Stx6cbXOHC0IaHVe_ZI9WC03tY (sheets "Class Skills", "Personal Skills") and https://docs.google.com/spreadsheets/d/1wXaWtr1oJjKHx4dJ-0xy9FrgwhPYzBA4aYm2V-n9IGs (sheet "Classes": three promotion options per base class)
- Author: blood. Version not stated; the author points players to them for 2.1.3 questions (#1733).
- Accessed: 2026-12-10. Capture status: **CSV export, complete** for all three sheets: `source-notes/cap/sheets/{class-skills,personal-skills,classes}.csv`. Restore: `curl -L "<sheet>/export?format=csv&gid=<gid>"` (gids 0 and 1196532653; 0).
- Reviewed sections: headers and first rows of each. Full review in batch 2 against the ROM's class and skill tables.

### Second walkthrough

- Search 2026-12-10 (web, "Sacred Trilogy" playthrough/walkthrough): none found beyond the FEU thread. Next: YouTube search in batch 2; otherwise the gate rests on the ROM plus the author's guide and sheets, as Lament's did (owner decision at the gate).

### Game data (2026-12-17, see data.md)

- **D-R** patched ROM (= T-S02 output, SHA-1 `b7cf9528…`), **D-P** UPS patch (T-S02), **D-V** clean US ROM (SHA-1 `c25b145e…`, decoder validation only), **D-C** FE8 decomp extract in the base pack's `cap/decomp`. Owner's files on this PC; never copied into the repo. Generator and audit in `source-notes/tools/` (`gen-data.js`, `audit-data.js`).
