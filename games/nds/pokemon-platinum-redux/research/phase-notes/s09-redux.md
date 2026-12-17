# Phase notes — s09-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`. The phase was rewritten by an earlier pass; this pass checked it against the decoded data and made two small fixes.

## Evidence used

- **Mt. Coronet (Route 207 side)**: TM66 clown in the south-west corner, Great Ball beside him at (9,26); the Dusk Ball and the second clown sit across water.
- **Route 208**: TM62 ball (416,714), Big Pearl (399,720), TM50 above the waterfall. Trainer teams 039, 041, 042, 044, 045, 554 and 594.
- **Hearthome City**: Pokémon Center door (465,697); the house directly east (door 470,697) holds Palmer, pool 7. The clown at (463,701), south-west of the Center door, hints at the hidden grass north of the Center. Gym door (499,697). The Fan Club Rowan's text ends with "meet me on Route 210".
- **Teams**: 318, 631, 676, 677 and the Gym trainers from `data/teams.json`.

## Decisions

- Kept every ID from the earlier pass: new `s09-redux-coronet`, `-route-208`, `-berry-house`; old `-supplies`, `-catch-27/28/29`, `-team`, `-move-1`, `-battle`, `-reward`.
- `s09-redux-reward` now says Heavy Storm is in the Solaceon Ruins, the next town, not "two towns from here".
- `s09-redux-catch-29` now names the hint clown. Its `affects` adds `s10-redux-team`, which links to Cubone, Phantump and Pidgeotto.
- Remaps: tm62 → `s09-redux-route-208`, tm66 → `s09-redux-coronet`. fossil-armor stays on `s09-redux-supplies`.

## Gaps

- Handbook pool 7 says "Hearthome northwest house". That is the house east of the Pokémon Center, which is in the north-west of the city. The wording is consistent, but a player may look for a house in the far north-west.
