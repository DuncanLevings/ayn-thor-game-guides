# Phase research pass — 023-episode-14 (2026-12-07)

Sources read today [S69]: Gamer Guides Episode 14 walkthrough (whole page, raw text, one fetch). Local: stages.md (A + F rosters for 14-1 to 14-5), R04 (F1.42 Product Rank 13, F1.425 Gorgeous research, F1.433 True Brionac Gaze, F3.66–F3.70 One Time Bonuses), quests.md (no class unlock in Ep 14), the Overlord V3 and CD5E changelogs, decoded strings [S68].

Blocked: GameFAQs (Draken70, RenamonFOX) refuses the web-fetch agent; not worked around. Single-source facts noted below; none needs a relay.

## Start of episode
- GG: "Nothing major unlocks". Base chests: on the speaker in Seraphina's room; two in the hole near the Memories NPC (GG says both are there). Single source (GG).
- R04 F1.42: Product Rank 13 → the usual "Better Items at the Store!" step.
- quests.md: no class unlock between Twin Dragon (Ep 13) and Horseman (Ep 15).
- R04 F1.425: Nether Research can target Gorgeous once 14-1 opens. Not routed here (records/Nether Research phases handle research targets).
- Story strength: 7★ from 019–021, with the established fallback skipnote.

## Maps (GG rosters agree with stages.md A + F)
- 14-1: Heavyweight Lv 71, 2 Middleweights Lv 71 (Pro Tosser), 7 Gladiators Lv 70 (axes, Wild Cry, Power Axe +10%). Wrestler lift-and-slam over two turns; they throw allies into range. One Time Bonus Evil Edge (R04).
- 14-2: 6 Minerva Lass Lv 72, 6 Bandits, 2 Oniwaban (ninja, evasion when adjacent → attack from range), 4 Battle Maidens (Bushido: group up against them, per GG), 3 Mad Parsers, all Lv 70. Effect: marks panels at the end of the enemy turn, lasers hit those panels at the end of your turn, laser kills give no EXP. Decoded name: **Protection Beam** — "A laser attacks the marked location at end of turn." [S68]. Three single Warp panels in the centre lead into enemy clusters (GG). One Time Bonus Burning Karate.
- 14-3: 11 Gen. Prinnies + 13 Col. Prinnies Lv 72, Explosive Body; Col. Cross Bomber explodes in a 5-panel straight line (GG). Null symbol, No Lifting covers the map; hit it with a spell from near the start if in range, then throw Prinnies. Else advance slowly. One Time Bonus Hyper Guy scroll.
- 14-4: Bow Master Lv 74, 2 Minerva Lass, 4 Gladiators, 2 Hitmen (Lv 74), 6 Middleweights Lv 72 (GG's "Wrestlers" = the Middleweights, a Wrestler tier). Four directions: one holds three Middleweights, two have a Hitman at the back, one the Bow Master. Effect returns (lasers); summon early because held units still get hit. One Time Bonus Souther Staff.
- 14-5: all Horsemen: Scharfrichter Lv 75 (Immortal Body, Blood Insanity), 2 Diabolos, 8 Kill Riders (Lv 75, Immortal Body). Immortal Body: −50% non-elemental damage (GG; Codex's [S64] Skill.dat check: Immortal Body 50). Weak to Wind (GG). Seraphina starts with a full Revenge Gauge (GG). One Time Bonus Star Blessing scroll. Achievement You're Gorgeous = clear Ep 14.
- Seraphina before 14-5 (GG, R04 F1.433): Overload **True Brionac Gaze** — decoded text "Control all male units within 5 panels for 1 turn" [S68]; GG says "charms all male units within 5 panels". New Unique Evility: +25% stats while Killia is on the map (GG).
- No HP figures; no forced party stated. Steps say "deploy" without claiming a forced lineup.

## Mods
- CD5E: player Overloads removed [S18]; changelog removes Seraphina's second (unlockable) unique Evility → variant drops both, uses Wind spells.
- Overlord V3: Seraphina's Two-Handed Draw (single-target, reach 2) and Battle Orchestra (3×3) changed; Horseman specials changed (enemy skill changes, no step impact). True Brionac Gaze unchanged in the changelog.

## Audit fixes (2026-12-07) [S73]
- Protection Beam takes 50% of max HP (RenamonFOX). 14-3: a Throw-5 unit reaches the Null symbol (RenamonFOX).
