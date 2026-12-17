# Phase notes — s41-redux

Research pass 2026-12-16. Same method as `s38-redux.md`.

## Evidence used

- **Maps**: `POKEMON_LEAGUE_CHAMPION_ROOM` (the Champion at the centre of a larger room, no guard objects), `POKEMON_LEAGUE_HALLWAY_TO_HALL_OF_FAME` and `POKEMON_LEAGUE_HALL_OF_FAME`. Banks 189 to 191: the Champion leads the player to a lift, Rowan joins in the hallway, and the machine records the team.
- **Teams**: 870, 790, 874, 875. Each has a different lead.
- **Types**: Poison → Dragon is 2× on the Redux chart, which makes Poison super effective on seven of the nine Dragons. Dragon → Ice is ½. Lapras is Dragon/Ice, Dragonite is Dragon/Normal (4× weak to Dragon), Palkia is Psychic/Dragon.
- **After the credits**: `phases/p01-creator.md` and `research/endgame.md`.

## Decisions

- New steps `s41-redux-team` and `s41-redux-hall`. The Hall of Fame is its own step because it has its own checklist meaning; `star-hall-of-fame` should point at it.
- The Champion's name is in `:spoiler[]` in the step text and absent from step titles. Palkia is in `:spoiler[]` because it is a post-game catch. What follows the credits is in `:spoiler[]`.
- Sheer Cold is called out because the Redux version is a 90-power attack, not a one-hit knockout.

## Gaps

- Jirachi's Wisdom and Bisharp's Precision are Redux abilities with no description in the local data; not mentioned.
- Bisharp's "SharpenOLD" has no effect text and is left out.
- Whether the fight starts on talking or on walking up was not decoded; the step says to walk up and talk, which covers both.
