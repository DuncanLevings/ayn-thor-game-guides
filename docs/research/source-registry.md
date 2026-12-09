# Source registry

Shared, growing list of sites that proved useful for research. **Read this at the start of every research session; add to it at the end.** Per-game citations still go in each pack's `sources.md`; this file is for *where to look*.

Entry format: `- **Site** — URL — what it's good for — caveats (last used: <game>, <YYYY-MM>)`

## General (any game)

- **GameFAQs** — https://gamefaqs.gamespot.com — capture by owner paste: agents get 403, and ChatGPT/Codex refuse to reproduce FAQs because of their copyright notices (disgaea-5-complete, 2026-12) — long-form FAQs/walkthroughs per platform, often exhaustive for older games; per-platform pages list version differences — read for facts, never copy text; check which platform/version each FAQ covers; WebFetch gets 403 (try the in-app browser) (last used: disgaea-5-complete, 2026-12)
- **StrategyWiki** — https://strategywiki.org — structured walkthroughs, community-edited — completeness varies by game
- **Fandom series wikis** — https://<series>.fandom.com — databases (classes, items, skills) — data accuracy varies; cross-check numbers; WebFetch gets HTTP 402, but the in-app browser reads them (tabbed tables need DOM extraction) (last used: disgaea-5-complete, 2026-12)
- **PCGamingWiki** — https://www.pcgamingwiki.com — PC version specifics: fixes, settings, DLC, version differences — WebFetch gets 403; the in-app browser works (last used: disgaea-5-complete, 2026-12)
- **ProtonDB** — https://www.protondb.com/app/<appid> — Wine/Proton reports and tweaks; the best proxy for Android Windows layers (Winlator/GameNative/GameHub) when no Thor reports exist — JS page, read in the in-app browser (last used: disgaea-5-complete, 2026-12)
- **Gamer Guides** — https://www.gamerguides.com — full commercial walkthroughs incl. older games, readable via WebFetch (long pages truncate at ~40k chars; fetch one subpage at a time) — check the platform/version and the last-updated date (last used: disgaea-5-complete, 2026-12)
- **SteamPeaks** — https://steampeaks.com/app/<appid>/<slug>/achievements — full Steam achievement list incl. hidden ones with descriptions; Steam's own stats page truncates and SteamHunters returns 403 (last used: disgaea-5-complete, 2026-12)
- **Steam Community guides** — https://steamcommunity.com/app/<appid>/guides — PC-specific routes and achievement guides
- **TrueAchievements / TrueTrophies / PSNProfiles** — https://www.trueachievements.com, https://www.truetrophies.com, https://psnprofiles.com — achievement/trophy roadmaps, missable lists, difficulty and time estimates — map to the target platform's achievement list
- **Nexus Mods** — https://www.nexusmods.com — mod pages, changelogs and compatibility notes — WebFetch gets 403
- **YouTube transcripts** — https://www.youtube-transcript.io — fallback for reading video transcripts

## Android handheld compatibility (Odin 3 Portal; Ayn Thor deprecated)

- **Odin 3 Portal Android density search (2026-12-08)** — https://handheldsarena.com/devices/ayn-technologies/odin-3-portal/ lists physical panel density (314.7 PPI), not Android logical density. Searches for the exact model with `densityDpi`, `ro.sf.lcd_density`, `wm density`, `Physical density`, DPI and smallest width found no confirmed stock Android density value. https://www.joeysretrohandhelds.com/guides/ayn-odin-3-portal-setup-guide/ did not expose a density value in readable text either. Gap remains: obtain stock-device `adb shell wm density` output, recording firmware and any override. Android's command implementation prints initial density and an override if present: https://android.googlesource.com/platform/frameworks/base/+/refs/heads/main/services/core/java/com/android/server/wm/WindowManagerShellCommand.java . Do not substitute panel PPI or another Odin model's density.

- **Retro Game Corps dual-screen guide** — https://retrogamecorps.com/2025/10/27/dual-screen-android-handheld-guide/ — emulator setup for dual screens on the Thor
- **GameNative compatibility list** — https://gamenative.app/compatibility — per-device reports with ratings, FPS and the full container config behind each (View button); filter by game, then read the configs of the best reports for your chip. JS page: read in the in-app browser (last used: disgaea-5-complete, 2026-12-08)
- **GameNative source (GitHub)** — https://github.com/utkarshdalal/GameNative — authority for container defaults per GPU (`ContainerUtils.kt`), menu names (`strings.xml`) and suspend/resume on app switching (`MainActivity.kt`); read with `gh api` (last used: disgaea-5-complete, 2026-12-08)
- **Odin 3 Portal launch specs** — https://notebookcheck.net/Ayn-launches-7-inch-gaming-handheld-with-a-120Hz-OLED-display-and-9000mAh-battery-for-399.1430125.0.html — 7" 1920×1080 120 Hz OLED; no Android density reported anywhere yet (last used: device switch, 2026-12)
- **foldcade Thor hardware checklist** — https://github.com/predmore/foldcade/issues/43 — measured display data (adb) for the Thor (deprecated target)
- **r/SBCGaming, r/EmulationOnAndroid, r/AYN** — https://www.reddit.com/r/SBCGaming — performance reports, settings — anecdotal; prefer multiple reports

## By series

<!-- Add a heading per series as it's researched, e.g.:
### Disgaea
- **MoonlitDeath Disgaea-5-Notes flag database** — https://github.com/MoonlitDeath/Disgaea-5-Notes/wiki/Random-Notes — links a public PC Flags sheet with numeric IDs, internal names and Japanese descriptions; useful for identifying mod progression gates. Notes alone label some reverse engineering tentative: cross-check the actual sheet and mod configs. Web reader could not open the Google Sheet or Pastebin; normal in-app browser read both and exported the Flags sheet (last used: disgaea-5-complete, 2026-12).
- **Disgaea Wiki (Fandom)** — https://disgaea.fandom.com — … — … (last used: disgaea-5-complete, 2026-12)
-->

### Disgaea
- **Disgaea Modding Knowledge (GitHub)** — https://github.com/Sean13128/Disgaea-Modding-Knowledge — catalog of D5 mods with authors, change summaries and per-mod write-ups (install method, files replaced) — community-reported; no Overlord Edition write-up yet (last used: disgaea-5-complete, 2026-12)
- **D5 Mod Kit (GitHub)** — https://github.com/eraser4521/D5ModKit — the Mod Kit's own README and releases — authority for that mod only (last used: disgaea-5-complete, 2026-12)
- **Reddit (r/Disgaea)** — https://www.reddit.com/r/Disgaea — mod release posts (e.g. Overlord Edition) — blocked for the agent's fetch tool and the in-app browser; ask the owner to paste the text, or better, read the mod's own changelog/config files from their download (last used: disgaea-5-complete, 2026-12)
- **Gamer Guides Disgaea 5** — https://www.gamerguides.com/disgaea-5-alliance-of-vengeance/guide — 136-page PS4 walkthrough: episodes, unlocks, classes, Item World, Chara World, post-game order — base game only (no Complete DLC detail), last updated 2021 (last used: disgaea-5-complete, 2026-12)
- **Disgaea Wiki (Fandom), Disgaea 5** — https://disgaea.fandom.com/wiki/List_of_Disgaea_5_Maps — one page per map with enemy levels and Bonus Rank (a good second source for stage lists), plus lists of quests, bills, Innocents (including unique-Innocent sources), endings and trophies — map pages are thin (no strategy); quest and bill tables are collapsed, so read them from the DOM; WebFetch gets 402, so read one page at a time in the in-app browser (last used: disgaea-5-complete, 2026-12)
- **ludo.guide Disgaea 5 Complete** — https://www.ludo.guide/guide/disgaea-5-complete/walkthrough — Complete (Switch) walkthrough with first-clear rewards, Bonus Rank and quest bosses per map — **Episodes 1–6 only**, no post-game, names no sources; readable via WebFetch. Its "Alliance of Vengeance" guide mirrors Gamer Guides' structure, so it isn't an independent source (last used: disgaea-5-complete, 2026-12)
- **GameFAQs Disgaea 5 Complete (PC) walkthroughs** — https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs — Draken70 (72523) and MasterVG782 (72590) full walkthroughs, DLC Character Guide (72610), Item Maximization (78308) — blocked for the agent (403 and Cloudflare), so write a relay request straight away. Relays worked: ChatGPT read every page once the owner cleared the browser check, though one GameFAQs page stayed blocked for it. All four are PS4 guides hosted under the PC listing. Neoseeker mirrors of the DLC and Item Max guides opened for ChatGPT without a check (last used: disgaea-5-complete, 2026-12)
- **西へ東へ (west-east.blog.jp), Japanese Disgaea 5 playthrough blog** — https://west-east.blog.jp/archives/cat_90941.html — one post per DLC scenario, map by map, with tactics and observed enemy levels; PS4, 2015. The only source found with DLC scenario tactics. Read through a ChatGPT relay (last used: disgaea-5-complete, 2026-12)
- **GameFAQs D5 Enemy Location Guide (godzillahomer)** — https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/76374 — enemy rosters for every map, including the 24 DLC scenario maps (no levels, because they scale). Blocked for the agent; relay (last used: disgaea-5-complete, 2026-12)
- Tip: for D5-era NIS games, **Japanese playthrough blogs and wikis** often cover DLC that English guides skip. Ask the relay to search them, and to keep the Japanese names next to the English ones.
- **ModDB / Steam Community** — https://www.moddb.com/games/disgaea-5-complete-5/mods — older D5 mods (Requiem, CD5E thread) — ModDB returned 403 and Steam rate-limited (429) the fetch tool (last used: disgaea-5-complete, 2026-12)

- **D5 follow-up access check (Codex, 2026-12-07):** GameFAQs split guide pages and RenamonFOX 72496 were readable through the web reader or one normal in-app browser fallback. Earlier blocks remain historical, not proof that every current session is blocked. Fandom Innocents/Squads tables and the Gamer Guides 9-2 image also opened normally in the browser. Do not bypass an actual challenge if one appears.
- **GameSkinny Disgaea5 endings guide** — https://www.gameskinny.com/tips/disgaea-5-endings-guide-every-conclusion-from-humilating-loss-to-true/ — Josh Broadwell,2020; readable with the web reader. Useful independent corroboration of ending conditions (including50 ally kills and losing11-5), not a full map walkthrough. Read relevant section, avoid plot-summary spoilers (last used: disgaea-5-complete,2026-12).

- **r/Disgaea PC mastery discussion** — https://www.reddit.com/r/Disgaea/comments/1n1bd8f/ — executable ally-counter setup without PC MapEditor; distinguish mastery from skillEXP, verify mod acquisition, no reported timer. Visible main comments readable with web tool; removed/collapsed replies not captured (disgaea-5-complete,2026-12).

### Fire Emblem
- **Fire Emblem Wiki** — https://fireemblemwiki.org — one page per chapter with Normal / Difficult / Difficult (Japan) enemy tabs, items, recruits and a strategy section; lists of characters, classes, items, supports; version differences. Readable with curl; fetch wikitext with `https://fireemblemwiki.org/w/index.php?title=<Page>&action=raw` at about 1 request/second. Templates aren't expanded in raw wikitext (last used: fire-emblem-sacred-stones, 2026-12)
- **Serenes Forest (game sections)** — https://serenesforest.net/<game>/ — data-mined stats, growths, supports, items, shops, chapter guides. Readable with curl, but Cloudflare rate-limits after about 40 quick requests (error 1015) and the in-app browser was refused afterwards: capture slowly, most important pages first. The forums (forums.serenesforest.net) return 403 (last used: fire-emblem-sacred-stones, 2026-12)
- **Let's Play Archive** — https://lparchive.org — complete archived playthroughs, one page per part; readable with curl. Screenshots carry the map and stat details, so text alone misses them. Check which difficulty each part was played on (last used: fire-emblem-sacred-stones, 2026-12)
- **RetroAchievements guides wiki** — https://github.com/RetroAchievements/guides/wiki — per-game achievement guides; `git clone` of `guides.wiki.git` fails on Windows (colons in file names), so `git clone --depth 1 --no-checkout` and `git show HEAD:<file>` instead. retroachievements.org itself returns 403: relay (last used: fire-emblem-sacred-stones, 2026-12)
- **FE decompilations (FireEmblemUniverse/fireemblem8u, fireemblem7u, …)** — https://github.com/FireEmblemUniverse — the game's own code: settles exact rules such as the soft-reset combo (`src/hardware.c`). Read with `gh api` (last used: fire-emblem-sacred-stones, 2026-12)
- **StrategyWiki** — https://strategywiki.org — returned 403 to curl and the web reader (fire-emblem-sacred-stones, 2026-12)

### Emulators
- **RetroArch source (libretro/RetroArch)** — https://github.com/libretro/RetroArch — authority for menu names (`intl/msg_hash_us.h`), defaults (`config.def.h`), what Hardcore blocks (`retroarch.c`, `cheevos/cheevos.c`) and Android background/save behaviour (`input/drivers/android_input.c`). Compare master with the latest release tag, since Android behaviour changed after v1.22.2. Read with `gh api` (last used: fire-emblem-sacred-stones, 2026-12)
- **libretro/retroarch-joypad-autoconfig** — https://github.com/libretro/retroarch-joypad-autoconfig/tree/master/android — controller profiles incl. AYN Odin (`Odin_Controller.cfg` binds Menu Toggle to Back) (last used: fire-emblem-sacred-stones, 2026-12)
