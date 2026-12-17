# Phase notes — s36-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`.

## Evidence used

- **Plaza**: the hidden grass strips (two tiles wide along each side wall of the League building, encounter table 4) open when the flag 2295 boulders are removed after the Professors.
- **Lobby** (`POKEMON_LEAGUE_NORTH_POKECENTER_1F`, message bank 184): healing counter top right, shop top left, Rowan's League TM refills, a clown saying the rival challenges you on the middle path (fight 36, level 98) and another listing the Elite Four type preferences. The rival object starts hidden (flag 541) and appears with a short challenge line; there is no Yes prompt. A guard checks badges before the door to the lift.
- **Rival**: teams 479, 480, 481, 924, all four leads different. Every move card read with `rx.cjs move`, every type claim with `rx.cjs weak`.
- **Candidates**: `rx.cjs mon` for every species named, checked against arrival level.

## Decisions

- Kept all five IDs. `s36-redux-move-1` is now finding the hidden grass; `s36-redux-bench` (formerly a single-species reserve suggestion) is now the lobby restock step, since the job lists in the team checks cover reserves.
- Metagross's Endure + Liechi Berry + Unburden combination is described from the move and ability cards; the plan answers it with priority moves the candidates have.

## Gaps

- The exact tile that triggers the rival was not decoded; the step follows the clown's directions (middle path).
- Shop stock in the lobby: settled, see the follow-up below.

## Follow-up: lobby shop stock

- Redux script file 186 (`POKEMON_LEAGUE_NORTH_POKECENTER_1F`) has the same two vendors as vanilla (`res/field/maps/pokemon_league_north_pokecenter_1f/scripts.s`): `PokeMartCommon` (opcode 0x147) and `PokeMartSpecialties` (0x148) with ID 18, `MART_SPECIALTIES_ID_POKEMON_LEAGUE`.
- Tables read from the Redux arm9 at the vanilla offsets of `include/data/mart_items.h` (scratch copy of the Renegade `marts.cjs` pointed at the Redux ROM, compared against the vanilla Rev 1 ROM). League specialties: unchanged, Heal, Net, Nest, Dusk, Quick, Timer, Repeat and Luxury Balls. Common table: changed in Redux to Poké, Great, Ultra Ball, Potion, Super, Hyper, Max Potion, Full Restore, Revive, Antidote, Parlyz Heal, Awakening, Burn Heal, Ice Heal, Full Heal, Max Elixir, Escape Rope, Max Repel, Rare Candy; all eight badges unlock every entry.
- Item data prices differ from vanilla (balls dearer, several free-from-helper items read as price 0). Prices were not put in the step because the 0 values were not checked in the shop screen.
- The step's old "buy spare Berries" was wrong (no Berries on sale); replaced.
