# Phase notes — s12-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`.

## Evidence used

- **Route 215** (table 164, level 35): the header weather byte is 2 (rain). Trainers 304, 128, 127, 129, 393, 394. Items: Poké Ball (600,591), TM31 (620,580), Great Ball (626,599), Star Piece (637,596), TM40 (661,587), Ultra Ball (660,576). The clown at (611,598) gives TM10.
- **Flint**: object at (648,596) (gfx FLINT) with boulders at (648,597–599) behind flag 2287. He asks "Are you ready to fight Flint?" Two other boulders at (647,590) and (647,593) stay. The gap between them at z 591–592 leads to the north-east field, so TM40 and the Ultra Ball can be reached before Flint. Two Berry soil objects at (660–661,593) cut that field off from the gate road.
- **Route 215 gate**: the man gives one of each Eevee stone, as often as asked (message bank 161).
- **Teams**: 159, 645, 888, 889. Torkoal → Bellossom (159), Torkoal → Combusken (888), Tropius → Combusken (645), Tropius → Quilava (889).

## Decisions

- Kept IDs: `s12-redux-move-1`, `-supplies`, `-catch-35`, `-team`, `-battle`. New: `s12-redux-gate` (Eevee stones).
- Remaps: tm10, tm31, tm40 stay on `s12-redux-supplies`.
- Every Flint lead has Drought, so the team step treats sun as the default and asks for a rain setter (Lombre's Drizzle).

## Gaps

- In-battle rain from the overworld weather is assumed from Gen 4 behaviour; the Redux battle setup was not read. All four leads replace it with sun on their first turn anyway.
- The ',' tiles on the grid are read as bridges (behaviours 0x70/0x71).
