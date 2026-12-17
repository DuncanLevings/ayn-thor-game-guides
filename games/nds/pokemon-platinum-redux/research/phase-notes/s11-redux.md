# Phase notes — s11-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`.

## Evidence used

- **Route 209** (encounter table 150, all level 32): item balls decoded from scripts. Great Ball (527,708), Big Pearl (557,720), Poké Ball (556,703), TM29 (572,692), TM35 (548,674), and TM84 (568,726) across water. Trainers 046, 294, 053, 047, 048 and 055. Lost Tower door (568,680).
- **Lost Tower**: only 1F has an encounter table (151); 2F–5F rate 0. Items: Nest Ball 2F (8,7), Max Revive 3F (1,13), Dusk Ball 4F (6,12). Trainers 532 (2F), 531 and 529 (3F), 534 and 533 (4F). The top-floor figure offers a pool 8 battle. The header weather byte is 27.
- **Solaceon Town** (table 73, level 33): hidden grass x 580–587, z 668–669, reached by the lane on the Mart's east side. Hint clowns at (569,659) and (553,646). TM15/TM16 man in the house at door (579,648). Ultra Ball (584,662), Big Pearl (593,640). The raised east side is reached from the north edge, then down the south-facing ledges to the ruins door (595,655). A ledge-aware BFS on the raw land data confirmed it.
- **Solaceon Ruins**: the inscription's order was checked against the warp table room by room. Only room 7 has encounters (table 43). Room 7 items: Net Ball, HM05, TM80, Repeat Ball. The room 2 clown trades the Claw Fossil once HM05 is in the Bag.
- **Jungle Path (Route 210 south, table 156)**: Candice (script 8, no hide flag) and six boulders behind flag 2286 block the south entrance. She asks "Are you ready to fight Candice?" Trainers 292, 290, 065, 056, 057. Rowan at (566,612), reached through a gap at (568,621–624). TM24 (554,598). Psyduck (flag 432) and Cynthia (flag 433) block the north, past the Café Cabin.
- **Teams**: 163, 640, 674, 675. Delibird → Sealeo (163), Delibird → Gabite (674), Vibrava (640), Sealeo (675).

## Decisions

- Kept IDs: `s11-redux-move-1` (ruins, HM05, TM80, Claw Fossil), `-move-2` (walk to Candice), `-supplies` (Solaceon TM15/TM16 house and town items), `-catch-30` to `-34`, `-team`, `-battle`.
- New IDs: `s11-redux-route-209`, `s11-redux-route-209-north`, `s11-redux-lost-tower`, `s11-redux-jungle-path`.
- `s11-redux-catch-34` moved after the battle: Candice blocks the Jungle Path grass. Its `affects` now point at s12 and s13 team checks.
- Remaps: tm29, tm35 → `s11-redux-route-209-north`; tm80, hm05, fossil-claw → `s11-redux-move-1`; tm24 → `s11-redux-jungle-path`; tm15, tm16 stay on `s11-redux-supplies`.
- No HM is needed in this stage. TM84 on Route 209 needs Surf and is left for later.

## Gaps

- Lost Tower fog: settled, see the follow-up below.
- Heavy Storm outside battle: settled, see the follow-up below.
- The exact stair corner on each Lost Tower floor is not given. The step only says they alternate between top-left and top-right.
- The exact place of the rival's Solaceon scene (flag 542) was not traced.

## Follow-up: Lost Tower weather and Heavy Storm

- Map header weather byte (offset 20 of each 24-byte header in the Redux ROM): Lost Tower 1F and 2F are 27, 3F to 5F are 0 (clear). Vanilla Platinum (decomp `res/field/maps/route_209_lost_tower_*/header.json`) has 27 on 1F and 2F and `OVERWORLD_WEATHER_FOG` (14) on 3F to 5F, so Redux removed the tower's fog. Weather 27 (`OVERWORLD_WEATHER_27`) is the dim indoor effect also used by every Old Chateau room and the Giratina room in vanilla; it is not fog.
- In the whole Redux ROM, fog (14) remains only on Turnback Cave and unnamed headers 533 to 557. Route 210 North is also clear (fog in vanilla).
- Field use: `sFieldMoves` in `src/applications/party_menu/main.c` maps the Defog field move to move 432. The Redux ROM has the same table unchanged (offset 1006768: 15, 19, 57, 70, 432, 249, ...), and move 432 is Heavy Storm, so Heavy Storm is offered as a field move and runs the vanilla Defog task. Vanilla `field_move_tasks.c` only enables it when the current weather is fog; that check was not byte-compared in Redux.
- Step change: `s11-redux-lost-tower` says the upper floors have no fog and Heavy Storm is not needed.
