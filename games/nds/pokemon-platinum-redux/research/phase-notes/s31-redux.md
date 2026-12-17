# Phase notes — s31-redux

Research pass 2026-12-16. Same tools as `s29-redux.md`.

## Evidence used

- **Distortion World**: maps 1F–B7F and the Giratina room were gridded, but the grid is a flat projection of 3D floors and the platforms, lifts and boulders are scripted, with no object list. Message text is vanilla: the lake trio and boulder puzzle on B6F, Cynthia then Cyrus on B7F, "Cynthia fully healed" after the win.
- **Giratina room**: entry 5 plays cry 487 then message 14 (the Pokémon sends you away). There is no battle call, so Redux has no static Giratina fight here; Giratina is a 2% Sendoff Spring encounter instead (`s32-redux-catch-66`).
- **Teams**: Cyrus 404, 659, 684, 685; weaknesses from `rx weak`.

## Decisions

- `s31-redux-move-1` gives floor-by-floor directions (follow-up below) and keeps a narrower `verify` on the paths inside each floor.
- New step `s31-redux-portal` for the exit to Sendoff Spring.
- Giratina and Darkrai named only inside `:spoiler[]` in this stage.
- Normal job added: Redux makes Normal super effective on Dark.

## Gaps

- Walking paths inside each Distortion World floor and the best lift on B3F (verify flag, in to-confirm list).

## Follow-up: Distortion World against vanilla

- Redux vs the vanilla Rev 1 ROM: map headers, matrices, the 37 land-data blocks, init scripts and the scripts of 1F to B6F are byte-identical; `fielddata/tornworld/tw_arc.narc`, `tw_arc_attr.narc` and `data/tw_arc_etc.narc` are identical; overlay 9 (the Distortion World code, decomp `src/overlay009/ov9_02249960.c`) is identical. Only the B7F (388) and Giratina room (389) scripts differ. So the vanilla route is valid evidence down to B7F.
- Floor structure from `ov9_02249960.c`: map connections 1F to B7F in order. Lifts (3D tile x,z): 1F one lift down (40,54); B1F arrive (40,54), lift down (33,45); B2F arrive (33,45), a chain of moving platforms with step-on events, lift down at (65,31); B3F arrive (65,31), two medium lifts to B4F at (79,62) and (95,70) and a large lift at (96,43) whose path chains two floors to B5F (96,43); B4F large lift (78,77) to B5F; B5F lift (87,67) to B6F; B6F lift (85,86) to B7F. Up-lifts appear behind you through persisted flags, so floors can be climbed back.
- Scripts (`res/field/maps/distortion_world_*/scripts.s`): 1F Giratina shadow scene and Cynthia at the lift; B1F Cynthia leaves, Mesprit coord event; B2F Cynthia proposes splitting up; B3F Cyrus coord event with a Yes/No that converges; B4F Giratina shadow events (no script); B5F lake-trio tutorial events by the boulders (`sMapEventsB5F`); B6F pit coord events warp each lake Pokémon out, Cynthia sets the stepping-stones flag once the puzzle flag is set and hops onto the platform.
- Field moves: on walls only Surf is offered (`FieldMoves_CanUseSurfDistortionWorld`); Strength works on the boulder objects as usual.
- Not traced: tile paths between these landmarks (3D collision in `tw_arc_attr`), and whether the B3F large lift or a small lift is the intended way to the B5F boulders.
