# Phase notes: l2-04-ch7-ch7x

Stage 4 pass, 2026-12-12. Run 2, Lyn Hard Ch 7 and 7x. Map facts as `l1-04-ch7-ch7x.md` (this folder); not re-researched.

## Nils's level plan

- Nils joins Ch 7 as a Bard at **Lv 1** (rom-data §5a, 0x26/0x29; 16 HP). Starting EXP isn't stored in unit data, so 0.
- Play gives a flat **15 EXP** (rom-code, `BattleApplyMiscActionExpGains`; handbook 10 → Dancers and bards). 100 EXP a level.
- Gate: 19xx needs **Lv 5+** (delta LT-07, `cmp #4` at 0x7D252). Lv 1 → 5 = 400 EXP = **27 Plays** (405).
- Per map (cumulative Plays → level and EXP shown):

  | Map | Plays | Total | Nils shows |
  |---|---|---|---|
  | Ch 7 | 9 | 9 | Lv 2, 35 |
  | Ch 7x | 7 | 16 | Lv 3, 40 |
  | Ch 8 | 6 | 22 | Lv 4, 30 |
  | Ch 9 | 5 | 27 | Lv 5, 5 |
  | Ch 10 | buffer | 27+ | Lv 5 |

- Turn room: Ch 7 aims at turn 12 (11 player phases with Nils); 7x, 9 and 10 each have a boss who never moves after the last arrivals (7x: turn 4; Ch 9: turn 4; Ch 10: turn 9), so extra turns are free catch-up. Ch 8 has no such window (rout; Yogi's AI not noted), so its target is modest.
- Vanilla's l3 run used a 7x grind while Beyard waits; kept as the catch-up rule.

## What differs from l1-04

- File 2 in every save and reset line. No `collects` (recruit-nils, recruit-lucius, chapter-lyn-7x all in l1-04).
- The 7x missable stays on the Ch 7 clear: 7x is a Nils catch-up map here.
- Kill order per Run 2 goals.

## Gaps

- None that change an instruction.
