# Phase notes — s17-redux

Research pass 2026-12-16. Same evidence and method as `s14-redux.md`.

## Evidence used

- **Chase**: Platinum's Pastoria state variable drives the marsh explosion; Redux keeps the Route 213 grunt (flag 538), Looker on the beach (flag 488) and in the hotel, and the Valor Lakefront grunt (team 847). Its script sets flag 593, which hides the clowns at Pastoria's west exit.
- **Small Marsh** (Route 212 South, table 161): no time-of-day change. Bike-only log bridges (tile behaviours 0x76, 0x7a, 0x7c) join the east and west halves; walkable boardwalks (0x70–0x73) cross the pond. Items: Star Piece, Big Pearl, two Great Balls, Quick Ball, Ultra Ball (log pocket), Net Ball, TM03; TM87 is on a pond island (Surf). Trainers 094, 486, 327, 328, 092, 093, 381, 099, 332, 095, 096. House NPC teaches moves for Shards.
- **Route 212 North** (table 160): slots 2 and 3 change outside the morning. Flygon 15% in the morning and 5% otherwise; Jolteon 20% and 30%. The creator's encounter list says nothing differs by time. Items: Max Revive, Great Ball, Timer Ball, TM41 on foot; TM23 on a pond pocket (Surf). Clown near the Hearthome gate gives a fossil (Old Amber per the creator's sheet; item not decoded). Trainers 102, 082, 083, 084, 085, 088, 089.
- **Pokémon Mansion**: maids' rooms hold the TM83 clown, the TM89 item ball and a healing bed; the office holds an Ultra Ball.
- **Trophy Garden** (table 117): Drifblim's two 5% slots are the mansion's daily slots after the National Pokédex. Cynthia's script names fight 17 at 48 and gives the SecretPotion. Teams 342, 647, 886, 887.

## Decisions

- New steps `s17-redux-marsh-east`, `s17-redux-route-212`, `s17-redux-mansion`. `s17-redux-move-2` is the marsh crossing; `s17-redux-supplies` is the west half of the marsh (TM03). TM41 and the Old Amber move to `s17-redux-route-212`; TM83 and TM89 to `s17-redux-mansion`.
- `s17-redux-museum` is now `optional`.
- The Valor Lakefront Dusk Ball from the old supplies list was dropped: no visible item ball there decodes to one.

## Gaps

- The Old Amber clown's item ID was not decoded.
- The exact bike route across the Small Marsh is described in outline; tile-by-tile paths were not traced for every log.
