# Game data

Game data is readable: the owner's US ROM is on this PC and matches the build the decomp targets. The FE7 Plus patch the owner chose was applied locally to a copy of it, so both builds were decoded. Everything below lives in `source-notes/` (git-ignored); only the generated `data/*.json` is committed.

## Files

| File | Where | Hash | Build match |
|---|---|---|---|
| Fire Emblem (USA, Australia).gba (owner's) | owner's Downloads/legacy-work/rom; copy at `source-notes/rom/fe7u.gba` | SHA-1 `c735fdbb9e8abe19e0c6a44708df19acc962e204`, CRC32 `2a524221` | Header `FIREEMBLEME AE7E01`. Same file as V26; it is the base ROM the 7ucina/fireemblem7u decomp builds, and the source CRC in the FE7 Plus patch footer |
| FE6 + FE7 + FE8.zip (owner's FE7 Plus download) | owner's Downloads | SHA-1 `94a4165e74e1305439701f497cafc24cd21db3cf` | Same file as V25 |
| FE7 (JP).ups, from that zip | `source-notes/rom/` | SHA-1 `f3cf1a0f6980920e975bab194b671f4acd2a3a61` | The variant the owner chose (mods.md MOD-01). `FE7.ups` (`c686e030…`) copied too, not used |
| FE7 Plus ROM (built here) | `source-notes/rom/fe7u-plus-jp.gba` | SHA-1 `c0fe54b53160608cc24a0d81f335459a91b3138b`, CRC32 `f6fc178f` | Patch footer's source CRC and output CRC both matched |
| Decomp headers | `source-notes/cap/decomp/` (from the owner's legacy-work/decomp copy) | 7ucina/fireemblem7u (S014) | Struct layouts and enums: characters, classes, items, chapters, unit definitions, event macros, `src/unit.c` |

## Tools (`source-notes/tools/`)

Run from that folder with Node. All read-only on the ROMs.

- `fe7-lib.cjs`: ROM reader (text decompression, character, class and item tables, weapon rank thresholds, chapter table, event interpreter, unit groups per mode, enemy stat model).
- `gen-chapters-core.cjs`: per-chapter enemies, reinforcements, bosses, drops, chests, shops and gifts for the six mode slots (Lyn Normal/Hard, Eliwood Normal/Hard, Hector Normal/Hard).
- `pack-index.cjs`: reads the pack's phases and steps, maps each step to its chapter and run.
- `gen-data.cjs`: writes `data/units.json`, `classes.json`, `items.json`, `chapters.json`. Deterministic; FE7 Plus differences come from diffing the two ROMs and go into `variants` (`when: mod:fe7-plus`).
- `validate-decode.cjs`: compares the decode with independent sources (below).
- `add-links.cjs`: adds the one-line database links to steps and handbook topics. Idempotent.
- `audit.cjs`: checks the pack's text against the data; output in `source-notes/audit-out.txt`, summary in `audit.md`.
- `ups-apply.cjs`: UPS patcher (copied from the Lightning pack's tools) used to build the Plus ROM.
- The Lightning pack's `rom-enemies.cjs` was run read-only for a cross-check dump (`source-notes/dump/van-groups.json`, `plus-groups.json`).

Ids are the game's own: `unit-0xNN` (character id), `class-0xNN`, `item-0xNN`, `ch-0xNN` (chapter table index).

## Tables decoded and how each was checked

Independent checks: Serenes Forest's FE7 data pages (S003, captured text) and Fire Emblem Wiki boss infoboxes (S001, captured wikitext, with their `{{h|US|JP}}` values used for the Plus ROM).

| Table | ROM location | Check | Result |
|---|---|---|---|
| Characters (bases, growths, ranks, affinity, supports) | char table 0x08BDCE18, 0x34 each | SF playable bases and growths | Bases 50/57 rows match. All 7 misses are join level or class labels, not stats: Raven, Guy, Karel, Louise and Wil join at a level set by the chapter's unit group, not the table; SF lists Nils as "same as Ninian" and Wallace under General. Growths 42/44 (Ninian and Nils are not in SF's table) |
| Classes (bases, caps, growths, weapons, traits, promotion) | literal at 0x08018D30, 0x54 each | SF class bases and caps (per-lord rows skipped: SF names them differently) | Bases 23/26, caps 12/14. Misses: Fire Dragon (two records, one enemy-only), Prince (Con), Dark Druid caps Skl/Spd 25 in the ROM vs 28/26 on SF. The ROM is used |
| Items (weapons and staves: rank, Mt, Hit, Wt, Crt, range, uses, price, effects) | literal at 0x08016060, 0x24 each | SF weapon and staff tables | 104/106. Misses: Eclipse (the ROM stores Mt 255 as its halving marker; SF shows 0); SF's Spear price 9,000 matched against the enemy-only copy (id 0x77, 1,500), the shop Spear (0x1D) matches |
| Weapon rank thresholds | rank table | Handbook figure (E 1, D 31, C 71, B 121, A 181, S 251), decomp constants | Match |
| Promotion items → classes | literal pools near 0x27500 | Handbook 07 (Promotion items), written from S003 | Nine lists read; class sets agree with the handbook. The Heaven Seal check uses two lord lists (Lyn and Hector; Eliwood and Lyn); the card shows their union |
| Chapter events: unit groups per mode, reinforcement triggers, villages, chests, shops, gifts | chapter table 0x08C9A200 (0x98 each), event lists via its event id | Lightning pack's independent `rom-events.cjs` / `rom-enemies.cjs` dumps on the same ROM; FEW chapter pages for bosses and shops | Group lists agree with the dump |
| Boss stats incl. Hector Hard ranges | char + class bases, class-growth autolevel, chapter hard bonus levels | FEW boss infoboxes, every boss with numbers (68 boss/mode rows) | 67/68 vanilla. Plus ROM vs FEW Japanese values: 17/20. Misses: Limstella in Hector Hard (FEW shows no bonus levels at all; the ROM model gives HP 69–71 etc.), Lloyd Str and Linus Res by one point in the Plus ROM |

The Hector Hard model: enemy stats are character plus class bases, then the chapter's hard-mode bonus levels, each rolled on class growths. Ranges take the random roll as 0..n inclusive, which is what made FEW's ranges match. Enemy HP caps at 120.

## Not decoded, and why

- **FE7 Plus code changes** (terrain bonuses, ×3 effectiveness, door timing, Runesword AI): they are code, not table edits. Handbook 16 describes them from the patch readme (V25).
- **Generic enemy stats**: shown as class and level only. Promoted enemies get a hidden level bonus in code the decomp doesn't name, so their stats aren't modelled.
- **Mini-bosses without the boss flag** (Maxime, sealed-room bosses in the final chapter's side rooms): listed among enemies, not as bosses.
- **Lyn's end-of-tale gem** (White Gem etc.): worked out by code from your gold and items, not an event gift; not in the chapter data.
- **Sound Room, Battle History, RetroAchievements triggers**: code or external; the open `verify` items stay open.
- **Village gifts** are found by walking both branches of each script, so a gift behind a condition may show as unconditional.
- **Limstella Hector Hard**: the model and FEW disagree (above). Her card shows the model's ranges.

## Database notes

- `units` 44, `classes` 68, `items` 139, `chapters` 48 entries; 308 KB source, about 530 KB compiled (45 KB gzipped).
- FE7 Plus card reveal: Resolved 2026-12-17: the app now takes `firstSeen` from mod variants, and gen-data.cjs gives each card first seen in l1, e1 or h1 a Plus `firstSeen` at the first Plus-run phase covering the same chapters (188 entries). A card with no matching Plus phase would stay locked until the last Plus phase; none do today.
