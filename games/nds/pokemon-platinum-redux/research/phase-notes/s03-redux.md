# Phase notes — s03-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`.

## Evidence used

- **Jubilife**: the three clowns at the north exit say to continue after the first badge.
- **Jubilife Lakes (Route 204 South)**: trainers at (172,725), (171,713), (170,708); Repeat Ball (177,722) on a strip reachable on foot; Quick Ball (162,732) and the TM54 clown (189,716) are across water.
- **Ravaged Path**: no boulder objects at all (Platinum has 27). TM39 (7,38) and Great Ball (22,44) on foot; Ultra Ball and the clown at (28,5) across water.
- **Route 204 North**: Byron at (172,679) with two blockers, at the north end past the grass and all three trainer fights. His script asks for confirmation and names fight 3 at level 18. The only clown, at (191,676), gives TM47 Rock Tomb and is reachable without passing him.
- **Teams**: 160, 638, 680, 681, the grunts (414, 415), partners (613, 616) and route trainers from `data/teams.json`.

## Decisions

- Route 204's catch group now comes before the fight, since the grass is south of Byron.
- No Rock Smash instruction anywhere in this stage.
- New steps: `s03-redux-lakes`, `s03-redux-route-204`. TM47 is remapped. `s03-redux-catcher` is now `optional`.

## Gaps

- Which Pokémon can learn TM47 is left to the in-game list.
- The message bank for Route 204 North also holds unused lines about Magnet Bomb and the weather TMs; treated as leftovers.
- Send-out order within each of Byron's teams was not checked.
