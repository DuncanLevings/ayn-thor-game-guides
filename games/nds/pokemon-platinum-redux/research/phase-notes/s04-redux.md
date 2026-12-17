# Phase notes — s04-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`. Drafted by an earlier pass that left no notes; checked and finished in this pass.

## Evidence used

- **Floaroma Town**: Rowan's house and the clown west of the Pokémon Center; the hidden flower-bed grass.
- **Valley Windworks (outside)**: the door grunt (team 843); item balls decoded through the visible-item script table (object script 7000+N is entry N, 0-based): (246,660) Poké Ball on foot, (232,649) Timer Ball across water. The creator's list also puts TM61 and the Timer Ball behind Surf.
- **Floaroma Meadow**: grunts 296 and 297 in a back-to-back fight; the lodge Jigglypuff gives Egg 5. The four balls in the fenced field (Dusk Ball, Quick Ball, Ultra Ball, Star Piece) are marked Surf in the creator's list.
- **Windworks interior**: grunts 298 and 299, the level clown, Mars (teams 295, 650, 694, 695) and Palmer (Pool 2).
- **Teams and moves** from `data/teams.json` and `data/moves.json`; type claims from `rx.cjs weak` on the Redux chart.

## Decisions

- New steps: `s04-redux-windworks-door`, `s04-redux-meadow-egg`, `s04-redux-palmer`. Egg 5 moves from `s04-redux-supplies` to `s04-redux-meadow-egg`.
- The meadow trip comes after the door grunt, since he is what sends the player for the key.
- Normal moves are flagged as super effective on Dark types (Redux chart).

## Gaps

- Send-out order within Mars's teams was not checked.
- The Rare Candy seller in the lodge is mentioned only so the player can skip him.
