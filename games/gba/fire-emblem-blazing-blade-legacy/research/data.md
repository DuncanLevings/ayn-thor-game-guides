# Game data — FE7 Legacy v1.1

2026-12-17. What game data is readable for this build, how it was decoded and checked, and what the reference databases come from. Tools and decoded output are private (`source-notes/`); nothing extracted from the ROM is committed outside `data/*.json` cards.

## Files (owner-supplied, outside the repo)

| Id | File | SHA-1 | Matches the played build |
|---|---|---|---|
| D01 | `Downloads/legacy-work/FE7-Legacy-1.1.gba` (patched ROM, 19,477,044 bytes, CRC32 63f7b4d6) | 5d5c79f61460b4cd00f00505c518d6df2fc09755 | Yes: the P01 patch applied to D02, the same file P05 records |
| D02 | `Downloads/legacy-work/rom/Fire Emblem (USA, Australia).gba` (clean US ROM) | c735fdbb9e8abe19e0c6a44708df19acc962e204 | The clean hash the release notes require |
| D03 | `Downloads/legacy-work/zip/Fire Emblem 7 Legacy V1.1 Patches/FE7 Legacy V1.1.bps` (from the owner's `Fire.Emblem.7.Legacy.V1.1.Patches.zip`, SHA-1 ff655fea…) | 2a6b55b4c7a36495f4ca8c0728cbd1f2f520659a | v1.1.0 (P01) |
| D04 | `Downloads/legacy-work/decomp/` (extracts of the FE7 US decompilation, 7ucina/fireemblem7u: constants, event macros, unit, battle and item code) | n/a | Gives the vanilla meaning of each table; Legacy's repointed tables were found from the code's pointer literals |
| P02 | Author's doc PDF (`source-notes/cap/github/FE7-Legacy-by-TSP.pdf`, SHA-1 9c7b1cfef8a5a359220578e1f5d8887e62bc0288) and its text | n/a | **v1.0**: used only as the independent check, with the v1.1 changelog (P03) explaining differences |

The release notes' patched-ROM hash (8645167b…) is the v1.0 output, not ours.

## Tools (`source-notes/tools/`, Node, read-only on the ROMs)

- `fe7-tables.cjs`: library. Text (Huffman and Legacy's raw-text strings), items, classes, characters with supports, promotion-item class lists, chapter event lists, chests, shops, village and event gifts by mode.
- `rom-enemies.cjs` (existing, LG-06): every unit group of the 48 chapter ids per mode, with triggers, drops and boss flags. Called by the generator.
- `gen-data.cjs`: writes `data/units.json`, `classes.json`, `items.json`, `chapters.json` and a private `cache/decoded.json`. Deterministic; run `node gen-data.cjs [rom] [decomp]`. Ids are the game's own: `char-<character id>`, `class-<class id>`, `item-<item id>`, `chapter-<chapter id>-<l|e|h>`.
- `link-content.cjs`: adds one `Data:` line with `db:` links to boss, chapter-clear and recruit steps (idempotent).
- `audit-data.cjs`: decoder validation against the doc and the pack audit (`research/audit.md`).

## Decoded tables and how each was checked

| Table | Where in D01 | Check | Result |
|---|---|---|---|
| Characters (bases, growths, ranks, level, supports) | 0x08BDCE18, 0x34 bytes each | Every recruit's base row and growth row in P02 (Lyn's-tale and main records), level allowed to match the record or the loaded unit | 89 rows: 77 exact. All 12 differences are units the v1.1 changelog names with exactly those changes (Lyn, Sain, Kent, Florina, Wil, Rath, Lucius), plus Nils' level (doc 1, unit loads at 3 or 7) and one unexplained: Erk's Spd growth, doc 55, ROM 50 (no pack text states it) |
| Classes (bases, caps, growths, promotion gains, ranks) | pointer at 0x18D30 → 0x08BE015C, 0x54 bytes | Unit stats are character + class bases, so every exact unit row above checks the class bases too; Eliwood's and Hector's promotion gains match P02 | Consistent |
| Items (uses, Mt, Hit, Wt, Crt, range, price, effects) | repointed: pointer at 0x16060 → 0x09274D94, 161 entries, 36 bytes each | P02 weapon rows (uses, Mt, Hit, Wt, Crt) | 70 weapons: 67 exact; Wo Dao and Wind Edge differ exactly as the v1.1 changelog says; the doc's Light Brand uses read "4" where the text extraction lost a digit (its delta, +15 on vanilla 25, gives the ROM's 40) |
| Promotion-item class lists | literal pool of the promotion-item check (0x27500…) | Hero Crest, Knight Crest, Orion's Bolt, Elysian Whip, Guiding Ring lists match the vanilla decomp; Legacy's additions match P02 (Knaves seal for Thief and Pirate; Earth seal adds them) | Consistent |
| Enemy and ally unit groups | chapter event lists (LG-06) | Already checked against the decomp and known vanilla drops in Stage 2 (rom-enemies.md); re-used | 47 played maps × the route's tale |
| Chests, shops, village and event gifts | chapter event lists (codes 5–9, 0x0A shop kinds 0x13–0x15; event ops ITGV/ITGC/ITGM/MONE with mode branches resolved) | Pack's `grants=` items: 177 of 178 found in that tale's data (the 178th is Lyn's gem, given by the tale-end routine, not an event) | Consistent |
| Text | Huffman tree 0x08B7D71C, table pointer at 0x12CB8 | Names decode to the clean ROM's names where Legacy kept them | Consistent |

## Databases

- `units` (44): every recruit in coverage.json. Class, where each tale's copy joins (linked to the recruit step), base stats per record, growths, ranks, promotion, affinity, supports (start value + per turn), starting items.
- `classes` (67): join classes, their promotions and every enemy class on the route's maps. Bases, caps, class growths, promotion gains, weapons, traits.
- `items` (143): every weapon and item with a source on the route (gold pseudo-items and Dance/Play excluded; the Lord seal kept because the handbook names it). Numbers, price, effect, first source per tale, shops.
- `chapters` (72): one card per map per tale played. Boss with gear and stats, starting enemies, reinforcement waves with turns, droppable and stealable items, chests, villages, event gifts, shops.
- Compiled size: about 262 KB of JSON (chapters 113 KB, items 63 KB, units 49 KB, classes 38 KB).

## Not decoded, and why

- **Hard Mode bonus levels**: not applied to card stats or levels; the card labels say so. The pack's per-map values came from the Stage 5 ROM review.
- **Staff targeting code**: Legacy gives Recover a 1–3 range in its item data (vanilla 1), and its patch list includes the staff range fix, so the guide treats Recover as reaching 1–3 tiles. The staff-targeting routine itself wasn't traced; an optional in-play check is in to-confirm.md.
- **Rank tables, end-of-tale menu**: not decoded; the two set-aside checks in to-confirm.md stay open.
- **Map terrain and positions**: not turned into cards; the steps carry positions from P02's maps and earlier ROM reads.
- **Dialogue and descriptions**: deliberately not used (no in-game text on cards).
