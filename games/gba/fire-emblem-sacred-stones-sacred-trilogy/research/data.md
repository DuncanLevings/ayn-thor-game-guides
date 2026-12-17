# Game data (Sacred Trilogy 2.1.3 Full)

Data pass of 2026-12-16/17 under hard rule 16. Everything below is read from the owner's own files on this PC; nothing is committed except the generated `data/*.json` (facts and original wording only).

## Files

| ID | File | Size | SHA-1 | Matches the played build? |
|---|---|---|---|---|
| D-R | Patched ROM `Downloads/trilogy-work/FE8-Trilogy-2.1.3-Full.gba` | 33,291,636 | `b7cf952841f95bbca4a78dad49a0cf7eb0f2390d` | Yes: the 2.1.3 Full build in `game.json` `edition` (T-S02, UPS output checksum verified) |
| D-P | UPS patch `Sacred Trilogy 2.1.3 Full Version.ups` | 18,946,687 | `a97d3e755030c22462e724211e6dc4e81f3d8a0a` | Source of D-R |
| D-V | Clean US ROM `Downloads/Fire_Emblem_The_Sacred_Stones.gba` | 16,777,216 | `c25b145e37456171ada4b0d440bf88a19f4d509f` | Base of D-P; used only to validate decoders |
| D-C | FE8 decomp extract (base pack `cap/decomp`: `bmunit.c`, `eventscr.c`, `bmdifficulty.c`) | — | — | Vanilla code; struct layouts and the unit-load path |
| T-S05 | Author's sheets (`cap/sheets/*.csv`) | — | — | Written source, version not stated; independent check for skills and promotions |

## Tools (private, `source-notes/tools/`)

- `fe8.js` (text decoder, table bases), `chread.js` (chapter events and unit loads): from Stage 2; now follows event value arithmetic (opcode 0x06, so register-loaded groups such as Chapter 19's army are read) and treats opcode 0x37 sub 2 as a gold charge.
- `fe8data.js`: structured readers for characters, classes (+ Magic split), items, unit loads, chests/shops, chapter header, and the expected-stat model.
- `gen-data.js`: writes `data/units.json`, `classes.json`, `items.json`, `skills.json`, `chapters.json`. Deterministic; ids are the game's own numbers in hex (`unit-0b`, `class-2b`, `item-fa`, `skill-0e`, `ch-3d`).
- `skill-effects.js`: original one-line skill effects, keyed by skill id (written fresh; no in-game description text).
- `link-data.js`: adds the one-line database links to steps and handbook topics (idempotent).
- `check-model.js`, `check-skills.js`: decoder validation. `audit-data.js`: pack audit (`audit.md`).

Re-run: `node gen-data.js && node link-data.js && node audit-data.js` from `source-notes/tools/`.

## Tables decoded

| Table | Location in D-R | Validation | Sample |
|---|---|---|---|
| Characters (52-byte struct) | 0x803D30 (unmoved) | Stage 2 `units.md`; unchanged vanilla units (Eirika, Gilliam, Franz, Garcia, Dozla, Rennac) read identically from D-V | 46 playable units |
| Magic split (unit 2 B, class 4 B) | 0xB2A740 / 0xB2A940 (TM-17) | Stage 2 cross-read; classes' Mag caps match `class-caps.txt` | all units and classes |
| Classes (0x54 struct) | 0x122D848 (TM-03) | Same reader on D-V gives documented vanilla caps and bases; promotion branches vs T-S05 `classes.csv`: all 21 base classes match (TM-18) | 189 classes fielded or reachable |
| Promotion branches | 0x1232BF4 (2 B per class) + class +0x05 | T-S05 `classes.csv` | 21 rows |
| Items (36-byte struct) | 0x10711E4 (TM-03) | Attribute bits checked against vanilla items in D-V (brave, magic sword, uncounterable, reaver, Eirika/Ephraim locks, Fili Shield, Hoplon Guard, Luna); booster and held-item bonus struct `[HP, Str, Skl, Spd, Def, Res, Lck, Mov, Con, Mag]` checked on Earrings (Mag +3) and Cursed Orb (TM-38); 11 guide prices and 11 booster amounts audited | 254 items |
| Personal skill table (1 B per character) | **0xB2F7DC** (new, found by matching T-S05 `personal-skills.csv`) | 44 of 46 rows match T-S05; Forde and Kyle are swapped (ROM: Forde Even Rhythm, Kyle Odd Rhythm; data wins) | 46 |
| Class skill table (1 B per class) | **0xB2F6DC** (new, next to the personal table, both read by code at 0xB60760 and 0xB7DF60) | Class skills match T-S05 `class-skills.csv` "Class skill" column for every sampled class (Shove, Canto, Canto+, Swap, Reposition, Steal, Summon, Dance, Smite) | 189 |
| Class level-up skills (pointer per class → [level, skill] pairs, 0-terminated) | **0xB2F2E4** (new; found from the Lord list `09 60 14 C2`) | 61 of 64 T-S05 rows match exactly; 3 differ only in name (sheet "Sure Shot", "Seal Attack", "Duelist Blow" = ROM Sure Strike, Seal Strength, Duelist's Blow). Level `0xFF` entries repeat the base class's skills in the promoted class's list; shown as "kept from the base class" | 189 |
| Skill names | 0xB61898 (TM-19) | name before the colon in each description | 231 skills in use |
| Chapter header | 0x8B0890 (+0x14 Hard bonus, +0x8C goal type, +0x8D end turn) | TM-07 | 57 maps |
| Unit loads, chests, shops, village and event gifts | via event table 0x8B363C | Stage 2 dumps (`rom/ch-*.txt`) cross-read with the author's OP guide; gift lists match | 57 maps |
| Support partners (char +0x2C) | per character | TM-22 (`rom/supports.txt`) | 46 |

### Expected boss stats on Hard (model)

`fe8data.js expected()` follows the decomp's load path: character + class bases; if the load's autolevel bit is set, bosses and character ids below 0x40 level from their base level with personal growths, other units level with class growths (promoted classes add the promoted bonus, 14 on Hard here, TM-30); then every red unit with character id 0x3C or higher gains the chapter's Hard bonus levels with **class** growths. Values are averages (the game rolls these levels).

- **Validation** (`check-model.js`, D-V vs FE Wiki Difficult tabs captured in the base pack): Breguet (Ch 1) 21 HP / Str 8 / Def 9 vs 20–21 / 8–9 / 9–10; Binks (Ch 9) 44 / 17 / Spd 9 / Def 12 vs 44–45 / 17–18 / 8–9 / 12–13; generic Mercenary L9 27 / 8 / 12 / 6 vs 25–29 / 7–10 / 10–13 / 5–7; Soldier L8 28 / 8 / 3 / 1 vs 26–30 / 7–9 / 2–4 / 0–2; promoted Sniper L2 36 / 14 / 10 / 8 vs 32–39 / 11–17 / 8–12 / 7–11. 7 units, every stat inside the documented range.
- The Stage 2 `foe.js` estimate gave bosses personal growths over all their levels plus the Hard bonus. That overstates bosses loaded without autolevel (most of them), so several written boss numbers were high: fixed in this pass (`audit.md`).
- **Open: stat caps.** The vanilla code clamps to class caps after the Hard bonus (`UnitApplyBonusLevels` → `UnitCheckStatCaps`). Some late bosses' bases already exceed their class caps (Uhai 70 HP base, cap 60). Whether 2.1.3 keeps that clamp wasn't traced in the patched code, so cards and text show the uncapped value with the capped one beside it (to-confirm).

## Not decoded

- **Skill of enemy-carried scrolls.** The unit-load struct stores only the item number (0xFF); the skill is set elsewhere (TM-20). Ch 8 Discipline, Ch 13b Vantage, Ch 14 Shove and similar stay on the author's OP list.
- **Random chests and either/or gifts.** Ruins chance chests and Tower 8 / Ruins 5 Lumina-or-Shadowgift are script branches; cards list every scroll the script can give and say some depend on a condition or roll (TM-20a, TM-33).
- **World-map shops** (post-game armories, repointed data) and **promotion-item class lists**: not located; item cards say "Promotion item" and list only map sources.
- **Use effects of four hack items** (Filla's Might, Nini's Grace, Thor's Ire, Set's Litany): use-effect ids 0x29–0x2C are vanilla dummies; effect not traced.
- **Item attribute bits 0x400000, 0x1000000, 0x2000000** (on the reavers, Atlas, dark breath weapons, dragonstones): meaning unknown; not shown.
- **Tower 1 single-item shop events** at (0,17) and (1,17) on the map edge (Wind Sword, Ocean Seal): left off the cards as probable leftovers.
- **Monster classes on Tower/Ruins floors** loaded as class 0 are picked at runtime: shown as "Random monster".
- **Turn-window events** (e.g. turns 1–255): the cards list the units such a script can load; whether they appear depends on the script's own check.
