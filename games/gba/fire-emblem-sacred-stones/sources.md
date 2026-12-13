# Sources — Fire Emblem: The Sacred Stones

Full source records (capture status, reviewed sections, evidence locations) are in `research/source-manifest.md`; claim-level evidence is in the research files. This list names each source and where the guide uses it.

## References
- [S001] Fire Emblem Wiki, Sacred Stones pages — https://fireemblemwiki.org/wiki/List_of_chapters_in_Fire_Emblem:_The_Sacred_Stones — used for: chapters, Hard enemy data, difficulty (handbook 01), Valni/Lagdou, Creature Campaign
- [S002] Let's Play Archive by Blastinus — https://lparchive.org/Fire-Emblem-The-Sacred-Stones/ — used for: recruit and item cross-check
- [S003] Serenes Forest, The Sacred Stones — https://serenesforest.net/the-sacred-stones/ — used for: formulas and stats (handbook 01), chapter guides, items, shops
- [S004] RetroAchievements guides wiki, Sacred Stones guide — https://github.com/RetroAchievements/guides/wiki/Fire-Emblem:-The-Sacred-Stones-Guide — used for: achievement methods
- [S007] RetroAchievements game page — https://retroachievements.org/game/2482 — used for: the checklist (via relay R02)
- [S008b] Sacred Stones Plus readme (owner's download) — used for: mod changes, patch file (00-setup)
- [S010] RetroArch source code, v1.22.2 — https://github.com/libretro/RetroArch — used for: 00-setup menu names, lockdown, reset, soft-patching
- [S012] RetroArch joypad autoconfig, Odin profiles — https://github.com/libretro/retroarch-joypad-autoconfig — used for: 00-setup controller check
- [S013] libretro forum reports — used for: app switching note (00-setup)
- [S014] FE8 US decompilation — https://github.com/FireEmblemUniverse/fireemblem8u — used for: ROM hash, reset combo, controls, menus, options, Suspend behaviour (00-setup, handbook 01–03), chapter events, Chapter 8 pre-choice save and Copy order (e09, SYS-56)
- [S015] Bulbapedia soft reset; TCRF FE8 prototype — used for: reset combo (supporting)
- [S016] Almar's Guides, Sacred Stones controls — https://almarsguides.com/retro/walkthroughs/GBA/games/FireEmblemTheSacredStones/Misc/Controls/ — used for: conflict X-11 only
- [S017] Triangle Attack, Hamill Canyon — https://fe8.triangleattack.com/chapters/hamill_canyon — used for: Chapter13 arrival diagram and turn9 loot cross-check; original extraction in source manifest, no third-party images shipped

## Conflicts & open questions
- X-14 Cormag10B activation is playerturn4 from S014, superseding S003'safterturn4 wording. FortRigwaldHardtreasurehallwave4Cavaliers, not3; see research/stages.md.
- X-13 Chapter15 reinforcement timing: S003 p04's7/8 superseded by S001 and S014's8/9; see research/stages.md.
- X-11 L button: S016 says it shows enemy range; S014 code says it jumps to the next unit. Used S014 (handbook 01-basics).
- Plus Danger Radius button: not stated in S008b. Handbook 01 tells the player to look for it; no step depends on it.
- Chapter-level conflicts X-01 to X-10: `research/stages.md` → Conflicts and resolutions.
- S004's Tana recruitment advice cannot support a turn5 Eirika–Cormag talk. Earliest reachable talk turn remains optional relay R03; the route does not depend on it, because turn9 loot already requires a separate full clear and timed copy (STG-13A-06).

## Steam Deck retarget (2026-12-13)

- [S020] RetroArch on Steam store pages (app 1118310; mGBA DLC 1227448), Steam news, libretro Steam launch post — SD-01. See research/source-manifest.md.
- [S021] EmuDeck RetroArch and hotkey docs — SD-01 (EmuDeck's defaults collide with the reset combo).
- [S022] RetroArch source (`config.def.h`, `config.def.keybinds.h`, `platform_unix.c`) and joypad autoconfig profiles — SD-02, SD-09 to SD-12.
- [S023] Steam Community and libretro forum threads on RetroArch on the Steam Deck — anecdotal; SD-02, SD-09, SD-11 to SD-13.
- [S024] Arch wiki and EmuDeck docs on config locations — SD-09.
- Conflict: none. Open: Steam build's config path and file-browser start (found on device instead).
