# Phase notes — s26-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`.

## Evidence used

- **Acuity Lakefront east field**: Ultra Ball (script 7163) at (340,230); the east exit at rows 238–239 leads into Snowpoint at (352,238).
- **Snowpoint City**: Pokémon Center door (379,233), Mart (353,232), Gym (367,222), temple doors (366–367,197), west house (353,208), east house (379,208), Ultra Ball (script 7310) at (372,245). Clown at (373,228) points to hidden grass north of the Center: grass at x376–381, rows 218–223, encounter table 75, all level 65. West-house text offers Heracross for Walrein.
- **Snowpoint Temple**: Redux has no guard object and no coordinate trigger at the doors (Platinum has a guard at (367,198)/(366,198)), so the temple is open. 1F has encounters on every floor tile (table 106, all level 65).
- **Gym**: ice floor (behaviour 0x20) with snow stop tiles; snowball objects (graphics 118, script 2037). Candice at (11,3); clown at (12,27) announces fight 26 at level 68 and next fight 27 at level 71. Trainers: 828 (10,26), 269 (18,25), 268 (2,23), 271 (5,12), 827 (17,5), 270 (12,4). Behaviours: 0x20 ice, 0x00 snow patches (stop), 0x49/0x4a steps on the slopes (non-ice, block N–S and E–W movement respectively), 0x65 door. The floor is a bowl: heights 48 at the rim, 32 and 16 rings, 0 in the centre pit, 64 at Candice's platform, one-tile slopes between (BDHC plates read with `bd.cjs`).
- **Gym ice rules (decomp, re-checked 2026-12-16)**: `PlayerAvatar_TileMove_Ice` and `PlayerAvatar_UpdateIceSpeedFromHeightChange` in `src/player_move.c`: a slide starts at speed 0; each downhill slope tile adds 1 (max 3), each uphill slope tile takes 1; below 0, or hitting something on an uphill tile, the player moves back one tile and stops (`SetIgnoreTileBehavior`). `ov5_021E06A8` in `src/overlay005/ov5_021DFB54.c` deletes a snowball (graphics 0x76 = 118) in front of a sliding player only when speed is at least 1; it runs in the input pass before `PlayerAvatar_MoveMain`, so the slide continues through the smashed tile. A slide on flat ice never smashes. All six Gym trainers have sight 1 (Brenna looks east from (10,26), Isaiah west from (18,25), Sergio north from (2,23), Alicia north from (5,12), Anton south from (17,5), Sava west from (12,4)).
- **Gym route (simulation, `scratchpad/agent9/snow.cjs`)**: the only way onto Candice's platform is the step line up the middle (x 11), blocked by snowballs at (11,16), (11,14), (11,11) and (11,8). Breadth-first search over presses (position + smashed set + beaten trainers) gives: W W W(slide) to (1,28); N to (1,8); E to (19,8) smashing (9..13,8); W to (4,8); S to (4,22); W (3,22); W (2,22) Sergio; N (2,3); E (5,3); S (5,11) Alicia; E to (16,11) smashing (11,11); W (7,11); S (7,14); E to (13,14) smashing (11,14); E (15,14); S (15,16); W to (9,16) smashing (11,16); W (7,16); S (7,19); W (6,19); W (4,19); S (4,22); E (11,22); then N seven times through (11,20), (11,17), (11,13), (11,10), (11,7), (11,5) to (11,4), Sava. The same solver on Platinum's own object layout also finds the middle-steps route, which checks the model. The earlier line up x 10 fails under these rules: it stalls below the slope at (10,10).
- **Reward**: TM72 Ice Burn. Teams 319, 639, 662, 663 and the Gym trainers from `data/teams.json`.

## Decisions

- New steps `s26-redux-arrive` and `s26-redux-move-1` (Gym puzzle). `s26-redux-supplies` now covers the town Ultra Ball and the trade.
- The team check uses four jobs: Fighting, Rock, Poison (for the four Dragons) and a Steel switch.

## Gaps

- None for the Gym route; `verify` removed. The route uses the decomp's ice code, assumed unchanged in Redux (its code tables for the Veilstone Gym match Platinum byte for byte); the map and objects are from the Redux ROM.
- The temple's lower floors were not checked; they belong to later stages.
