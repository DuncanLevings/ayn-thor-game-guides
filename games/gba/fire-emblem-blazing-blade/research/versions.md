# Versions survey (2026-12-10)

Original summary of the version survey run before intake. It proposes which versions of Fire Emblem (GBA, 2003; Japanese title *Rekka no Ken*, Western subtitle *The Blazing Blade*) get guides. Each chosen version would be its own pack under `variant.of = fire-emblem-blazing-blade` (`docs/agents/content-schema.md` → Versions vs mods). Like the FE8 hacks, every FE7 hack here is a single patch (UPS, or BPS for Legacy) on a clean **US** ROM (SHA-1 `c735fdbb9e8abe19e0c6a44708df19acc962e204`; the owner's ROM matches, see `source-manifest.md` V26), so they can't be combined.

**Owner decision (2026-12-10): all four proposed packs**, with **FE7 Plus as an optional mod in the vanilla pack**, like Sacred Stones Plus. Packs: `fire-emblem-blazing-blade` (vanilla), `-legacy`, `-blaze-and-thunder`, `-lightning`. The second tier stays on the watch list.

Evidence is FEU thread data (likes, views and posts are thread totals read 2026-12-10), first posts and the latest replies, the FEU curated list, the Fire Emblem Wiki version-differences page, and the FE7 Legacy release doc. Captures are in `source-notes/cap/` (private). Romhacking.net, RetroAchievements and Reddit weren't readable: see paste files V21–V24.

## Base game facts relevant to versions

- **Structure:** Lyn's tale (prologue plus 10 chapters, skippable on later runs), then Eliwood's tale or Hector's tale. Hector's tale adds exclusive chapters (19xx, 32x and others). **Hector Hard Mode (HHM)** is the vanilla max difficulty and the only mode where vanilla enemies get Hard Mode bonuses (V4 post 1; V1 doc p4 adds them to Lyn and Eliwood Hard as a change). Unlock order is not yet sourced: the vanilla research gate settles it.
- **Japanese vs US** (S1 § Japanese to US changes): the US release lowered throne and gate terrain bonuses (JP: +3 Def / +30 Avo), cut most effective-weapon multipliers from ×3 to ×2, changed some boss stats and items (Lloyd and Linus get Light Brands instead of Runeswords), and made Final Chapter doors open more slowly. Several hacks below restore the Japanese values, and that makes the game harder.
- **No curated pick exists for FE7.** The FEU vetted list (V7) has a "Rebalances and Reskins" section with Sacred Stones Reforged and Sacred Trilogy for FE8, but **no FE7 rebalance at all**. Its only FE7 entries are original campaigns. FEU users note that most FE6 and FE7 rebalances "have either been canceled or removed" (V20 post 7). The FE7 field is thinner and younger than FE8's.

## Chosen (owner decision, 2026-12-10)

| Pack | Version | Why |
|---|---|---|
| `fire-emblem-blazing-blade` | Vanilla (US) | Base game. Every hack patches the US ROM. HHM is the max-difficulty target |
| `fire-emblem-blazing-blade-legacy` | **Fire Emblem 7 Legacy** (TheSmithPlays team, v1.0 Oct 2025, v1.1.0 Jan 2026) | Widest reach of any FE7 hack (an hour-long YouTube release video, a 103-post / 616-like FEU discussion thread, GitHub releases). A "vanilla but improved" design that keeps FE7's identity. Its **403-page official doc** lists every chapter's boss stats and items on both difficulties, every unit's bases and growths, and all changes, so it's unusually well documented to guide from. Changes the chapter flow, so it needs its own pack: Pale Flower of Darkness becomes one map with both bosses, the Four-Fanged Offense route split becomes optional, either lord can recruit Legault, Hawkeye, Karel, Nino and Vaida in either mode, and 19xx has no Nils level requirement. Adds Hard Mode bonuses to Lyn and Eliwood Hard, more Hard Mode deployment slots, casual mode, enemy range, HP bars and growth display. FEU reception is mixed ("milquetoast", some map changes disliked); the wider YouTube audience was positive |
| `fire-emblem-blazing-blade-blaze-and-thunder` | **Blaze and Thunder** (Anarch16sync, Oct 2023; **v2.3** on itch.io, which locks Hard Mode behind a forced tutorial run unless you use the author's "Unlocked Modes Save" file) | The **hard** option, which suits the max-difficulty rule. Japanese balance restored, plus FE6 weapon stats, triangle bonus and promotion gains. Hard Mode bonuses on all hard modes, scaling +3 → +12 across the campaign, with enemies reaching max level by the final chapters. Doubling needs +5 AS. HHM reinforcements become same-turn **ambush spawns**. Content changes: every Hector-exclusive chapter is playable in Eliwood mode, Leila is playable in Lyn mode, Wallace/Harken are Eliwood-only and Geitz/Karel/Karla are Hector-only. 80 likes, 12k views, completion reports, and the author still fixes bugs within days (Oct 2026). Danger: ambush spawns and moving bosses make zero-loss harder |
| `fire-emblem-blazing-blade-lightning` | **The Lightning Hack** (CrimsonFox, v1.0 Mar 2026, last update Apr 2026) | A modern rebalance with a **Str/Mag split** (separate Strength and Magic growths for every unit and class), new classes (Jouster, Battlemage, Warmonk and others), knives, magic weapons for every physical type, Wallace and Fiora as pre-promotes, alternate recruiters for Fiora and Karla, faster supports, ×3 effectiveness and more HHM deployment slots. Optional patches add Hard Mode bonuses to Lyn and Eliwood Hard (`LEM-HMB`) and fixed growths (`FG`). 78 likes in its first 7 weeks. Declared complete. Already used as the base for other FE7 projects. The author says to keep saves when updating |

**Optional mod in the vanilla pack: FE7 Plus** (Mkol, part of "FE6 + FE7 + FE8 Plus", 2021, thread active to Jun 2026; 110 likes, 57k views). The same author and philosophy as Sacred Stones Plus, already supported in the FE8 vanilla pack: quality of life (HP bars, animations toggled with L, danger zone on Select, fast speeds), casual mode, all modes unlocked, localization fixes, and an option to restore Japanese values. Same chapters and cast, so it's a mod rather than a version (content-schema → Versions vs mods). The patch variants still need checking in its readme, as was done for FE8 Plus.

## Second tier (could be added later)

| Version | Notes |
|---|---|
| **Fire Emblem '03 – An Alternate Vanilla** (Crow, May 2024, BETA 1.08 by Aug 2025; 113 likes, 10k views) | The best-liked pure FE7 rebalance on FEU. Restores Japanese terrain, ×3 effectiveness and **all Japanese boss stats**, uses FE6 weapon stats, restores unused content, makes small map edits, and adds stat boosters to a secret shop. Still labelled beta, and the author plans bigger changes ("experimenting with enemy growths, class bases, weapon stats"), so a guide written now could go stale. Close enough to vanilla to be a **mod** of the vanilla pack rather than a version |
| **The OK Redux** (FE6/7/8 vanilla+ patches, v1.2.1, 2024–2026) | An alternative to FE7 Plus: QoL, casual mode, an optional patch with the Japanese differences, no arbitrary level requirements, faster supports, and an Earth-Seal-only variant. Pick Plus *or* this as the vanilla mod, not both |
| **FE7Lex** (beccarte, Lex Talionis engine, v1.82d; 448 likes, 65k views) | The most popular FE7 project overall: a ground-up remake in the Lex Talionis engine that merges both lords' events. **Not a ROM hack** (a separate engine; a Lex Talionis Android port thread exists, untested here) and **unfinished**: 42 chapters so far, up to Sands of Time. Revisit when it's complete |
| **FE7 Alternative** (Cadbury, Apr 2025, active to Jun 2026; 46 likes) | A remake based on the Japanese reskin FE7if: stat inflation, momentum, unit skills, accessories, guest characters. Heavy new mechanics and little feedback so far |

## Considered and not chosen

| Version | Reason |
|---|---|
| Japanese release | Japanese text. The JP changes are available in English through FE7 Plus, OK Redux, '03 and Blaze and Thunder |
| European release | Same game as US with text, graphics and item-name changes (S1 § US to European changes). Hacks patch the US ROM |
| FE7 Remastered (Dennis_el_Azul, 2022–2026; 82 likes, 56k views) | Mainly a visual reskin. Its QoL and Challenge variants are light, ad-hoc changes, including leftover "cheater" test weapons in the first shop |
| Fire Emblem 7: Reignited (KingJ.Rool, v1.0 Mar 2024) | The author says it's not fully complete. No activity since Aug 2024 |
| Routemerge (LPFan, 2021) | Small (14 likes), inactive since 2021. Blaze and Thunder and FE7 Legacy cover the Eliwood/Hector merge idea |
| Lyn Hard Mode Redux (2022) | Covers only Lyn's tale. Small and inactive |
| FE7 – Another Rebalance/Rehaul v3 (KainDarkfire) | Idiosyncratic (its variants include an "every weapon is Devil" patch and a randomizer). Small following |
| FE7 2: Electric Boogaloo (LagSpike, 2020) | Inactive since 2021 |
| RE7 (FE7 ported to FE8, 2020–2026) and Project Octane (FE7 on FE8 with skills) | Patch the **FE8** ROM. RE7 is still flagged "needs test"; Octane is a v0.69 testing build |
| Boss Recruitment, Self Randomizer, No Redundancy Edition | Novelty or randomized. A fixed route can't be written for randomizers |
| PMEs (Blazing Silver, Elysium Ablaze and others) | Crowd-sourced character swaps, often deliberately absurd. Elysium Ablaze rewrites the story |
| Original campaigns on the FE7 engine (Sword of Heaven and Earth, Elibian Nights, Accursed Fate, The Last Promise, Vision Quest and others) | Separate games, not versions. Sword of Heaven and Earth (a translated Japanese FE7 sequel, on the vetted list) is the strongest of these if the owner ever wants standalone fangame guides |
| FE7 Kaizo, Blazing Blade Graphical Overhaul | A demo only, and a cancelled project |
| Blazing Blade + (RomHack Plaza) | Is FE7 Plus itself (Mkol103; 1,483 downloads on RomHack Plaza, 2026-12-10), already the vanilla pack's mod. RomHack Plaza's other FE7 entries are original campaigns or minor (MK404's Blazing Blade Hack, 60 downloads) |

## Open points

- Exact patch versions are confirmed at intake (Legacy v1.1.0, Blaze and Thunder's current itch.io build, Lightning Hack's April 2026 build).
- RetroAchievements: no guide for FE7 in the RA guides wiki. Set size, supported ROM hashes and any hack sets are unknown (paste files V21–V24).
- Romhacking.net listings (download counts, versions, any FE7 hack not on FEU) are unknown (paste files V21–V24).
- Device: all candidates are GBA UPS patches, so the same emulator setup as the FE8 packs applies. FE7Lex would need a separate engine check.

## Sources

| ID | URL | Used for |
|---|---|---|
| S1 | https://fireemblemwiki.org/wiki/List_of_version_differences/Fire_Emblem:_The_Blazing_Blade | JP/US/EU differences |
| V1 | https://github.com/thesmithplays/FireEmblemLegacy (README, releases, `FE7 Legacy by TSP.pdf`) | FE7 Legacy features, versions, credits |
| V2 | https://feuniverse.us/t/34555 | FE7 Legacy discussion and reception |
| V3 | https://feuniverse.us/t/22331 and https://anarch16sync.itch.io/fe-blaze-and-thunder | Blaze and Thunder |
| V4 | https://feuniverse.us/t/36315 | The Lightning Hack |
| V5 | https://feuniverse.us/t/12603 | FE6 + FE7 + FE8 Plus |
| V6 | https://feuniverse.us/t/25523 | Fire Emblem '03 |
| V7 | https://feuniverse.us/t/37226 and its linked sheet | Curated vetted list |
| V8 | https://feuniverse.us/t/28082 | The OK Redux |
| V9 | https://feuniverse.us/t/22079 | FE7Lex |
| V10 | https://feuniverse.us/t/31281 | FE7 Alternative |
| V11 | https://feuniverse.us/t/18308 | FE7 Remastered |
| V12 | https://feuniverse.us/t/24718 | Reignited |
| V13 | https://feuniverse.us/t/10553, /t/14912, /t/15925, /t/7301 | Routemerge, Lyn HM Redux, Another Rebalance, Electric Boogaloo |
| V14 | https://feuniverse.us/t/9593, /t/20198 | RE7, Project Octane |
| V15 | https://feuniverse.us/t/12962, /t/24719, /t/17431, /t/24179, /t/26595 | Novelty, randomizers, PMEs |
| V16 | https://feuniverse.us/t/12812, /t/26936 | Original campaigns (examples) |
| V17 | https://feuniverse.us/t/36785, /t/33884, /t/15036 | "Best FE7 hack" request threads |
| V18 | https://feuniverse.us/t/the-fire-emblem-fangame-directory/30880 | Full directory (FE7 tab not reviewed: mostly original campaigns) |
| V19 | https://romhackplaza.org/?p=1827 | Blazing Blade + listing (not opened) |
| V20 | https://feuniverse.us/t/34555 post 7 | "Most FE6/FE7 rebalances canceled or removed" |
