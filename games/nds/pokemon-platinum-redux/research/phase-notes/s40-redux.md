# Phase notes — s40-redux

Research pass 2026-12-16. Same method as `s38-redux.md`.

## Evidence used

- **Map**: `POKEMON_LEAGUE_LUCIAN_ROOM`, same layout as rooms two and three; its north door leads to the Champion's lift. Message bank 188, no ready prompt.
- **Teams**: 869, 789, 876, 877.
- **Types**: Psychic → Dark is ½ on the Redux chart, Ghost → Fighting is 2×, Bug → Ghost is 1×. Gallade and Deoxys are 4× weak to Ghost; Mew (Psychic/Ghost) is 4× weak to Dark. Bronzong is Steel/Poison with Levitate listed, so Ground is not offered against it.

## Decisions

- New step `s40-redux-team`. Ghost attackers are chosen for not being weak to Psychic (Ghost/Dark types first); Gengar is listed with the warning that Psychic is 4× effective on it.
- A first-strike move is its own job because of two Focus Sash holders (Espeon, Alakazam) and the Endure, Salac and Petaya sets.
- Drapion's move listed as "SharpenOLD" has no effect text in the move sheet and is left out of the threats.

## Gaps

- Trace (Espeon, Mew) copies the player's ability; not mentioned because the outcome depends on the player's lead.
- Judgement is described as Normal: neither Mewtwo set holds a Plate.
