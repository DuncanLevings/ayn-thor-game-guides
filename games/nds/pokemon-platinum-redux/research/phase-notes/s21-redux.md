# Phase notes — s21-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`, with the item-ball decoder, object and script dumps, and BFS over the collision grid.

## Evidence used

- **Iron Island exterior**: dock sailor at (99,502); Riley at (117,490), flag 532, gives HM04 in front of the 1F door (117,489). The house at (111,499) is empty.
- **1F**: one small room, encounter table 119 (`catch-52`, all level 54, slot rates from `pl_enc_data`). Doors at (4,3) and (8,3).
- **B1F left**: Ultra Ball (5,6), Big Pearl (7,8). **B1F right**: Picnicker Summer (team 457) at (17,16); Repeat Ball (21,15), Great Ball (2,17), Poké Ball (7,21); lift at (10–12, 22–24) to two doors.
- **B2F right**: Worker Noel (503) at (5,13), Worker Braden (504) at (2,16); Dusk Ball (16,2), TM85 Freeze Strike (7,17).
- **B2F left**: Kendal (445), Tyler (372), Brendon (505), Quentin (506), Jonah (388), Brenda (392); Dusk Ball (9,3), Big Pearl (5,16), Quick Ball (1,23), Ultra Balls (17,19) and (38,15), Poké Ball (21,38); lift (18–20, 43–45) and door (14,48). The Strength boulders at (27,2–4), (34,13) and (26,29) are off the route.
- **B3F**: Fantina at (10,13). Boulders at (9,13) and (8,13) share flag 2290; her post-battle script sets 2290 and removes both, opening the lift.
- **Removed content**: Redux has no Riley object, no Galactic grunts and no double battle on B2F, and no Riley Egg.
- **Teams**: Fantina 168, 632, 666, 667. Bug, Fighting, Psychic and Water claims checked with `rx weak`. None of her twelve has a Bug move.
- **Candidate moves**: learnsets from `rx mon` (Pinsir, Ursaluna, Starmie, Exeggutor, Kingler, Sharpedo, Hariyama, Machamp, Excadrill).

- **Canalave bridge Surf (2026-12-16)**: the sailor (gfx 56, script 20) stands at (45,750) on a bridge of behaviour 0x71 (BRIDGE) at x 44–45, rows 749–751, with sea (0x15) at rows 748 and 752. No 0x70 bridge-start tile touches it. In the decomp, `PlayerAvatar_CanUseSurf` (`src/player_avatar.c`) refuses Surf from a bridge only when the player is on an elevated bridge, and `MapObject_DetermineElevatedBridgeStatus` (`src/map_object_move.c`) sets that only on a 0x70 tile, so Surf starts normally from (44,751) or (45,751) facing south. The channel runs south (x 44–45) to the pool at x 44–49, rows 761–763; land at (46–47,764), then the path along rows 766–767 west to x 36–37 and north to the clown at (34,762).

## Decisions

- Fantina is fought on Iron Island, not in a Gym. New IDs `s21-redux-upper-rooms` and `s21-redux-deep-mine` cover the trainers and items.
- `s21-redux-move-1` now also carries TM92 from the Canalave dock.
- HM04 is given by Riley at the cave mouth, so it moves to `s21-redux-move-1`.

## Gaps

- Directions inside B2F left were read off the collision grid, not traced tile by tile.
- Surfing off the sailor's bridge is settled from the decomp's bridge rules; `verify` removed.
