# Phase notes: aw1x-01-tank-ops

Sources: stages-aw1.md AW1-X-01 to AW1-X-03; S052 m11.01–m11.03 (raw lines 3520–3590); difficulty.md sections 1–3; SYS-07, SYS-09, SYS-23, SYS-81, SYS-82; the Classic steps in aw1c-01.

Decisions:
- Challenge steps link the Classic step of the same map and list only the changes; S052's Challenge text is one paragraph per map.
- Limits (S010 Challenge column): Tank Ops 8, Copter Tactics 5, Fog of War 6. Single source, not flagged (limits are not verify items unless sources disagree).
- Retry: Yield, then pick the map again (Reset Turn is off in Challenge, S010 + S072). Exit Map is never a retry (TC-03).
- Scoring: planned to the strict Power (10% in one turn) and Technique (under 20% lost) rules; the start step carries the TC-04 flag and tells the player to read the first results screen.
- Whose units changed: S052 says "the two infantry from Classic have become mechs" and warns about the Tank and APC, so read as Olaf's Infantry → Mechs (Tank Ops). Fog of War: Olaf's Infantry → Mechs, a Tank → Medium Tank, a second Medium Tank by his HQ.
- Copter Tactics: no T-Copter, so the HQ drop is gone; plan is a rout inside 5 days.
- Technique budgets: Tank Ops has 9 units and no base, so "lose at most one".

Verify flags: `aw1x-01-tank-ops-start-challenge` (TC-04).

Route change this pass (owner decision 2026-12-17): the 60 War Room phases moved after both Challenge campaigns in `game.json`; relay request R02 asks for per-map War Room plans.
