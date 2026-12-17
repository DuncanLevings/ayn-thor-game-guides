# Phase notes — s27-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`. Directions in the building come from a breadth-first path search over each floor's collision grid and its warp table.

## Evidence used

- **Acuity Lakefront**: Rock Climb wall at x310, rows 238–241, by the sign (309,242). Dusk Ball (script 7140) at (323,235). The lake entrance is at (308–309,229).
- **Lake Acuity**: full map, encounter table 137 (level 67, same group as `s32-redux-catch-63`). Net Ball (script 7020) at (38,8), top-left of the north-east grass, reached by Surf. The Jupiter scene has no battle.
- **Rock Climb TMs**: Route 216 clown (367,386) gives TM58; Route 211 ball (424,514) is TM79; Route 210 North house man gives TM18, Dusk Ball at (562,526); Route 208 clown (390,717) gives TM42; Veilstone ball (690,613) is TM01; Route 213 ball (689,826) is TM07; Valor Lakefront ball (720,795) is TM36 and the Route 213 Timer Ball is at (717,813), both reached by climbing only; Valor Lakefront clown (712,781) gives TM44. Clown lines confirm the TMs.
- **Warehouse and HQ**: warehouse trigger at (8–9,8) opens the door; Ultra Ball (7,4). B2F Galactic Key (20,5), TM30 (29,11), Timer Ball (62,3). 1F Dusk Ball (17,7), Max Revive (51,15). 2F TM02 (3,11), Big Pearl (48,21). 3F Ultra Ball (36,12), Great Ball (50,21), Quick Ball (38,20). Key doors are graphics 202 objects. Trainers 507, 508, 428, 830, 510, 513, 430, 829, 522, 514, 512, 509.
- **4F office**: the character at (8,8) is Cyrus, and his trainer script uses teams 403/656/690/691, which the data labels "Saturn 2". The 3F clown jokes about the two swapping roles. He gives the Master Ball.

## Decisions

- New steps: `s27-redux-grass`, `-warehouse`, `-key`, `-west-wing`, `-upper`. `s27-redux-supplies` now holds TM02 and the Big Pearl; TM30 moves to `s27-redux-key`.
- `s27-redux-return-rockclimb` keeps all eight Rock Climb TMs in one step, one numbered place each.
- Floors are named B2F to 4F in the text, because the game shows no floor numbers.

## Gaps

- The Route 208, Veilstone and Valor Lakefront climbs are described from the grid with approximate step counts; the Route 211, 216, 210 and HQ directions are from path search.
- The path search could not finish the hall crossing because of the crowd objects; the text relies on the crowd leaving after the speech, as in Platinum.
