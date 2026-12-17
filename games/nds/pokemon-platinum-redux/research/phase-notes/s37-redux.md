# Phase notes — s37-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`.

## Evidence used

- **Lobby**: cap 100 set by the lobby script after the rival win; the guard's dialogue says a player who can't beat all four in a row starts again from the first.
- **Room one** (`POKEMON_LEAGUE_AARON_ROOM`): Aaron at the centre, entrance and exit doors with guard objects on flags 642 and 646. The fight starts after his speech, no Yes prompt.
- **Aaron**: teams 866, 791, 882, 883. Leads repeat in pairs (Armaldo A and D, Parasect B and C); each pair is split by Dewgong or Scizor against Golem or Genesect. Every move card read with `rx.cjs move`, every type claim with `rx.cjs weak`.
- **League loss and the Portable PC** (decoded 2026-12-16 with the decomp opcode table and the arm9 diff against Platinum):
  - *Loss*: each room script sets its defeated flag (0xB0 to 0xB3) only on a win. The lobby's on-transition script (`POKEMON_LEAGUE_NORTH_POKECENTER_1F`, entry 5) clears all four flags and resets the room doors, unchanged from Platinum. A loss blacks out to the last Pokémon Center entered, which is the lobby (decomp `field_map_change.c` sets the blackout warp on entering a Center; the League north Center is in the spawn table), so the League restarts at Aaron.
  - *Portable PC*: item 443, which was the Vs. Seeker (text banks 391/392 rename it). It keeps the Vs. Seeker field-use slot (15). Redux changed that slot's script id from 8950 to 2058 (arm9 0x2068D54/0x2068D64) and set its can-use check pointer to null (arm9 0x20EF858; in Platinum it allowed the Vs. Seeker on the main overworld only). With a null check the Bag skips the test (decomp `bag/main.c`, `ItemActionFunc_Use`). Common script 2058 is the PC menu (POKé VIAL, Boxes, Move Reminder, Move Deleter, Hall of Fame after the credits) with no map test; POKé VIAL runs `HealParty`, which in the decomp restores HP, status and all PP. So it opens anywhere the Bag does, League rooms included.
- **Missables**: the only `missable` steps in the pack are in s01 and s25; no flag found that locks content at the League or the Hall of Fame. Stage s41 ends at the Hall of Fame and the post-game continues at `p01-creator-return`.

## Decisions

- `s37-redux-move-1` is the full League setup (evolve before level 100, final six for all five rooms, Move Reminder, held items and spare Berries, Rowan's refills, 100% note). Stages 38 to 41 link to it as the level 100 setup.
- New step `s37-redux-team` for Aaron; `s37-redux-battle` keeps the fight and its coverage entry, and the loss restart line stays here as stages 39 to 41 expect.
- Water Absorb on Dewgong and Palossand keeps them out of the Water job.

## Gaps

- Send-out order within a team was not checked, so teams are told apart by any later Pokémon.
