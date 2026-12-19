# Grim Dawn: game facts for intake

Accessed 2026-12-18. Fandom wiki blocked (402) and steamdb 403, exophase 403, so several facts rest on one or two sources. Items marked (weak) need a second source before a step relies on them.

## 1. Editions and content

Steam lists these DLC for Grim Dawn (app 219990) [S1]:

| Product | What it is |
|---|---|
| Ashes of Malmouth | Expansion 1 (contents not re-researched this pass; see build survey: level cap 100, Devotion cap 55) |
| Forgotten Gods | Expansion 2 (contents not re-researched this pass; masteries, areas and modes still to be filled from game data) |
| Fangs of Asterkarn | Expansion 3, released 2026-07-23 [S2][S3]. Requires base + Ashes + Forgotten Gods |
| Crucible Mode DLC | Wave-survival arena mode |
| Steam Loyalist Items Packs 1-4 | Cosmetic/item packs |
| Soundtrack | Music only |

Bundles: Definitive Edition Bundle (base + Crucible + Ashes + Forgotten Gods), Complete Collection, Grim Frontier Collection [S1]. Fangs is bought separately from the Definitive bundle. "All DLC" for this guide = base + Ashes + Forgotten Gods + Fangs + Crucible; the Loyalist packs are extras (their contents were not researched).

Fangs of Asterkarn adds [S2][S4]:
- the 10th mastery, Berserker (shapeshifting "wereforms"), 45 mastery combinations total
- new regions (Asterkarn snowy peaks, caverns, forest valleys, hot springs, a western wilderness with the Kurn tribes), new Shattered Realm regions and boss arenas
- three factions; Kurn tribes' High Chieftain is Yigra
- Ascendant mode (below), potion customisation, affix transmutation (reroll rare/magic items), Awakened Epic items
- hundreds of new items (previews: 370+ uniques, 60+ bosses and minibosses, 116 Monster Infrequents) [S5]
- Crucible expanded by 30 waves (needs the Crucible DLC); two new roguelike dungeons promised via free post-launch updates
- no level cap increase (weak: from a search summary of the dev announcement)

Where it sits in the route: one third-party guide says it starts from Fort Ikon in Act 4, via the northwest exit into Frostveil Highlands then toward Kurnhold, with the quest "The Asterkarn Incident", no stated level or difficulty gate [S6] (weak, single source; confirm against game data or in play). The official page gives no unlock timing [S2].

Patch/version: Crate's patch-notes index shows 1.3.1.2 as the newest thread, last activity 2026-12-10, then 1.3.1.0 + hotfixes (2026-11-16), 1.3.0.8 (2026-10-08), 1.3.0.0 release (2026-07-31) [S7]. 1.3.0.0 added a scalable UI, stash overhaul (component and crafting-material pages, labelled pages), new "Keyboard Movement" controls and controller-UI scaling [S8]. Dates are last-activity dates, not strictly release dates.

## 2. Difficulty

Per the official page [S9]:
- Normal from the start. Veteran is an optional toggle on Normal (tougher monsters, denser champions/heroes, better loot), switchable before loading into the world.
- Elite and Ultimate unlock by defeating the base game's final boss. The earlier survey said Loghorrean on Normal unlocks both for that character (consistent in spirit, not re-verified).
- Ascendant (needs Fangs): only for level-100 characters; adds new challenges and rewards and tougher common monsters and bosses [S9]. Fangs' own page calls it a modifier on top of Ultimate that adds Ascended item drops, monster totems, improved treasure troves and new dangerous foes [S2]. The Dread (a deadly roaming foe) appears in Ascendant; 1.3.0.4 added an option to disable it [S10].
- Hardcore is a creation-time mode and is excluded by the owner (memory: no Hardcore modes).
- "Max difficulty" for a full playthrough therefore = clear campaign on Normal, then Elite, then Ultimate; Ascendant is the optional top tier after level 100. Whether the guide should route Ascendant is an owner decision. Exact unlock rule per difficulty and its level floor were not found beyond the above.

## 3. Saving

- No manual save button. Community sources agree the game saves automatically; they disagree on trigger points: one older guide lists rift gates, equipment menu and pre-boss moments, forum users say "constantly" and keep only the latest version, and there is no quicksave/quickload [S11][S12] (weak, no staff statement found; crash behaviour unknown). Saving or quitting returns you to the nearest town (weak).
- Files: each character has a player.gdc (plus a player.gdc.bak backup copy) under the save folder's `main` subfolder [S13]. Which files are shared (stash/transfer, formulae) was not confirmed from a source this pass; Grim Dawn is known to keep a shared stash (separate for Hardcore, confirmed for the Hardcore split [S9]).
- Locations: Steam Cloud on (default) = `Steam\userdata\<id>\219990\remote\save\main`; off = `Documents\My Games\Grim Dawn\save`. Options > Network has a "Download Cloud Saves" button that copies cloud saves to the Documents folder [S13][S14]. On Linux/Proton the Documents path sits inside the Proton prefix (not researched).
- Cloud interaction: with cloud on, Steam syncs the folder, so restoring an old backup file can be overwritten by the cloud copy unless cloud is turned off or the backup is restored through Steam's sync prompt (inference, not sourced).
- Softcore death cannot be undone in-game (no quickload). Undoing outcomes requires swapping an older save file back [S12].
- Meaning of save-file backup restore here: a native PC file copy of the character folder, not an emulator save state. It rolls the character, and probably the shared stash if included, back to the copy's moment; unlike a soft reset it is not in-game. The project's rule says the owner decides for native PC games. Owner decision needed: allow backup restore as a retry method, or retry only by exiting to the menu and reloading the autosave.

## 4. Death penalty (softcore)

The official guide says a fallen character returns to town and loses some experience, the loss depends on level and cannot drop the character below the XP of their current level; part can be regained by recovering the tombstone, only one tombstone exists at a time and dying again on the way replaces it [S15]. The exact percentage was not found. Note a search summary earlier doubted tombstones; the official page is authoritative. Hardcore death is permanent (excluded).

## 5. Achievements

- Steam: 234 achievements total, with 72 base-game and 162 DLC across 4 other sets (stats page headline; the same page's base-game heading says 66, a conflict) [S16][S17]. Full list URL: https://steamcommunity.com/stats/219990/achievements (the fetch tool showed only 26 base-game entries, e.g. Survivor, Hero, Defender of Cairn, Cleansing the World, Securing Burrwitch Riftgate in Veteran Mode).
- Hardcore-only, multi-character, multiplayer: not found. Nothing seen so far requires them; no Hardcore achievement appeared in the visible entries. Needs a full-list read in a browser (relay request or direct view).
- DLC-specific: expansion sets exist; Fangs entries include slaying the giants Ulderthorm Tempestborn and Igron Worldbreaker, with an Ultimate version, and cleansing Beronath on Ultimate [S18].
- Crucible-related achievements exist (Crucible DLC) (inferred from sets, not read).

## 6. Steam Deck

- Valve rating: Playable (yellow). Source is a GamingOnLinux page listing "Playable" for the Deck, the same page marks Steam Machine and Steam Frame "Verified" [S5] (weak single source; not on the store page the tool could read).
- ProtonDB: Platinum, 626 reports, score 0.84 [S19].
- Controller: Steam lists full controller support and Steam Input API [S20]. Crate has said the Deck is not officially supported [S21]; a forum OP reported the official Steam Input layout for 1.2 broken on Deck and a community layout working, and ProtonDB users repeat this. 1.3 improved UI scaling for any resolution and controller-UI compatibility, plus Lenovo glyphs [S5][S8]. How good gamepad play is after 1.3 is not established; verify on device.
- Known issues: stuttering after several hours (one ProtonDB report); an older 1.1.9.8 Proton-version load problem [S22]. Recommended settings not found.

## 7. Game data and tools

- The install ships official modding tools: AssetManager, ArchiveTool and MapCompiler, free to owners [S23][S24].
- ArchiveTool extracts compiled databases: `ArchiveTool.exe "<file>.arz" -database "<out folder>"` (the `-extract` flag is wrong) [S25][S26]. `.arc` archives hold resources. Back up database.arz, GDX1.arz and GDX2.arz first [S27].
- AssetManager's Tools Directory is set to the install folder and it can extract game files [S28]. The official Modding Guide PDF describes the mod layout [S29].
- Result: the database (skills, items, devotions as .dbr records) can be dumped by owner on their own install. Fangs data would be in its own arz (name not confirmed). Text/localisation archives are separate (not researched). Never commit dumps.

## Sources
- [S1] Grim Dawn on Steam, https://store.steampowered.com/app/219990/Grim_Dawn/, 2026-12-18
- [S2] Fangs of Asterkarn, official guide page, https://www.grimdawn.com/guide/about/fangs-of-asterkarn/, 2026-12-18
- [S3] Fangs of Asterkarn on Steam, https://store.steampowered.com/app/2699230/, 2026-12-18
- [S4] GOG listing, https://www.gog.com/en/game/grim_dawn_fangs_of_asterkarn, 2026-12-18
- [S5] GamingOnLinux, Grim Dawn 10 years, https://www.gamingonlinux.com/2026/02/grim-dawn-celebrates-10-years-set-for-a-big-free-upgrade-with-a-modern-scaleable-ui-and-an-expansion/, 2026-12-18
- [S6] How to Start Fangs of Asterkarn, https://www.gamerfuzion.com/grim-dawn-how-to-start-fangs-of-asterkarn/, 2026-12-18
- [S7] Crate patch notes index, https://forums.crateentertainment.com/c/grimdawn/patch-notes/28, 2026-12-18
- [S8] Version 1.3.0.0 + Hotfixes, https://forums.crateentertainment.com/t/grim-dawn-version-v1-3-0-0-hotfixes/155979, 2026-12-18
- [S9] Three Difficulties, https://www.grimdawn.com/guide/game-settings/game-difficulties/, 2026-12-18
- [S10] PCGamesN on 1.3.0.4, https://www.pcgamesn.com/grim-dawn/update-disable-the-dread, 2026-12-18
- [S11] Twinfinite save guide, https://twinfinite.net/guides/grim-dawn-save-game-how/, 2026-12-18
- [S12] Forum thread "Saving", https://forums.crateentertainment.com/t/saving/33007, 2026-12-18
- [S13] Where to find Grim Dawn save data, https://forums.crateentertainment.com/t/where-to-find-grim-dawn-save-data/36434, 2026-12-18
- [S14] Moving saves from Steam Cloud, https://forums.crateentertainment.com/t/how-to-move-your-saves-from-steam-cloud-to-grim-dawns-default-location/28921, 2026-12-18
- [S15] Character Basics, https://www.grimdawn.com/guide/character/character-basics/, 2026-12-18
- [S16] Steam achievements page, https://steamcommunity.com/stats/219990/achievements, 2026-12-18
- [S17] Steam appdetails, https://store.steampowered.com/api/appdetails?appids=219990, 2026-12-18
- [S18] Exophase search snippet (page 403), https://www.exophase.com/game/grim-dawn-steam/achievements/, 2026-12-18
- [S19] ProtonDB summary, https://www.protondb.com/api/v1/reports/summaries/219990.json, 2026-12-18
- [S20] Steam appdetails categories (same as S17)
- [S21] Controller on Steam thread, https://forums.crateentertainment.com/t/controller-on-steam/146220, 2026-12-18
- [S22] Steam Deck issues after 1.1.9.8, https://forums.crateentertainment.com/t/steam-deck-issues-with-grim-dawn-after-update-1-1-9-8-unable-to-load-into-game-or-game-freezes-based-on-what-version-of-proton-is-used/127616, 2026-12-18
- [S23] Nexus Mods tools page, https://nexusmods.com/grimdawn/mods/99, 2026-12-18
- [S24] Modding guide (JP), https://wikiwiki.jp/gdcrate/Mod/Modding Guide, 2026-12-18
- [S25] Archive tool tutorial, https://forums.crateentertainment.com/t/tutorial-use-the-archive-tool-to-uncompile-arz-and-arc/32787, 2026-12-18
- [S26] Grimarillion thread on -database flag, https://forums.crateentertainment.com/t/rel-grimarillion-v73/46587/2201, 2026-12-18
- [S27] My GD Database for Modding, https://forums.crateentertainment.com/t/my-gd-database-for-modding/89947, 2026-12-18
- [S28] AssetManager setup, https://forums.crateentertainment.com/t/asset-manager-getting-initial-content-building-your-mod/31902, 2026-12-18
- [S29] Official Modding Guide PDF, https://www.grimdawn.com/downloads/Grim Dawn Modding Guide.pdf, 2026-12-18
