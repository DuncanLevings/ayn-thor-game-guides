# Grim Dawn mod landscape (intake research)

Accessed 2026-12-18. Evidence is mostly forum thread landing pages; many pages give no release dates. Items marked (unconfirmed) need a check in the live thread before the owner relies on them.

## Game baseline (matters for every mod)
- Fangs of Asterkarn (FoA), the third and final expansion, launched 2026-07-23 together with free patch 1.3. 1.3 brought a UI overhaul with menus that scale to low resolutions, WASD/keyboard schemes, detailed roll-range tooltips, and a stash overhaul (shared Components and Crafting Materials pages, +5% tab space, labelled pages, one-click deposit). It also made back-end changes for FoA. No loot-filter change is listed in the 1.3.0.0 notes. [S1, S2, S3]
- Later patches: 1.3.0.x hotfixes, then 1.3.1.0 (public playtest changelog exists). [S4]
- FoA does not raise the level cap or devotion cap. [S4]
- Any mod built before 1.3 may break on the back-end changes. That is the main risk below.

## 1. Notable mods

### (a) Content / overhaul mods (custom game)
| Mod | What it is | Maintenance (as found) | FoA / 1.3 | Popularity | Combine / conflict |
|---|---|---|---|---|---|
| Grimarillion | Compilation: Grim Quest masteries, Diablo 3 content, Zenith, Grimmest, PeopleAreLazy, modified Stasher, Hairstyles, Shattered Affixes | Forum category shows "v98 (Updated For FOA)", last activity 2026-12-04; thread has ~4,335 replies and ~869k views [S5, S6]. The first-post title still says v97d. | Title says updated for FOA. Does not state 1.3 or the final FoA release (unconfirmed). Stated baseline: latest GD with AoM and FG [S6] | Highest: huge thread, listed in popularity roundups [S7] | Already bundles the mods above; do not add them separately. Not backwards compatible, back up characters. Stasher items can be lost if opened without the mod. Characters cannot move between it and Dawn of Masteries [S6, S8] |
| Dawn of Masteries | Compiles masteries from several mods (Cataclysm, Diablo 3, Grim Quest, NCFF, Zenith, Grim UI X-Mod) | Latest listed 1.6.0 "updated to GD 1.2.1"; ModDB says development ended with compatibility updates only [S8, S9]. A forum index shows later posts | Not confirmed for FoA/1.3 | Popular (roundup rank 6) [S7] | Internal file structure is rearranged, so no character transfer to Grimarillion or its component mods [S8] |
| Reign of Terror (RoT) | Diablo 1 / Diablo 2 LoD total conversion with Acts 1-6, D2 classes, mercs, endgame | Newest download 0.8.1.3; says compatible with the Forgotten Gods expansion; no FoA mention [S10] | Not confirmed | Long-running thread (page 7,000+ of posts) [S11] | Start it first in a session. Other mods, tools and language packs can cause problems. Playing a RoT character in another mod strips RoT assets from the character and stash [S10] |
| Grim Dawn Reborn, Path of Grim Dawn, Grim Legion, Grim Truce, Apocalypse, Nydiamar, Smash-N-Grab, Not So Grim, Better Levels, Warhammer 40K conversion | Assorted overhauls and difficulty or pacing mods | Only a 2025-era roundup (undated) [S7] | Not checked | Roundup only | Not checked |

Quality mods noted in the roundup, no detail checked: Aetherial ReShade (visual preset), Larger Cursors, PlayStation Button Prompts. [S7]

### (b) QoL tools
| Tool | What it is | State | FoA / 1.3 | Touches the game? |
|---|---|---|---|---|
| Grim Internals (GI) | In-game overlay suite (loot display, filters and other features) | Last release v1.107 for GD 1.1.9.7, uploaded 2022-08-21; thread title "v1.1.9.8 only"; the 2023 community view is that the author is gone [S12, S13] | Not supported. 1.3 changed back-end; no 1.3 build found | Yes. It is a launcher exe (GrimInternals64.exe) run alongside the game. Mechanism not stated on page (inferred injection). Do not plan around it |
| Grim Dawn Item Assistant (IA) | Item database and sorter across characters and stash, filters, optional cloud backup | Forum thread active 2026-11-15 [S14, S15] | Not confirmed; installation says re-parse game files after every GD patch | Yes. Hooks and proxies game functions (DLL injected into the game process); parses game files. Windows-oriented (.NET, registry); a CrossOver (Mac) thread exists [S14, S15] |
| GD Stash | Java app holding an effectively unlimited external item database, transfers between shared stash and characters, collection tracking | v1.9.0d; thread active 2026-12-18. v1.82 added GD 1.3.0.0 save formats; v1.80 added FoA beta formats [S16, S15] | Yes, per changelog | External file tool (edits save/stash files). Has a "custom crafting" item-creation feature |
| Grim Gleaner | Loot grading and build advisor utility | Thread exists, ~2026 [S17] | Not checked | Not checked |
| GD save file editor | Edits saves | Thread active 2026-12-11 [S15] | n/a | External. Can create progress; treat as cheating tool |

## 2. How custom games work for the player
- Mods run as a "custom game" chosen from the main menu. Mod characters are kept apart from vanilla: a Crate forum reply reports Crucible and Dawn of Masteries characters are fully separated [S18]. RoT stores saves per character in the save folder [S10].
- Vanilla characters cannot be freely moved into big overhauls. Moving a character into a mod, or a mod character back, can strip or lose assets (RoT) or be blocked (Dawn of Masteries and Grimarillion) [S8, S10]. A guide claims moving a character between save folders carries its inventory and personal stash [S18]; treat as unverified for overhaul mods.
- Save location under Proton: `.../steamapps/compatdata/219990/pfx/drive_c/users/steamuser/Documents/My Games/Grim Dawn`; with Steam Cloud on, saves go to the Steam folder instead [S18, S19].
- Stash: mods use their own shared stash (Grimarillion ships a modified Stasher; Stasher items can vanish if opened outside the mod) [S6]. Vanilla 1.3 shared stash changes (component pages) do not carry into mods that replace the stash UI (inferred, unconfirmed).

### Steam achievements while modded (key question)
- Evidence for "yes": a Crate forum thread (2018-02-03) answer says mods do not disable Steam achievements [S20]; a Steam discussion reply disputes an older "no achievements in custom games" claim [S21]. Another forum answer says the exception is mods that remove or change the tracked features [S18].
- Evidence for "no": a 2016 Steam discussion post (later contradicted in the same thread) [S21].
- Verdict: unresolved by an authoritative source. The best reading is that achievements can fire in a mod, but overhauls that remove or replace tracked content (bosses, factions, items, quests, masteries) make many achievements impossible or untracked. Total conversions such as RoT (D1/D2 campaign) and Grimarillion's replaced content are especially doubtful. No page states how Grimarillion, RoT or Dawn of Masteries behave. For a 100% achievements goal, the safe plan is: do the achievement run on the unmodded game (plus pure QoL), and treat overhauls as a separate non-100% run. Owner can test in game: kill a first boss in the mod and watch the Steam overlay (to-confirm).

## 3. Process-touching vs external; cheating status
- Process-level: Grim Internals (launcher plus overlay), Item Assistant (injected hooks). Both are third-party and unsupported by Crate; community treats them as accepted QoL, not cheats (IA stores/sorts/filters; reported to ignore items it cannot tell from bug duplicates) [S14].
- External file tools: GD Stash (database of items, move items), save editor. GD Stash's author argues custom crafting is no more than existing mass-crafting or hex editing and says the devs tolerate such tools; one forum voice calls it close to a cheat; no official stance on the page. It cannot make uniques yet [S16].
- Project policy reading: pure sort, filter, storage and collection tracking (IA, GD Stash transfer) are fine. GD Stash custom crafting and any save editor create items or progress, so they are out. Anything that duplicates items is an exploit and is out.
- Crate's own stash overhaul in 1.3 reduces the need for Stasher-style mods in vanilla [S2].

## 4. Steam Deck / Linux / Proton
- Base game: SteamDB lists it as Playable (not Verified); some text is small [S22]. 1.3's scalable menus target Deck-size screens [S1, S2]. Controller issues reported for 1.2 Steam Input; common fix is enabling "external/non-Steam gamepad" in-game plus a community layout [S22, S19, S23]. Hotfix notes added more controller glyphs (Lenovo Legion Go S) [S2]. A Steam Deck hotfix once removed cloud saves and DLC, check on first launch [S24].
- Proton: after 1.1.9.8, only Proton Experimental and Proton 8 loaded for one poster; using the 64-bit exe cut freezes [S25]. Current (1.3) recommended Proton version not found; to confirm on the Deck.
- Data-only mods (Grimarillion, Dawn of Masteries, RoT): files go in `<install>/mods/<Name>/`; no executables. They run in-game through the Custom Game menu, so they should work under Proton. No Deck-specific report found for any. Folder must be named exactly "Grimarillion" [S6].
- Windows tool exes: Grim Internals has a Linux method: dump the Proton launch script (`PROTON_DUMP_DEBUG_COMMANDS=1`), edit it to launch GrimInternals64.exe, add as non-Steam game. Another user used a non-Steam shortcut with GE-Proton; launching GI from Game Mode can cause a black loading screen [S12, S19]. It is moot as GI is not updated for 1.3.
- Item Assistant: Windows-only .NET with injection; no Proton report found. Extra risk on Deck. GD Stash is Java, so it runs from Desktop Mode (a Lemmy guide covers GD Stash on Linux) [S26].
- Mods and tools both read the same prefix `compatdata/219990`; Deck Desktop Mode and Game Mode share that prefix.

## 5. Crate official QoL that replaced mods
- 1.3: stash overhaul with shared component/material tabs, stash deposit, labelled pages; detailed roll-range tooltips; better in-game search; WASD schemes; scalable UI. These cover part of what Stasher mods, Not So Grim, and stash tools did [S2].
- In-game loot filter was overhauled in patch 1.1; no 1.3 change found [S15 search note, S2].
- Crate was reported to be considering folding Grim Internals features into the game (2023 GOG thread), but nothing confirmed [S13].

## Blocked / unreachable sources
- Nexus Mods listing (HTTP 403). Grim Dawn Fandom wiki not attempted per brief.
- No page gave Grimarillion v98 release date; ModDB is stale (v94).

## Open items (to-confirm)
- Grimarillion latest version actually works on current GD 1.3.1 + FoA, and its achievement behaviour.
- Item Assistant and Grim Gleaner on 1.3.x; Proton behaviour.
- Achievements in any mod: in-game test.
- Whether Reign of Terror and Dawn of Masteries have FoA-compatible builds.

## Sources (accessed 2026-12-18)
- S1 GamingOnLinux, Grim Dawn 10 years article, 2026-02: https://www.gamingonlinux.com/2026/02/grim-dawn-celebrates-10-years-set-for-a-big-free-upgrade-with-a-modern-scaleable-ui-and-an-expansion/
- S2 Crate forum, Grim Dawn Version v1.3.0.0 + Hotfixes: https://forums.crateentertainment.com/t/grim-dawn-version-v1-3-0-0/155979
- S3 PCGamesN / launch coverage (via search): https://massivelyop.com/2026/07/23/oarpg-grim-dawns-biggest-and-final-expansion-fangs-of-asterkarn-is-live-today-as-crate-eyes-new-projects/
- S4 Crate forum 1.3.1.0 + hotfixes: https://forums.crateentertainment.com/t/grim-dawn-version-1-3-1-0-hotfixes/160806
- S5 Crate forum, Grimarillion category: https://forums.crateentertainment.com/c/grimdawn/grimarillion/51
- S6 Crate forum, [REL] Grimarillion thread: https://forums.crateentertainment.com/t/rel-grimarillion-v97d-updated-for-foa/46587
- S7 FandomSpot, 20 best Grim Dawn mods (undated): https://www.fandomspot.com/best-grim-dawn-mods/
- S8 Crate forum, Dawn of Masteries: https://forums.crateentertainment.com/t/dawn-of-masteries/94373
- S9 ModDB Grimarillion page (stale): https://www.moddb.com/mods/grimarillion
- S10 Crate forum, [Mod] Reign of Terror: https://forums.crateentertainment.com/t/mod-reign-of-terror/35347
- S11 same thread, late page: https://forums.crateentertainment.com/t/mod-reign-of-terror/35347/7163
- S12 Crate forum, Grim Internals: https://forums.crateentertainment.com/t/tool-grim-internals/38773
- S13 GOG forum, Grim Internals going forward (2023): https://www.gog.com/forum/grim_dawn/grim_internals_tool_going_foward
- S14 Crate forum, Item Assistant: https://forums.crateentertainment.com/t/tool-grim-dawn-item-assistant/30491
- S15 Crate forum, Utilities and Resources category: https://forums.crateentertainment.com/c/grimdawn/utilities-and-resources/29
- S16 Crate forum, GD Stash: https://forums.crateentertainment.com/t/tool-gd-stash/29036
- S17 Crate forum, Grim Gleaner: https://forums.crateentertainment.com/t/tool-grim-gleaner-a-loot-grading-build-advisor-utility/158323
- S18 Crate forum, search hits on mod character separation / save location (e.g. "Need a save file", "Unsure about how things are saving"): https://forums.crateentertainment.com/t/unsure-about-how-things-are-saving/147269
- S19 ProtonDB user reports: https://www.protondb.com/users/151994676
- S20 Crate forum, Steam Achievements with Mods (2018): https://forums.crateentertainment.com/t/steam-achievements-with-mods/44191
- S21 Steam discussion, custom games and achievements: https://steamcommunity.com/app/219990/discussions/0/152390014784703149
- S22 Steam Deck status via SteamDB and search (see also forum "Minor Steam Deck issues"): https://forums.crateentertainment.com/t/minor-steam-deck-issues/122719
- S23 Crate forum, Controller UI improvements for Steam Deck: https://forums.crateentertainment.com/t/controller-ui-improvements-for-steam-deck-rog-ally/158790
- S24 Crate forum, Steam Deck hotfix removed cloud saves and DLC: https://forums.crateentertainment.com/t/steam-deck-recent-hotfix-removed-cloud-saves-dlc/156435
- S25 Crate forum, Steam Deck issues after 1.1.9.8: https://forums.crateentertainment.com/t/steam-deck-issues-with-grim-dawn-after-update-1-1-9-8-unable-to-load-into-game-or-game-freezes-based-on-what-version-of-proton-is-used/127616
- S26 Lemmy GD Stash on Linux guide: https://lemmy.nekusoul.de/post/1558083

## Correction: Nexus Mods check (built-in browser, 2026-12-18)

The web reader got HTTP 403 from Nexus, so the sections above relied on forum and older pages and understated how current the big mods are. The owner flagged this. Read in the browser, from each mod's Files tab:

- **Grimarillion** (nexusmods.com/grimdawn/mods/79): main file v98 uploaded 17 Nov 2026; its note says balance and pet changes for Grim Quest classes following GD 1.3.1.2, linking the Crate thread "[REL] Grimarillion v98 (Updated for FoA)". Current for 1.3.1.2 and Fangs of Asterkarn.
- **Dawn of Masteries** (mods/82): main file 2.0.0-beta5a uploaded 18 Nov 2026 (previous: 1.6.0e, 15 Jul 2025, before Fangs released). Bundles Cataclysm, Diablo 2, Diablo 3, Grim Quest, NCFF, Priest, Sparker, Zenith, Grimmest FG, Grim UI X-Mod and several QoL pieces. The 2.0 line postdates Fangs; the changelog tab didn't load, so explicit FoA wording is still to confirm on its Crate thread.
- **Item Assistant** (mods/43): last normal download 1.5.9639.12091 (23 May 2026); an Aug 2026 build is quarantined by Nexus's automatic scan (executable). 1.3 support still to confirm on its own site.
- **GD Stash** (mods/2): updated within the last day.
- Most-endorsed list for context: GD Stash, Smash N Grab (2 years old), Dawn of Masteries, FasterLoot (10 years), Grimarillion, PXD, Cataclysm, Grim Dawn Reborn, Item Assistant, GrimTex (texture remaster, 2 months), Apocalypse, Path of Grim Dawn, Diablo 3 Classes (7 months), Grim UI (2 months).

Still unresolved: whether Steam achievements unlock in Grimarillion or Dawn of Masteries.

## Grimarillion setup and compatible mods (2026-12-18)

Research pass with about 14 fetches/searches. The Crate first post that the fetcher returned was an older cached copy (it still talked about Forgotten Gods and v64), so install text below is the stable part only. Nexus, Discord and Reddit were not reachable. Items marked (unconfirmed) go to the Nexus/browser check list at the end.

### 1. Bundle and install
- Bundled: Grim Quest masteries and items, Diablo 3 classes/content, Zenith masteries, Grimmest (tougher spawns), PeopleAreLazy (auto-pickup of components and materials), Stasher (bigger stash), Hairstyles, Shattered Affixes; Grim Armory was added at v87. "Ungrim" builds drop Grimmest. [G1, G2]
- Install: extract the archive and copy the folder named exactly `grimarillion` (no version number) into `<Grim Dawn install>/mods/` (create `mods` if missing), accept overwrites on update, then choose the Custom Game / custom maps entry "grimarillion ~ World001.map" at the menu. Back up characters before each new version. [G1]
- Under Proton the install folder is `~/.local/share/Steam/steamapps/common/Grim Dawn/` and saves sit in `compatdata/219990/pfx/.../My Games/Grim Dawn`. No Grimarillion-specific Deck/Proton report found; as a data-only mod it should behave like any custom game (unconfirmed). [G3, S19]
- Load order: no multi-mod load order is documented. Grimarillion is a single custom game; other content mods are not stacked on it unless they are built as Grimarillion add-ons. Old-version warning: v87 had a duplicate `World001.map` entry in the selector, said to be a tool-generated copy that can break quests; the advice given was to delete `maps.arc` (version-specific, 2023). [G4]
- Stasher caution: items stored in the enlarged stash are lost if that stash is later opened without the mod. [G1]

### 2. Compatible add-ons and conflicts
- Grim UI (X-Mod and themes): has a "Grimarillion UI 1.04" compatibility theme (6 Aug 2024) requiring Grimarillion v91 plus the Burrwitch or Malmouth theme; thread header claims compatibility with 1.3.1.2; X-Mod 3.05 lists Fangs of Asterkarn as required. Whether the 2024 Grimarillion theme still works on v98 is unconfirmed. Conflicts with other UI mods are harmless; delete the clashing file. [G5]
- A "Grimarillion Item Color Coding File" by a community member exists as a companion (older, unconfirmed for v98). [G6]
- No source lists officially supported loot-filter, difficulty, cosmetic or map add-ons for v98. Because Grimarillion already merges PeopleAreLazy, Stasher, Shattered Affixes, Grim Quest, Zenith, D3, Grimmest, do not add those separately. Dawn of Masteries is mutually exclusive (separate mod, no character transfer). [G2, S8]
- Content mods on Nexus that may suit (texture/visual: GrimTex, Aetherial ReShade) are asset-only and likely safe but untested with v98 (unconfirmed).

### 3. QoL tools with Grimarillion characters
- GD Stash: supports modded characters and stashes (read since 0.99d, stash support since 1.03). Each mod is configured on the Config page and imported separately; items stored per mod. Changelog 1.42 mentions changing ARC extraction to suit Grimarillion/Grim Quest. Latest 1.90d listed. Its item-creation feature is out by project policy. Per-mod settings for v98 unconfirmed. [G7]
- Item Assistant: the thread says nothing about mods or custom games, 1.3.x, or Proton. Needs a re-parse after every game patch. Treat as unconfirmed; check its own site/Discord. [G8]
- Grim Tools (grimtools.com): supports only Diablo 3 Classes, GD League seasons and Reign of Terror (announced 2021, last updates 2022); Grimarillion, Grim Quest and Dawn of Masteries are not covered. No Grimarillion planner or calculator found. In-game respec/planning, spreadsheets by Grimarillion authors (a Grim Quest/Zenith/Grimmest info sheet is linked in the first post) and GD Stash's item viewer are the alternatives. [G9, G1, G10]

### 4. Achievements, Crucible, Shattered Realm, expansions
- No direct evidence either way for Steam achievements in Grimarillion. Earlier general evidence is in the main section above. Nothing found on Crucible or Shattered Realm in Grimarillion; no Grimarillion forum topic about them exists in the category list. FoA's Ascendant mode (level 100, Ultimate) and Ascension Altar are vanilla features; whether the mod's replaced content keeps them is unconfirmed. [G11, S20]
- The Grimarillion category (9 topics) shows no FAQ, achievements or Deck threads. Latest activity: v98 thread 2026-12-04. [G12]

### 5. Balance and difficulty
- No source describes Grimarillion's added masteries as stronger or weaker than vanilla; v98 notes say balance and pet changes were applied to Grim Quest classes after 1.3.1.2 (Nexus, see correction above). Power creep claims remain unconfirmed.
- Difficulty: Grimarillion renames Normal as "Grimmer" and Veteran as "Grimmest" (Grimmest spawn changes softened in the early areas, level limits on proxy pools before the first village). Builds that want vanilla spawns use the Ungrim version. [G1]

### Nexus pages to check
- https://www.nexusmods.com/grimdawn/mods/79 (Grimarillion: description, docs, posts, requirements, Ungrim file, Grim Armory).
- https://www.nexusmods.com/grimdawn/mods/79?tab=posts (achievements, Crucible, Shattered Realm, Deck reports).
- https://www.nexusmods.com/grimdawn/mods/12 and /160 (companion mods surfaced in search; confirm what they are).
- https://www.nexusmods.com/grimdawn/mods/43 (Item Assistant: mod support, 1.3.1 build).
- https://www.nexusmods.com/grimdawn/mods/2 (GD Stash).
- Grim UI page on Nexus for the v98-era Grimarillion theme.
- Crate thread pages near the end (try ?page=150 onward), searching for "achievement", "Crucible", "Shattered".

### Blocked / unreachable
- Nexus (403), Fandom, Discord, Reddit (no hits). Fetcher returned a stale first post for the Grimarillion thread and empty content on late pages.

### Sources
- G1 Crate, Grimarillion thread (cached first post): https://forums.crateentertainment.com/t/rel-grimarillion-v98-updated-for-foa/46587
- G2 Search overview and Dawn of Masteries separation: https://forums.crateentertainment.com/t/dawn-of-masteries/94373
- G3 Linux guide thread: https://forums.crateentertainment.com/t/grim-dawn-linux-guide-updated-3-2-2016/29938
- G4 Thread page 170 (v87, Nov 2023): https://forums.crateentertainment.com/t/rel-grimarillion-v98-updated-for-foa/46587?page=170
- G5 Grim UI: https://forums.crateentertainment.com/t/rel-grim-ui/86207
- G6 Grimarillion v84 thread listing companion file: https://forums.crateentertainment.com/t/rel-grimarillion-v84/46587
- G7 GD Stash: https://forums.crateentertainment.com/t/tool-gd-stash/29036
- G8 Item Assistant: https://forums.crateentertainment.com/t/tool-grim-dawn-item-assistant/30491
- G9 Grim Tools mod support: https://forums.crateentertainment.com/t/grim-tools-mod-support/112107
- G10 Modded build guides thread: https://forums.crateentertainment.com/t/showcasing-build-guides-for-modded-builds/47745
- G11 Official Ascendant Mode: https://www.grimdawn.com/guide/game-settings/ascendant-mode/
- G12 Grimarillion category: https://forums.crateentertainment.com/c/grimdawn/grimarillion/51

## Achievements in Grimarillion: forum search (built-in browser, 2026-12-18)

Crate forum search "grimarillion achievements" (https://forums.crateentertainment.com/search?q=grimarillion%20achievements):
- Thread "Merging a mod with base/default files?" (Jan 2019): a player reports earning the Hardcore Ultimate achievement while playing Zenith classes in Grimarillion. So Steam achievements can unlock in Grimarillion. Old (pre-1.3), one report.
- Thread "Need a save file" (Jul 2023): a player says achievements are only affected where a mod removes or changes what an achievement tracks, and guesses (hedged) that Grimarillion can't complete a Shattered Realm shrine achievement because its Shattered Realm chunks are removed. Unconfirmed; it also hints that Grimarillion changes Shattered Realm, which matters for endgame and coverage.
- Thread "Please make Hardcore mode more rewarding" (Jun 2019): one player guesses Grimarillion would interfere with achievements. A guess, outweighed by the direct report above.

Working position: achievements generally unlock in Grimarillion; each achievement tied to content Grimarillion changes (Shattered Realm first) needs checking in its files and in play. To confirm while playing: the first boss-kill achievement unlocks in Grimarillion on 1.3.1.x.
