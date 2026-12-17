# Game data — The Princess's Lament v1.17

Written 2026-12-17 (game-data retrofit). What can be read for this build, how it was decoded and checked, and what it doesn't cover.

## Files (owner-supplied, never in the repo)

| File | Size | SHA-1 | Build | Matches the owner's build |
|---|---|---|---|---|
| `Downloads/lament-work/FE8-Lament-1.17.gba` (patched ROM) | 24,379,604 | `fce9a2b6f79db543995e8f5dcef456ec64a9eee8` | Lament 1.17 on FE8 US, game code BE8E | Yes: built from the patch below on the clean ROM, UPS output checksum verified (L-S02) |
| `Downloads/lament-work/The Princess Lament v1.17.ups` | 5,507,978 | `3cb1dea5076582b308922c8cda785e604a06cfcd` | 1.17, 2023-07-27, the last release | Yes |
| `Downloads/Fire_Emblem_The_Sacred_Stones.gba` (clean US ROM) | 16,777,216 | `c25b145e37456171ada4b0d440bf88a19f4d509f` | FE8 US | Used only to validate the decoders |
| `Downloads/lament-work/Recruitment and Gaiden Guide.pdf` (author) | 110,453 | — | written for an early 1.x | Written source, not game data |

No decomp exists for the hack. The FE8 decomp files the base pack keeps (`../../fire-emblem-sacred-stones/research/source-notes/cap/decomp/`) and the gbafe struct header in the FE7 pack (`../../fire-emblem-blazing-blade/research/source-notes/cap/decomp/include_gbafe_unit.h`) give the struct layouts and the game rules the decoders follow.

## Tools (private, `source-notes/tools/`)

- `fe8.js`, `chread.js`: table offsets, text decoder, chapter event reader (batch 1–2). 2026-12-17: `chread.js` now follows the event-script value arithmetic (opcode 0x06, SADD to SLSR, ported from the base pack's `events.cjs`), so loads whose pointer is built in a script slot resolve. Chapter dumps `rom/ch-*.txt` re-made with it.
- `lament-data.js`: decoders for characters (0x34), classes (0x54, plus the promotion branch table at 0x95DFA4), items (0x24, stat-bonus and effectiveness lists), support data, FE8 unit definitions (0x14), chapter data and the ending scene's GIVE commands; `enemyStats`, the average-Hard-stat model below.
- `gen-data.js`: writes `data/units.json`, `classes.json`, `items.json`, `chapters.json`. Deterministic; ids are the game's own character, class, item and chapter ids in hex (`unit-2b`, `class-47`, `item-88`, `chapter-17`). Run `node gen-data.js`.
- `validate-decoders.js`: the checks below. Output saved in `source-notes/validate-output.txt`.
- `audit-data.js`: the pack audit (`audit.md`). Output in `source-notes/audit-output.txt`.
- `link-steps.js`: one-off, idempotent: added the `Unit data` and `Enemy data` lines to recruit and map steps.

## Decoded tables and how each was checked

| Table | Rows used | Validation (independent source, sample) |
|---|---|---|
| Items (0x809B10) | 172 items the route shows, gives or sells | Same code on the clean ROM against Fire Emblem Wiki's vanilla weapon and item lists (base pack `cap/few`): 121/125 weapons and staves match Mt/Wt/Hit/Crit/uses/price/range, 35/35 items match uses and price. The four misses are explained: Slim Lance price (450 = 15 G × 30 uses in the ROM; the wiki says 420), Eclipse's Mt placeholder 255, the two Torch entries (staff vs item) and Latona's whole-map range 15. Lament spot checks: Slim Sword +2 Spd/+2 Skl matches its in-game description; Master Seal 1,000 G (LM-24, FEU players). |
| Item stat bonuses, effectiveness, weapon effects, lock bits | All 172 | Vanilla: Rapier/Sieglinde/Shamshir locks match the wiki ("Eirika: Rapier, Sieglinde, Shamshir"); poison/drain/halve/devil/stone effect ids match vanilla items' wiki notes. Magic flags read against decomp `bmbattle.c` (IA_MAGIC → target's Res; IA_MAGICDAMAGE → magic sword rules). |
| Classes (0x807110) | 112 (every playable class line and every enemy class on the route) | Same code on the clean ROM against the wiki's class list: 102/102 vanilla classes match bases, Con, Move, caps and growths. Skills: attribute bits per the gbafe header (Canto, Steal, Pick, Dance, Crit +15, Silencer, Summon), plus the skill names each class's in-game description lists (names only). |
| Promotion branch table (0x95DFA4) | All playable classes | Recruit → Knight/Soldier matches the author's PDF and LM-30; Lords, Journeyman and Pupil lines match vanilla. |
| Characters (0x803D30) | 61 playable entries (58 recruited + Klimt, Avery, Drau) | Same layout as the 102 validated classes (gbafe header); LM-26 table read earlier with a separate tool agrees on every row; FEU players: Glen Axe S, Liselotte Spd growth 45%. One older player report (D'Erica Res growth 15%) disagrees with 1.17's 5% and predates the 1.17 base buffs. |
| Support data (character +0x2C) | All 61 | Matches `rom/supports.txt` (batch 4) and the handbook 10 table (8/8 pairs). |
| Chapter event scripts (chread) | 34 battle maps + Castle Frelia | Unit loads on the Hard path, chests, shops (tile command 0x16 armory, 0x17 vendor, 0x18 secret shop per decomp `eventinfo.h`), village/house/scene GIVE commands, drop flags. Cross-checked with chapters.md (batch 3) per map. |
| Enemy stats (model) | Every boss card | Follows decomp `bmunit.c`/`eventscr.c`: bosses and characters below 0x40 level with personal growths from their **base level** to the load level; characters 0x3C and up then get the chapter's Hard bonus levels (chapter data +0x14 high nibble) at class growths; caps apply. Same code on vanilla Hard against the wiki's "Difficult" rows for Murray, Zonta, Pablo and Carlyle: 4/4 inside the wiki's ranges for HP/Str/Skl/Spd. Shown as averages (level-ups are random). |

## Not decoded, and why

- **Default unit lists** (event info +0x28/+0x2C "LOAD -1"). No route map is known to need one after the slot-arithmetic fix: Ch 25's main army (28 red units, Riev with Aura) and its eight green Rausten Knights now read.
- **Items handed out by special events** that aren't GIVE commands: the Ch 6x prisoners' four items, items carried in by recruits who join mid-map. Those items show "first seen" later than the phase text names them (audit section 3).
- **Stat booster amounts, staff heal formulas, promotion-item class lists**: in code, not in the item table. The cards say what each does, without amounts.
- **Lament's moved class skills** (Great Shield, Pierce, Sure Strike, Slayer, effect immunity) are hard-coded by class id in code patches; the class cards list the names the in-game descriptions give.
- **The 0x2000 item flag** (Crimson Javelin, Fauchard, Nocturne, Moonlight Waltz) has no meaning in the vanilla header; left out of the effect text.
- **Seize units for Ch 21x** (to-confirm: l24-ch21x-clear): no unit list found.
- **Cutscene actors**: red units that load with a weapon but never fight are left off the boss lists by name and map (`CUTSCENE` in gen-data.js): Prologue Valter; Ch 12 Selena and Valter; Ch 13 Glen and Valter; Ch 19 Caellach and Lyon; Ch 20 Lyon. Each was checked against the phase text. Itemless level-1 units are treated as cutscene actors everywhere except Gorgon eggs.
- **Hard double bonus**: the wiki says vanilla gives starting enemies in Chapters 1–5 their Hard bonus twice. Not checked in Lament's code; those five cards carry a note.

## Databases

`units` 61, `classes` 112, `items` 172, `chapters` 34 (Castle Frelia has no battle). Compiled `data/` total about 260 KB.
