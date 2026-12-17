# Phase notes — s19-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`. The `rx.cjs` grid, team and mon commands, plus the Renegade `items.cjs` item-ball decoder run on the Redux ROM.

## Evidence used

- **Celestic Town objects**: clown at (462,522) announces fight 19; clown at (458,516) points at hidden grass on the east stairs; five clowns block the west exit until fight 24 (Mars).
- **Hidden grass**: x 469–472 z 523 plus x 472 z 524–526, encounter table for `catch-46`. Ultra Ball at (469,533) down the south stairs.
- **Pokémon Center**: Rowan refills Natural Gift, Shadow Claw, Thunderbolt, Ice Beam and Flamethrower.
- **North-west house glasses man** (script file 1092): the three time-of-day branches of the Platinum script now give TM42 Tectonic Shift, TM48 Power Gem and TM61 Earthquake, each with its own flag. Branch order follows the decomp (4:00–9:59, 10:00–19:59, night). His dialogue text still names other moves; the script data wins.
- **Trades and gifts**: Sudowoodo-for-Butterfree in the north-east house; Pokétch app in the south-west house.
- **Teams**: grunt 416; Cyrus 913, 657, 688, 689. Type claims checked with `rx weak`.

## Decisions

- Removed the `verify` on `s19-redux-supplies`: the glasses man's gifts are decoded.
- `catch-46` now also affects the s21–s23 team checks, which link Fearow, Infernopod, Lucario and Mismagius.

## Gaps

- The hour boundaries for the glasses man are the decomp's; the Redux branch comparisons were read only as far as their order.
- TM42, TM48 and TM61 are mapped in `coverage.json` to later steps (s27, s30, s20). An earlier source is here; the remap is a shared-file change left to the coordinator.
