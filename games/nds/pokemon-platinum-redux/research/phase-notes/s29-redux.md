# Phase notes — s29-redux

Research pass 2026-12-16. ROM decoded with `research/source-notes/tools-redux/rx.cjs` (grid, scr, msgs, team, weak, mons) plus local BFS over the grid output for tile counts.

## Evidence used

- **Mt. Coronet 1F South**: Route 207 door (4,8); the pool crossing and the Rock Climb wall at (27,8–9). The clown at (27,10) says to advance after the lake spirits are freed. Roark is a talk-to NPC at (28,7); his script names fight 29 at 75 and asks for confirmation. Boulder (25,5) has flag 2292, which Roark's script (file 223, offset 405) sets on a win.
- **2F**: no encounter table. Items Star Piece (23,37), Big Pearl (13,60), Ultra Ball (3,55), Quick Ball (3,31); exit (2,59) to a Route 207 ledge with the Timer Ball (335,725). Looker's coordinate event near (10,26) gives a Dusk Ball (entry 2, offset 178). Stairs (7,23), then (11,4) to 3F.
- **3F**: arrive (14,26), exit (3,29). Grunt team 515 on the west passage.
- **Teams**: 171, 628, 900, 901 from `data/teams.json`; weaknesses from `rx weak` with the Redux chart (no immunities).

## Decisions

- Roark comes first; all five "Coronet" items from the sheet sit past him, so `s29-redux-supplies` is now the post-fight 2F sweep.
- New step `s29-redux-climb` (2F stairs, Looker, 3F grunt, exit to the snow).
- Team check by jobs: Grass leads because sun halves Water on teams B and C; Diancie's Levitate noted.

## Gaps

- Whether the 1F clown stays on his tile or steps aside after flag 567 was not checked; the text only says the wall is open.
- Send-out order within Roark's teams was not checked.
