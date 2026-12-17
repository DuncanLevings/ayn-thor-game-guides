# Phase notes — s38-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md` (`rx.cjs` over the Redux test ROM and the pack databases).

## Evidence used

- **Maps**: `POKEMON_LEAGUE_BERTHA_ROOM` (Bertha at the centre, doors south and north, guard objects on both doors under flags 643 and 647) and `POKEMON_LEAGUE_ELEVATOR_TO_BERTHA_ROOM` (a plain lift room, no objects). Message bank 186 has three lines and no ready prompt.
- **Teams**: 867, 787, 880, 881 from `data/teams.json`, every move card read with `rx.cjs move`, every type claim with `rx.cjs weak`.
- **Candidates**: `data/pokemon.json` catch links and `rx.cjs mon` level-up lists. Every candidate is a wild catch in stages 19 to 36.
- **Portable PC and losses**: see `s37-redux.md` (decoded 2026-12-16). The Portable PC works in every room and POKé VIAL restores PP; a loss returns you to the lobby, whose load script clears all four room wins.
- **Between rooms**: `handbook/07-battles.md` → Between League rooms.

## Decisions

- New step `s38-redux-team`. `s38-redux-move-1` is now the heal and lift step; `s38-redux-battle` keeps the fight and its coverage entry.
- The plan covers all four teams by lead (Claydol twice, Donphan, Steelix) and then by job for the other nine species. The generated plan had three lines for four teams.
- Abilities taken from the team cards' listed ability. Only abilities that work as in Platinum are described (Sand Stream, Rock Head, Intimidate, Water Absorb, Rough Skin, Sand Veil, Magic Guard). Beautifly's Precision is a Redux ability with no description in the data and is not mentioned.
- Loss wording: back to the lobby counter, League restarts from room one (decoded, see s37 notes).

## Gaps

- Send-out order within a team was not checked, so the two Claydol teams are told apart by any later Pokémon, not by the second one.
