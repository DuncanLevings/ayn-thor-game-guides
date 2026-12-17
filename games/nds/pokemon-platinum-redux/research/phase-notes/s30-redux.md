# Phase notes — s30-redux

Research pass 2026-12-16. Same tools as `s29-redux.md`. All directions are BFS paths over the decoded grids (Rock Climb tiles are behaviours 0x4B/0x4C).

## Evidence used

- **Outside South** (table 15): 3F exit (12,35) to the 4F door (11,17); the grass column at x=22 is on the route. East door (39,18) leads to the waterfall-lake room (Repeat Ball, Dusk Ball, both need Waterfall).
- **4F rooms 1–2**: (7,25) to door (40,10). Grunts 518 (8,21), 524 (14,2), 517 (23,5), 516 (25,11), 519 (28,11).
- **Outside North** (table 13): (42,40) to 4F room 3 door (13,19). Tunnel Room door (45,28).
- **TM48**: clown at (12,60) in MT_CORONET_1F_NORTH_ROOM_1, script 3 ("Take this TM. Power Gem..."), reached through the Tunnel Room from (2,58) to door (16,13).
- **4F room 3 / 5F / 6F**: stairs (18,8), (13,24), exit (7,5). Grunts 525, 520 (5F) and 526 (6F), all flag 655.
- **Spear Pillar**: grunts 521 + 527 (double) at (30,48)/(32,48); clown (32,41) names fight 30 at 78, then 81 and 83. Mars (29,32), Jupiter (33,32), Cyrus (31,28). Bank 234: the rival joins, then heals the team after the battle.
- **Summit table**: Charizard 15, Aerodactyl 20, Hydreigon 15, Slaking 20, Rayquaza 5, Beartic 20, Raikou 5 (level 74) = 100. The audit's missing 5% is Raikou (delta.md line 36).
- **Teams**: Jupiter 407/654, Mars 528/652, partners 607/619/620.

## Decisions

- Raikou listed on `s30-redux-catch-65` as a species line only; `collects` unchanged because Raikou is already in `s30-redux-catch-64`.
- New steps: `s30-redux-4f`, `s30-redux-north`, `s30-redux-power-gem`, `s30-redux-summit`, `s30-redux-pillar`. TM48 moves to `s30-redux-power-gem`.
- Bronzong's Levitate called out in team check, threats and plan; Porygon-Z's Magnet Rise too. Dragon job added because Redux makes the Normal dual types weak to Dragon.
- Catch steps now `priority=recommended` per the brief.

## Gaps

- Which partner team goes with which starter was not decoded; the step links all three.
- Whether rival team 620's Tectonic Shift hits allies was not checked, so only 607's Earthquake is mentioned.
