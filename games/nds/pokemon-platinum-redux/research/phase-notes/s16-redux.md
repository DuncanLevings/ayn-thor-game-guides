# Phase notes — s16-redux

Research pass 2026-12-16. Same evidence and method as `s14-redux.md`.

## Evidence used

- **Great Marsh gate**: receptionist on the ground floor charges $500 for 30 Safari Balls; a clown there says no Pokémon live in the grass. Six areas (matrix 240): Area 1 Great Ball and Poké Ball, Area 2 Poké Ball and Palmer, Area 3 Great Ball, Area 4 Repeat Ball, Poké Ball and the clown with TM51 Knock Off and TM52 Brick Break, Area 5 Great Ball, Area 6 Ultra Ball and a Shard giver. Palmer's line asks whether you want to battle a Pokémon; the handbook pool 10 is Great Marsh area 2, level 40.
- **Pastoria Gym**: trainers 497, 498, 339, 483. Switch colours as in the generated text (yellow drains, green middle, blue fills).
- **Palmer's battle** (decoded 2026-12-16 with the decomp opcode table): Great Marsh 2 object at (79,34), script 3: yes/no, then one of twenty `StartLegendaryBattle` calls at level 40 (0x28), picked at random. In the decomp that command builds a `BATTLE_TYPE_WILD_MON` battle (`Encounter_NewVsSpeciesAtLevel`), not the Safari type, so it is a normal wild battle with your own party and Bag. Redux's script command table entry and the surrounding arm9 code are unchanged from Platinum; the encounter function itself was taken from the decomp, not re-read in the Redux binary. No flag is set, so Palmer can be battled again.
- **Gym doors and Wake** (smaller check from the stages 4–41 list): Pastoria's Wake object on the Gym door (flag 507) is hidden from a new game and only shown in the after-Gym scene, as in Platinum. Before the Gym, the rival battle fires on the tile in front of the door (coordinate trigger, var 0x407C = 1, set by the Veilstone warehouse script). Veilstone's Wake (flag 401) is likewise hidden from a new game and appears only during the first-approach scene at the Veilstone Gym door, then leaves. Neither waits for the Valor Lakefront scene.
- **Wake**: teams 316, 635, 668, 669, each with a different lead. TM55 Scald and the Fen Badge after the win.

## Decisions

- `s16-redux-supplies` is now the Great Marsh step (TM51, TM52 unchanged). New step `s16-redux-palmer`. `s16-redux-move-1` is the Gym puzzle and trainers.

## Gaps

- Exact switch positions in the Gym were not mapped.
