# Game data — Disgaea 5 Complete (PC)

2026-12-17. Retrofit to the "Game data first" rule. The data is **partly readable**: the base-game install is not on this PC, but both supported mods ship full copies of the game's database tables, and both decode. Base-game values are therefore *resolved* from two modded tables plus each mod's own changelog, not read from an unmodified file. See "Build match".

## What exists on this PC

| Id | File | SHA-1 (first 16) | What it is |
|---|---|---|---|
| — | Steam install of Disgaea 5 Complete (app 803600) | — | **Not installed.** Not in either library listed in `C:\Program Files (x86)\Steam\steamapps\libraryfolders.vdf` (`C:\Program Files (x86)\Steam`, `D:\SteamLibrary`); no `appmanifest_803600.acf`, no `common\Disgaea 5*` folder; no other `*isgaea*` folder within three levels of C:\ or D:\ |
| D01 | `Downloads\Disgaea 5 Overlord Edition v3.zip` (owner's download, [S30][S75]) | FDBFCB6D856F8A40 | Overlord V3. Ships loose, unencrypted tables in `mods/Overlord/Database/Database_0/` and the mod author's own editors (`*_gui.py`) that define each record layout |
| D01 | …`/Skill.dat` · `char.dat` · `HABIT.dat` · `WishDataBase.dat` | 7AC6B0FE7C7018C5 · BAC7D4E42773072E · 2A98AD009D86D40F · 9FAB4974F9FEBE04 | Tables used |
| D02 | `Downloads\Classic Disgaea 5 Enhanced 1.2.zip` (owner's download, [S18][S35]) | 07CD731223BF8D72 | CD5E 1.2: a replacement `disgaea5.exe` (A8E1FF2E00EF1189) and a full replacement `Data/Database/database_0.dat` (1DABA99D0379184A) |
| D02 | `database_0.dat` | 1DABA99D0379184A | NISPACK archive, 90 tables, obfuscated (each byte nibble-swapped then XOR 0x0F, as recorded in [S35] and phase-notes/063) |
| — | `Documents\My Games\Disgaea5\disgaea5.exe` | 9460A6411699A256 | An exe of the same size as CD5E's but a different hash, beside AutoHotkey scripts and a `Requiem_1.0.1.rar`. Revision unknown (possibly the original exe or another mod's). Not used |

The two zips were extracted to `research/source-notes/gamedata/` (git-ignored). Nothing was downloaded.

## Build match

The owner plays the Steam base game, optionally with one of the two mods.

- **With Overlord V3 or CD5E:** the decoded tables are that setup's own files (D01 loose tables override the base database; D02 replaces it). Exact for those setups. Each mod's variant values in the databases come straight from its table.
- **Base game (no mods): provisional.** No unmodified database is on this PC. Base values are resolved per field (below). Recheck listed in `to-confirm.md` (data-01): if the owner can point to the base install's `Data/Database/database_0.dat`, re-run `gen.cjs` against it and diff.

### Resolving base-game values (gen.cjs)

Per field, in this order:
1. Both mod tables agree → that value.
2. CD5E changelog section 9 ("Evility Rebalance") gives `Slots: A -> B` or `ValueA: A -> B` and the CD5E table holds B → A (the CD5E author's base-game value).
3. Overlord changelog ("Evility Changes", "Semi-Uniques", "Unique Characters") logs a change and the Overlord table holds the new value → the logged old value, or the CD5E row when the Overlord log changes that character.
4. A written source (S11g slots and Mana, S41 slots and class uniques, research/innocents.md caps) equals one of the two → that one.
5. Otherwise → the Overlord value, logged as provisional (Overlord keeps the base game's Evility structure; CD5E rewrote it).

Provisional after resolution: 337 Evility fields (148 Mana, 48 slots, 98 ValueA, 43 ValueB), 42 class/character fields (Celestial Hostess, Asagi (Fake), Sludge and Felynn stat rows; 8 unique-Evility lists: Geese and Izuna (both mods change them), Zeroken, Adell, Pure Flonne, Pricurry, Prinny Overlord, Berserk Usalia), 1 bill approval (Become Battle Buddies with Pleinair!: +100 vs −30). The full list is `source-notes/gamedata/gen-log.json`.

## Tools (source-notes/tools/, private)

- `nispack.cjs`: de-obfuscates and unpacks a NISPACK archive.
- `tables.cjs`: parsers for Skill.dat, HABIT.dat, WishDataBase.dat and char.dat, using the layouts in Overlord's `skill_gui.py`, `habit_gui.py`, `wish_gui.py` and `char_gui.py`.
- `gen.cjs`: resolves values and writes `data/{classes,characters,evilities,innocents,bills}.json`. Deterministic; ids are game ids (`evility-1152`, `class-1090`, `innocent-228`, `bill-114`, `char-60`). Effect text comes from `effects.cjs` (written for this pack, values filled from the data).
- `link.cjs`: adds the one-line "Cards:" links and handbook database lines (idempotent).
- `audit.cjs`: the data audit (research/audit.md).
- `pack-index.cjs`: reads phases and steps.

Re-run: `node nispack.cjs "<cd5e>/Data/Database/database_0.dat" ../gamedata/cd5e/db`, then `node gen.cjs`, `node link.cjs`, `node audit.cjs`.

## Decoded tables and validation

| Table | Used for | Validated against | Result |
|---|---|---|---|
| NISPACK container (D02) | All CD5E tables | Format note [S35]; header magic, 90 entries, every entry within the file; the 13 tables shared with D01 have identical sizes or plausible mod deltas; AttackMap.dat byte-identical in both | Pass |
| Skill.dat (both) | evilities | Overlord: written Chara World tier of 200 generic Evilities [S11g] vs the record's unlock field (0 shop, 1 Demon, 2 Demon Lord, 3 Overlord, 4 Super Overlord) | 200/200 |
| | | CD5E: its own changelog table (364 Evilities found): new slots 275/285, new ValueA 212/220, Chara World tier 213/220 | ~96% |
| | | Overlord: its changelog's 58 parsed Evility lines, new value | 48/58 (misses are lines the parser misreads, e.g. "revenge gain 1->15%" against a different field) |
| | | Resolved base rows vs written slot/Mana pairs [S11g] | 198/214. The 16 misses: both mod tables agree with each other but not with the PS4-era wiki (e.g. Piercing Shot 2 vs 3 slots, the nine weapon Gurus 1 vs 4). Data used; listed in audit.md |
| | | Class rank field vs ranks written in the pack ("Evade Danger from Thief rank 4") | 7/7 written ranks = field + 1; databases show field + 1 |
| char.dat (both) | classes, characters | Overlord changelog stat lines for Logan (HP 32→36, ATK/DEF 16→20): CD5E row holds the old values, Overlord row the new | Exact. Brave ATK/DEF also differ the same way; other logged character changes (uniques, aptitudes) not checked field by field |
| | | Class unique Evilities vs S41's list | Used as tie-break for swapped classes (Gunner, Professor, Shroom, …) |
| | | Six rank records per class family (ids X0–X5), rising stats | 47/47 families |
| HABIT.dat (both) | innocents | Written caps (research/innocents.md) after resolution | 46/46 ordinary types |
| | | Unique ids 201–246 vs "46 from Item God kills"; 51 total | 46 and 51. CD5E row 207 (Caregiver) is renamed "removed", matching its changelog |
| WishDataBase.dat (both) | bills | bills.md costs (Pleinair 100/1,000/10,000; Martial Training 1,000–100,000; All-out Attack! 1,000,000; dispatch chain), via the audit | All 42 stated costs match |
| | | CD5E price 4,294,967,295 = removed (its changelog removes those bills) | 11 rows |

Names are published; no in-game description text is. Effect lines are original, written from what each record's values do.

## Not decoded

- The base-game database itself (not on this PC).
- Enemy and stage tables (`QuestEnemy.dat`, `Enemy_Create_TableDataBase`, `dungeon.dat`): no documented layout in the library. So there is no enemy or boss database, and boss steps keep their written rosters.
- `item.dat` (1,120-byte records): layout not documented by the mod editors in full; no item database.
- Quest.dat (decoded for single fields earlier, [S35][S64]); no quest database.
- Two CD5E characters (Awakened Killia, Awakened Usalia) have no record matched by name; no card. The playable record chosen for characters with several records (Seraphina 40, Usalia 70, Majorita 140, Pleinair 560, Rozalin 710) is an assumption; the extra records are scenario copies.
- Professional Innocent: the record does not say whether its value is critical-hit chance or damage (see audit.md, For the owner).
