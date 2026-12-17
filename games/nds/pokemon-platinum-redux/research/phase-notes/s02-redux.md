# Phase notes — s02-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`.

## Evidence used

- **Oreburgh Gate 1F objects**: six Rock Smash boulders remain, none in the north passage (Platinum has two at (12,10) and (11,11)). The stairs at (20,5) and Veteran Gio at (17,4) are reachable on foot. The creator's walkthrough sheet lists the Tunnel before Oreburgh City, which agrees.
- **Oreburgh Tunnel (Gate B1F)**: no boulder objects. TM32 at (33,18), Star Piece at (41,11) and the clown at (58,17) are reachable on foot from the stairs at (48,4); the item balls at (8,9) and (7,21) are across water.
- **Oreburgh City**: hidden grass at x 291–295, z 773–776, reached by the west strip from the mine yard. Net Ball (296,777), Nest Ball (291,780). Script match: the object at (303,773) gives Oak's Egg; Looker outdoors at (312,793) offers Plates; Looker in the East House 2F offers Sitrus, Lum, Chesto, Quick Claw and Silk Scarf; Rowan in the Northwest House 2F refills TM27, TM71 and TM73; the entrance greeter gives the damage-halving Berries.
- **Route 207**: Ace Trainer Meagan at (303,726), TM46 ball at (291,711).
- **Mine B2F**: Roark (18,28), Workers at (29,22) and (22,29), Star Piece (14,28), TM20 clown (2,25). Encounter table 6 is on B2F only.
- **Gym**: two Youngsters and a clown by the door.
- **Teams**: 246, 627, 682, 683 and the route and Gym trainers from `data/teams.json`.

## Decisions

- Oreburgh Tunnel moved before Roark. `s02-redux-catch-09` keeps its ID.
- New steps: `s02-redux-gate`, `-tunnel`, `-route-207`, `-mine`. HM06, TM46, TM20, TM67, TM88 and TM32 are remapped.
- The plan states that Ground is neutral against Rock, from the Redux chart.

## Gaps

- Walking directions inside the Tunnel and Mine were read off the collision grid, not traced tile by tile.
- The two Anorith-led teams differ only from the second Pokémon on; send-out order was not checked.
- "Rock types gain Sp. Def in a sandstorm" is carried over from Platinum; the Redux weather code was not read.
- What lies behind the remaining Gate boulders was not checked.

## Gate stairs before the Coal Badge (2026-12-16)

- Re-checked for the hardware list: Gate 1F is one flat height; the passage from the corridor (x 11–12, rows 7–19) to the north room and the stairs warp (20,5) is open floor with no object on it (Redux keeps rocks only at (19,6), (14,4), (22,24), (11,25), (13,26), (15,26)). The map's only coordinate trigger is the HM06 Hiker's at (7,22) by the west door, and neither the Gate 1F nor the B1F events have any other trigger or a flag-gated blocker. Veteran Gio (17,4) faces south with sight 4, so he stops you on the way. The stairs are open before the Coal Badge.
