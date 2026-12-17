# Phase notes — s06-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`. Drafted by an earlier pass that left no notes; checked and finished in this pass.

## Evidence used

- **Eterna Forest** item balls, decoded through the visible-item script table: (15,81) Star Piece, (41,59) Poké Ball, (50,85) Net Ball, (66,42) Dusk Ball, (81,12) Nest Ball (used in stage 7). TM33 is a gift from an NPC in the south-east grass.
- **Eterna Forest outside (the pond path)**: (243,569) TM11 and (228,571) Poké Ball, both behind a clown until the Forest Badge.
- **Eterna City**: (317,558) Great Ball by the Gym; (327,516) TM26, reached only through the three clowns at (304–306,521) in front of the Galactic building. Cynthia's object is at (311,523).
- **HM01 timing**: Platinum's Eterna script gives Cut from a floor trigger on the square in front of the Galactic building as soon as the rival scene has run; no badge check. Redux keeps Cynthia's object and dialogue in the same place and the creator's list does not mark HM01 as post-Gym. The earlier `verify` flag was removed on this basis.
- **Route 211 West (Eterna Cliff)**: (368,535) TM12.
- **Gardenia**: teams 315, 629, 678, 679; Gym trainers 324, 259, 260.

## Decisions

- New steps: `s06-redux-forest-items`, `s06-redux-pond`, `s06-redux-eterna-arrival`, `s06-redux-cliff`. Remaps: TM33 → `s06-redux-forest-items`, TM12 → `s06-redux-cliff`, HM01 → `s06-redux-eterna-arrival`.
- Cheryl's free healing is why the forest item sweep happens before the exit.

## Gaps

- Send-out order within Gardenia's teams was not checked.
- The Absol trade and the Name Rater are mentioned but not part of the 100% route.
