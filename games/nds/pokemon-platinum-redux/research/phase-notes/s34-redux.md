# Phase notes — s34-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md` (`rx.cjs` over the Redux test ROM and the pack databases), plus private scratch helpers for raw tile behaviour, BDHC terrain heights and a field-move pathfinder.

## Evidence used

- **Maps**: `SUNYSHORE_CITY` (Jasmine on the north beach gives HM07 after the badge; the clown blockers there carry a flag), `ROUTE_223` (grid, objects, encounter table 180), `POKEMON_LEAGUE` south area (Pokémon Center door, Wake in front of the Victory Road doors, two boulder blockers removed by flag 2294 after his win), the south Pokémon Center (Rowan's TM refill list, the 2F note about the Move Reminder).
- **Items**: item-ball scripts `script7NNN` mapped to Platinum's `visible_items.s` entries; cross-checked on Ravaged Path. Route 223 gives a Timer Ball, a Quick Ball and TM05; the clown on the east island gives TM56. Route 208 TM50 and the Mt. Coronet lake-room Repeat Ball and Dusk Ball were located from the same scripts.
- **Trainers**: teams 183, 184, 186–194 and 482 from `data/teams.json`. Positions from the map objects.
- **Wake**: teams 104, 636, 894, 895. Every move card read with `rx.cjs move`, every type claim with `rx.cjs weak`.
- **Candidates**: `rx.cjs mon` level-up lists for every species named, checked against the arrival level of their catch step.

## Decisions

- Kept all seven IDs. `s34-redux-channel` now covers the south half of the route (seven trainers and the Timer Ball); `s34-redux-supplies` the north half (TM56, TM05, Quick Ball, five trainers). Coverage entries for TM05 and TM56 stay on `s34-redux-supplies`, TM50 on `s34-redux-return-waterfall`, HM07 on `s34-redux-move-1`.
- Wake's teams are told apart by lead plus any later Pokémon: the leads repeat in pairs (Politoed A and C, Volbeat B and D).
- Lugia's Mystical Mist is described from its move card (slower Pokémon move first for five turns).
- The Redux chart has no type immunities, so every "takes little" claim uses the multiplier `rx weak` gives.

## Gaps

- Settled 2026-12-16: the creator's Route 223 Ultra Ball is not in the Redux data. Platinum has a visible Ultra Ball at (850,649); Redux deletes that object and keeps only the Timer Ball (840,684), Quick Ball (842,636) and TM05 (858,630). Route 223 has no background events at all (Platinum's two hidden Heart Scales are gone too), and no other map's events place a hidden or visible item in Route 223's area (x 820–880, z 600–770). The list entry is a leftover from Platinum; the step rightly leaves it out.
- Whether the Route 223 hidden grass is the only encounter area there (surfing tables) was not checked beyond encounter table 180.
