# Phase notes — s33-redux

Research pass 2026-12-16. Same tools as `s29-redux.md`.

## Evidence used

- **Route 222 east**: Rowan (824,783) past the boulders; file 481 entries offer TM19, 22, 54, 61, 63, 64, 81, 84, 85, 87, 91, 92.
- **Sunyshore City** (header 150, bank 162): gate (832,790–791); Gym door (845,747) with Flint (845,748, script 18: "hasn't come back yet" / "finally come back"); Vista Lighthouse door (886,790); Pokémon Center (860,784); Dusk Ball (881,779). Clown (848,785) says hidden grass lies between the north-east houses; the grass is at (879–880,741–743). Clowns (854–856,754) block the north pier until flag 182, set in the Gym script.
- **Vista Lighthouse** (bank 174): Volkner's lines before he returns to the Gym.
- **Gym**: room 1 clown names fight 33 at 85; room 2 trainers 341, 301, 331; room 3 trainers 285, 302, 303, 281 and Volkner (11,3). Gym script 160 gives TM57 and a Pure Incense and sets flag 182.
- **Northwest house** (script 167): two talk entries only; bank 170's "Take this TM" line is unused.
- **Teams**: Volkner 320, 641, 896, 897.

## Decisions

- New step `s33-redux-gym`; the lighthouse trip folded into `s33-redux-move-1`.
- Ground job excludes Magnezone and Raichu (Levitate) and the Flying types; Fearow and Electivire (Motor Drive) and Zapdos (Volt Absorb) get "no Electric" warnings. Notes that Ground types only resist Electric in Redux.
- Jasmine and HM07 stay in `s34-redux-move-1`.

## Gaps

- Gym gear route solved from the Gym code (below); `verify` removed. Not played.
- Whether Flint leaves the Gym door by himself or after you talk to him.

## Sunyshore Gym gears (2026-12-16)

- **Code**: `src/overlay008/gym_features.c` (Sunyshore section). Each room has four rotation states; a list of blocked rectangles per state (`sSunyshoreRoomNCollisionRegions`, `sSunyshoreRoomNStateMCollisions`). Normal switch +1, reverse −1, double +2. `PersistedMapFeatures_InitForSunyshoreGym` (`src/persisted_map_features_init.c`) sets state 0 when you enter a room at its south door. The Redux ROM holds all region and state tables unchanged; Redux scripts 158–160 call the same room IDs and button types (room 1 normal; room 2 lower normal, upper reverse; room 3 upper normal, lower double).
- **Redux objects** (differ from Platinum): room 1 only the clown (11,13). Room 2: Forrest 341 (4,5) looks north 3; Jerry 301 (14,11) south 2; Meghan 331 (12,3) south 2. Room 3: Volkner (11,3); Destiny 285 (1,21) east 3; Lonnie 303 (3,21) west 4; Preston 302 (3,3) south 2; Zach 281 (21,10) west 1.
- **Route (search over position and gear state, `scratchpad/agent9/suny.cjs`)**: room 1, door (8,14) to (8,2): switch (13,8), switch (3,8). Room 2, door (9,21) to (9,2): lower switch (6,13) pressed three times (state 3); only Forrest is on the path (sight at (4,3)); Jerry and Meghan are side trips. Room 3: Volkner can be reached with no trainer in the way; the guide's tour presses (16,18) double and (6,18) double (back to state 0), then Lonnie from (4,21), Destiny from (1,22), Preston from (2,3), Zach's sight at (20,10), Volkner from (11,4). Both Lonnie and Destiny see (2,21), so the route talks to them from tiles outside their sight to avoid a double spot.
