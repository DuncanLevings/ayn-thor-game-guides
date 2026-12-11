# Research gate: Fire Emblem (The Blazing Blade, vanilla base pack)

Written 2026-12-10, end of Stage 2. **Approved by the owner 2026-12-10 with every recommended answer (Q1–Q6) and the gaps listed in the checklist.** Stage 3 may start.

## Checklist

- [x] **Sources.** All five core sources are in `source-manifest.md` with capture status and reviewed sections:
  - S001: Fire Emblem Wiki, 77 raw pages plus a private per-chapter extraction.
  - S002: Artix74's LP, all 127 parts. Lyn Normal → Eliwood Normal, then Lyn Hard → Hector Hard.
  - S003: Serenes Forest, 42 data pages.
  - S005: Melth's Hector Hard max-ranking LP, all 57 parts.
  - S014: the US decompilation.
  
  Owner pastes: V21 (RetroAchievements list) is done. V22 (a possible hack set) and V23 (romhacking.net) are still open and only matter to the hack packs. **Gap:** the two LPs were checked by script and targeted reading, not read line by line. Each phase's research pass reads its own LP parts in full (Stage 4).
- [~] **Stages.** Every map in all three tales is in `stages.md`, with win/lose conditions, joins, bosses, side-chapter conditions, branches and enemy levels on Hard. Every map has a second walkthrough (both LPs for Lyn's and Hector's tales; S002 for Eliwood's), and every S001 recruit shows up in the matching LP part. **Gaps:**
  - Per-map items (villages, chests, steals, drops) are single-source (S001) until the phase passes cross-read S003 Item locations.
  - Enemy levels come from S001 only.
  - Lyn Hard enemy data isn't split out in S001.
  - **No walkthrough of Eliwood Hard** was found (see Q2).
- [x] **Systems.** `systems.md` SYS-01–35: tactician and stars, rankings, supports, Sound Room, secret shops, weapon ranks, promotion, Merlinus, arenas, steal, fog, weather, Link Arena, and the GameCube bonus. Weapon-EXP values and stat-booster spots are deferred to the phase passes.
- [x] **Recruits.** All 44 units have conditions and timing: 39 fixed, plus the Geitz/Wallace and Karel/Harken branches, plus Athos (S003 Recruitment, S001). Karel vs Harken is decided by kills before turn 9 (stages.md). Classes: GBA FE7 has no branching promotions; every class's promotion item comes from S001/S003.
- [~] **Coverage.** `coverage.json` holds all 87 achievements and 145 collectibles (44 recruits; Sound Room 1–100 with 99–100 excluded; a Plus-only "unlocked" item). The method for each is in `coverage-notes.md` CV-01–10. Steps get mapped in Stage 3. **Gaps:**
  - The extended-epilogue trigger (track 98). The route plays every side chapter, so it's covered either way.
  - The support log (Q4).
- [x] **Missables.** Deadlines are in `missables.md` (MS-01–04) and `stages.md`:
  - the Lyn's-tale gem and Nils
  - timed and conditional side chapters
  - the Member Card steal in 19E/20H
  - Kishuna's turn limit in 19xH
  - Afa's Drops needing the tactician
  - support-gated tracks
  
  A full per-map pass lands in the phase research.
- [x] **Grinds.** `rates.md` RT-01–07 are labelled budgets. No source measured times.
- [x] **Post-game.** FE7 has none (END-01). The strongest-state targets are END-03.
- [x] **Mod.** FE7 Plus JP changes come from its own readme (`mods.md` MOD-01–06) and are mapped to the unlocks (DF-04), the Sound Room (SYS-21) and the boss buffs (DF open item).
- [x] **Exploit policy.** See the table below.
- [~] **Device.** DC-01–14 reuse the Sacred Stones setup. FE7's reset combo is confirmed from the decompiled code (DC-04). **Open:** DC-15 save slots; it's checked on the device in 00-setup.
- [x] **Relays.** No relay prompts are open. V22 and V23 are optional paste files.
- [x] **Source registry.** FEU Discourse JSON, the vetted-list CSV, PDF hack docs, RomHack Plaza, the patch CRC trick, and the blocked RA and RHDN sites were added this session.

## Exploit classification

| ID | Method | Used for | Class | Route use |
|---|---|---|---|---|
| EXP-01 | Arena bouts | EXP, gold | Intended | Yes, only clearly winnable bouts (zero-loss) |
| EXP-02 | Nils performing every turn in Lyn's tale | Nils level 7 for 19xxH | Intended | Yes, on the run that feeds Hector Hard |
| EXP-03 | Ending turns side by side for supports | supports, achievements | Intended | Yes |
| EXP-04 | Warp and Rescue staff plays | fast clears, the 29E/31H secret shop | Intended | Yes |
| EXP-05 | Stealing; thieves digging up desert items | items, "Dead and Buried" | Intended | Yes |
| EXP-06 | Dancer-ring bonuses kept indefinitely in the arena (S001 Arena: "via the use of a glitch") | arena odds | **Bug** | **Excluded** |
| EXP-07 | Breaking out of scripted moves by holding A+B+Start+Select plus a direction (S003 Hints), e.g. to skip Wallace's scripted promotion | event skips | **Bug**: input-handling quirk next to the reset combo | **Excluded**; it also risks a soft reset |
| EXP-08 | Resetting to reroll level-ups, hits or drops | anything | Not a bug, but the intake allows resets only after a death | **Excluded by the owner's reset rule** |
| EXP-09 | GameCube bonus-disc items | free weapons, Silver Card | Intended, but needs hardware | **Excluded** (SYS-32) |

## Owner questions

Owner decision 2026-12-10: **all six as recommended.**

- **Q1 Playthrough plan (unpatched).** HHM needs a Hector Normal clear first, and both branches and the rank achievements need separate runs. Recommended:
  - **Run 1:** Lyn Normal → Eliwood Normal (forced first game). Lloyd and Kenneth branches, Karel. Eliwood achievements, and the A/S rank attempt.
  - **Run 2:** Lyn Hard (S-rank attempt) → Hector Normal. Linus and Jerme branches, Harken. Unlocks Hector Hard.
  - **Run 3:** Lyn Hard again (Nils level 7, 33,000+ G) → **Hector Hard**, the main target: every recruit, every side chapter, true-ending extras.
  - **Run 4 (optional):** Eliwood Hard (Q2).
  
  With FE7 Plus everything is open from the start, so Runs 1–2 merge into one Lyn Hard → Eliwood Hard run, and Run 3 stays.
- **Q2 Eliwood Hard.** It has no achievement and no captured walkthrough. Recommended: keep it as an **optional, skippable** last run, and research it when reached. Or drop it.
- **Q3 Rank achievements.** These are three achievements: Lyn Hard S, and Eliwood/Hector A and S. Recommended: in scope, on Runs 1–2 (not the Hector Hard run, so Nils' grind and the HHM side chapters don't fight the turn counts).
- **Q4 Support log.** Every support conversation in the game: recommended **excluded**, as in Sacred Stones. The route still builds the A supports that unlock content (tracks 79 and 81, paired endings) and the achievement pairs.
- **Q5 Merlinus.** Recommended: treat a Merlinus defeat as a reset under zero-loss, because it costs his level toward "Moving Convoy" (SYS-27).
- **Q6 Exclusions.** Sound Room 99–100 and the GameCube bonus items (hardware link), and the Link Arena (multiplayer, nothing to the save). Recommended: excluded.
