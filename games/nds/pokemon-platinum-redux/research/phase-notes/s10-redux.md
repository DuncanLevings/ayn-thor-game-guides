# Phase notes — s10-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`.

## Evidence used

- **Hearthome City**: the east exit door at (505,726–727). A blockade object behind flag 518 (FLAG_HIDE_HEARTHOME_CITY_ROUTE_209_BLOCKADE) stood there earlier. The Contest Hall door (479,691) opens after the third badge.
- **Route 209 gate (Hearthome side)**: clown at (4,7) announces Fight 10 at level 34 and Candice at 36. The rival object (flag 519) stands by the east door and starts the fight. He leaves for Solaceon afterwards.
- **Teams**: 470, 471, 472 and 871. The first two Pokémon identify the team: Torkoal → Metang (470), Torkoal → Shelgon (471), Ariados → Shelgon (472), Ariados → Pidgeotto (871).
- **Type chart**: `rx weak` for every type pair in the pool.
- **Candidate moves**: level-up learnsets from `rx mon` for the s08 and s09 catches.

## Decisions

- Three steps keep their IDs: `s10-redux-move-1`, `-team`, `-battle`. There are no new IDs.
- The team step comes before the gate: the fight starts as soon as the rival talks to you inside.
- The level 36 cap note is on the battle's Done-when line.

## Gaps

- Whether the rival walks up to you or waits to be talked to was not traced in the script. The step only says the fight starts without a question.
