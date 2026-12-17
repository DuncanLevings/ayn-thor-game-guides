# Phase notes — s24-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`. The step text was written by an earlier pass; this pass checked it against the data and made small fixes.

## Evidence used

- **Lake Verity map** (full lake, encounter table 135, level 60, same table as `s32-redux-catch-54`). Grunts: team 419 at (43,49) west of the entrance, 426 at (50,49) east, 427 at (53,43) at the grass's east edge, 420 at (53,36) at the north tip. Mars at (55,38); the clown at (55,40) announces fight 24 at level 63. The grunt by the entrance is being held off by Rowan.
- **Reachability of the grass**: the walk north from the entrance has to cross the east-bank grass (Strength boulders at (52,43) and (53,44) close the way round). The creator's sheet lists "Lake Verity, wild encounter" in the stage-24 block with no condition. So the level 60 grass is reachable in stage 24, before Mars.
- **Great Ball** (script 7049) at (25,54) in the south-east corner of the west-bank field, reached by Surfing west.
- Teams 405, 651, 692, 693 and the grunt teams from `data/teams.json`.

## Decisions

- Kept `s24-redux-grass` as an optional pointer to `s32-redux-catch-54`; the catch step stays in stage 32. The step now says plainly that the grass is open in stage 24 and that the path to Mars crosses it.
- "Rowan's assistant" changed to "your friend": the two objects by Mars are the player's friend characters.

## Gaps

- Whether the friend standing with Mars is Dawn or Lucas depends on the player's choice, so the text stays neutral.
