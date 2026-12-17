# Phase notes — s14-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`, plus private scratch decoders for item-ball scripts, encounter tables with the Redux slot layout, map headers and the tile-behaviour grid. Nothing decoded is committed.

## Evidence used

- **Veilstone warehouses**: tag battle with partner teams 621/624 against grunts 848 and 849. Warehouse item balls decode to HM02 Fly (beside Looker) and an Ultra Ball. The HQ door stays locked.
- **Route 214**: nine trainers (120, 113, 121, 273, 491, 119, 382, 114, 272) and item balls Star Piece (725,678), Great Ball (711,687), Max Revive (724,701) and TM25 (722,727), all on foot. Ultra Ball (731,648) is across water. No clowns, no Looker, no Rowan.
- **Ruin Maniac Cave**: the Redux entrance script still picks the map by Unown forms seen (<10 short). Redux has no wild Unown in any table, so the short cave is always used. Its clown gives TM68, TM74 and TM75; its item ball is a Dusk Ball; table 114 covers the floor. The long cave has no encounter table.
- **Valor Lakefront**: grass (table 138) at the top; Ultra Ball (717,748) in it. Lake door held by two cameramen (flag 430). Looker's house (door 715,781) offers Expert Belt, Life Orb, Shell Bell and Big Root. Clown with TM44 (712,781) and TM36 (720,795) are in Rock Climb pockets. Volkner stands at (713,788) beside three Strength boulders (713,789–791, flag 2288); his win script sets flag 2288, removes the three boulders and raises the cap variable. The restaurant (door 706,790) and the road south are west of the boulders.
- **Teams**: Volkner 164, 642, 670, 671; route trainers from `data/teams.json`. Type results from `rx weak`.

## Decisions

- New steps `s14-redux-maniac-cave` and `s14-redux-lakefront`. `s14-redux-supplies` is now the Route 214 trainer-and-item step. TM68, TM74 and TM75 move to the cave step; TM14 moves to `s15-redux-move-1` because the restaurant is behind Volkner's boulders.
- Cave group comes before the Route 214 group: the cave door is at the north end.
- Catch steps changed from `required` to `recommended`, matching stages 1–3.

## Gaps

- Volkner's send-out order after the lead was not checked.
- Which species can learn TM25, TM68, TM74 and TM75 is left to the in-game list.
