# Game data — Sacred Stones Reforged 1.0.4

The patched ROM is readable and is the primary evidence for every fact it holds. The pack's five databases are generated from it by script. Nothing under `source-notes/` is committed.

## Files

| Id | File | Hash (SHA-1) | Build match |
|---|---|---|---|
| R-S02 | `FE8-Reforged-1.0.4.gba` (owner's patched copy, 33,409,172 bytes) | `d39c61e2b197df109218d0868e096303d2dccefb` | Yes: the owner plays v1.0.4. The UPS output checksum is verified |
| R-S02 | `Sacred Stones Reforged (1.0.4).ups` | `f2d6710223e5970a4c114884ea5ed08807fbeee1` | Patch for the build above |
| R-S02 | Clean US ROM (16,777,216 bytes) | `c25b145e37456171ada4b0d440bf88a19f4d509f` | Patch input. Also used as the vanilla reference for the struct check |
| R-S03 | Loot and shops sheet (`cap/sheet/*.csv`) | — | Reforged 1.0.2. Independent check only |
| R-S04 | Skilldex and unit stats sheet (`cap/skilldex/*.csv`) | — | Before 1.0.3. Independent check only |

## Tools

All tools are in `source-notes/tools/`. Run them from that folder with `node`.

| Tool | What it does |
|---|---|
| `fe8.js` | Loads the ROMs, decodes text, holds the table addresses |
| `chread.js` | Chapter event walker: unit loads, gifts, chests, shops. Since 2026-12-17 it also follows event value arithmetic (SADD…SLSR), ported from the vanilla pack's `events.cjs` |
| `gen-config.js` | Hand-kept inputs: chapter → phase map, cutscene skips, original effect wording for skills and special items |
| `gen-data.js` | Writes `data/units.json`, `classes.json`, `items.json`, `skills.json` and `chapters.json`. Deterministic. Ids come from game ids (`unit-<char id>`, `class-<class id>`, `item-<item id>`, `skill-<skill id>`, `chapter-<chapter id>`, all decimal) |
| `check-data.js` | Validates the decoders against the vanilla ROM and the sheets. Output: `rom/check-data.txt` |
| `add-links.js` | Adds the one-line database links to steps. Idempotent |
| `audit-data.js` | Audits the written pack against the data. Output: `rom/audit-data.txt` |

To regenerate, run `node gen-data.js`, then `node add-links.js`, `node check-data.js` and `node audit-data.js`.

## Decoded tables and validation

| Table | Used for | Validated against | Result |
|---|---|---|---|
| Characters, 0x803D30 ×52 | units: bases, growths, ranks, affinity, supports | Vanilla ROM with the same offsets: Seth's documented bases. R-S04 Unit Stats: 39 playable rows | Vanilla: pass. Bases match 30/39 and growths 34/39. The 9 rows that differ (Franz, Moulder, Zenald, Kyle, Tethys, Ewan, Dozla, Lucan, Scylla) are the known pre-1.0.3 sheet changes (RF-07). Two of them are sheet typos (Tethys HP growth 6, Scylla Res 3 / Lck 0) |
| Classes, 0x1F953C8 ×0x54 | classes: bases, caps, growths, promotion gains, weapon ranks | Vanilla Paladin caps and gains. R-S04 Promoted Class Stat Caps: 38 classes | Vanilla: pass. 36/38 match. Paladin Spd 28 in the ROM vs 24 in the sheet, and the sheet's Lute Sage row has a blank cell |
| Promotion table, 0x1E068A8 | promotesTo / promotesFrom | Handbook 09 branch table (RF-31) | All 17 branches agree |
| Items, 0x1FBDF90 ×36 | items: stats, uses, price, effectiveness, stat bonuses | R-S03 Shops tab: 107 priced items, using price = cost × uses (cost alone for unbreakable items) | 106/107 match. The Killer Bow is 2,150 G in 1.0.4 and 2,100 G in the 1.0.2 sheet |
| Skills: personal 0xB2AF20, class 0xB2AE20, level lists 0xB2A628 / 0xB2AA28, names from the description text 0xB2B420 | skills; unit and class skill lines | R-S04 Skilldex "personal skills": 18 holders | 15/18. Colm's Hide and Shadowstep are class skills of his promoted classes (Rogue and Assassin in the ROM). Kinship is granted by event script (RF-25), so it is entered by hand |
| Chapter data, 0x1B8C694 ×0x94; event groups 0x19085EC | chapters: bosses, enemies, reinforcements, drops, steals, loot, shops; Lunatic bonus levels (byte +0x14, high nibble) | chapters.md bosses and loot, which were written from earlier reads and checked against R-S03 (RF-70) | Boss lists agree for the 20 battle chapters checked. Bonus levels agree for 6 sampled chapters. Last Hope's main army was missing until the value-arithmetic fix. It now reads Riev Bishop Lv 16 with Aura (dropped), 28 units in all, which agrees with chapters.md |
| World-map shops, node table 0x2060B0 (29 × 0x20) | chapters and items "where" (world map) | `rom/worldmap-shops.txt` and the R-S03 Creature Campaign shops (RF-70) | Same stock |

Expected stats on boss cards (≈) use the base pack's decomp rules. Bosses and units with character id below 0x40 level up with their personal growths from their base level. Generic units level up with their character growths. Lunatic bonus levels use class growths. Each card shows the expected value: the game rolls these stats at random.

## Not decoded

- **Use and weapon-skill effect code.** Items and skills get hand-written effect lines in `gen-config.js`. The Juna Fruit's effect is not known.
- **Unit-targeted gifts.** Sieglinde and Siegmund come from story scenes that the walker doesn't record, so their cards have no "where".
- **Cutscene and battle loads.** These are separated by a heuristic (item-less lists, level 0) plus a hand-kept skip list in `gen-config.js`.
- **Computed gold.** Rennac's token fee computes a gold value (9,980). The generator leaves it out.
- **Random monsters.** Valni and Lagdou rows show as "Random monster" because the random-monster table rows are not expanded.
- **Skirmishes.** Castle Frelia and Melkaen Coast skirmish groups have no chapter card.
- **Attribute bits** 0x200000 and 0x40000000 are not interpreted.
