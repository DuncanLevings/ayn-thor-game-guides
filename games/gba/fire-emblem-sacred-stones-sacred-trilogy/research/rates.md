# Rates and budgets — Fire Emblem: The Sacred Stones, Sacred Trilogy

Original summary, written 2026-12-10 (Stage 2 batch 3). Version pack: the base pack's `rates.md` (RATE-01 to RATE-15) is the template; this file lists only what Sacred Trilogy changes. No source measured Sacred Trilogy play times, so every time is a **budget**: a planning number, never a `verify` flag (AGENTS.md rule 4).

## Repeatable sources

- TR-01 **Tower of Valni and Lagdou Ruins** stay replayable (TM-08) and keep vanilla's grinding role (RATE-01 to RATE-03). Changes: Valni floors and Ruins floors have fixed boss units with gold drops (Ruins bosses carry 3,000–5,000 G each, `source-notes/rom/chapter-summary.txt`); Ruins enemies get +5 to +9 Hard levels (TM-07). Saving inside the Tower and Ruins is allowed (#846). The author says no unit needs grinding to be usable: allies join at appropriate levels (OP), and Hard EXP is cut (#748).
- TR-02 **Arena.** Payout 300% of vanilla on Hard (TM-13). Fastest gold source; arena fights risk deaths, so zero-loss applies (reset on a loss). Measured gold per fight: none; budget from vanilla RATE-04 × 3.
- TR-03 **Skirmishes.** Vanilla behaviour kept (spawn after chapters; retreat at once to clear them, #1371), except Melkaen Coast, whose map is now Ch 19x (TM-09). Not needed for coverage.

## Chance rewards (intake: optional, build-only)

- TR-04 **Ruins chance chests.** One roll per floor visit: Ruins 1 Spur set 5%, Ruins 4 Stance set 8%, Ruins 6 Seal set 10%, Ruins 7 Blow set 13%, Ruins 9 Faire and Breaker chests 15% each (OP, TM-20a). Assumption until the code is read: a hit gives one scroll chosen evenly from the set. Expected floor visits for **one named scroll**: Spur (5 in set) about 100; Stance (10) about 125; Seal (7) about 70; Blow (7) about 54; a named Faire or Breaker (5 each) about 33. A full set is several times that. **Planning budget:** only scrolls the route's build names, one or two at most, each a long optional grind, interleaved with Ruins clears the route runs anyway.
- TR-05 **Anna's Survey.** Learned at Lv 10 (Full build). Each Surveying Kit (5,000 G, sold at the Ruins 9 secret shop; two free in Ruins 5 and 7 chests) gives one roll: as of 2.1.3, 35% booster, 25% gem, 20% skill scroll, 10% nothing, 7% legendary weapon or Hammerne, 3% Royal Badge or Cursed Orb (OP table with #1726's change). Scroll weights from 8% (Acrobat, Sure Shot) down to 2% (Aether, Rightful God, Vantage+, Hawkeye). **One named 2% scroll costs about 250 kits (1.25 M gold) on average**; an 8% scroll about 63 kits. Gems sell back, so the net cost is lower but still large. Planning: Survey is spending for leftover gold, not a route target.

## Thresholds the route plans against

- TR-06 **EXP.** Vanilla formula with lower yield (#748) and higher Hard levels (TM-07). Level targets per chapter come from the chapter dumps in Stage 3.
- TR-07 **Fixed growths** (intake): every stat's growth accumulates each level and gives +1 whenever it passes 100; unpromoted units start with 50 points in every stat at Lv 1 (promoted units don't); the level-up from 19 to 20 raises every stat (#463, #1623). So a unit's stats at a given level and class history are exact and can be computed in Stage 4. Growth-raising held items: the author tested 2.x on fixed growths without noticing the held-item growth bug (#1384), which suggests fixed mode ignores them; settle in Stage 4 before advising them. Metis' Tome was removed because fixed mode ignores it (#546, #1401).
- TR-08 **Gold.** Story gold from chests, villages and drops (chapter dumps); Tower and Ruins bosses drop 200–5,000 G each; the Lagdou 1 smithy Ore costs 10,000 G; Survey kits 5,000 G each.
- TR-09 **Supports.** Vanilla values plus 9 new pairs (TM-22); points build within 3 tiles, so normal play builds them.

## Strongest state (budget)

- TR-10 **Strongest state.** Fixed growths make every unit's Lv 20/20 stats a known number; the remaining levers are boosters (story, Survey, Ruins drops), unbreakable sacred weapons (all nine Ores), legendary weapons from the Ruins, and skills (fixed scrolls plus any optional chance scrolls). Stage 3 sets the final team's targets.
