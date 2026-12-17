# Phase notes — s08-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`.

## Evidence used

- **Route 206**: the road (bridge tiles) carries cyclists 25–32. Ground below reached from the south gate's bottom door; the cut tree at (311,690) leaves a walkable tile beside it. Item balls, decoded through the visible-item script table: (313,679) Great Ball, (314,631) Poké Ball, (302,652) Star Piece. The clown at (292,643) gives the Dome Fossil. Hiker Theo (451) at (309,609) by the Wayward Cave door (310,607); the hidden entrance is the warp at (299,611) under the road.
- **Blockers**: three NPCs at (301–303,697) south of the gate, the slope man at (306,720) on Route 207 and the missing man at Wayward Cave 1F (2,16) all carry flag 2282. The missing man's script sets 2282 after his thank-you line.
- **Wayward Cave 1F**: encounter rate 0 (no wild Pokémon); header weather is clear, so no Flash darkness. Clown (7,16) script gives TM43; NPC (71,13) script gives TM45 and TM77 (both item ids read from the script). Quick Ball (10,44). Trainer pairs 379/458, 496/450, 380/459. Palmer (gfx 169) at (57,54), reached only by the stairs at the end of B1F; Pool 5 is his list.
- **Reward Pokémon** (decoded 2026-12-16 with the decomp opcode table): the 1F script still holds three give-Pokémon calls (Kangaskhan, Tauros, Sandshrew, level 28) after a random branch and a full-party check, but nothing can reach them. They sit in Platinum's Mira partner code: entry 2 (talk, sets the partner and var 0x4091 to 1) is run by no object, since Redux removed object 4 and no object or bg event uses script 2; the exit trigger at (41,53) needs var 0x4091 = 1, which only entry 2 sets; the yes/no that leads to the gift block is referenced by no jump. Init scripts are unchanged from Platinum (on-transition only). The missing man (object 13, script 8) only thanks you, removes himself and sets flag 2282. No other script file gives species 115 or 128 or writes var 0x4091. So there is no reward Pokémon.
- **Wayward Cave B1F (label Hidden Cave)**: encounter table 112, rate 10; bike-bridge tiles. Item balls (22,9) Dusk Ball, (31,16) Poké Ball, (33,8) Max Revive. Entry stairs (16,40), exit stairs (43,38) to Palmer's room (from Platinum's warp table, unchanged positions).
- **Route 207**: (327,715) Star Piece, (323,730) TM70, (342,723) TM90; (291,711) TM46 is stage 2's; (335,725) Timer Ball is on a ledge reached from Mt. Coronet later. Trainers 37 (320,716), 36 (328,722), 38 (336,722). The tiles at x 320–321 are a bridge over the lower path, and (306,718–719) is a bike slope down to the Oreburgh side.
- **Bertha**: object at (336,714) in a row with three boulders. Her script names fight 8 at level 30, and on a win sets flag 2285 and removes the three boulders. Teams 162, 644, 890, 891.
- **Helix Fossil and Dowsing**: Route 207 coordinate trigger (script 2) at x 340, z 712–714, live while var 0x408C is 0, i.e. the column directly west of the Mount Coronet door (341,712). The script places Lucas or Dawn at x 331 on your row, walks them up, offers a two-choice list, gives item 101 (Helix Fossil), registers Pokétch app 6 (Dowsing Machine) and sets 0x408C to 1.

## Decisions

- New steps: `s08-redux-wayward`, `s08-redux-wayward-tms`, `s08-redux-hidden-cave`, `s08-redux-route-207`, `s08-redux-helix`.
- TM45 is in the main cave from the same NPC as TM77, not in the Hidden Cave as the creator's list has it.
- No Cut instruction: nothing in this stage needs it.
- Recommended retry point is Oreburgh, via the bike slope, because the Eterna Pokémon Center is a long ride away.

## Gaps

- Whether every cyclist sees the player was not checked.
- Send-out order within Bertha's teams was not checked; the two Hippopotas teams are told apart by Rock Slide vs Ice Fang and by any later Pokémon.
