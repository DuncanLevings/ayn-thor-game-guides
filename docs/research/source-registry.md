# Source registry

Shared, growing list of sites that proved useful for research. **Read this at the start of every research session; add to it at the end.** Per-game citations still go in each pack's `sources.md`; this file is for *where to look*.

Entry format: `- **Site** — URL — what it's good for — caveats (last used: <game>, <YYYY-MM>)`

## General (any game)

- **GameFAQs** — https://gamefaqs.gamespot.com — long-form FAQs/walkthroughs per platform, often exhaustive for older games; per-platform pages list version differences — read for facts, never copy text; check which platform/version each FAQ covers; WebFetch gets 403 (try the in-app browser) (last used: disgaea-5-complete, 2026-12)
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

## Ayn Thor / Android handheld compatibility

- **Retro Game Corps dual-screen guide** — https://retrogamecorps.com/2025/10/27/dual-screen-android-handheld-guide/ — emulator setup for dual screens on the Thor
- **foldcade Thor hardware checklist** — https://github.com/predmore/foldcade/issues/43 — measured display data (adb) for the Thor
- **r/SBCGaming, r/EmulationOnAndroid, r/AYN** — https://www.reddit.com/r/SBCGaming — performance reports, settings — anecdotal; prefer multiple reports

## By series

<!-- Add a heading per series as it's researched, e.g.:
### Disgaea
- **Disgaea Wiki (Fandom)** — https://disgaea.fandom.com — … — … (last used: disgaea-5-complete, 2026-12)
-->

### Disgaea
- **Disgaea Modding Knowledge (GitHub)** — https://github.com/Sean13128/Disgaea-Modding-Knowledge — catalog of D5 mods with authors, change summaries and per-mod write-ups (install method, files replaced) — community-reported; no Overlord Edition write-up yet (last used: disgaea-5-complete, 2026-12)
- **D5 Mod Kit (GitHub)** — https://github.com/eraser4521/D5ModKit — the Mod Kit's own README and releases — authority for that mod only (last used: disgaea-5-complete, 2026-12)
- **Reddit (r/Disgaea)** — https://www.reddit.com/r/Disgaea — mod release posts (e.g. Overlord Edition) — blocked for the agent's fetch tool and the in-app browser; ask the owner to paste the text, or better, read the mod's own changelog/config files from their download (last used: disgaea-5-complete, 2026-12)
- **Gamer Guides Disgaea 5** — https://www.gamerguides.com/disgaea-5-alliance-of-vengeance/guide — 136-page PS4 walkthrough: episodes, unlocks, classes, Item World, Chara World, post-game order — base game only (no Complete DLC detail), last updated 2021 (last used: disgaea-5-complete, 2026-12)
- **ModDB / Steam Community** — https://www.moddb.com/games/disgaea-5-complete-5/mods — older D5 mods (Requiem, CD5E thread) — ModDB returned 403 and Steam rate-limited (429) the fetch tool (last used: disgaea-5-complete, 2026-12)
