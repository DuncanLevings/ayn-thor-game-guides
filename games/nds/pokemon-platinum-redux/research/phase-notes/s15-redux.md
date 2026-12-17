# Phase notes — s15-redux

Research pass 2026-12-16. Same evidence and method as `s14-redux.md`.

## Evidence used

- **Seven Stars Restaurant** (Valor Lakefront, west of the old boulders): clown gives TM14 Cross Poison. A collector east of the junction (flag 637) blocks Route 222 with the Sunyshore blackout line.
- **Route 213**: hotel lobby (two doors) heals; north-west bungalow Rowan refills TM15, TM16, TM29, TM35, TM80, TM86; north-east bungalow gives the Coin Toss app. Item balls: Ultra Ball (690,811), Dusk Ball (700,818) and Nest Ball (677,831) on foot (the creator's sheet says Net Ball; the script decodes to Nest Ball). TM07 (689,826) and Timer Ball (717,813) need Rock Climb; the central grass is also behind a Rock Climb wall. Big Pearl, the TM22 clown and three trainers need Surf.
- **Footstep House**: Palmer (flag 2241) stands in the doorway until his friend, a clown out at sea, is found. That needs Surf.
- **Encounters**: Route 213 table 162 (west grass only reachable on foot) and Pastoria table 2 (six hidden-grass tiles in the south-west corner).
- **Pastoria**: Rowan in the south-west house refills TM10, TM24, TM31, TM40, TM82. Five clowns (flag 593) block the west exit; flag 593 is set by the Valor Lakefront grunt script after the Gym. The Quick Ball (625,829) is reached only from the water. Rival coordinate trigger sits on the tile in front of the Gym door (Platinum script layout; Redux keeps the objects at the same tiles).
- **Teams**: rival 473, 474, 475, 873; route trainers 108, 107, 111, 591, 596, 346.

## Decisions

- `s15-redux-move-1` is now the walk past the boulders with TM14. New steps `s15-redux-hotel` and `s15-redux-route-213`. `s15-redux-supplies` is now the Pastoria stop.
- Each rival lead is unique, so the threats block names the team from the lead alone.

## Gaps

- The Seven Stars Restaurant's daily double battles were not checked.
- The rival trigger tile was taken from the Platinum script and the Redux object positions, not decoded from the Redux coordinate-event table.
