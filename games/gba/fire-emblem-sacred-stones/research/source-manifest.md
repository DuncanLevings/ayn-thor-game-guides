# Source manifest

This is the shared base library for all four Sacred Stones packs (`research-and-sourcing.md` → Version groups). Hack packs cite these IDs and keep only their own sources.

## Private library

- Location: `source-notes/` (git-ignored). Captures in `source-notes/cap/`: `few/` (Fire Emblem Wiki wikitext), `lp/` (LP Archive pages, `.html` plus stripped `.txt`), `sf/` (Serenes Forest pages, `.html` plus `.txt`), `ra-guide-fe8.md`.
- Backup/restore: not configured. To rebuild, re-run the captures listed per source (curl with a 1 request/second limit for fireemblemwiki.org `action=raw` and lparchive.org; Serenes Forest rate-limits at roughly 40 quick requests, so go slower).
- Availability: present on the owner's PC as of 2026-12-08.

A full capture is not proof of full review. Different URLs that repeat the same underlying evidence do not count as independent sources.

## Game data (see data.md)

- **D01** Owner's US ROM (SHA-1 c25b145e…, outside the repo). Primary evidence for units, classes, items, chapter enemies, Hard bonuses.
- **D02** Sacred Stones Plus MIX UPS (from S008b, SHA-1 1fc9e363…), private copy in source-notes/rom.
- **D03** D01 + D02 patched locally (SHA-1 55d52b7a…), source-notes/rom.
- **D04** fireemblem8u decomp extracts (S014), source-notes/cap/decomp.

## Game sources

### S001 — Fire Emblem Wiki, Sacred Stones pages

- URL: https://fireemblemwiki.org/wiki/List_of_chapters_in_Fire_Emblem:_The_Sacred_Stones (and linked pages)
- Author / underlying source: community wiki; chapter data from the game (US and Japanese values noted separately)
- Game edition: all versions; enemy data has separate Normal, **Difficult** and Difficult (Japan) tabs
- Accessed: 2026-12-08
- Capture status: raw (wikitext via `action=raw`) for all 30 story chapter pages (Prologue to Final part 2, both routes), Tower of Valni, Lagdou Ruins, Creature Campaign, Caer Pelyn, Skirmish, Monster, Arena, Secret shop, Difficulty, Support, Weapon level, the game's main page, version differences, availability chart, and the character, support, item, weapon and class lists
- Capture path: `source-notes/cap/few/raw-*.wiki`
- Capture completeness / missing material: wikitext only. Templates (e.g. per-character support lists) aren't expanded; the supports list page is a 2 KB stub pointing to character pages. Script subpages (`<Chapter>/Script`) not captured.
- Reviewed sections (2026-12-09, batch 2): all 30 chapter pages map by map (infobox, chapter data, new units, item data, US Difficult and Japan Difficult enemy tabs, reinforcements, boss data, strategy); Tower of Valni, Lagdou Ruins, Caer Pelyn, Creature Campaign, Skirmish (FE8 section), Arena (FE8 notes), Difficulty (FE8), version differences (difficulty settings, chapter changes), Support (GBA mechanics), Weapon level (FE8 S-rank rule). Not yet reviewed: item, weapon, class and character lists, Monster, Secret shop (FE8 tables; S003 used instead), Availability chart.
- Batch 3 reads (2026-12-09): Difficulty (FE8 section), Support (GBA thresholds, 5-level cap), List of supports (83 pairs, 249 conversations), List of classes (promotion branches), Arena, Skirmish, Creature Campaign, Lagdou Ruins. Used in systems.md, difficulty.md, missables.md, rates.md.
- Batch 4 fetches (2026-12-09, named gaps): Link Arena (Practice mode, SYS-49, Sound Room #61); Random number generator (true hit, SYS-08); Lagdou Ruins/Floor 1–10 subpages (STG-LAG-04 gap, now STG-LAG-05 to 08). Raw wikitext in source-notes/cap/few.
- Shared origins / independence: chapter enemy data is read from the game, as is S003's. The two agree by construction on raw data, so they count as one source for numbers and two for interpretation. Strategy sections are the wiki's own.
- Original research files and claim IDs: stages.md (STG-*), difficulty.md (DIFF-*)
- Evidence locators: page title + section heading (`==Chapter data==`, `===Enemy data===` tab "Difficult", `==Strategy==`)
- Next action: review the list pages for systems.md and endgame.md (batch 3)

### S002 — Let's Play Archive, Fire Emblem: The Sacred Stones by Blastinus

- URL: https://lparchive.org/Fire-Emblem-The-Sacred-Stones/
- Author: Blastinus (Something Awful LP, archived)
- Game edition: US. **Eirika route on Normal, then Ephraim route on Hard** (the author says so in Part 12 and Part 35). Skirmishes skipped during the story; Tower of Valni and Lagdou Ruins shown post-game.
- Accessed: 2026-12-08
- Capture status: raw, all 94 parts
- Capture path: `source-notes/cap/lp/Update-NN.html` and `.txt`
- Capture completeness: text complete; screenshots aren't captured (alt text is empty), so map layouts and stat screens shown only in images are missing.
- Part map: 1–27 Eirika route (Normal) and extras; 28–50 Ephraim route (Hard); 51–65 Tower of Valni and Lagdou Ruins; 66–94 support conversations.
- Batch 3 reads (2026-12-09): part 24 (Lagdou appears after Ch 19, X-09); part 53 (Riev unlocked at about floor 7 of a full Valni climb, RATE-01).
- Reviewed sections (2026-12-09): per-chapter cross-check of every S001 recruit and named item against the matching parts (scripted name search, results in stages.md → S002 cross-check); Light Brand and brace mentions read in context. Not read in full: running commentary of each part; parts 51–94.
- Shared origins: independent playthrough
- Next action: read parts 51–65 for Valni/Lagdou floor notes if the Lagdou floor gap matters in Stage 4

### S003 — Serenes Forest, The Sacred Stones section

- URL: https://serenesforest.net/the-sacred-stones/
- Author: Serenes Forest (data-mined reference site)
- Game edition: US unless a page says otherwise
- Accessed: 2026-12-08
- Capture status: partial. Captured (37 pages): characters (average stats, base stats, boss data, growth rates, introduction, recruitment, starting items, supports), classes (base stats, growth rates, introduction, maximum stats, promotion gains, terrain), general (chapter guide index, FAQ, introduction), inventory (all weapon types, items, monster weapons, staves), miscellaneous (calculations, chapter maps, hidden treasure, hints and secrets, item locations, random items in chests and from monsters, secret shops, shops for the main story and map mode).
- Capture path: `source-notes/cap/sf/*.html` and `.txt`
- Missing material: blocked after about 40 requests (Cloudflare error 1015, rate limited); the in-app browser fallback was refused. The owner pasted the nine missing pages on 2026-12-09 (P01–P09): `source-notes/raw/S003-*.md`, indexed in `source-notes/raw-map.md`. Still missing: support script (not needed for the route). The chapter guide pages give objective, new units with items, boss, reinforcements, items and notes per chapter, but **no enemy lists or levels**; enemy levels on Hard come from S001 only (game data).
- Reviewed sections (2026-12-09): chapter guide P01–P05 in full (every map, Tower of Valni floors), secret shops, hidden treasure, hints and secrets, sound room, super trainees, world map, skills.
- Batch 3 reads (2026-12-09): calculations (triangle, doubling, damage, hit, crit, rescue, steal, WEXP, EXP), maximum stats, items, secret shops (story and Creature Campaign stock), FAQ, supports (start/gain table, first rows). Used in systems.md, endgame.md, rates.md.
- Next action: characters (recruitment, supports, growths) and classes pages for systems.md / missables.md / endgame.md

### S004 — RetroAchievements guides wiki, Sacred Stones achievement guide

- URL: https://github.com/RetroAchievements/guides/wiki/Fire-Emblem:-The-Sacred-Stones-Guide (read from the wiki's git repository)
- Game edition: US ROM as used by RetroAchievements
- Accessed: 2026-12-08
- Capture status: raw, complete (479 lines)
- Capture path: `source-notes/cap/ra-guide-fe8.md`
- Capture completeness: complete page. It groups achievements by category and doesn't list every achievement's exact title, description and points; the official list is on retroachievements.org (S007).
- Reviewed sections (2026-12-09): whole guide (methods, promotion plan, item locations, routing).
- Known error: says Tana can recruit Cormag in 13A; the game's event data allows only Eirika (stages.md X-05). Its purported simultaneous turn5 recruitment/clear method is therefore not verified for Eirika. Stage4 uses a separate timed copy because turn9 loot cannot fit that clear (STG-13A-06).

### S005 — StrategyWiki, Sacred Stones walkthrough

- URL: https://strategywiki.org/wiki/Fire_Emblem:_The_Sacred_Stones/Walkthrough
- Capture status: blocked (HTTP 403 to curl and to the web reader, 2026-12-08). Not needed if S001 + S002 (+ S003 chapter guide) cover the map-by-map check.

### S006 — GameFAQs Sacred Stones FAQs

- URL: https://gamefaqs.gamespot.com/gba/921183-fire-emblem-the-sacred-stones/faqs
- Capture status: blocked (HTTP 403). Not requested.

### S007 — RetroAchievements site

- URL: https://retroachievements.org/game/2482 (vanilla set), its hashes page, hub 25574
- Capture status: blocked (403). Relay R02 answered in part on 2026-12-09 (`relay/R02-retroachievements.response.md`): 114 achievements, 1,000 points; only the European ROM hash is registered (MD5 8f0dad780f01ce002331693f4733f27e); first achievement entry only; hub page 2 unread. Full list pasted by the owner 2026-12-09 (P10, `source-notes/raw/S007-ra-game-2482.md`): all 114 achievements with descriptions and points, totalling 1,000, which matches the set summary. No separate subset; the Creature Campaign achievements are part of the base set. Paraphrased into `../coverage.json` (achievements, in page order; steps not mapped yet).
- Use: checklist content only (owner rule, no RA integration).

### S008 — Sacred Stones Plus (romhacking.net hack 6494)

- Capture status: blocked (403). Relay R01 answered 2026-12-09 from the readme in the owner's download.

### S008b — Sacred Stones Plus readme (owner's download)

- File: `C:/Users/Duncan Levings/Downloads/FE8.zip` → `FE8/readme.txt` (4,012 bytes) and the six UPS patches; file dates 2023-02-14 to 2023-02-16. Not copied into the repo.
- Read directly 2026-12-09; matches the R01 relay.
- Claims: mods.md MOD-01 to MOD-06

## Runtime and device sources

### S010 — RetroArch source code (libretro/RetroArch on GitHub)

- Read with `gh api`, master branch (late Nov 2026) and tag v1.22.2 for `input/drivers/android_input.c`
- Files: `config.def.h` (defaults), `intl/msg_hash_us.h` (menu names), `retroarch.c` (reset and load-state commands), `cheevos/cheevos.c` (Hardcore pauses), `input/drivers/android_input.c` (background flush)
- Claims: DC-01, DC-03, DC-05 to DC-12
- Phase research 2026-12-09 (tag v1.22.2): `intl/msg_hash_us.h` (hotkey, saving, visibility and updater labels), `runloop.c` and `tasks/task_patch.c` (UPS soft-patch naming), `menu/menu_setting.c` (Start clears a bind); master `settings/settings_def_menu_quick_views.h`; libretro-super `dist/info/mgba_libretro.info`. Claims DC-14. Private copies only in the session scratchpad (not kept).

### S011 — libretro docs, RetroAchievements guide

- URL: https://docs.libretro.com/guides/retroachievements/ (search snippet: Hardcore blocks save states, slow motion and cheats)
- Claims: DC-01, DC-05

### S012 — libretro/retroarch-joypad-autoconfig, Android Odin profiles

- Files: `android/Odin_Controller.cfg`, `android/Odin_Handheld.cfg` (last change 2026-10-20)
- Claims: DC-02

### S013 — Forum reports (libretro forums, muOS community)

- https://forums.libretro.com/t/mgba-core-settings-on-arm/11249 (Sacred Stones stutter on old ARM), https://forums.libretro.com/t/retroarch-keeps-crashing-on-pixel-6-android-13/38693 (background kills); anecdotal
- Claims: DC-01, DC-12

### S014 — FE8 US decompilation (FireEmblemUniverse/fireemblem8u)

- Lament Chapter 5 village follow-up (2026-12-10): newly preserved `src/cp_data.c`, `cp_script.c`, `cp_phase.c`, `cp_order.c`, `cp_decide.c`, `cp_utility.c` in private `source-notes/cap/decomp/`, fetched from the matching paths under `https://github.com/FireEmblemUniverse/fireemblem8u/blob/master/` with `gh api`. Named missing sections only: AI2 0x04 / pillage script, movement-to-loot selection, and live-faction AI activation. Reused bmunit.c/eventscr.c/events_udefs.c. Lament checked its actual relocated AI2 table and compared the relevant vanilla code against its patched ROM; claim LM-L05-VILLAGES in that pack's `research/phase-notes/l05.md`. Not a second independent source of the game's data.

- Reforged RF-76 follow-up (2026-12-10): preserved previously missing `src/bm.c`, `src/bmphase.c`, `src/bmsave.c`, `src/savemenu_data.c`, `include/savemenu.h` in this private `source-notes/cap/decomp/` library. URLs: matching paths under `https://raw.githubusercontent.com/FireEmblemUniverse/fireemblem8u/master/`. Reviewed `gProc_BMapMain` and the opening/phase checkpoint functions in bm.c; ordinary/Suspend writer and reader semantics in bmsave.c; menu option bits/fields in savemenu.h; menu procedure declarations in savemenu_data.c; searched bmphase.c for save calls (none). Reused existing gamecontrol/savemenu/bmio/worldmap_main/bmsave-lib and event handlers. Reason: named missing chapter-opening/menu gap, not a re-fetch of settled gameplay. Reforged's own ROM entry points remained primary evidence; see its `research/phase-notes/chapter-end-resume.md`.

- Files: `src/hardware.c` (`SoftResetIfKeyComboPressed`), `src/main.c`; **chapter event scripts** `src/events/ch{5,6,9a,10b,13a,14a,14b,15a,15b,16a,16b,17a,17b,18a,18b,19a,19b,20a,20b}-event{script,info}.h` (subset) and `include/constants/items.h`, fetched 2026-12-09 with `gh api` for named gaps (reward conditions, Ch 15 desert zones, chest and secret-shop tiles, Cormag's recruiters). Private copies: `source-notes/cap/decomp/`.
- Batch 4 reads (2026-12-09, named gap: Sound Room tracks that need a death): `src/soundroom.c`, `src/bmsave-lib.c` (`UnlockSoundRoomSong` writes to SRAM at once), caller `src/soundwrapper.c` (search result). Claim SYS-50. Private copies in source-notes/cap/decomp.
- Claims: DC-04; stages.md STG-14A-04/05, STG-14B-04/05, STG-15-03, STG-16-05, STG-17-04, STG-19-03/04/05, X-03, X-04, X-04b, X-05.
- Note: file names follow story numbering with a = Eirika, b = Ephraim (e.g. `ch15b` is Ch15EphraimEventData); some shared chapters keep both routes in the `a` file (Ch 19). Check the `ChapterEventGroup` name at the end of each `-eventinfo.h`.

- Phase research 2026-12-09: README (US ROM SHA-1), `src/playerphase.c`, `src/bmmenu.c`, `src/menu_def.c`, `src/savemenu.c`, `src/uiconfig.c`, `src/bmsave.c`, `src/bmio.c`, `include/bmsave.h`, code search for suspend write points. Claims SYS-34, SYS-51 to SYS-53.
- Chapters 6–8 pass (2026-12-09): reused S001 US Difficult tabs/items/strategy for these maps, S003 p01 and S002 Updates 08–11. Named save-split gap: fresh private `cap/decomp/savemenu.c`, `ch8-eventscript.h`, `ch8-wm.h`, `gamecontrol.c`; Copy source/destination order and normal save before route choice settled as SYS-56/STG-08-06. Supplementary reads/captures: `eventcall.c`, `bmunit.c`, `bmbattle.c`, `worldmap_basemenu.c`, `worldmap_main.c`, `worldmap_player_interface.c`, `worldmap_80C0834.c`, `worldmap_entry.c`, `worldmap_path.c` (general menu Save handler). No new blocked source or relay. See `phase-notes/e07-e09.md`.
- Eirika Chapters 9–10 / Valni I pass (2026-12-09): reused S001 chapter pages and Valni main, S002 Updates 12–14, S003 p02/p05, map-mode shop table and staves. Fresh private S014 captures: `ch9a-eventinfo.h`, `ch10a-eventinfo.h`, `ch10a-eventscript.h`, `tower-eventscript.h`, `tower1-eventinfo.h`, `tower2-eventinfo.h`, `tower3-eventinfo.h`, `events_script_utils.c`, `eventinfo.h`, `Main_Code_Helpers.h`. Claims STG-09A-05, STG-10A-05, STG-VAL-05. S001 Valni floor1–3 pages inaccessible to web reader; auto-review rejected a normal HTTP fallback before execution. Optional owner paste files P11–P13 remain empty. Actionable gap settled independently from game scripts, not by retrying the blocked source. See `phase-notes/e10-e12.md`.
- Eirika Chapters 11–12 / Valni II pass (2026-12-09): reused S001 Difficult rosters/reinforcements, S003 p02/p05, staves and map-mode shop table, S002 Updates 15–16. Fresh private S014 `ch11a-eventinfo.h`, `ch11a-eventscript.h`, `ch12a-eventinfo.h`, `ch12a-eventscript.h`, `tower4-eventinfo.h`, `tower5-eventinfo.h`. Claims STG-11A-05, STG-12A-05, STG-VAL-06. Exact chest/house landmarks, Hard-only ambush counts, floors4/5 and Flux supply. No new blocked source; see phase-notes/e13-e15.md.
- Eirika Chapters13–14 / Valni III pass (2026-12-09): fresh private `ch13a-eventscript.h`, `ch14a-eventscript.h`, `tower6-eventinfo.h`, `bmreliance.c`, `bmio.c`; reused eventinfo files, S001 chapters, S003 p02/p05/terrain/items/shops/calculations/skills, S002 17–18. Claims STG-13A-06/07, STG-VAL-07, SYS-57. Support conversation limit independently confirmed by CanUnitSupportNow and ChapterChangeUnitCleanup. New 35m timed-copy phase stays within Q2's approved exception.

- Chapters17–19 pass (2026-12-09): reused S001 raw River_of_Regrets/Two_Faces_of_Evil/Last_Hope US Difficult and strategies, S003 p04/shop tables, S002 Update21, S004 Syrene, S014 ch17a/ch18a/ch19a event scripts/ch19a-eventinfo. Fresh private ch17a-eventinfo.h/ch18a-eventinfo.h for named recruitment/area-trigger gaps. Claims STG-17-05/STG-18-04/STG-19-07. Corrected Ch18 count, rejected unsupported Ch17 Physic purchase, no new blocked sources; phase-notes/e22-e24.md.

- Finalprep/LagdouI/Ch20 pass (2026-12-09): S001 raw Lagdou floors1–5 and Darkling_Woods US Hard, S003 weapon/staff/monsterweapon tables and p04, S004 Srank. Fresh private S014 ch20a-eventinfo.h for fourarea triggers. Claims END-07 correction, STG-LAG-05/09, STG-20-05. Sieglinde/Siegmund30uses; Barrier4WEXP (17 is ordinaryEXP); no new sourceblock. See phase-notes/e25-e27.md.

- Finale/wrap-up pass (2026-12-09): reused S001 Sacred_Stone parts1/2 US Hard/strategy and Link_Arena, S003 p04/soundroom69table/monsterweapons, S014 soundroom/gamecontrol. Fresh private ch21a/ch21xa-eventinfo/eventscript, ending_details.c/ending_credits.c, event.c/eventscr.c/eventscr2.c/eventscr3.c/events_wm.c and songs.h for named save/music gaps. Claims STG-F1-04/F2-03, END-11/SYS-50 refinements. MNC3 callsGotoChapterWithoutSave; SoundRoomglobalwritespreviouslysettled. No new blockedsource; phase-notes/e28-e29.md.

- Ephraim9–11 pass (2026-12-09): S001 Fort_Rigwald/Turning_Traitor/Phantom_Ship US Hard/strategy, S003 p03/mapshop table, existingS014ch10b. Freshprivate ch9b/ch11b-eventinfo/eventscript; **events_udefs.c preservedonce(1782778bytes)** for preciseBeran/Duessel/Cormagplacements andfutureunitwaypoints. ClaimsSTG-09B-05/10B-06/11B-05,X-14. No newblockedsource/verify; phase-notes/p01-p03.md.

- Ephraim12/ValniI/13 pass (2026-12-09): S001 privateLanding_at_Taizel/Fluorspar_s_Oath US Hard/strategy, S003p03/anima/staves and priorValni1–5evidence. FreshS014ch12b/ch13b-eventinfo/eventscript,reusedevents_udefs. ClaimsSTG-12B-05/13B-05/VAL-09. S001Landing_at_Taizel livepagecouldnotreopenforoptionalArenaimageinspection; no alternate retrieval. R04optionalcorroboration,existingtextunblocksphase. Seephase-notes/p04-p06.md.

- Ephraim Chapters 20–Final / Lagdou I pass (2026-12-09): reused S001 Secret shop and weapons list, STG-20/STG-F1, E25–E29 facts. Fresh private S014 `ch20b-eventinfo.h`, `ch21b-eventinfo.h`, `ch21b-eventscript.h`, `ch21xb-eventinfo.h`, `ch21xb-eventscript.h`, `worldmap_shop_data.c`; `bmbattle.c` read for the weapon EXP rule (scratch, not kept). ROM unit and item tables read in place. Claims STG-20-06, STG-F1-05. No new blocked source; see phase-notes/p13-p15.md and p16-p18.md.

- Eirika Chapters15–16 / Valni IV pass (2026-12-09): reused S001 US Difficult rosters and raw Scorched_Sand/Ruled_by_Madness, S003 p04/p05/items/hidden treasure, S004 Myrrh/routing, S014 ch15a/ch16a event files. Fresh private tower7-eventinfo.h/tower8-eventinfo.h. Claims STG-VAL-08, STG-15-06, STG-16-06, X-13. New original media/e19-desert-loot.svg derives rectangles from already preserved event zones; no source artwork copied. Screenshot preview unavailable because local browser connection timed out; XML/grid reviewed. See phase-notes/e19-e21.md.

- Ephraim14/ValniII pass (2026-12-09): S001 Father_and_Son US Hard/strategy, S003p03/mapshops, existingS014ch14b-eventinfo; freshprivatech14b-eventscript confirms Hard4treasurypairs/1thronesquad. ClaimsSTG-14B-07/VAL-10. P09desertpasspreparedfrompreservedS001/S003/S014withoutnewfetch, notwritten. OwnerstopafterP08; phase-notes/p07-p09.md. CorrectedE28/E29postgamehandofftoapprovedslot2.

### S017 — Triangle Attack, Hamill Canyon reference


- URL: https://fe8.triangleattack.com/chapters/hamill_canyon
- Author/source: Triangle Attack community reference; US chapter/map and Hard boss toggle, underlying game data (not independent game numbers from S001/S003).
- Accessed: 2026-12-09 for named gap, earliest Eirika talk at Cormag's arrival terrain.
- Capture: extraction only, `source-notes/S017-hamill-canyon.md`; no third-party image copied into the pack. Page text reviewed: objective, recruits, example Hard boss stats, all item/reinforcement lists. In-app browser inspected the full map and Appendix2 Cormag arrival image. Not a full guide review.
- Findings: Cormag middle of three SW mountain-pocket arrivals before player turn5; Body Ring Brigand in Pablo's turn9 west wave. Map imagery alone cannot settle each adjacent tile's Mountain/Peak type. Does not prove a turn5 Eirika talk. STG-13A-06; optional R03.
- Blocked supplementary discussions: reddit.com/r/fireemblem/comments/befmyl, em7hag, de7udo inaccessible to web reader; R03 ready-made targeted relay. Search snippets treated as leads only, not evidence. No alternate/cached retrieval attempted.

### S018 — Fire Emblem Wiki (Fandom), Skirmish page, Sacred Stones section

- URL: https://fireemblem.fandom.com/wiki/Skirmish
- Source: owner-pasted section, 2026-12-10 (not fetched). Community wiki; the section has no citations.
- Capture: the owner's chat paste only; no text copied into the pack.
- Claims: STG-SKM-06, STG-SKM-07 (Melkaen placement and item). STG-SKM-05 (Valni wipe, post-game respawn) was checked against S014 instead.
- Not used: "no fog at Neleras Peak" (conflicts with S001's random fog on every skirmish; unsettled, low impact); the enemy-control glitch note (excluded as a bug, gate.md EXP-09).

### S015 — Bulbapedia "Soft reset"; TCRF FE8 prototype debugging functions

- https://bulbapedia.bulbagarden.net/wiki/Soft_reset, https://tcrf.net/Proto:Fire_Emblem:_The_Sacred_Stones/Debugging_Functions (search snippets)
- Claims: DC-04 (supporting)

### S016 — Almar's Guides, Sacred Stones controls

- URL: https://almarsguides.com/retro/walkthroughs/GBA/games/FireEmblemTheSacredStones/Misc/Controls/ (search snippet only, 2026-12-09)
- Use: conflict X-11 only (its L-button claim is contradicted by S014).

## Steam Deck retarget (2026-12-13)

All read 2026-12-13. Captures in `source-notes/cap/steamdeck/` (private). Web pages came through a summarising fetch tool, so those captures are summaries; the source files are raw.

### S020 — RetroArch on Steam: store pages, DLC, news, libretro launch post
- https://store.steampowered.com/app/1118310/ , https://store.steampowered.com/app/1227448/ (RetroArch - mGBA, free DLC), Steam news API for app 1118310 (newest: 1.21.0), https://www.libretro.com/?p=49891 (Linux build on the Steam runtime; no Core Downloader on Steam)
- Capture: `2026-12-13_steam-store-and-news.md` (summary). Claims: SD-01

### S021 — EmuDeck RetroArch and hotkey docs
- https://emudeck.github.io/emulators/steamos/retroarch , https://emudeck.github.io/controls-and-hotkeys/steamos/hotkeys
- Capture: `2026-12-13_emudeck-hotkeys-and-retroarch-page.md` (summary). Claims: SD-01 (why not EmuDeck)

### S022 — RetroArch source (master) and joypad autoconfig profiles
- raw.githubusercontent.com/libretro/RetroArch/master/ `config.def.h`, `config.def.keybinds.h`, `frontend/drivers/platform_unix.c`; libretro/retroarch-joypad-autoconfig `udev/Steam Input x-box`, `udev/Microsoft X-Box 360 pad`, `sdl2/Steam Virtual Gamepad`
- Capture: raw files (`config.def.h.txt`, `config.def.keybinds.h.txt`, `platform_unix.c.txt`, `autoconfig_*.cfg.txt`). Claims: SD-02, SD-09, SD-10, SD-11, SD-12

### S023 — Steam Community and libretro forum threads (Steam Deck)
- https://steamcommunity.com/app/1118310/discussions/0/7735567974669846016 (Steam Cloud), https://forums.libretro.com/t/changes-to-retroarch-cfg-reverting-to-default-settings-on-steam-deck/47365 , https://forums.libretro.com/t/steam-deck-xmb-ui-freezes-when-opening-while-playing/46085 , https://steamcommunity.com/app/1118310/discussions/0/2965019884828867826 (Steam Input), https://steamcommunity.com/app/1675200/discussions/2/6126609705328646719 (Decky pausing before a Steam menu)
- Capture: `2026-12-13_steamcommunity-and-forum-notes.md` (summary). Anecdotal. Claims: SD-02, SD-09, SD-11, SD-12, SD-13

### S024 — Config location searches
- Arch wiki (https://wiki.archlinux.org/title/RetroArch): `~/.config/retroarch/retroarch.cfg` for a standard Linux install; EmuDeck Flatpak path under `~/.var/app/org.libretro.RetroArch/`. No source states the Steam build's path. Claims: SD-09
