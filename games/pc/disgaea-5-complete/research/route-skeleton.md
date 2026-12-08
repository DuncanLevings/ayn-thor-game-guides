# Route skeleton (Stage 3) — Disgaea 5 Complete

Status: **approved by the owner** (2026-12-06), with a 5-attacker + 5-support team. It replaces the 52-phase draft. The phase stubs and `game.json` were regenerated from it, with the mod phases and every coverage item mapped: vanilla 126 phases (about 167 h), Overlord 135 (about 179 h), CD5E 161 (about 215 h). Mod round counts are extrapolated from known data (see the mod sections). Exact IDs and order are in `game.json`.

Times come from `rates.md` where a sourced rate exists. Story phases use the draft sizes (60–90 min per episode), because no source times an episode without the Lv 99 trick. Every estimate stays `verify` until the owner's own timings replace it.

## Decisions
1. **The team is 5 attackers + 5 supports** (owner, 2026-12-06). Sources: Evil God needs about 40M stats plus Angel Song, Evil Eye, Professor and Afternoon Tea [S10]; the best-documented clear used four 40M Comet Disaster attackers, Usalia as backup and Christo's Overload [S22]; supports need several million HP [S24].
   - **Attackers** get every strongest-state target: Lv 9999, 20M base, 300% aptitude, every class mastered, a maxed weapon.
   - **Supports** (Celestial Host, Chimera, Professor, Maid, Christo) get Lv 9999, one stat cycle for HP, and the class mastery and Evilities their role needs.
   - **A bench** of up to 10 more units reaches Lv 9999 for the 20-unit fights (Evil God, Baal, Carnage Baal).
2. **Item targets.** The Trapezohedron hard cap and its duplication stay **required** (owner, 2026-12-06), even though the display cap is reachable without them [S29]: they give the most HP and stats to spare against debuffs.
   - Each core unit's weapon goes to the soft cap: level 500, Kill Bonus 400, rarity 100.
   - One Carnage Trapezohedron goes to the hard cap: level 9999 and Kill Bonus 550. It is then duplicated [S10].
   - Hard-capping every item would add about 20 h per item, so it isn't planned.
3. **CD5E shares the route** (assumed). CD5E needs a new save, so a CD5E run starts again from Episode 1. It uses the same phases with `:::variant` blocks, plus a few `when: mod:classic-enhanced` phases where its post-game differs. The app keys progress per game, so the owner exports and resets progress before starting a CD5E save.

## Handbook (28 topics)
The current 26 topics stay. Two are added:
- **27-records**: the Data Shop item list, the watched-skill list, the Netherworld index, rarity, and Carnage entries.
- **28-endings**: the 6 endings and the 50-ally-kill rule. Spoiler-gated; first used in Episode 11.

These existing topics get new sections:
- **11-innocents**: unique Innocents and Item Worlder floor prizes.
- **24-endgame-builds**: the stat model (training pool, extract pool, Evility %, gear) and an Overlord V3 variant.
- **09-reincarnation**: stored levels.

## Phases (vanilla core plan)

The tables below are the plan by block; the generated order interleaves blocks D, E and F, so the numbers here are approximate.

Phase IDs move to three digits (`000-setup`) because the route passes 100 phases.

### A. Setup and story — 28 phases, about 34 h
| # | Phase | Est | Notes |
|---|---|---|---|
| 000 | Setup | 45m | Thor runtime, container, mods, options, save rules (thor-compat.md) |
| 001 | Episode 1 | 60m | Free DLC units (Girl Laharl, Metallia, Nisa); first class quests. **Ending 1** (lose to Red Magnus at 1-5, then redo it) |
| 002 | Episode 2 | 60m | Geo Panels, Imp/Orc |
| 003 | DLC scenarios I | 75m | **Moved early: DLC enemies match the current chapter's level** (about Lv 7 here). The Legend Begins, The Field Trip, Time Traveling, The Crazy Overlord → 11 recruits |
| 004 | Episode 3 | 75m | Cheat Shop opens: 3★. Squads; Logan's map (1-6) |
| 005 | Item World intro | 60m | Gate Key, weapons to 10, Hunter Squad |
| 006 | DLC scenarios II | 60m | Lover's Quarrel, C. Tournament → 5 recruits |
| 007 | Episode 4 | 75m | Nether Research. **Ending 2** + "A Minor Set Back" at 4-5 (Usalia defeated), then redo it |
| 008 | Growth block 1 | 75m | **Replaces the Lv 99 trick**: EXP-panel maps 2-1/2-5 at 3–5★, first reincarnation, first class chain. Optional |
| 009 | Episode 5 | 75m | Curry Shop; Erynder Z's map (4-6) |
| 010 | DLC scenarios III | 90m | The two hardest scenarios (×6 boss boosts): The Prinny Coach, I, Girl Theater → 6 recruits plus Sardine and Sweets Curry |
| 011 | Episode 6 | 75m | Chara World opens |
| 012 | Chara World 1 | 60m | Optional aptitude runs |
| 013 | Episode 7 | 75m | Drumdawn's map (6-6); Nine-Tails |
| 014 | Episode 8 | 75m | Martial Training; 5★. Pleinair's 3 bills start here (Mana allowing) |
| 015 | Growth block 2 | 90m | **Replaces "MT1 at 1★"**: MT1 on its EXP panels at the current star setting, second reincarnation, advanced class chain. Optional |
| 016 | Episode 9 | 75m | Innocent Farm |
| 017 | Innocent setup | 60m | Early Statisticians/Managers. Optional |
| 018 | Episode 10 | 75m | Felynn. Start the 50 ally kills (for endings) |
| 019 | Episode 11 | 75m | MT2. **Ending 3** (lose 11-5 with 50+ ally kills, then redo it) |
| 020 | Episode 12 | 75m | Celestial Host; quest "My Own Color" (finish before the story ends) |
| 021 | Episode 13 | 75m | Brave's map; Twin Dragon |
| 022 | Item World 2 | 75m | Weapons to 50, invaders, hot springs. Optional |
| 023 | Episode 14 | 75m | |
| 024 | Growth block 3 | 90m | **New**: MT2/MT3 EXP panels to Lv 90–100 before Ep 15 (no sourced time: the owner times it). Optional, but Ep 15 at 10★ expects it |
| 025 | Episode 15 | 90m | MT3; Horseman. **Ending 4** (lose 15-5, then redo it) |
| 026 | Before the finale | 45m | Sweep classes, Overlord maps and quests; separate save |
| 027 | Final Episode | 90m | **Ending 5** ("Take Time to Think"), then the normal ending; Dragon King |

### B. Post-game, before Carnage — 11 phases, about 14 h
| # | Phase | Est | Basis |
|---|---|---|---|
| 028 | Post-game setup | 60m | Cheat Shop re-tune, MT4 bill, Alchemy |
| 029–030 | Statisticians to 900 (2 rounds) | 2 × 90m | "a few hours" [S25:A1] |
| 031 | Levels to 300 | 75m | MT1 → MT4 [S10] |
| 032 | The Phantom Copies | 60m | Asagi |
| 033 | The Cursed Witch | 60m | Majorita |
| 034 | Levels to 1,000 | 75m | 1–3 h to Lv 1,000 [S23:A1] (weak) |
| 035 | Possessed By Heart | 90m | Void Dark, Elite Four, MT Final Trial bill |
| 036–037 | Challenge stages (2 rounds) | 2 × 90m | 10 stages, no sourced time |
| 038 | Extracts 1 and 100 captures | 75m | Sandcano farm; "Capture Master" |

### C. Opening Carnage — 7 phases, about 9 h
The 4 key quests (Item God, Chara World Overlord, Rank 35 Netherworld, MT Final Trial), the 4 special battles (2 phases), then the Carnage Dimension (Goldion). Sizes are from the draft; no sourced times.

### D. The post-Carnage engine — 14 phases, about 19 h
| Phase | Est | Basis |
|---|---|---|
| 1000% Cheat Shop and the first Lv 9999 | 60m | Under 1 h [S23:A7] |
| Team stat cycle (Lv 9999 → reincarnate → 9999, 10M training pool) | 90m | About 1 h per batch of 5 [S23:C1] |
| Extracts to 10M (team) | 60m | 30–60 min per batch [S23:A10][S23:D2] |
| Class Master (2 rounds) | 2 × 90m | 20–45 min per unit [S23:D1][S23:D3][S23:C2] |
| Weapon mastery 100: all 10 types on one unit (quests, joke weapons) plus each core unit's own weapon | 90m | 5–10 min per type [S23:A11] |
| Support Evilities and squads | 75m | Draft |
| Aptitude to 300% via Super Overlord Chara World (7 rounds) | 7 × 85m | About 2 h per unit [S23:C1][S23:D3]; includes "I Love Board Game Night" |

### E. Carnage quest line — 5 phases, about 6.5 h
16 stages in 4 phases (no sourced time; about 15–20 min a stage is derived), then **Evil God of Tyranny** with the 20-unit bill ("Dimensional Devastation"). These phases are interleaved with blocks D and F, not run in one stretch.

### F. Item World — 39 phases, about 54 h (the biggest grind)
| Phase | Est | Basis |
|---|---|---|
| Carnage Mushroom Soup → Arcadia → Trapezohedron steal | 90m | [S10] |
| Unique Innocents: all 46 on one item (2 rounds) | 2 × 90m | 2–3 h [S22][S23:A3] |
| Core weapons to soft cap (5 × about 5.5 h, 20 rounds) | 20 × 80m | 3–8 h per Carnage item [S22][S23:C1] |
| Trapezohedron to hard cap (14 rounds), then duplicate | 14 × 85m | About 20 h per item [S22] |
| Epic item, Legendary weapon room, Proto Darkdeath | 2 × 90m | Achievements |

The 4,700 Item Worlder floors (the floor-prize unique Innocents) come out of these rounds; the floor counter is checked along the way [S23:B1].

### G–J. Superbosses, big numbers, finish — 8 phases, about 11 h
- Baal, the Baal rematch, Carnage Baal (2 phases), Carnage Proto Darkdeath.
- 10B HL ("One Percenter", "Making It Rain") and 10B damage ("Damage-oholic"). HL rate: 800k a battle [S23:A1] (weak).
- Strongest-state check, then the 100% check.

### K. Records — 1 check + 10 placeholder rounds (about 15 h), length unknown
- One measuring phase: note the item-list, skill-list and Netherworld-index % and count how many entries one 60-minute session adds.
- Then 10 placeholder rounds, interleaved with block F: Rank 40 Netherworlds and research weapons, the Netherworld index, the watched-skill list, Epic rarity (3), Carnage versions (2), Carnage joke and quest items, and a final shop sweep. Epic rarity and Carnage items come from the same Item World runs.
- No source times any list, and one player estimates "500++ hours" for weapons alone [S25:A4]. The number of rounds is set after the measuring phase; until then, `verify`.

### Per-setup totals (generated)

These are **allocated phase time**, the sum of placeholder and extrapolated rounds, not a forecast of time to true 100% [S30 A11]. Open-ended work (records, random rooms) can run longer.
| Setup | Phases shown | Time |
|---|---|---|
| Vanilla | 126 | about 167 h |
| Overlord V3 | 135 | about 179 h |
| CD5E | 161 | about 215 h |

There are 176 phase files in all. After the Codex audit [S29]: the Overlord stat rounds are withdrawn, stat-model checks are added (Lv 9999 phase and Overlord stat checks), Miss Evil and the Chara World bonus rooms give the 20 common Evility slots, and the attackers get the Equip Unique Evility bill. Since the first mod pass: 3 Trapezohedron duplication rounds (3 copies per attacker, 1 per support; no sourced time), Overlord hides unique-Innocent round 2 (Item Kings drop them too), and Eclipse Power is a passive step in the Item World rounds (endgame.md → Additions). A phase with `when` shows only under its setup. Records add 10 placeholder rounds (about 14 h) to every setup; the records check resets that count. Every coverage item (achievements, classes, characters, the 51 unique Innocents, records, endings) is named in a planned step for each setup it applies to.

### Overlord V3 (`when: mod:overlord-v3`)
**Steps inside shared phases**
- Recruits in their phases: Berserk Usalia (Ep 11, after Toto Bunny Castle), Liezerota Dark (post-game setup), Prinny Overlord (Carnage, after beating him in Overture of Downfall), Baal and the 4 Baal Bits (after Baal), Proto Darkdeath.
- **Roster choices** (owner, 2026-12-06: shown, not forced): post-game setup has an Overlord step suggesting Majin and Android as attackers 4 and 5, with Rutile, Battle Suit, Stella, Geese and Baal as listed options, and a CD5E step (keep Christo, Flonne as healer). Both are `recommended`, so any vanilla pick still works.
- Majin, Android, Stella and Rutile: recruit bills (10 Mana) collected in post-game setup; Majin and Android open at the story clear, Stella and Rutile after Episode 3 (flag 399). Battle Suit opens when Dark Knight rank 1 is unlocked (flag 17127; Black Knight quest), not at Carnage or Baal [S30][S76]. They are single unique characters, so the old "master their tiers for Class Master" step is now a check (most likely they don't count).
- Class Master: one step for the 3 added classes. That's 3 of about 48 classes, so about 15 min extra (extrapolated), which isn't worth a phase. Whether they count for the achievement stays `verify`.
- Item World and prisoner-farm steps get a Land Decimator 75% variant. Statisticians get the Innocent Shop alternative.

**Phases and how their counts were worked out** (all `verify` until timed):
- **Stat route: withdrawn** (Codex audit [S29], 2026-12-06). Reincarnation cycles don't add up, and Chara World stats share the 10M extract cap, so there's no known way to fill the raised base cap. The 4 stat rounds are gone. An "Overlord stat checks" phase tests the stat model instead, and the cap is reached in battle with gear, Evilities, squads and spell buffs (endgame.md).
- **Aptitude**: **4 rounds instead of 7**, so rounds 5–7 are hidden. The mod doubles the Super Overlord final pick (+5% → +10%) and quadruples the mid-run cap (5% → 20%), so about half the runs.
- **Item World**: Land Decimator is capped at 75% accuracy, so about 1/0.75 ≈ 1.33× the vanilla time. That's **7 extra weapon rounds** (2, 2, 1, 1, 1 over the 5 attackers) and **5 extra Trapezohedron rounds**.

### CD5E (`when: mod:classic-enhanced`)
**Steps inside shared phases**
- New save in setup; the 6 Special Content Shop recruits (Ep 1; shop condition and price `verify`); unequip their monster weapons.
- Curry, Overload and 20-unit-bill steps are hidden. The DLC curry notes say the recruits still join. Evil God uses the 15-unit dispatch bills, and the bench is 5 units.
- Eclipse Power: master Warrior, then buy it for 500k Mana (Class Master round 1).
- **Supports**: Christo **stays** (he keeps Superlative Ally, heals and an all-stat buff; only Tactician is gone) [S30 A13]. The all-stat spell Celestia's Blessing (changelog: Gift) goes on the casters that have it. Afternoon Tea → Stat Barrier, Multi-Attacker → Magic Syphon, Medical Insertion → Chemical Reaction; the stat and damage squads are off. Which skill now gives the extra action stays `verify`.
- **Best item**: CD5E treasures, the Trapezohedron included, lose their vanilla stats, so the CD5E "best item" is checked before levelling. Eryngi Fluid is gone, so the Mushroom Soup route needs a check. **A full CD5E rebuild** (the audit's view) is deferred to the CD5E phase passes; until then the shared route and its CD5E counts are placeholders.
- Records: Caregiver is removed and some skills are gone, so the skill-list round is `verify`.

**Phases and how their counts were worked out** (all `verify`; no CD5E rates exist):
- **Stats**: base stats cap at 500k and extracts at 2M (1/20 and 1/5 of vanilla). So "Team stat cycle" and "Extracts to 10M" are hidden and replaced by **one "Stat caps (CD5E)" phase** (60m).
- **Item World**: enemies have 6× HP and 2.5× DEF compared with vanilla, and Wormhole replaces the stronger Land Decimator. That's assumed to double clear time: **4 extra rounds per weapon (20)**, **14 extra Trapezohedron rounds** and **2 extra unique-Innocent rounds**. 2× is a midpoint: a team that already one-shots floors loses less, and one that doesn't loses more. The first timed CD5E weapon round corrects it.
- Strongest state: buffs cap at +50%, so gear (item stat cap 5M) carries the stats.

## Where the big grinds sit
- **Optional and skippable** (with `ifSkipped`/`affects`): growth blocks 1–3, Chara World 1, Innocent setup, Item World 2.
  - Skipping a growth block means a lower star setting for the next episodes; the steps say so.
- **Required for 100%**: everything from block B on, because the achievements, records and strongest state depend on it.
- **Interleaving**: after Carnage opens, the order is one D round, one E stage group, then one or two F rounds, repeated, so no run of more than about 3 h repeats the same grind.

## Missables
Nothing in Disgaea 5 is permanently missable (two sources).
- The Overlord recruit maps are cleared in the episode they open.
- Endings are done at their maps (1-5, 4-5, 11-5, 15-5, 16-5). Collect each on its first visit: MasterVG782 [S20] says Back to Square One does not bring endings back.
- The DLC scenarios aren't missable, but they're cheapest early, which is why they move to phases 003, 006 and 010.
- "My Own Color" is a real quest whose completion entry can be lost in the post-game, so it's finished in Episode 12 [S30 A03].

## Thor and `00-setup`
No direct Thor reports exist. Setup:
1. GameNative or GameHub (Winlator as fallback).
2. DXVK + Turnip, 2–4 cores, Steam Input off.
3. One display mode only; skip the intro movie if it misbehaves.
4. Japanese voices.
5. Overlord's `dinput8=n,b` override.
6. The clean-exit routine and a data-safety backup.

All stays `verified: false` until it's run on the device.

## Exclusions
- **Methods**: the Lv 99 trick (owner rule). Rerolling by reload, and reloading around Mystery Rooms (save discipline).
- **Coverage under CD5E**: "Aren't You Tired Of It…?", "Switching to Overload!" and the Caregiver Innocent (owner chose a).
- **Out of scope**: repeatable random quests (not tracked by achievements or records).
- No other coverage item is excluded.

## Still owner-timed (marked `verify` in the phases)
- Story levelling without the Lv 99 trick (growth blocks 1–3).
- Challenge stages, the Carnage line and Mana/HL farms: no sourced rates.
- Overlord per-cycle stat gain.
- Records rate.
- Super Overlord timing.

## Prerequisite correction — 2026-12-07
047 is an early current-mastery growth checkpoint, not the10M cap run. Full mastery is scheduled051; its plan now explicitly includes max Elite Four, Raised Flag and post-mastery reincarnation/9999 to complete the required10M training goal. No published IDs changed. When writing049/050, do not assume047 already supplied10M: keep initial fights/farming within demonstrated damage, and route full extract completion after the necessary mastery if the library requires it. This corrects the original prerequisite error without claiming repeated lives accumulate stats.

## Extract prerequisite order — 2026-12-07
Move051 immediately before050 in the manifest. Full attacker mastery/post-mastery growth now precedes the efficient10M extract block, matching MVG/GG. Permanent IDs are unchanged. Since051 is not written yet, writtenThrough remains049 until its completion;050 is authored but beyond the contiguous published frontier. Once051 is complete, advance writtenThrough through050. Early049 may still be deferred to this preparation.

**Correction 2026-12-07 (phase 066, Claude):** the Overlord weapon/Trapezohedron catch-up rounds (071, 072, 086, 087, 101, 110, 120, 126, 138, 141, 152, 161) assumed Overlord's 75% Land Decimator cap slows clears. Vanilla's cap is 50% [S22 §4.3] and the Overlord changelog calls 75% a buff, so no slowdown is expected. IDs stay; those phases are written as "finish anything still short, otherwise mark done". Owner flagged.
