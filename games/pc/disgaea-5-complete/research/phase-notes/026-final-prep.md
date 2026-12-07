# Phase research pass — 026-final-prep (2026-12-07)

Sources read today [S72]: Gamer Guides PSN trophy roadmap (verbatim, all six counter trophies) and Trophy Guides 1–3 (verbatim to ~40k chars each; Take a Chill Pill, Would You Like the Combo? and Bonus Master verbatim in guide 3). Local: coverage.json, missables.md, quests.md (Overlord recruit quests), stages.md (One Time Bonus rule, Final Episode rosters), handbook 02 (Bonus Gauge top level 9), the app's help (Progress → Saved for later filter), decoded strings [S68] (nothing usable on combos or One Time Bonuses).

## Counters
- We Have a Winner! "Completely fill the Bonus Gauge" (GG). GG never defines "completely"; handbook 02 / stages.md [S30 A01]: One Time Bonus needs the top level (9). The step reasons that any earned One Time Bonus means a full gauge. Not a factual claim about the trophy trigger; done condition is the unlock.
- Would You Like the Combo?: description says "20 combos" but needs a 20-hit combo (GG). Method: 8 Lv 1 Archers with the weakest bow attack one enemy, strong unit finishes (GG). What counts as a hit is not stated → relay R17; the step only says to add another weak attacker if it fails, no mechanism claimed.
- Take a Chill Pill: Revenge Mode 100 times; gauge fills from being hit, an ally dying, kills in Revenge Mode (GG). No count display or fast method found → relay.
- Bonus Master: 50 One Time Bonuses; most story maps have one, it stays until claimed (GG, stages.md). How to tell which maps still have theirs isn't sourced → step assumes the Bonus List shows it, `verify` + to-confirm + relay.
- Demon Quest: 20 quests; comes naturally (GG).
- Netherworld Night Live: 20 skits = talk to "!" characters at base after battles, portrait with EVENT top right (GG). Decoded files include SkitViewer.dat / SkitFlagList.dat (a skit system exists), no further detail.

## Sweep
- Overlord recruit quests: Logan, Erynder Z, Drumdawn, Brave (quests.md); maps stay until cleared.
- My Own Color must be finished before the story ends (missables.md, phase 020).
- App: Progress → Saved for later lists every deferred task (help text).

## Final Episode level
- stages.md: F-5 Liezerota Dark Lv 120 at 0★; A advises near Lv 120. Optional First Trial loop to Lv 120 (same rules as 024; 1★ forbidden). ifSkipped: Final Episode at 5★ (027 will carry the skipnote).
- Separate save slot: in-game save only (save discipline).

## Blocked
- GameFAQs (Draken70 / RenamonFOX trophy sections) refused. Relay **R17** for: combo hit definition, Revenge Mode count display, how to see unclaimed One Time Bonuses (and the story total), skit sources.

## Audit fixes (2026-12-07) [S73]
- Bonuses: an unclaimed OTB stays on every replay (RenamonFOX, MasterVG782); ~80 stages list one (Draken70); Fillers raise the gauge (RenamonFOX). `verify` narrowed to the Bonus List display.
- Combo: kept the 20-hit reading; RenamonFOX reads it as Combo Skills → named as fallback.
