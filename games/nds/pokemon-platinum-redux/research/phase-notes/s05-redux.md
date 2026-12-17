# Phase notes — s05-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`. Drafted by an earlier pass that left no notes; checked and finished in this pass.

## Evidence used

- **Route 205 South grid**: trainers 16 (209,642), 18 (210,637), 21 (209,632), 377 (208,620), 17 (207,616), 19 (207,609), 20 (207,598), 456 (212,593); the rest house door (214,594).
- **Item balls**, decoded through the visible-item script table: (213,640) Poké Ball, (204,618) TM21 Light Screen, (203,603) TM13 Reflect, (219,608) Max Revive. This matches the step text; the creator's list orders TM13 before TM21, so its order is not a reliable map of balls to places here.
- **Aaron**: object at (208,584) beside two Strength boulders at (206–207,584) in front of the forest door. Teams 161, 643, 892, 893.
- **Skull Fossil**: the clown in the rest house (creator's list order and the house dialogue).

## Decisions

- New steps: `s05-redux-lower`, `s05-redux-house`. The Skull Fossil moves from `s05-redux-supplies` to `s05-redux-house`; TM13 and TM21 stay in `s05-redux-supplies`.
- The rest house's free heal is the recommended retry point before Aaron.

## Gaps

- Send-out order within Aaron's teams was not checked.
- The objects drawn at (202–203,658) and (211–212,614) are Berry soil, not blockers.
