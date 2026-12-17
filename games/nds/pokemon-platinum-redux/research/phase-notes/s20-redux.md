# Phase notes — s20-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`, with the item-ball decoder and BFS over the `rx grid` collision map for every Surf-only item.

## Evidence used

- **Item balls decoded** for Floaroma Meadow, the Ironworks (eight balls), Valley Windworks (Timer Ball, TM61), Routes 209 (TM84), 212 (TM87 at (475,852), TM23 at (461,766)), 213 (Big Pearl), 214 (Ultra Ball at (731,648)), 218, 220 and 221, and Pastoria (Quick Ball).
- **Oreburgh Gate B1F**: TM19 at (8,9) at the north end of the west bank, Net Ball at (7,21) in its south-west corner. From the stairs (48,4) the lake at rows 20–26 is reached on foot; the west bank is x 6–13, z 9–21.
- **Route 204 South (Jubilife Lakes)**: TM54 clown at (189,716) on an isolated ledge east of the upper pond (x 177–185, z 712–720). The launch strip is x 175–176, z 718–720, beside the signpost at (174,721). Quick Ball at (162,732) across the lower pond from the south-west corner of the west grass.
- **Ravaged Path**: Ultra Ball at (17,11), reached from the lake's west shore round the north loop. TM63 clown at (28,5) through the north-east chain of pools and channels.
- **Mt. Coronet 1F South**: Dusk Ball (17,9), TM64 clown (28,28). The west approach needs no Rock Smash.
- **Canalave City grid**: walls line the whole east bank of the canal (x 50). The only bank tiles touching water are the small bridge at x 44–45, z 749–751, where the Iron Island sailor stands at (45,750). The TM92 clown at (34,762) is on a south-west dock reached by water down x 44–45, then landing at (46,764).
- **Teams**: rival 476, 478, 477, 923; route trainers from `data/teams.json`. Type claims checked with `rx weak`.

## Decisions

- `s20-redux-return-surf` kept for Oreburgh Tunnel only. The other Surf-only items moved to `surf-windworks`, `surf-lakes`, `surf-coronet`, `surf-east`, `surf-pastoria` and `surf-marsh`.
- TM92 moved out of `s20-redux-supplies` into `s21-redux-move-1`: the dock can only be reached from the west side, which opens after the rival fight.
- Catch steps 47–50 and `surf-windworks` now list the s21–s23 team checks that link them.

## Gaps

- The Canalave supply steps keep their existing `verify` notes where present. The Ironworks step no longer has one (see below).
- Whether Surf can be started from the bridge tiles by the sailor was not tested (flagged on `s21-redux-move-1`).

## Fuego Ironworks arrow route (2026-12-16)

- **Rules (decomp)**: `ov5_021E1154` / `ov5_021E120C` in `src/overlay005/ov5_021E1154.c`. Stepping onto behaviour 0x40/0x41/0x42/0x43 (east/west/north/south) starts a task that moves the player one tile at a time; an arrow tile sets the direction, a plain tile keeps it (the spin turns four times and lands on the same heading), and the ride stops only when the next tile collides.
- **Map**: FUEGO_IRONWORKS_BUILDING (matrix 8, 64 × 32 grid, behaviours from `bd.cjs`). Items by script (visible-item table in scr_seq 404): Ultra Ball (21,21) s7142, Big Pearl (11,7) s7267, Poké Ball (46,20) s7235, Star Piece (51,6) s7271, Quick Ball (40,18) s7299, Great Ball (27,16) s7049, Poké Ball (44,6) s7002, Dusk Ball (11,18) s7140. Workers: Dillan 844 at (9,11) looking south, sight 2; Brioche 845 at (26,6) looking north and south, sight 4; Conrad 846 at (35,25) looking east, sight 3. The pool-11 man at (25,19). Door (26,26).
- **Tour (search, `scratchpad/agent9/spin2.cjs`)**: every object is reachable. Order used in the step: Dusk Ball, Dillan, Big Pearl, Brioche, Great Ball, Quick Ball, Poké Ball (44,6), Star Piece, Poké Ball (46,20), Conrad, the man, Ultra Ball, door. Each leg is the shortest path from the previous stop; the step text is the leg's moves, with each arrow written as the press that steps onto it. The Big Pearl corner exits only through the arrow at (11,3), which loops back to the tile north of Dillan.
- The earlier text placed Conrad "just east of the door"; he is nine tiles east, in the south-east bay, reached only by the arrow ride along row 24.
