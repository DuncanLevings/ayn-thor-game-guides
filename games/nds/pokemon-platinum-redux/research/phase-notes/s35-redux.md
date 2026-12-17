# Phase notes — s35-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`, plus private scratch helpers: raw tile behaviour, BDHC terrain heights per tile, and a breadth-first pathfinder over `VICTORY_ROAD_1F`, `2F` and `B1F` that models walking, ledges, Surf, Waterfall, Rock Climb and warps (not the Bicycle).

## Evidence used

- **Victory Road**: all three floor grids, warps and objects. Every direction in the four route steps was checked against a pathfinder route between the warps (entrance to 2F stairs, 2F to the stairs down, 1F corridor to B1F, B1F to the 1F north hall, north hall to the exit). Side items were checked the same way.
- **Obstacles**: no Rock Smash rocks and no Strength boulders on any floor. The one boulder-sprite object sits beside open tiles at the top of the north bridge. Field moves needed: Rock Climb (1F), Surf and Waterfall (B1F).
- **Items**: decoded from `script7NNN` as in s34: 1F Dusk Ball, Ultra Ball, Max Revive (via B1F), Quick Ball, Timer Ball; 2F Ultra Ball (pocket reached from 1F), Repeat Ball, Nugget, Ultra Ball; B1F Ultra Ball, Dusk Ball.
- **Encounters**: only 1F has an encounter table; 2F and B1F have none.
- **Trainers**: teams 224–231, 233–237, 444, 566, 574, 575, 592.
- **League plaza**: Victory Road exit, second waterfall, Rowan and Oak by the door, boulders on flag 2295 at the door and both grass entrances, hidden grass (encounter table 4) on both sides of the building.
- **Professors**: Rowan 593 / 649, Oak 500 / 648. Double battle, at least two Pokémon needed (script check). Every move card and type claim read with `rx.cjs`.

## Decisions

- Kept all six IDs. `s35-redux-move-1` is the 1F stretch to the 2F stairs; `s35-redux-move-2` is the B1F loop. `s35-redux-supplies` is now the restock at the south Pokémon Center (Rowan's refills, field-move check); its old content (Victory Road items) is spread over the route steps, each item in the stretch where it is picked up.
- New IDs: `s35-redux-2f`, `s35-redux-corridor`, `s35-redux-exit`, `s35-redux-plaza`. The route is too long for one step and the floors are separate maps.
- The Professors are presented as two independent pairs: each Professor's lead shows his trio.
- Arceus's card says Normal with a Mind Plate; in battle it is Psychic (see below). The plan recommends Bug, Ghost or Dark.

## Gaps

- `s35-redux-2f` items solved with a bike-ramp model (below); `verify` removed. Not played.
- Arceus's type settled (below): Psychic in battle.

## Victory Road 2F bike ramps (2026-12-16)

- **Map**: land data identical to Platinum (blocks 413–416, all 1024 tiles per block equal). Redux removes Platinum's Strength boulders and Rock Smash rocks, which opens the east passage at (41,30–34). The floor is flat (one height). Behaviours: bike ramps west (0xD8) at (7,16), (44,16), (49,16), (53,16), (41,23), (45,23), (49,23), (53,23); ramp east (0xD7) at (10,10); ledges south (0x3B) at (3–5,7), (15–17,13), (34–36,25), (34–36,31); ledges east at (14,20–21). Earlier pathfinder treated these as walls, so the pockets looked cut off.
- **Engine** (`src/player_move.c`): a ramp is a wall on foot. On the Bicycle, third gear rides onto it at any speed and the ramp tile then jumps one tile (`PlayerAvatar_TileMove_BikeRampEast/West`, JUMP_NEAR_SLOW, 1 tile). Fourth gear (cycling gear 1) rides onto it only at speed 3 (`SetMovement_BikeFourthGearMoving`), and the jump is JUMP_FARTHER, 3 tiles (`unk_020655F4.c`: FX32 4 × 12 frames). Speed rises by 1 per step to 3, is kept when turning while moving and through a ramp jump (RetainSpeed), and is cleared by a bump or a stop. Ramps cannot change gear.
- **Items** (`scratchpad/agent9/vr2.cjs`, walking + ledges + both ramp modes): Repeat Ball (4,5) via ramp (7,16) in fourth gear from the row below the stairs, then ramp (10,10) in third gear to (11,10); out via ledge (4,7) and ramp (10,10) in fourth gear to (13,10), ledge (15–17,13). Nugget (43,12) via (57,16) west over ramps (53,16) and (49,16) to (46,16); out over ramp (44,16) to row 18. Ultra Ball (34,22) via (57,23) west over all four row-23 ramps to (38,23); out over ledges (34–36,25) and (34–36,31) to the bottom path. The east side is reached from the bottom path east of the passage to Clayton.
- The Redux map header for 2F has the Bicycle allowed bit set (header 958492 + 24 × index, flags word bit 12).

## Arceus's Mind Plate (2026-12-16)

- Decomp `src/pokemon.c` (`MON_DATA_TYPE_1/2`): an Arceus with Multitype takes its type from the held item's hold effect, whatever its form. Redux personal data for Arceus has Multitype in both ability slots, so the team's Arceus has it. The Mind Plate's hold effect (HOLD_EFFECT_ARCEUS_PSYCHIC, item data entry 285) and the other plates are unchanged from Platinum. So Arceus is Psychic in battle; the card shows the species' base Normal type.
