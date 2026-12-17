# Phase notes — s22-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`.

## Evidence used

- **Iron Island B3F upper room**: Byron at (9,7), flag 2280, tells you to meet him at the Gym. Riley at (14,7) offers a battle with one Pokémon from pool 14 at level 57. A doorway at (14,1) leads to IRON_ISLAND_IRON_RUINS (location label Steel Room), encounter table 123, with an Ultra Ball at (7,7). The west door (2,5) leads outside.
- **Steel Room catches**: table 123, all level 55; slot rates from `pl_enc_data`.
- **Canalave Gym gate**: clown at (39,732) carries flag 2280 and blocks the Gym door until Byron is met on Iron Island.
- **Canalave Gym**: Byron at (16,3); clown at (15,25) announces level 59. Trainers Ricky (314), Gary (257), Cesar (279), Torchic (367), Breanna (283), David (232), Jackson (256), positions from the object list.
- **Teams**: Byron 250, 637, 664, 665. Fire, Ground, Fighting and Ice claims checked with `rx weak`; berries and abilities from `rx team`.
- **Reward**: TM91 Flash Cannon (Steel 70, special, 30% paralysis); the Mine Badge enables Strength.

## Decisions

- New required step `s22-redux-byron` before the Gym: the Gym cannot be entered until he is met.
- Riley's pool 14 battle and the Steel Room come before the Gym, because both are in the room above Fantina.

## Gaps

- Gym route solved from the Gym code (below); `verify` removed. Not played.
- The ledge route from the B3F west door back to the dock was not traced.

## Canalave Gym lifts (2026-12-16)

- **Code**: `src/overlay008/gym_features.c` (Canalave section). Four static per-floor collision maps (`sCanalaveGymCollisionMaps`, floors at heights 0/10/20/30) and 24 platforms (`sCanalavePlatformPaths`), each with two end positions. `Field_ProcessStep` → `CanalaveGym_CheckIfPlayerOnPlatform`: finishing a step on a platform's current tile (same height) moves it, with the player, to its other end and flips its saved state. Start states from `sCanalaveGymPlatformsStartInPositionB` (`src/persisted_map_features_init.c`). The Redux ROM holds all three tables byte for byte (collision maps at 0x1C44D5, platform records at 0x1C4008, start table at 0xF44CC).
- **Objects (Redux)**: object y is a 16.16 height. Byron (16,3) top floor. Clown (15,25) ground. Trainers: Ricky 314 (9,17) ground, looks west 3; Gary 257 (17,16) ground, south 2 (Platinum had this Worker at (22,16)); Cesar 279 (27,25) ground, south 2; Breanna 283 (27,5) first floor, east 3; Jackson 256 (25,3) first floor, south 2 (Platinum: (14,3)); Torchic 367 (8,3) second floor, south 1; David 232 (24,3) second floor, south 1. Door (16,27).
- **Route (search over position, floor and the 24 platform states, `scratchpad/agent9/canal.cjs`)**: 188 steps from the door to the tile below Byron, 13 rides: lift 4 up at (24,13); lift 8 down at (29,22); lift 5 up at (21,22); platform 10 west (18→11,22); lift 9 up at (5,26); platform 16 north (2,22→19); platform 12 east (10→14,4); platform 13 east (19→22,4); platform 17 south (26,16→22); platform 18 north (29,22→16); lift 11 down at (29,9); lift 6 down at (25,9); red lift 0 up at (16,9). Every trainer's sight line lies on that path, in the order Ricky, Gary, Cesar, Torchic, David, Breanna, Jackson.
