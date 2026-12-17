# Game data: Blaze and Thunder v2.3

What game data this pack reads, how it was decoded and checked, and what it doesn't cover. Data retrofit 2026-12-16/17 (hard rule 16). The ROM is the authority for every fact below (P03).

## Files (owner-supplied, outside the repo)

| File | Size | Hash | Build |
|---|---|---|---|
| `Downloads/bt-work/FE7-BT-2.3.gba` (patched ROM, read in place) | 18,626,168 B | SHA-1 `ba30132b744a7410c1e4cbbac27c419584e5ba4f`, CRC32 `2b59a944` | Blaze and Thunder v2.3 on the US ROM. CRC32 equals the patch footer's target, so this is the build the owner plays (P01). |
| `Fire Emblem 7 Blaze and Thunder.ups` (P01) | 1.9 MB | SHA-1 `1fbb92ced85a3f26957e1fecea74a360abedcee1` | source CRC32 `2a524221` (clean US), target `2b59a944` |
| `Downloads/legacy-work/rom/Fire Emblem (USA, Australia).gba` (clean, vanilla V26) | 16,777,216 B | SHA-1 `c735fdbb9e8abe19e0c6a44708df19acc962e204` | used for diffs and decoder validation |
| FE7 US decompilation headers (vanilla S014, `Downloads/legacy-work/decomp/`) | | | struct layouts, constant names, event macro lengths |

Rehashed 2026-12-16: the patched ROM's SHA-1 matches source-manifest P01. No author data sheets exist for this hack.

## Tools (`source-notes/tools/`, private)

- `bt-rom.cjs`: shared reader. Item, class and character tables, names from the ROM's own text table, weapon-rank thresholds, promotion-item class lists, chapter Hard bonus, shop, chest, village and event-gift lists.
- `rom-enemies.cjs`: walks each chapter's event scripts per mode and lists the unit groups loaded (Legacy pack tool, unchanged).
- `gen-data.cjs <rom> <decompDir>`: writes `data/units.json`, `classes.json`, `items.json`, `chapters.json` and `tools/out/links.json`. Deterministic; ids are the game's ids (`unit-<character id>`, `class-<class id>`, `item-<item id>`, `chapter-<chapter id>-<mode>`).
- `link-pack.cjs`: adds the one-line card links to boss, chapter and recruit steps from `links.json`. Idempotent.
- `validate-decoders.cjs <clean> <decompDir> <sfDir>`: decoder check (below).
- `audit-pack.cjs <rom> <decompDir>`: pack-vs-data audit (`audit.md`).
- Older readers kept: `rom-data.cjs`, `rom-events.cjs`, `rom-enemies-report.cjs`, `item-names.cjs`, `bt-*.cjs`.

Re-run: `node gen-data.cjs <hack> <decomp> && node link-pack.cjs && node audit-pack.cjs <hack> <decomp>`.

## Decoded tables and their checks

The hack keeps the vanilla character (0x08BDCE18), class (0x08BE015C), chapter and asset tables; the item and text tables are repointed and read through the code literals. So one reader serves both ROMs, and checking it on the clean ROM against an independent source checks the struct reading for the hack too.

Independent source: the Serenes Forest tables captured in the vanilla pack's library (`../../fire-emblem-blazing-blade/research/source-notes/cap/sf/`), compared with the clean ROM by `validate-decoders.cjs` (2026-12-16):

| Table | Check | Result |
|---|---|---|
| Characters, base stats | class base + personal base, and the table level | 50/56 rows match. The 6 others (Wil, Guy, Raven, Wallace, Louise, Karel) have matching stats; SF lists the level they join at, which the chapter's unit group sets. So the generator takes join level and class from the join chapter's group, not the character table. |
| Characters, growths | 7 growths | 42/42 |
| Classes, bases | HP to Mov | 23/24 (Fire Dragon: SF shows the special dragon numbers) |
| Classes, caps | | 14/16 (Dark Druid and Fire Dragon special rows) |
| Weapons | Wt, Mt, Hit, Crit, Uses | 88/90 (Eclipse and Ereshkigal: SF prints "--" cells) |

Hack-specific values (the diffs) were cross-checked against the author's changelog (P02) in rom-data.md (2026-12-11); where they disagree the ROM is used and the disagreement is recorded there. The Hard bonus table (ChapterInfo +0x14) matches handbook 07 entry for entry; its code path is in rom-code.md §4.

Per database:

- **units (51)**: the 45 recruits, plus the separate Lyn's-tale entries the game uses for Lyn, Sain, Kent, Florina, Wil and Rath. Bases = class base + personal base at the join group's class; join level from that group; growths, ranks (with v2.3's thresholds D 51 / C 101 / B 151 / A 201 / S 251), affinity, promotion target and the items whose class lists include the class, supports (partner, starting points, gain a turn). Units that start as enemies get a note that the Hard bonus is added before recruitment (rom-code §4).
- **classes (67)**: every class a recruit joins as or promotes to, plus every enemy class on the route. Bases, caps, growths (the enemy auto-level and Hard bonus growths), promotion gains, traits.
- **items (171)**: every named item except gold and the Dance/Play commands. Stats, rank, price (unsellable flag), an effect line written from the attributes, effectiveness list (×3, or ×2 for the seven weapons in the hook table), stat bonus, lock owners (found by matching the lock bit against every recruit's character and class), and where it appears: shops, chests, villages, event gifts, enemy drops, recruits' starting items, and failing those an enemy that holds it.
- **chapters (76)**: one card per chapter and mode the route plays (Lyn Hard ×12, Eliwood Hard ×31, Hector Hard ×33). Boss class, level, items and drop; boss stats before the Hard bonus (bosses load without auto-levelling, so these are exact) and the average gain from the bonus (class growth × bonus levels); ordinary enemies at the start with level range and classes; every decoded reinforcement group with its turns and phase; other named units; drops; stealable items under v2.3's steal rule.

**Scaling.** Enemy levels are fixed in the groups, but on Hard every red unit, reinforcements and recruitable enemies included, gets the chapter's bonus level-ups, rolled from class growths (Luck included in this hack), without the shown level changing. Generic enemies are also auto-levelled from level 1. So every card gives levels as listed and the bonus as a number of level-ups; only boss stats are given as numbers, and those as "before the bonus" plus the expected gain.

## What isn't decoded

- **Exact enemy stats** for generic units: random by design (auto-level plus Hard bonus). Not decodable.
- **Legendary weapons and other scene gifts** given by code rather than `ITGV`/`ITGC`/`ITGM` (Sol Katti, Durandal, Armads): the item card says a story scene gives it and points to the route.
- **Final map chests**: the location lists of both final parts have chest entries (Elixir, Fortify, Barrier, Boots; Wyrmslayer, Hammerne). The vanilla pack treats them as unused leftovers (vanilla eh-15 phase notes); the generator and audit skip them.
- **Reinforcement listing on Lyn Hard Chapter 4**: the walker lists the waves for both the player and the enemy phase; the card shows both. Which entry fires first is a runtime question.
- **Wallace in Lyn's tale**: the walker reads his turn-1 load in Chapter 9 as red (faction bits), then an event puts him on your side. The generator counts a turn-1 load as his join. If the red load is real, the Hard bonus applies to him before he joins (rom-code §4): his card says so. Not checked in play; no step depends on it.
- Gem bands and asset values (to-confirm.md), chapter-title cards, AI and anything else decided at runtime.
- Not read: map terrain, village/house text, battle animations.
