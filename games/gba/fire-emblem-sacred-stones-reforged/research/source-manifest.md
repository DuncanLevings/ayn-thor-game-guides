# Source manifest

## Private library

- Location: source-notes/ (git-ignored)
- Backup/restore: not configured
- Availability: not checked

Keep credentials and private access links out of this file. If captures are unavailable, record the limit and use existing original research summaries before re-fetching.

## Sources

Base sources (S001–S017, V1–V16) live in the base pack: ../../fire-emblem-sacred-stones/research/source-manifest.md and versions.md. Never capture them again here.

### R-S01 — Sacred Stones Reforged FEU thread (base V1)

- URL: https://feuniverse.us/t/fe8-sacred-stones-reforged-v1-0-4/28486
- Author: Struedelmuffin (hack author); replies by players
- Game edition, platform and patch: GBA, UPS on the US ROM (base ROM not stated), v1.0.4 per changelog
- Accessed: 2026-12-09
- Capture status: **raw**, complete: Discourse raw export of all posts #1–#511 (2026-12-09), `source-notes/cap/feu/raw-28486-p1..p6.md`, joined in `all.md`. Restore: `curl https://feuniverse.us/raw/28486?page=N` for N = 1.., 1.5 s apart. Images not captured.
- Reviewed sections: first post in full (features, changelogs 1.0.1–1.0.4, credits/patch list); keyword sweeps of all replies (Iron Mode, bugs/crashes/softlocks, emulators, durability, Valni/Lagdou/Creature Campaign, versions, RetroAchievements) with the matching posts read in full. Not read: general discussion and feedback posts outside those sweeps.
- Original research files and claim IDs: delta.md (RF-01…, RF-B1…), state.md
- Next action: read remaining replies only for named gaps
- Batch 6: #441 (RetroAchievements wish, 2025-10-29) and #509 (Phantom levelling report, 2026-09-10, after 1.0.4) used for RF-B3 and the RetroAchievements gap; the 1.0.4 changelog's bug-fix list re-read for RF-B3.
- Batch 7: #173 (Lucan and Alice route split), #485 (Zenald missed), ~#1064 (district leader off-screen, Port Kiris out-of-bounds armory) and #76 (district flag fix) used for RF-34 and RF-35.

### R-S02 — Reforged UPS patch (owner download)

- File: `C:/Users/Duncan Levings/Downloads/Sacred Stones Reforged (1.0.4).ups` (owner download, 2026-12-09), 17,552,506 bytes, SHA-1 `f2d6710223e5970a4c114884ea5ed08807fbeee1`. Not copied into the repo.
- Base ROM: the UPS header's input checksum matches the clean US ROM (16,777,216 bytes, SHA-1 `c25b145e37456171ada4b0d440bf88a19f4d509f`), so the patch targets the US release.
- Patched copy: `C:/Users/Duncan Levings/Downloads/reforged-work/FE8-Reforged-1.0.4.gba`, 33,409,172 bytes (expanded past 16 MiB, not padded to 32 MiB), SHA-1 `d39c61e2b197df109218d0868e096303d2dccefb`; UPS output checksum verified. Header game code unchanged (BE8E). Applied with a throwaway Node UPS applier in the session scratchpad (not kept). Never copied into the repo.
- In-game version string: none in the ROM text (RF-03); version per file name and thread link label.
- Tables and text read in place for delta.md (RF-02, RF-03); scratch decoders in the session scratchpad, not kept.
- Resume follow-up (2026-12-10): **RF-76 withdraws RF-B12 and corrects RF-27/RF-73's reversed writer/reader identities**. Traced actual save-menu caller → writer → both invalid Suspend headers, Prologue MNC2/Chapter 1 opening, first phase checkpoint and actual title-menu validity/option builder. Fourteen asserted isolated save/reset/menu cases pass. Original report `phase-notes/chapter-end-resume.md`; private tools `check-resume.py`, `resume-evidence.js`; output `source-notes/rom/resume-cases.json`, `resume-transition.txt`. Full unmodified save/serialization/metadata/menu routines executed against memory-only SRAM; low-level SRAM and BIOS operations simulated. No device/full-game boot. Added missing S014 captures to the base library, listed in its manifest.
- Marked-skill follow-up (2026-12-10): **RF-75 settled RF-45**, traced active death-flag events → surviving-combatant helper → event learner → pending writer → replacement menu. Both phase directions and full learned storage checked with 42 asserted isolated ROM-execution cases. Also decoded current carrier skill IDs and confirmed RF-B9's Ephraim-only inverted branch. Original report: `phase-notes/marked-skill-transfer.md`; private `source-notes/rom/skill-events.txt`, `skill-transfer-cases.json`; reproducible tools `skill-events.js`, `trace-skill.py`, `check-skill-transfer.py`. Capstone/Unicorn installed only under the ignored private tools directory. No full-game/device test; no new external gameplay source fetched.
- Open-question pass (2026-12-10): RF-73/RF-74 in `phase-notes/open-save-and-skill-checks.md`; private reproducible dump `source-notes/rom/open-save-and-skill-checks.txt` from `source-notes/tools/open-checks.js`. Reviewed chapter-switch replacement, normal save, combat death/item-drop hooks, generic learner/getter and overflow UI. Marked-kill transfer and title-menu visibility remain unproved. Reused base S014 captures; additionally read relevant combat handlers in S014 `src/bmmind.c` through the web reader (partial review, no full local capture; URL and limits in phase note).
- Batch 6 (2026-12-09): code and event reads for RF-25 to RF-32 (Lunatic markers, EXP penalty, ExModularSave routines, districts, Ch 4 events, promotion table, support hooks). Private outputs: `source-notes/rom/promotions.txt`. The tools folder now has `package.json` (`"type": "commonjs"`) so the Node tools run inside the repo, whose root package is ESM. Base-pack decomp captures (`../../fire-emblem-sacred-stones/research/source-notes/cap/decomp/`, S014) were used for vanilla function semantics.
- Batch 7 (2026-12-09): district access table, district scripts (shrine, fishing, recruits), all flag-gated reinforcement pairs, event command 0x34 handler, support post-action hook, trainee class IDs (RF-34 to RF-40). Private output: `source-notes/rom/gated-reinforcements.txt`. Base decomp (S014) bmreliance.c and gamecontrol.c used for RF-38/RF-39.
- Batch 8 (2026-12-09): recruit-flag scripts (Queen of White Dunes, Father and Son, Port Kiris, Bethroen), Glen flag 0x7A readers, turn-event flags, Serafew vendor script, further kill-side code searches (RF-41 to RF-45). Base decomp (S014) ch5, ch8 world-map and ch11a event scripts used for flags 0x86/0x88.
- Batch 9 (2026-12-09): chapter data bonus-level fields, map layers and tile configs (all chapters), Ancient Horrors end event, Darkling Woods Glen/Fado branch; chapter reader outputs re-used (RF-46 to RF-49, chapters.md). Private outputs: `source-notes/rom/maps/`, tools `mapd.js`, `mapr.js`. Base decomp (S014) eventscr.c (unit load bonus levels, Event 0x34 subcommands) used.
- Batch 10 (2026-12-09): Ch 6–8, route-split Castle Frelia branch, both routes' Ch 9–10: chapter/map dumps and vanilla comparisons reviewed; talk targets, survival/village reward checks, area/talk/door reinforcement releases, Fort Rigwald's finite counters, and Beran's embedded turn-1 enemy-phase marker read directly. Claims RF-50–RF-54 and chapters.md. Private additional output: `source-notes/rom/batch10-events.txt` from `source-notes/tools/batch10.js`; the dump is a linear script/call listing, not proof that every branch executes. Unit/load conclusions use the earlier branch-aware reader plus manual checks of the relevant branches. S014/eventscr.c used for counter, unit-state and event-flag semantics. RF-54 corrects the earlier missed Beran marker. District opening world-map visits not traced in this batch.
- Batch 11 (2026-12-09): chapter reader outputs, maps, talk lists and clean-ROM comparisons for 0x3D, 0x3E, 0x0C, 0x0D, 0x19, 0x1A (RF-55, RF-56, chapters.md).
- Batch 12 (2026-12-09): chapter reader outputs, maps, talk lists and clean-ROM comparisons for 0x0E, 0x1B, 0x0F, 0x1C, 0x52, 0x53, 0x10, 0x1D; FEU notes for Beyond Escape numbering and Glen (RF-57 to RF-59, RF-C5, chapters.md).
- Batch 13 (2026-12-09): chapter reader outputs, maps, talk lists and clean-ROM comparisons for 0x11, 0x1E, 0x12, 0x1F, 0x13, 0x20; chapter-data objectives; hand-decoded Last Hope army (private source-notes/rom/last-hope-units.txt) (RF-60, RF-61, chapters.md).
- Batch 14 (2026-12-09): chapter reader outputs, maps and clean-ROM comparisons for 0x14, 0x21, 0x15, 0x22, 0x16, 0x23; chapter-data objectives; Darkling Woods flag 0x7A branch at 0x1F907A0 (RF-62, chapters.md).
- Batch 15 (2026-12-09): chapter dumps 0x24–0x2B, maps, chapter-data objectives and bonuses; hand decode of Valni unit groups and the random-monster table at 0x8D2060, clean vs patched (private source-notes/rom/valni-floors.txt) (RF-63, RF-64, chapters.md).
- Batch 16 (2026-12-09): chapter dumps 0x2E–0x37, chapter-data objectives and bonuses, hand decode of Lagdou unit groups vs the 0x8D2060 table, clean vs patched (private source-notes/rom/lagdou-floors.txt); R-S01 FEU posts #140 (randomized chests) and #416–#417 (Skulvacht crash) (RF-65, RF-66, RF-B1).
- Batch 17 (2026-12-09): post-game recruit table 0xD801C, skirmish encounter groups (event fields 15–17) for all chapters, Castle Frelia and Melkaen Coast groups, world-map node shops (0x2060B0), clean vs patched (private source-notes/rom/skirmish-groups.txt, frelia-melkaen.txt, worldmap-shops.txt); R-S01 FEU #80–#81, #307, #357–#358, #511 (RF-67 to RF-69, RF-B14, RF-B5).
- Batch 18 (2026-12-09): R-S03 loot tab (cap/sheet/loot.csv) checked entry by entry against R chapter reads for Ch 1 to Final, both routes (RF-70); Sound Room table 0x19776A0 vs vanilla 0xA20E74 and chapter music fields (RF-71); item sell values for gems and fish (rates.md).
- Stage 3 (2026-12-10): R chapter dumps 13/14/20/21 for Riev placement; R-S03 Shops tab district headings (RF-72).
- Second download (owner, from the Reforged Discord, 2026-12-09): `Sacred Stones Reforged (1.0.4) (1).ups`, byte-identical (same SHA-1). So the Discord's latest build is also v1.0.4 as of 2026-12-09.

### R-S03 — "A Guide to looting Magvel" (community Google Sheet)

- URL: published sheet supplied by the owner (docs.google.com, pubhtml id 2PACX-1vRnv51…; tabs Notes gid 258477282, Loot of Magvel gid 817118498, Shops of Magvel gid 1529335938)
- Author: Morgana (phantasmorgana on the Reforged Discord), a player, not the hack author
- Game edition and patch: Reforged **1.0.2**, played on **Lunatic**; main campaign loot and shops plus Creature Campaign shops. Excludes Valni and Lagdou, and drops from optional recruits left as enemies
- Accessed: 2026-12-09
- Capture status: **raw**, all three tabs as CSV: `source-notes/cap/sheet/{notes,loot,shops}.csv` plus `pubhtml.html`. Restore: `https://docs.google.com/spreadsheets/d/e/<id>/pub?gid=<gid>&single=true&output=csv`
- Coordinates are tiles counted from the top-left corner (0,0); use only to cross-check ROM data, never in guide text (owner rule: landmarks)
- Independence: one player's record; numbers come from play, so it is independent of the ROM reads. Pre-dates 1.0.3/1.0.4 chest and shop changes (e.g. Ch 14 Mystic Bow → Talisman, Ch 20 10,000 G), so 1.0.4 values come from the ROM
- Reviewed sections: Notes tab; first chapters of both tabs skimmed for format
- Next action: none. Batch 18 (2026-12-09) cross-checked the whole Loot tab and the Creature Campaign shops (delta RF-70)
- Batch 10 review (2026-12-09): Loot tab Ch 6–8, route split and both Ch 9–10 columns; Shops tab Distant Blade / Turning Traitor and nearby district headings. Most loot agrees with 1.0.4. Differences: Fort Rigwald middle chest is 3,000 G in ROM vs Horseslayer here; Distant Blade's chapter vendor lacks the sheet's Thunder/Shine/Luna. Reinforcement arrival turns in the sheet are player observations, superseded by the actual trigger scripts (notably Carcino's Talisman flier). Conditional rewards additionally checked in ROM. Remaining chapter and district sections are not claimed fully reviewed by this batch.

### R-S04 — "Sacred Stones Reforged Skilldex + Unit Stats" (community Google Sheet)

- File: `C:/Users/Duncan Levings/Downloads/Sacred Stones Reforged Skilldex + Unit Stats - NOTES.csv` (413 bytes): only the NOTES tab. Not copied into the repo.
- Content: notes that base stats exclude Hard Mode bonuses, how promotion weapon ranks are listed, and that the maker is not the hack author and new-character data is in progress
- Capture status: **raw**, all six tabs (owner download 2026-12-09): NOTES, Frequently Asked Questions, New Unit Supports + Affinities, Promoted Class Stat Caps, Skilldex, Unit Stats + Promo Gains. Private copies `source-notes/cap/skilldex/*.csv`.
- Version: not stated. Unit rows predate 1.0.3 (RF-07); Skilldex wording predates 1.0.4 (RF-11). Maker is a player, not the author. Independent of the ROM reads (hand-compiled).
- Reviewed sections: all six tabs read in full (2026-12-09)
- Claims: RF-06, RF-07, RF-11, RF-C1

### R-S05 — Reforged Discord, relay R01 (owner's Codex, logged in)

- Source: the Sacred Stones Reforged Discord server (needs a login; read through the owner's session). Prompt: relay/R01-discord-open-questions.prompt.md
- Reply: `relay/R01-discord-open-questions.response.md` (git-ignored; quotes the source), dated 2026-12-09, access partial: #updates, #download, #changelogs, #guides, #how-to-patch read in their displayed form; #reforged-chat, #bug-reports, #suggestions, #reforged-pics, #tier-list by targeted search; the author's pinned secrets post read. The 1.0.1 and 1.0.3 changelog attachments were not opened.
- Independence: author posts are the hack author's statements (primary for intent); player reports are single-player observations.
- Claims: RF-16 to RF-20, RF-C2, RF-C3, RF-B7 to RF-B11
- Next action: none (T3 closed: the +Calc sheet was captured directly as R-S06; the forum first post already carries the 1.0.1–1.0.4 changelogs)

### R-S06 — "Sacred Stones Reforged Skilldex + Unit Stats +Calc" (community Google Sheet)

- URL: docs.google.com spreadsheet id 1VtTJGeNW5vuMV1uDu_NBnRGvwnT-khmmB5ypECnCPIo (linked in the Reforged Discord by player spich, May 2025). Download is disabled and CSV export needs a sign-in; the public per-tab HTML view works.
- Capture status: **raw**, all 11 tabs (2026-12-09): `source-notes/cap/skilldex-calc/*.html` and converted `*.csv` (NOTES, FAQ, Unit Stats + Promo Gains, Unit Base Stats, Unit Growths, Promotion Bonus, Average Growths Calculator, Skilldex, Vanilla Stats+Comp, Vanilla Stat Growths+Comp, New Unit Supports + Affinities). Restore: `https://docs.google.com/spreadsheets/d/<id>/htmlview/sheet?headers=false&gid=<gid>`, then convert the table rows.
- Version: **pre-1.0.3** (delta.md, R-S04 status): older skills and names; growths differ from the ROM for 17 of 39 units. Derived from R-S04 by a player.
- Promotion Bonus tab (gid 946315839) checked against the ROM class table: 46 of 64 promotion rows match, 18 differ (e.g. Paladin HP +2 vs ROM +4, Warrior HP +3 vs +4, Wyvern Lord, Savant, Sentinel, Justicar), 9 not matched by name (Trainee tiers, Seraph Knight, Warlock). So promotion gains come from the ROM (classes table, RF-06).
- Use: vanilla comparison only. Not a source for 1.0.4 unit or skill data.

### R-D01 — ROM decode and database generator (2026-12-17)

- Input: R-S02 patched ROM (SHA-1 `d39c61e2…`) and the clean US ROM as the vanilla reference. Independent checks: R-S03 and R-S04.
- Tools: `source-notes/tools/gen-data.js`, `gen-config.js`, `check-data.js`, `audit-data.js`, `add-links.js`, plus `chread.js` with the value-arithmetic port. Private outputs: `source-notes/rom/check-data.txt`, `audit-data.txt`, `gen-data-summary.json`, and re-dumped `rom/chapters/R/` (the old dumps are in `rom/chapters/R-chread-v1/`).
- Committed results: `data/*.json`, data.md, audit.md.
