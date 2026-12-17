# Phase notes — s01-redux

Research pass 2026-12-14 to 2026-12-16, for the hand rewrite of the generated phase. Evidence is the local diagnostic ROM (Rev 1 base, see state.md), read with the Renegade pack's `narc.cjs` and `msg.cjs` plus three scratch scripts (object and warp dump, terrain grid, script-to-message match). Nothing decoded is committed.

## Evidence used

- **Objects and warps** (`zone_event.narc`): positions of every trainer, clown, item ball and door on Twinleaf, Route 201, Verity Lakefront, Sandgem, Route 219, Route 202, Jubilife and Route 203. Trainer IDs come from the object script (2999 + ID) and match `data/teams.json`.
- **Terrain** (`land_data.narc`, behaviour bytes 2 and 3): Twinleaf has one encounter tile at (102,868); Sandgem a column of eight at x 180, z 834–841; Route 219 five at (174–178, 866); Jubilife twelve at x 137–138, z 746–751, left of the Pokétch Company.
- **Dialogue** (`pl_msg.narc`): which NPC gives what. Route 201 clown at (140,842) gives Rare Candies, Max Repels and Escape Ropes; the one at (142,855) gives Exp. Shares. Sandgem: the professor at (182,841) gives the Portable PC. Jubilife: Oak's Egg in the Trainers' School, Berries in the Condominiums, clowns block the north exit until one badge.
- **Teams**: `data/teams.json` (247, 248, 249, 872 and the route trainers). Type results use the chart in `game.json`.
- **Lake swap**: the Verity Lakefront script in Redux still opens with the same flag test as Platinum (flag 0x13E, set when the commander at Lake Valor is beaten), which moves the entrance from `LAKE_VERITY_LOW_WATER` (encounter table 134, "Verity Cliff") to `LAKE_VERITY` (table 135).
- **Who sets 0x13E** (decomp name `FLAG_DEFEATED_COMMANDER_SATURN_VALOR_CAVERN`; script bytes decoded with the decomp's opcode table, 2026-12-16): a scan of every file in `scr_seq.narc` finds one `SetFlag 0x13E`, in the Valor Cavern script, right after the win check on the commander battle (trainers 696, 408, 697 or 655, picked at random: fight 23). Nothing else sets it. The Verity Lakefront load scripts test it to choose which pair of lake warps is live, as in Platinum.
- **Sandgem Mart** (2026-12-16): the clerk's script calls the common Mart, unchanged from Platinum. The common Mart table in Redux's arm9 lists Poké Ball, Potion, Antidote, Parlyz Heal, Max Elixir, Escape Rope, Max Repel and Rare Candy at tier 1, and the badge-count code before it is byte-identical to Platinum's, which offers tier 1 with no badges. Item data prices the Poké Ball at $500.

## Decisions

- Catch steps are `recommended` with `grants` and `ifSkipped`, matching Renegade. The other 38 stages still use `required`; owner to decide.
- The combined "supplies" step was split by place. New steps: `s01-redux-lake`, `-helpers`, `-sandgem-stops`, `-route-219`, `-parcel`, `-route-202`, `-jubilife`, `-jubilife-gifts`, `-route-203`. All old IDs are kept. `coverage.json`, `data/moves.json` and the machine index now point TM73, TM27, TM71, TM04, TM08, TM37, TM06 and Eggs 2–3 at the new steps.
- `s01-redux-catch-02` is `missable` (see the lake swap above). Stage 23's boss step should carry a matching warning when that stage is rewritten.
- Squirtle is the suggested starter: Rock Throw at 10 covers four of the ten Pokémon in fight 1, and Water covers Roark.

## Gaps

- Story beats that the scripts were not traced for follow Platinum: the rival's house visit, the Parcel from home, the Vs. Recorder, the Pokétch campaign.
- Which of the two Twinleaf corner clowns remains after the starter is flag-dependent and unread; the step describes the tile, not the approach side.
- The time of day for the Combee and Rookidee swap on Route 202 is not recorded in the pack.
- The creator's sheet lists a Big Pearl in Jubilife; its source was not found, so no step mentions it.
- The Jubilife South House TM dialogue names Hydro Cannon, which the machine index places on Route 223. Treated as leftover text.
