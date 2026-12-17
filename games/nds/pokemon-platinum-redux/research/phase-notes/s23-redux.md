# Phase notes — s23-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`.

## Evidence used

- **Canalave Library**: the rival waits at the door, Rowan briefs on 3F and sends you to Lake Valor; then the explosion.
- **Verity deadline**: flag 0x13E, set when the Lake Valor commander is beaten, moves the Verity Lakefront entrance from LAKE_VERITY_LOW_WATER (table 134, Verity Cliff) to LAKE_VERITY (table 135). See `s01-redux.md`.
- **Lake Valor drained**: LAKE_VALOR_DRAINED has encounter table 65535, so there is no catch list to lose when it refills. Its one item ball, a Rare Candy at (53,46), is unreachable and shares flag 1254 with the refilled lake's Star Piece at the same tile (collected in s32). The full lake uses table 136, caught in s32.
- **Route in**: entrance at the west gap (717,760–761) of Valor Lakefront, south of the Route 214 grass. Grunts 425 at (29,18), 417 at (17,30) and 418 at (31,33); clown at (33,33) announces fight 23; cave door (32,32). Saturn at (14,19) in Valor Cavern, north of the door at (14,29).
- **Teams**: Saturn 408, 655, 696, 697. Rock, Ice, Water and Fighting claims checked with `rx weak`; berries and abilities from `rx team`.

## Decisions

- New step `s23-redux-verity` holds the `missable` deadline and links `s01-redux-catch-02`, placed before the flight to Lake Valor. The boss Prep links it again.
- New step `s23-redux-lakebed` covers the walk and the three grunts.
- Nothing on the drained lake is missable, so no second warning.

## Gaps

- The two photographers (flag 430) that blocked the lakefront gap earlier were not traced for when they leave; the step assumes they are gone by this point, as the story requires.
