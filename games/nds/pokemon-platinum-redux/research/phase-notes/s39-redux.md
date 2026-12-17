# Phase notes — s39-redux

Research pass 2026-12-16. Same method as `s38-redux.md`.

## Evidence used

- **Map**: `POKEMON_LEAGUE_FLINT_ROOM`, same layout as room two (Flint at the centre, guard objects on both doors). Message bank 187 has two intro variants and no ready prompt.
- **Teams**: 868, 788, 878, 879. Four of the twelve species list Drought (Torkoal, Tropius, Bellossom, Magcargo).
- **Types**: `rx.cjs weak` for all twelve. Grass/Fire is weak only to Poison and Rock; Tropius (Grass/Dragon) is 4× weak to Ice and Poison.

## Decisions

- New step `s39-redux-team`. Jobs are Rock, Ground, Poison or Ice, an answer to Victreebel, and a Fire-resistant switch.
- Sun is described with Platinum's rules (Fire up, Water halved). The Redux move sheet confirms weather still exists (SolarBeam's text, the weather rocks); the multipliers themselves were not decoded.
- Weather answers are offered only as "if the Summary shows it" (Tyranitar's Sand Stream, Rayquaza's Air Lock), since a wild catch can have either listed ability.

## Gaps

- **Solar Rush** (Victreebel, Typhlosion, Sunflora, Groudon) is a Redux ability with no description in the local data. It is not mentioned in the step. If it raises Speed in sun, the plan's "hit them first" lines get harder; worth a note after the first attempt.
- Whether SolarBeam still needs a charge turn outside sun is not stated on the move card; the step only gives its power.
- Ho-Oh and Moltres each appear on two teams, so they do not identify the team.
