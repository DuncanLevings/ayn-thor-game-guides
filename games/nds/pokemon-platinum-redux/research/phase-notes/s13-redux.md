# Phase notes — s13-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`.

## Evidence used

- **Veilstone City** (table 74, level 37): hidden grass x 688–694, z 628–629, a walled pocket entered from the south. Hint clown at (693,633). Rowan (gfx PROF_ROWAN) at (687,624). Star Piece (693,584), TM82 (710,584), TM01 (690,613) needs Rock Climb. Palmer in the north-east house (door 717,602), pool 9. Pokémon Center door (717,611). Department Store door (701,603). Looker on the 5F roof offers Choice Scarf, Choice Band, Choice Specs and Leftovers.
- **Gym door** (684,611). Crasher Wake stands on it behind flag 401 (FLAG_HIDE_VEILSTONE_CRASHER_WAKE).
- **Veilstone Gym**: clown (13,29) announces Fight 13 at level 40 and Volkner at 42 next. Black Belts 309 (20,22), 310 (11,18), 311 (11,13), 312 (2,9). Four objects with the Strength-boulder graphic at (11,12), (12,13), (12,18) and (12,19). Maylene (12,4, flag 664). The static grid's apparent open route is closed by tyre stacks.
- **Gym puzzle (decomp + Redux ROM, 2026-12-16)**: `src/overlay008/gym_features.c` holds the Veilstone bag and tyre tables. The Redux overlay carries the same tables byte for byte (bag positions at ROM 0x1C3DAC, tyres at 0x1C3E3C, track table at 0x1C57DC). Objects spawn at table z − 2: bags at (3,10), (4,22), (8,7), (8,20), (15,26), (16,10), (20,17), (21,24), (23,11); tyre stacks at (3,21), (8,10), (8,12), (8,14), (12,7), (12,10), (19,10), (20,11), (20,26), (22,7), (23,28). Walking into a bag (`VeilstoneGym_HitPunchingBag`, from the map-transition check) sends it along its track until the next tile is off-track, holds a tyre stack (the stack is removed) or it reaches a pause tile. Bags, tyres, trainers and the four boulder objects (Strength comes with the Mine Badge, stage 22) block the player. The tyre at (12,7) closes the only gap to Maylene; the tyre at (20,26) closes the east lane from the entrance.
- **Route (search, `scratchpad/agent9/veil.cjs`, `veil2.cjs`)**: fewest pushes is 12. Stand / push: (14,26) E; (3,9) S; (2,14) E; (8,21) N; (9,17) W; (3,16) S; (4,23) N; (3,12) E; (20,18) N; (17,10) W; (14,10) W; (7,7) E; then walk to (12,5). The walks between pushes were replayed with the bag and tyre state after each push. All four Black Belts' sight lines (309 east 3, 310 north 4, 311 south 4, 312 west 2) are crossed on the second walk, so every Gym trainer is a forced fight.
- **Reward text**: the Cobble Badge allows Fly outside battle, and TM60 Drain Punch.
- **Teams**: 317, 633, 672, 673. Hakamo-o → Rapidash (317), Hakamo-o → Staraptor (672), Coalossal → Machoke (633), Coalossal → Poliwrath (673).

## Decisions

- Kept IDs: `s13-redux-supplies`, `-catch-36`, `-team`, `-move-1`, `-battle`, `-reward`. No new IDs.
- Remaps: tm82 stays on `s13-redux-supplies`, tm60 on `s13-redux-reward`.
- The Ghost job leads the team check: Ghosts resist Fighting and hit every Fighting type super effectively in the Redux chart.

## Gaps

- `s13-redux-move-1`: `verify` removed; the route is solved from the Gym code and map. Not played.
- Crasher Wake and flag 401: answered in the to-confirm pass. The flag starts set, so Wake appears only during the first-approach scene at the Gym door and then leaves; he never blocks it.
- A 5F message offers "a gift of these items" from someone other than Looker. No object script points to it, so it is left out.
