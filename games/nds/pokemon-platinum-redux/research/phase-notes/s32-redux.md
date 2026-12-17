# Phase notes — s32-redux

Research pass 2026-12-16. Same tools as `s29-redux.md`.

## Evidence used

- **Sendoff Spring** (table 59): Cynthia at (31,17) beside the Turnback Cave door (31,16); Rock Climb column x=33 to the rim; Rock Climb x=32 from the south shore to the south field; Spring Path exit (12–13,56).
- **Sandgem lab** (script 1064): Rowan's line about the lake Pokémon returning; the same script sets flag 637, which hides the Valor Lakefront guard (724,788) who closed Route 222.
- **Lake caves** (decoded 2026-12-16 with the decomp opcode table): door (32,32) at each lake, island at rows 33–34. Each cave map is 32×32 with its door at (14,29). The "gift" text in banks 293/296/299 belongs to Platinum's guardian scripts, which Redux left in place but whose objects it moved off the map: Verity object 0 at (90,57) (script 1, the map's first-arrival entry; the Platinum flee-and-roam scene in entry 2 is run by no object and has no give command), Acuity object 0 at (58,49) (script 3: a level 70 battle with slot 452 Drapion), Valor object 0 at (52,45) (script 3: a level 70 battle with slot 181 Ampharos). None of the three cave scripts contains a give-Pokémon command, and their init scripts are Platinum's. The reachable object is the pool battler at the back: Verity (14,14) script 3, Acuity (14,10) script 4, Valor (16,14) script 5. Each asks yes/no, then starts one of twenty level 80 battles at random; no flag is set, so it can be repeated. Its hide flags (479–481) are cleared by Rowan's lab script (file 1064) and again by the Hall of Fame.
- **Portal arrival** (decoded): the Giratina room portal script warps to Sendoff Spring (32,17) facing south. Cynthia stands at (31,17), the Turnback Cave door is (31,16).
- **Lake Verity**: east-bank grass on foot. **Lake Acuity**: entrance (11–15,50), north-east grass by Surf. **Lake Valor**: entrance (51–52,7–11), south-east grass and Star Piece (53,46) by Surf.
- **Route 222** (table 170): trainers 335, 492, 333, 361, 172, 175, 337, 359, 173, 180, 174. Items Ultra Ball (785,781), Ultra Ball (798,782), TM59 (783,774), Repeat Ball (816,783), Quick Ball (809,790), TM53 (819,789, Surf). Gardenia (820,785), script 9, names fight 32 at 83; boulders (820,786–787) flag 2293, set by her script (file 481, offset 858).
- **Teams**: Gardenia 103, 630, 898, 899.

## Decisions

- `s32-redux-lake-return` is now the Rowan visit (required). New steps `s32-redux-verity-cave`, `s32-redux-acuity-cave`, `s32-redux-valor-cave` (pool battle; no gift, settled from the scripts).
- Order: Spring, Rowan, Verity, Acuity, Valor, Route 222.
- Team check leads with Ice and Poison (rain does not touch them); Xurkitree's Volt Absorb flagged.

## Gaps

- The Route 222 houses (Pikachu fan, Remoraid contest) were not routed.
