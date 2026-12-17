# Phase notes — p06-records

Follow-up pass 2026-12-16 on `p06-records-card` only.

## Evidence used

- Decomp `src/trainer_case.c` `TrainerCase_CalculateTrainerCardLevel`: one star each for the game-completed flag (set at the Hall of Fame, `src/clear_game.c`), `Pokedex_NationalDexCompleted`, a 100-win Battle Tower streak in any mode, the contest-master flag of any category, and the Underground Platinum base flag. The card colour follows the star count.
- `src/contest.c`: the contest-master flag is set only in a non-link official contest at Master Rank when the player places first; practice modes return early.
- `src/pokedex.c`: the National Pokédex counts caught species, excluding Mew, Lugia, Ho-Oh, Celebi, Jirachi, Deoxys, Phione, Manaphy, Darkrai, Shaymin and Arceus (goal 482).
- Redux ROM checks against the vanilla Rev 1 ROM: the star function (arm9 around 466812, found by its five `cmp #100` tests followed by the five contest-flag calls) is byte-identical over 550 bytes; the excluded-species list is identical at ROM offset 957172.
- The Battle Tower streak is unreachable because the Snowpoint ferry is absent (handbook 08-contests); the Platinum flag needs other players (base pack coverage-research section 4).

## Decisions

- `verify` removed from `p06-records-card`; the step lists the three reachable stars and the done condition is three stars.
