# Game data — Fire Emblem: The Sacred Stones (US, unpatched; Sacred Stones Plus MIX as a mod)

2026-12-17. Retrofit under the "Game data first" rule. The game data is readable and was decoded from the owner's own ROM. The base pack owns the decoders; the hack packs keep their own.

## Files

| Id | File | Hash | Build match |
|---|---|---|---|
| D01 | Owner's US ROM, `Fire_Emblem_The_Sacred_Stones.gba` in the owner's Downloads folder (outside the repo, not copied) | SHA-1 c25b145e37456171ada4b0d440bf88a19f4d509f, MD5 005531fef9efbb642095fb8f64645236, 16,777,216 bytes | Yes: the No-Intro US release (BE8E), the edition this pack targets. The decoder refuses any other hash |
| D02 | Sacred Stones Plus `FE8 (MIX).ups` from the owner's `FE8.zip` (S008b), copied to `source-notes/rom/plus-mix.ups` | SHA-1 1fc9e36374497fc5a173c44736f78f7bb9c4ed86; patch, input and output CRCs all check | Yes: the MIX patch the owner chose (mods.md). Applied locally to D01 by `tools/ups.cjs` |
| D03 | Patched ROM `source-notes/rom/plus-mix.gba` (built from D01 + D02) | SHA-1 55d52b7a45737c8bac8bceac2094da285bed918f, 16,800,476 bytes | Plus MIX as played |
| D04 | fireemblem8u decomp extracts, `source-notes/cap/decomp/` (bmunit.c, bmbattle.c, eventscr.c, bmdifficulty.c, chapter event files) | captured 2026-12-09 (S014) | Matches US FE8; used for struct layouts and formulas |

## Tools (private, `source-notes/tools/`)

- `fe8v.cjs`: table reader (text, characters, classes, items, chapter data, promotion branches) for D01 and D03.
- `events.cjs`: chapter event walker (port of the hack packs' chread.js, Hard mode only, with the SADD-family slot arithmetic added so register-loaded unit groups resolve).
- `genlib.cjs`: enemy stat ranges from the decomp formulas; boss rule.
- `gen.cjs`: writes `data/units.json`, `classes.json`, `items.json`, `chapters.json`. Deterministic; ids are the game's own numbers (`unit-<char>`, `class-<class>`, `item-<item>`, `chapter-<chapter>`).
- `link.cjs`: adds the database lines to existing steps (idempotent).
- `validate.cjs`: decoder checks below; output in `source-notes/validate-output.txt`.
- `audit.cjs`: pack-vs-data audit; output in `source-notes/audit-output.txt`, summary in `audit.md`.
- `ups.cjs`: copy of the Reforged pack's UPS applier.

Re-run: `node ups.cjs <D01> ../rom/plus-mix.ups ../rom/plus-mix.gba` once, then `node gen.cjs`, `node link.cjs`, `node validate.cjs`, `node audit.cjs`.

## Decoded tables and validation

| Table (US address) | Used for | Validated against | Result |
|---|---|---|---|
| Characters 0x803D30 (52 bytes) | units: bases, growths, ranks, affinity | S003 base stats and growth rates, all 43 playable units | Growths 43/43. Bases 40/43 once the join level from the chapter load is applied: Cormag joins at Lv 11 and Duessel at Lv 10 on Hard (S003 lists their Normal Lv 9/8 bases); S003's Orson row is the story NPC, not the Creature Campaign unit |
| Classes 0x807110 (0x54 bytes) | classes: bases, caps, growths, move, ranks, promotion gains, attributes | S003 class growth rates (87 rows) | 87/87 |
| Promotion branches 0x95DFA4 (2 bytes per class) | promotes to / from | Handbook 07 class branches, Reforged promotions.txt | Matches (Cavalier → Paladin or Great Knight, trainees' two choices, and so on) |
| Supports (character +0x2C pointer, 7 partners, start values, gains) | units: supports | S003 supports page, 166 pairs | 166/166 |
| Items 0x809B10 (36 bytes) | items: might, hit, crit, weight, range, uses, price, effects | S003 weapon pages, 90 weapons | Stats 90/90. Price (cost × uses) differs from S003 for Steel Blade 1,250 vs 980, Slim Lance 450 vs 420, Devil Axe 900 vs 880: S003 looks mistyped; ROM used. Eclipse's might byte is 255 (no might), left blank |
| Chapter data 0x8B0890 (0x94 bytes), byte 0x14 high nibble | Hard bonus levels per chapter (code at 0x0800F866 reads it) | S001 version-differences table, 57 chapters | US: 57/57. MIX (D03): +3/+4/+5/+6/+5 exactly as S001's Japanese column; DIFF-01 and DIFF-09 confirmed, and Valni (+5) and Lagdou (+6) now settled from data (DIFF-12) |
| Chapter events (table 0x8B363C) | chapters: bosses, enemies, reinforcements, drops, steals, chests, villages, shops | S001 Difficult boss tabs (Hard), 26 chapters; S001/S003 drop and chest notes spot-checked (Ch 14B, Ch 10B, Lagdou 10) | Boss stats 127/147 inside the ROM range; the other 20 are S001 upper bounds one point above the decomp formula's maximum (see below). 5 wiki bosses with no fixed level weren't matched |
| Enemy stat formula (bmunit.c UnitAutolevel*, bmbattle.c GetAutoleveledStatIncrease, eventscr.c Hard bonus) | Hard stat ranges on chapter cards | Decomp source; S001 ranges | Minimum always agrees; S001's maximum is sometimes one higher. The decomp's `NextRN_N(n)` returns 0…n−1, so the generated maximum is the code's; a roll at that edge is rare either way |

MIX: a table-level diff of D01 and D03 shows unchanged character, class, item and unit-group tables; the changes are the chapter difficulty bytes, text, and code (the promoted-enemy penalty fix at 0x080180B4, which only matters on Easy/Normal). So the MIX variants on chapter cards change only the Hard bonus line and the boss stat ranges.

## Not decoded, and why

- **Random monster tables** for Valni, Lagdou, skirmishes and some story spawns: the unit slot holds a spawn-group number, filled at load time. Cards list these as "random monster". Written sources (S001, S003) remain the evidence for what they become.
- **Trap data** (ballistae, fire and gas traps) and desert search tiles (Chapter 15) were not decoded; existing stages.md claims cover them.
- **World-map shops** and secret-shop stock outside chapter maps (decomp worldmap_shop_data.c is captured but not parsed). Items found only there say so on their card.
- **Promotion-item class lists, stat-booster amounts are partly decoded**: booster amounts come from the item bonus table; which classes each promotion item accepts is linked to the handbook, not decoded.
- **Runtime choices**: AI, random level-ups (shown as ranges), which of several alternate groups loads. Reinforcement lines list each group the walker reaches with Hard on; a few chapters (e.g. Ch 10B) list alternates, so counts can exceed what appears in one play.
- Starting items on unit cards come from the unit's recruitment load in the chapter where the route recruits it.
