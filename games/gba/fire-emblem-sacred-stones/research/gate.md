# Research gate — Fire Emblem: The Sacred Stones (vanilla base pack)

Written 2026-12-09, end of Stage 2. **Approved by the owner 2026-12-09 with every recommended answer (Q1–Q6) and the gaps listed at the end.** Stage 3 may start.

## Checklist

- [x] **Sources.** Every core source is in `source-manifest.md` with capture status and reviewed sections. The two complete walkthroughs (S001 Fire Emblem Wiki chapter pages, S003 Serenes Forest chapter guides) were read map by map; S002 (LP Archive) cross-checked every recruit and named item; S004 (RetroAchievements guide) read in full; S014 (the game's decompiled code) settles conflicts. Missing material is listed per source.
- [x] **Stages.** Every chapter on both routes, plus Tower of Valni, Lagdou Ruins (all ten floors, added this batch), skirmishes and the Creature Campaign, is in `stages.md` with Hard enemy levels, recruits, items and unlocks. Conflicts X-01 to X-10 are recorded; X-07 (Valni floor 7 timing) and X-10 (Hard EXP formula) stay open as low impact.
- [x] **Systems.** `systems.md` SYS-01 to SYS-50 covers every system in the 100% scope with unlock point, caps and efficient use. Open: SYS-34 (vanilla controls for showing every enemy's range), Handbook detail only.
- [x] **Recruits and classes.** All 33 story recruits, Orson's temporary stint and the 10 Creature Campaign recruits have conditions and timing (`missables.md` MIS-01 to MIS-29). All 20 promotion classes, both Great Lords and the three super-trainee classes have known paths (SYS-17, SYS-18, SYS-41).
- [x] **Coverage.** `coverage.json` has all 114 achievements and 117 collectibles (33 recruits, 10 Creature Campaign recruits, 69 Sound Room tracks plus one item for the Plus patch, the support log, 3 super-trainee classes). Each has a method and a playthrough in `coverage-plan.md`. Steps get mapped in Stage 3.
- [x] **Missables.** Every missable has a deadline from the sources (`missables.md`): recruits, conditional rewards, one-time items, the Member Card, Ch 15 sand items, arenas, story secret shops, the world map closing at Ch 20, Myrrh's Dragonstone and level target, the timed clears.
- [x] **Grinds.** Every grind is in `rates.md` as a **labelled budget** with its assumptions (no source measured grind times). Lagdou gold per climb is now derived from fixed items (about 64,000 G, STG-LAG-08).
- [x] **Post-game.** Mapped to its end: Valni and Lagdou floors, the ten unlocks (3 climbs of each), secret-shop booster stock, the strongest-state definition (`endgame.md` END-08, scope question Q5 below). This game has no superboss.
- [x] **Mod.** Sacred Stones Plus (MIX) changes come from its own readme (`mods.md` MOD-01 to MOD-07) and are mapped in `systems.md` (SYS-48), `difficulty.md` (DIFF-09 to DIFF-12) and the Sound Room coverage item. Gap kept: whether Plus changes Valni, Lagdou or Creature Campaign generation (MOD-06); steps that depend on it get a MIX-only `verifyWhen`.
- [x] **Exploit policy.** Every fastest method is classified below. None is a genuinely unclear bug case; two methods are excluded by the owner's reset rule rather than by the exploit policy.
- [x] **Device.** `device-compat.md` DC-01 to DC-13; `00-setup` is planned. On-device checks (controller name, Hotkey Enable, app switching) wait for the owner's first session.
- [x] **Relays.** R01 (Plus readme) and R02 (RetroAchievements list) are answered and folded in; paste list P01–P10 is complete. **No open relay requests or paste files.**
- [x] **Source registry.** Fire Emblem Wiki, Serenes Forest, LP Archive, the RetroAchievements guides wiki and the blocked sites (StrategyWiki, GameFAQs, romhacking.net, retroachievements.org) are in `docs/research/source-registry.md`.

## Exploit classification

| ID | Method | Used for | Class | Route use |
|---|---|---|---|---|
| EXP-01 | Tower of Valni, Lagdou Ruins and skirmish grinding | EXP, weapon ranks, supports, gold, promotion items | Intended | Yes, as optional grinds with done conditions |
| EXP-02 | Arena bouts | gold, EXP, 3 RA wins | Intended | One clearly winnable bout per arena chapter; more only with safe matchups (a death is a reset) |
| EXP-03 | Ending turns side by side to build supports | supports, "Bonds of Trust" | Intended | Yes |
| EXP-04 | Breaking Gorgon Eggs in Ch 18 (50 EXP each) | EXP | Intended | Yes |
| EXP-05 | Warp/Rescue staff plays (S004) | 5-turn clears, fast boss kills | Intended | Yes |
| EXP-06 | Stealing from enemies | items | Intended | Yes |
| EXP-07 | Thieves in the Ch 15 sand (always find items) | the 9 hidden items | Intended | Yes; non-thieves may retry by moving again (no reset) |
| EXP-08 | Creature Campaign secret shops' unlimited boosters | strongest state | Intended | Yes (END-08) |
| EXP-09 | "Mine Trick v2" (enemy control after an enemy attacks from a flame or broken-snag tile, then a reset), and item repair or monster weapons through it | anything | **Bug**: unintended, and Plus fixes it | **Excluded** |
| EXP-10 | Pierce freeze | — | **Bug** (a crash to avoid) | Vanilla: animations off for Wyvern Knights (SYS-47) |
| EXP-11 | Swiftsole RN trick (close the game, waste random numbers with cursor paths, retreat and re-enter Lagdou) | unlimited Swiftsoles | Not a bug, but it closes the game to reroll drops, which the intake forbids ("never reset to reroll drops") | **Excluded by the owner's reset rule** |
| EXP-12 | Promote, see the class, soft reset, promote the other way (S004) | promotion achievements | Not a bug; it's a non-death reset, which the intake forbids | **Excluded by the owner's reset rule**; two playthroughs cover all 20 classes without it (`coverage-plan.md`) |

## Owner questions

Owner decision 2026-12-09: **all six as recommended.**

- **Q1 (G-02). Ephraim's playthrough: new file, or a copy of the Eirika file saved at the route split?** The game offers several save slots. Copying the save made after Ch 8 to a second slot and choosing Ephraim's route there skips replaying the Prologue–Ch 8 (budget 5–7 h), and nothing before the split is unique to the second run. **Recommended: copy at the split.** The copy is an in-game save, not an emulator state.
- **Q2 (G-07). A save-slot copy as a fallback for timed goals?** 10B wants a 5-turn clear, Cormag, Duessel and every NPC cavalier alive in the same clear; S004 played it twice from a backup. The route will plan all of it in one clear. **Recommended: allow a copied save only if Stage 3 finds a chapter's goals can't share one clear**; you'd play the timed clear on the copy, then the full clear on the main file.
- **Q3 (G-04). Support log scope.** The game has 83 pairs and 249 conversations, and each unit can hold only five support levels, so the full log needs many extra files or Creature Campaign sessions. **Recommended: in scope = "Bonds of Trust" plus the pairs the route builds for combat and endings; the full log excluded** with that reason.
- **Q4 (G-05). Sound Room tracks 64 (Game Over) and 65 (an ally dying).** Under zero-loss they only play if something goes wrong. The unlock is saved the moment the track plays, and a reset keeps it (SYS-50). **Recommended: trigger each once on purpose at a planned safe moment (right after a chapter save), then reset.**
- **Q5 (END-10). Strongest-state scope.** Every unit promoted, level 20 and capped (END-08), or only the final-battle team of 12? Both are optional grinds in the post-game with no downstream effect. **Recommended: the 12-unit team**, with "every unit" as a further optional grind.
- **Q6 (G-06). Super trainees** need a third file started after both routes are cleared. **Recommended: excluded** ("needs a third playthrough"), unless you want a third run.

## Gaps accepted at this gate (if approved)

- X-07 Valni floor 7 timing (low impact: the route visits the floor after it's open).
- X-10 Hard EXP formula (levels are planned with targets and budgets).
- MOD-06 Plus effects on Valni/Lagdou/Creature Campaign; Plus release version unknown (romhacking.net blocks agents).
- Melkaen Coast's skirmish unlock condition isn't stated by any source; it's skirmish-only and carries no coverage item.
- All grind times are budgets, not measurements.
- On-device checks for `00-setup`.
