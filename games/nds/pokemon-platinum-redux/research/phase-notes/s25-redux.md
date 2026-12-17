# Phase notes — s25-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`. The step text was written by an earlier pass; this pass checked it against the data.

## Evidence used

- **Route 216 TM09** (script 7014) at (342,396): a grid path search reaches (343,396) from the main path without Rock Climb (north branch at x362–363, then west). The step's directions agree.
- **Route 216 upper ledge**: Rock Climb wall at x323, rows 394–400, about 20 tiles east of the lodge door (303,398). The Quick Ball, Ultra Ball, TM58 clown and trainers 136 and 139 are up there; stage 27 collects them.
- **Route 211 TM79** (424,514) sits above Ruin Maniac Harry (425,519), but the climb is at x430 from the east field; stage 27 gives the walk.
- **Route 217**: HM08 ball (script 7161) behind the west cabin, as written. Trainers and items match the stage-25 text.
- **Acuity Lakefront**: Maylene at (326,242) with boulders at (326,243–245). An Ultra Ball (script 7163) at (340,230) at the top-right of the east field; it is collected in stage 26 on the walk to Snowpoint.

## Decisions

- No step changes. The stage-25 steps stay as the earlier pass wrote them.
- The east-field Ultra Ball is collected in `s26-redux-arrive`, because that field is only reached after Maylene moves.

## Gaps

- Route 216 directions were checked by path search, not tile by tile.
