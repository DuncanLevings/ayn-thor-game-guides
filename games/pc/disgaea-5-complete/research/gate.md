# Research gate — Disgaea 5 Complete

Status on 2026-12-06, after relays R01–R06 and the CD5E changelog were folded in. Stage 3 (route skeleton rework) waits until every item is ticked or the owner accepts the gap.

- [x] **Every story chapter and map is in `stages.md`** with enemy levels and unlocks, from two sources that agree, or the conflict is noted.
  - Maps, levels and bosses: A+B (Ep 1–6) and A+F (Ep 7–16) agree. The small conflicts are listed in stages.md.
- [x] **Unlock points and joins from two sources, Episode 7 onward.** Gamer Guides + Draken70 [S19] + MasterVG782 [S20].
- [x] **Every system in the 100% scope is in `systems.md`** with its unlock point, caps and efficient use.
  - Done: core systems, Chara World, classes, squads, bills, Innocents, DLC scenarios (who joins, how they open, level scaling).
  - **Accepted-gap candidate**: the DLC scenarios' map names and exact enemy levels aren't in any source. Levels scale with story progress [S21], so the phase pass can take them in game.
- [x] **Every recruitable character and unlockable class has a known condition and timing.**
  - Classes (with the episode each quest opens), story joins, the 4 Overlord recruits (Logan, Erynder Z, Drumdawn, Brave; two sources), DLC scenario recruits, Pleinair, post-game characters, CD5E shop characters.
  - The quest bosses on story maps are repeatable random quests, so they're out of scope.
  - The 7 "Learn Overload" bills teach existing characters' Overloads; they don't add recruits.
- [x] **Every coverage item has a known method and the phase it fits in.** Records methods are in records.md; whether 100% is reachable is checked in game.
  - Achievements: all 51 have methods [S9][S10].
  - Unique Innocents: all 51 sourced [S11e] (fixed sources).
  - Classes and characters: see above.
  - CD5E: 2 achievements and the Caregiver Innocent are excluded under the mod (owner chose a).
  - Records scope settled: true 100% (owner). Endings: methods known (stages.md). Lists: method → R08.
- [x] **Every missable has a deadline from a reliable source, or is flagged `verify`.**
  - Nothing is permanently missable per two sources. The Overlord recruit quests stay until done [S19][S20].
- [x] **Every grind the route needs is in `rates.md` with a rate and time** (sourced for vanilla core grinds; mod, records and Mana rates are estimates or `verify`, see below). The phase totals are allocated time, not completion forecasts [S30 A11].
  - Sourced from player reports [S22][S23]: Lv 9999, reincarnation, extracts, aptitude, item maxing, unique Innocents, weapon mastery, class mastery, platinum time.
  - **Accepted-gap candidates** (owner timing): Statisticians to 900, Mana per hour. CD5E has no rates at all, so every CD5E estimate stays `verify`.
- [x] **Post-game is mapped to its end**: every unlock chain, every superboss, the strongest-state targets.
  - Phantom Copies → Cursed Witch → Possessed by Heart → 8 Carnage-key quests → Carnage area → 16-stage Carnage chain → Evil God of Tyranny.
  - Baal → Carnage Baal ("Song of Calamity", all Lv 9999).
  - Proto Darkdeath.
  - MT1–5, 10 challenge stages, dispatch-limit bills.
  - Sources: [S10] + [S11c/d/f].
- [x] **Each chosen mod's changes come from its own changelog or files**, mapped to systems and phases.
  - Overlord V3: from its own files [S6].
  - CD5E: from its own changelog [S18]. Needs a new save; no curry, no playable Overloads, no Land Decimator; lower stat caps; harder Item World.
- [x] **Every fastest method is classified against the exploit policy.**
  - Prinny Instructor stacking: intended (Evility design).
  - Land Decimator and undying stacks: intended.
  - **The Lv 99 trick: excluded** (posters call it an exploit [S25]; owner rule).
- [x] **Thor compatibility research is done** (no direct Thor reports; same-chip and Windows-layer data in `thor-compat.md`), and `00-setup` is planned.
- [x] **Every relay request is answered and folded in, or the owner has accepted the gap.** R01–R06 done; T1 done.
- [x] **New useful sites are in `docs/research/source-registry.md`**, including the ones that block agents (updated 2026-12-06).

## Owner answers (2026-12-06)
1. **Records = true 100% of everything**: item list and watched-skill list at 100%, the Netherworld index as far as a counter exists (no finite 100% is known [S30]), plus all 6 endings. Added to coverage.json (groups "Records" and "Endings").
   - Item list 100% probably includes every Carnage item as a separate entry (one Steam player, weak). Method and time → **relay R08** Q4.
2. **Lv 99 trick: exclude it if other sources call it an exploit.** What was checked:
   - Gamer Guides [S10] and ludo.guide [S16-AoV, which mirrors Gamer Guides] call it a "glitch".
   - Original-Disgaea Steam threads call it a "trick" or "shortcut" that comes from the EXP formula. They're not about D5.
   - Fandom [S11b] calls it a levelling method.
   - So no independent source calls it an exploit yet. Reddit (blocked for the agent) → **relay R08** Q3. **Decision waits on R08.** If any poster calls it a bug or exploit, it's excluded. The route then levels in MT1 at normal strength and MT4 instead (slower early levels; the post-game method is unchanged).
3. **CD5E: exclude the two impossible achievements** (a). Done: coverage `when: !mod:classic-enhanced` on both, plus the Caregiver Innocent.
4. **Overlord V3's raised caps** go into the endgame targets when that mod is on: `endgame.md` → Overlord Edition V3 targets.
5. **Keep researching** the DLC maps and the Statisticians time; check the All Out Attack! cost in game.
   - Web search, Gamer Guides, Fandom and a Japanese wiki attempt found no DLC map data.
   - Reddit is blocked for the agent.
   - → new relays **R08** (Reddit: Statisticians, bill cost, Lv 99, records) and **R07** (DLC maps; Japanese wikis allowed).

## Settled after R07 and R08 (2026-12-06)
- **Lv 99 trick: excluded.** Reddit and Steam posters call it an exploit [S25:A6][S25:B7], and one says it wasn't originally intended [S25:A7]. Under the owner's rule that excludes it. The draft phases 07 (4-2 at 16★) and 13 (MT1 at 1★) must change in Stage 3: level on EXP panels and in MT1–3 at other star settings instead.
- **DLC scenarios**: all 24 maps, rosters, hazards and the scaling rule are in stages.md. Levels match the current story chapter, so they're cheapest early.
- **Statisticians**: two methods (breeding; duplication by doubling) and one timed report ("a few hours") → rates.md.
- **Records**: methods for all three lists → records.md. No source confirms a finished 100% of any list, so the records phases stay `verify` until the in-game counters show they can reach 100%.

## Still open (owner in-game checks, not research)
- All Out Attack! cost: settled 2026-12-07 at 1,000,000 from the Overlord and CD5E bill tables plus [S19] (bills.md); no in-game check needed.
- Overlord V3: the route past 10M was **withdrawn** after the Codex audit [S29]: reincarnation cycles don't stack and Chara World stats share the extract cap. The cap is reached in battle with gear, Evilities, squads and spell buffs (endgame.md). In-game checks: endgame.md checks 1–5.
- The time to level through the story without the Lv 99 trick (no report).
- Eclipse Power: its cap and which bosses count (GameFAQs threads, blocked for agents; check in game or by relay). Its effect is confirmed [S28].
- Whether the Trapezohedron fits an armor slot (owner says yes) and the duplication time.
- The Evility/squad cap is +100% and spell buffs are a separate +100% [S11][S29]; check 1 confirms it in game. Whether equipment is inside the boosts conflicts between [S27] and [S29]; check 2 settles it.

## Next steps
1. ~~Stage 3 skeleton~~: approved 2026-12-06 (route-skeleton.md); stubs regenerated.
2. Stage 4: write the handbook basics, then phases in order, each after its phase-notes research pass.
