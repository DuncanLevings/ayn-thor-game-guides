# Phase notes — s18-redux

Research pass 2026-12-16. Same evidence and method as `s14-redux.md`.

## Evidence used

- **Route 210 South**: Psyduck at (560–561, 585–587), Cynthia (flag 433) gives the Old Charm; Ninja Boys 488, 489, 490; item balls Dusk Ball (546,578), Star Piece (562,565), Great Ball (575,546). Header weather is clear.
- **Route 210 North**: header weather is clear (Platinum has fog), so no HM05. Table 157 has no time-of-day change. Lucian at (495,530) beside a Strength boulder (495,531); his win script sets flag 2289, removes the boulder and raises the cap variable. Items: Quick Ball (551,536), Ultra Ball (527,535) and TM69 (497,533) on foot; TM69 sits east of Lucian, under a raised bike rail. The TM78 clown (493,540) is reached by the bike rail from the walkway corner (behaviours 0x7a then 0x76). Trainers 066–072, 074, 075.
- **Teams**: Lucian 167, 646, 884, 885.

## Decisions

- New steps `s18-redux-route-210-south` and `s18-redux-rails`. TM78 moves to `s18-redux-rails`; TM69 stays on `s18-redux-supplies`.

## Gaps

- Settled 2026-12-16 (terrain heights and behaviours, `scratchpad/agent9/r210.cjs`): the east path (x 557–558, rows 519–529) is on a raised shelf (height 6 in eighths of a tile) that also holds Grandma Wilma's door (564,516) and leads down into the Dusk Ball pocket (560–565, 523–527; exit only by the ledge row 528). The shelf is walled off from the grass below (height 4) and from the west path. The only ways in are the two east-west Rock Climb walls on row 522 (x 540–548 and 553–556), entered from the top of the west slope at (539,522). A search from the south entrance finds neither the house nor the Dusk Ball without Rock Climb, even with a loose height rule; with Rock Climb both are reached. So TM18 and the Dusk Ball do need Rock Climb, as the step and the handbook say.
- Exact positions of the three Route 210 South items relative to the grass were not mapped.
