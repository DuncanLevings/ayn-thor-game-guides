# Research gate: Pokémon Platinum (vanilla, base pack for the Platinum group)

Written 2026-12-13, end of Stage 2 (batches 1–3). **Approved by the owner 2026-12-13 with every recommended answer (Q1–Q5) and the gaps listed in the checklist.** Stage 3 may start once the side-achievement methods (Q4) are researched.

Decisions: Q1 Chimchar; Q2 calendar-gated content kept as daily, skippable post-game steps; Q3 the console clock is never changed (treated as an exploit); Q4 every single-cartridge achievement kept as optional, skippable, except "Shiny Hunter" (excluded); Q5 vanilla is played unpatched (no quality-of-life patch).

## Checklist

- [x] **Sources.** Every core source is in `source-manifest.md` with capture status and reviewed sections:
  - S001: the decompilation (pret/pokeplatinum, commit 518e406), privately cloned, with a per-map digest of encounters, items, hidden items and trainer parties. It is the authority for numbers, parties, unlock conditions and the reset combo.
  - S002: Bulbapedia's walkthrough, all 26 parts plus 3 sub-pages, read to the end of each page.
  - S003: Drayano's GameFAQs walkthrough, the whole ~837k-character page read in two overlapping halves.
  - Coverage and system sources S040–S069, S071–S089, S100, S110–S112. S070 is the RetroAchievements base set (owner paste).

  **Gap:** both walkthroughs were captured as own-words extraction notes, not raw text. Their tables (wild encounters, trainer parties, Frontier teams) were skipped because S001 holds the same data.
- [x] **Stages.** `stages.md` ST-01–ST-57 (41 story, 16 post-game) come from S002 and S003, checked location by location, with levels, parties, items and unlocks from S001. The conflicts and their winners are listed per stage. Gaps 1–17 are settled from S001. **Open:**
  - Gap 9: TM31 in Oreburgh Gate may need Strength; it doesn't matter, because both HMs are carried by then.
  - Gap 18: a few towns and event maps have no digest data; their events come from scripts.
- [x] **Systems.** `systems.md` SY-01–SY-31 cover everything from battle basics to the Frontier, each with a dedicated source beyond the walkthroughs. Also included: the swarm, honey-tree, Great Marsh, Trophy Garden, Poké Radar, weekday Pokémon Center and Underground data. **Open (minor):** typical Dance and Acting scores for a Master Rank contest win, and exact berry yields.
- [x] **Recruits / unlockables.** Pokémon gifts, trades, statics, roamers and legendaries, with conditions and timing, are in `stages.md`, `missables.md` and `coverage-research.md` §5. Which fossil line the Underground gives is set by Trainer ID parity (S001 `src/underground/mining.c:647-648`).
- [~] **Coverage.** `coverage.json` has:
  - 493 Pokédex entries: 376 obtainable on one cartridge (RetroAchievements says 374 because it counts only the fossil line you get), 111 excluded with reasons, and 6 pending the starter choice (Q1).
  - 10 Frontier prints.
  - 5 Trainer Card stars, 2 excluded (the National Dex star and the Underground flag star need other players or other games).
  - 101 RetroAchievements.

  **Gap:** the methods for the achievements are researched only where they overlap the Pokédex, legendaries, Frontier, gyms, gifts and trades. About 25 side achievements still need a method: ribbons, seals, accessories, traps, villa furniture, Seven Stars, the Trophy Garden rich kids, the birthday NPC, Diamond Dust, the Croagunk laugh, the Old Chateau ghost and badge polish. I propose to research only the ones you keep in scope (Q4).
- [x] **Missables.** `missables.md` MS-01–MS-28 cover one-time Pokémon and items, choices, the Hall of Fame re-arm rules, weekday events and the Master Ball pocket risk. Each has a deadline from S001 scripts or two walkthroughs. Two small items are in `to-confirm.md`: Uxie/Azelf after a blackout, and emulator wireless for Spiritomb, which is excluded anyway.
- [x] **Grinds.** `rates.md` RT-01 onward cover levelling through required fights, Exp. Share, Elite Four rematch loops, EVs, breeding, BP, money, honey, swarms, the Trophy Garden and legendary soft resets. Each is labelled SOURCED (from S001 formulas and tables) or BUDGET (with assumptions). Three goals are calendar-gated (Q2).
- [x] **Post-game.** `stages.md` ST-42–ST-57 and `endgame.md` EG-01–EG-14 cover the post-game: National Dex, Fight/Survival/Resort Areas, Stark Mountain and Heatran, Snowpoint Temple and Regigigas (event-gated), Turnback Cave and Giratina, the roaming legendaries, Elite Four rematches, the Battleground, the five Frontier facilities and the strongest-state targets.
- [x] **Mods.** None chosen for vanilla. The optional quality-of-life patches were never surveyed; see Q5.
- [x] **Exploit policy.** See the table below. Q3 asks only about the clock.
- [~] **Device.** `device-compat.md` PD-01–PD-20: RetroArch on Steam with the free DeSmuME core DLC, screens side by side, menu on L3 and reset on R3 (the core's L3/R3 defaults cleared first), the save lockdown, `.dsv` saves and the clock. The soft reset L + R + Start + Select is confirmed in S001 `src/main.c:36`. **Open, on the device:** Steam Deck reports for this core, bringing the guide up over the game, the touchscreen versus trackpad-as-stylus, and the core version.
- [x] **Relays.** None open. The one owner paste (S070) is done.
- [x] **Source registry.** A Pokémon section was added: pret decompilations, Bulbapedia and GameFAQs through the built-in browser, Serebii by curl, and PokéCommunity and RetroAchievements blocked.

## Exploit classification (fastest methods)

| Method | Class | Route use |
|---|---|---|
| Elite Four rematch loop for EXP and money | Intended | Used |
| Battle Factory rentals for BP | Intended | Used first for BP |
| Soft reset for nature/IVs on one-time Pokémon | Intended (owner approved, optional) | Optional steps |
| Pickup, Amulet Coin, Lucky Egg, Exp. Share, Pokérus, Macho Brace / Power items | Intended | Used where efficient |
| Fuego Ironworks Star Piece → 4 Shards trade | Intended (repeatable NPC trade, S001) | Used for tutor shards |
| Thorton wrong-team bug (US Rev 0/1) | Bug, harmless | Not used; noted only |
| Cloning, Elite Four door and walk-through-walls glitches | Exploits | Excluded |
| Changing the console clock (to skip waits or re-roll the daily swarm) | Grey area | Q3 |

## Questions for the owner

- **Q1 Starter.** Turtwig (Grass), Chimchar (Fire) or Piplup (Water)? The two lines you don't pick get excluded from the checklist. **Recommended: Chimchar.** Platinum has very few Fire types before the post-game, and Infernape's Fire/Fighting covers the Steel and Ice threats on the Elite Four.
- **Q2 Calendar-gated content.** All 22 swarm species take about 81 real days on average, the 6 Trophy Garden-only species about 34, and Munchlax/Heracross from honey trees weeks. **Recommended:** keep them in the 100%, as "check once a day" steps interleaved with the post-game, each skippable with what skipping costs. The alternative is to exclude them.
- **Q3 Clock changes.** Platinum reads the Steam Deck's clock. Changing it skips waits, but the game detects it: a clock change sets a penalty timer that counts down with play time. While it runs, the Day Care, the Underground, the weather and wild encounters check it (S001 `src/unk_020559DC.c:78-121`, `:185`; callers in `overlay005/daycare.c`, `overlay006/wild_encounters.c`, `field_overworld_weather.c`). The exact effect in each wasn't traced. **Recommended:** treat it as an exploit and never change the clock. The route then plays daily content in real time (Q2).
- **Q4 RetroAchievements scope.** Keep every achievement that's possible on one cartridge as an optional, skippable checklist item, and research methods only for those. **Recommended exclusions** (need luck beyond any done condition, or another player):
  - "Shiny Hunter": no shiny hunting grind.
  - Recommended **kept**, with their (often long) methods researched: the ribbon sets, every seal, accessories, villa furniture (₽2,500,000), traps, Seven Stars, and the birthday, Diamond Dust, Croagunk and ghost one-offs.

  Say if any of these should be dropped.
- **Q5 Quality-of-life patches for vanilla.** Survey them now (for example running shoes always on, faster text and HM changes), or play vanilla unpatched? **Recommended: unpatched.** Vanilla is the base pack, and the two hacks already bring their own changes.
