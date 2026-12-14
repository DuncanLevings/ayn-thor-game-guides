# Research gate: Pokémon Renegade Platinum (version pack of `pokemon-platinum`)

Written 2026-12-13, end of Stage 2. **Approved by the owner 2026-12-13 with every recommended answer (Q1–Q5).** Decisions: Q1 default build + Speed-up patch (mod `speed-up`); Q2 Chimchar; Q3 vanilla rulings carried over (clock never changed, daily content as skippable steps, Battle Style: Set, optional level-100 grind, optional IV breeding loop); Q4 every achievement kept as optional checklist content, conditions routed where they cost nothing; Q5 zip downloaded (owner's Downloads folder) and the file check done (`delta.md` RD-90). Shared research lives in the base pack (its gate passed 2026-12-13); this gate covers what Renegade Platinum changes, recorded in `delta.md` (RD-01 to RD-90).

## Checklist

- [x] **Sources.** `source-manifest.md`: S200, the hack author's own v1.3.0 documentation (16 text files, raw capture, every file reviewed in full: by the main session, three bounded readers with digests, and a parser for the wild tables). S200 is the authority for every change. S201 (RetroAchievements) and S202 (the patch zip) are owner tasks. Base sources S001–S112 are reused, not recaptured.
  **Gap:** no complete Renegade Platinum walkthrough exists (searched; S203 covers three gyms and refused the fetch). The two-walkthrough rule is met by the base pack's two vanilla walkthroughs for the unchanged story structure, plus S200's per-area trainer, wild and item tables for everything RP changes.
- [~] **Stages.** Base `stages.md` ST-01–ST-57 stay the map order. `delta.md` RD-30 lists every RP story change found (14 stage rows: Dawn/Lucas battles, stat-trainer battles, Gardenia's Route 216 detour, the Bike Shop gate, Pal Park before Canalave, Aaron on Route 208, Dahlia, Steven, Stark Mountain gate trainers), RD-31 the full boss ladder with levels, RD-33 wild levels. **Open:** the exact script order of the new events (S200 names them, not their triggers); settled per phase from the ROM scripts once the patch is in hand (RD-90), else in play.
- [x] **Systems.** Every base system SY-01–SY-31 is mapped as changed, unchanged or verify in `delta.md`, with RP's numbers (training NPC tiers, 99-copy TMs, free tutors, egg cycles 0, item-use evolutions…). RD-90 settled contests, Safari, Underground, Frontier sets and shops from the files; villa/Ribbon Society go to phase research.
- [x] **Recruits / unlockables.** Every gift, trade, static, legendary and mythical with its condition and timing: RD-20 to RD-25; one line per species in `dex-methods.md` (493 of 493 obtainable on one cartridge; only Phione needs breeding).
- [x] **Coverage.** `coverage.json`: 109 RetroAchievements (owner paste, 2026-12-13), 493 Pokédex entries (none excluded), 10 Frontier prints, 5 Trainer Card stars (Underground flag excluded: needs other players; the National Dex star is now reachable). 32 achievements carry challenge conditions (Set, no items in battle, a level cap, sometimes a one-type team); all are optional and skippable (Q4). See the Stage 3 note below.
- [x] **Missables.** Base MS-01–MS-28 remapped in `delta.md` → Missables; new one-time items: Gengar and Gabite statics, Manaphy Egg, trades; respawn rule for Dialga/Palkia/Heatran/Regigigas/Turnback Giratina (another Elite Four win). Master Ball source and the Friday Drifloon are verify (neither is a Pokédex missable).
- [x] **Grinds.** RD-41/RD-42: training NPC (EXP up to Lv 85 teams, EVs 1–3 per Pokémon), Elite Four round 2, instant eggs; vanilla's calendar grinds and shard economy are gone. Rates are planning budgets until Stage 3 (RP's documentation gives no EXP numbers).
- [x] **Post-game.** RD-23/RD-24: the full legendary chain, Stark Mountain gate trainers, Battleground (Lv 81–85), Elite Four round 2 (84–89), Steven (89), Type Masters and Arceus. Frontier rules unchanged (author's statement).
- [x] **Mods (optional patches).** RD-03: Classic, two shiny-rate patches, Speed-up, from S200's patching guide. Owner picks (Q1).
- [x] **Exploit policy.** Table below.
- [~] **Device.** Same runtime as vanilla (base PD-01–PD-20); RP adds: keep bus-level timing on (Underground), a separate `.dsv`, and a 60 FPS speed check if the Speed-up patch is picked (RD-80). On-device items stay as in the base pack.
- [x] **Relays / owner tasks.** Both done 2026-12-13: the RetroAchievements paste and the v1.3.0 zip.
- [x] **Source registry.** Added the raw documentation mirror, the missing walkthrough and the blocked RetroAchievements page.

## Exploit classification (fastest methods)

| Method | Class | Route use |
|---|---|---|
| Training NPC (Chansey/Blissey EXP teams, EV teams) | Intended (added by the author for grinding) | Used for every grind |
| Infinite TMs, League refill NPC, free tutors and relearner | Intended | Used freely |
| Rare berry seller, evolution item seller, Item Fanatic | Intended | Used |
| Elite Four round 2 loop | Intended | Alternative EXP/money loop |
| Soft reset for nature/IVs on one-time Pokémon | Intended (owner approved, optional) | Optional steps |
| 1/512 shiny rate (default build) | Intended | No hunting; shiny is a bonus |
| Rock Smash from the menu on Fullmoon rock (fixed in v1.3.0) | Bug | Not used |
| Wailord-next-to-Regi-room warp loss, briefcase after Distortion World | Bugs to avoid | Route steers around them |
| Clock changes | Grey area (base Q3: never) | Q3 below |

## Questions for the owner

- **Q1 Optional patches.** **Recommended:** the default build (Complete, shiny 1/512) **plus the Speed-up patch** (instant text, no bar animation, up to 60 FPS: shorter battles, no effect on difficulty). Not recommended: Classic (removes much of what makes RP's teams interesting) and the 1/4096 or 1/8192 shiny patches (no effect on the route). Any patch you pick becomes a mod you toggle in the app.
- **Q2 Starter.** Every starter is obtainable anyway (the two you don't pick come from Rowan's briefcase; all Kanto, Johto and Hoenn starters are early gifts). **Recommended: Chimchar again**, for the same reason as vanilla (Fire is scarce, Infernape handles Steel and Ice), and because Roark's Rock team can be handled by the Lv 5 Bulbasaur/Squirtle and Lv 10 Treecko/Mudkip gifts.
- **Q3 Carry-over decisions.** Keep vanilla's rulings: never change the clock; daily content as skippable steps (now only a few, since the calendar-gated Pokédex grind is gone); Battle Style: Set; an optional level-100 grind phase; IV breeding as an optional loop. **Recommended: yes to all.**
- **Q4 RetroAchievements scope.** After the paste, keep every single-cartridge achievement as optional checklist content, as in vanilla. Some achievements carry conditions such as "no Master Ball": I propose to keep them as optional and route them the condition-friendly way where it costs nothing. **Recommended: yes.**
- **Q5 Patch download.** May I download `RenegadePlatinumV130.zip` from Drayano's Google Drive (link in his forum post), or will you put it in `research/source-notes/rom/`? It is needed to play, and it lets me check the areas the documentation doesn't cover (contests, Safari, shop prices, story script order) from the files instead of guessing.

## Notes for Stage 3 (from the achievement set)

- Eight gym achievements and two Elite Four ones need **no party Pokémon above the boss's top level** after the fight (Roark 16, Gardenia 26, Fantina 33, Maylene 39, Wake 44, Byron 53, Candice 56, Volkner 62, first League 78, rematch League 89), plus no items in battle. This fits the intake's no-overlevelling rule, so the skeleton keeps every recommended level at or under the cap and marks the challenge as an optional extra on the boss step.
- Battleground mono-type rematches (13), the six mono-type rematch-League runs and the Battle Marathon challenge are optional post-game phases, each skippable.
- "Catch a shiny legendary" (1/512 with the default build) is an optional soft-reset loop on a repeatable static legendary; skipping costs only that achievement.
- Every legendary achievement forbids the Master Ball: the route never spends it on a legendary.
