# Game data: The Lightning Hack v1.0 (Apr 2026, LEM-HMB)

2026-12-17. The pack's databases are generated from the owner's patched ROM. Every file below is read in place outside the repo. Nothing decoded is committed except the four `data/*.json` cards, which hold numbers and names only.

## Files

| Id | File (outside the repo) | Hash | Build match |
|---|---|---|---|
| P03 | `Downloads/lightning-work/FE7-Lightning-LEM-HMB.gba` (22,278,900 bytes) | SHA-1 `709b8f1e42cdeaafaaef39398ce44d2a03da4b94`, CRC32 `c5d69bf1` | **Yes.** The `[LEM-HMB]` UPS patch (P01) applied to the clean ROM. The output CRC matches the patch's target CRC. The generator refuses to run on any other hash |
| D01 | `Downloads/legacy-work/rom/Fire Emblem (USA, Australia).gba` | SHA-1 `c735fdbb9e8abe19e0c6a44708df19acc962e204`, CRC32 `2a524221` | Clean US ROM, the patch's base. Used for the vanilla comparison and for decoder validation |
| D02 | `Downloads/legacy-work/decomp/` (FE7 US decompilation headers and sources, vanilla S014) | not a single file | Gives struct layouts, enums (classes, items, affinities) and the weapon-lock and heal-amount rules |
| P02 | FEU thread capture (author's changelog, in the vanilla pack's library) | see source-manifest.md | Author's own stat lines for new weapons and classes. Used only as a cross-check |

## Tools (private, `source-notes/tools/`)

- `lt-config.cjs`: paths (env overrides `LT_HACK`, `LT_CLEAN`, `LT_DECOMP`), the expected ROM hash, the 72 played chapter-modes and the playable roster.
- `gen-data.cjs`: writes `data/units.json`, `classes.json`, `items.json`, `chapters.json`. Reads the ROM through `rom-data.cjs` and `rom-enemies.cjs`, the phases and `coverage.json` for step links. Deterministic (two runs give identical files). `--check` writes nothing. Ids are the game's own: `unit-<character id>`, `class-<class id>`, `item-<item id>`, `chapter-<chapter id>-<lh|eh|hh>`, in hex.
- `validate-decoders.cjs`: the independent checks below.
- `audit-data.cjs`: checks the written pack against the data (results in audit.md).
- `add-links.cjs`: adds the card links to boss and recruit steps. Idempotent.

Re-run after any ROM or text change: `node gen-data.cjs`, then `node add-links.cjs`, then `node audit-data.cjs`.

## Decoded tables and validation

| Table (address in the hack) | Used for | Validated against | Sample | Result |
|---|---|---|---|---|
| Class table, repointed to 0x09010D04, 0x54 bytes, ids to 0x90 | classes database; unit Mov and class bases | Clean-ROM decode of the same struct vs the Fire Emblem Wiki class list (vanilla pack capture): bases, Mov, caps, growths, promotion gains | 73 gameplay class rows | 73/73 match |
| Class weapon ranks (same table) | classes database, new classes | Author's class list in P02 (rank letter and weapon types per class) | 15 hack classes, both genders | 15/15 match |
| Character table 0x08BDCE18, 0x34 bytes | units database (bases, growths, ranks, affinity, supports) | Clean-ROM class base + personal base vs the wiki's chapter-page unit cells, matched on name and level, fixed-stat units only | 171 cells | 160/171 match. 7 cells differ by one stat (Ursula Res 28/29, Erk Def, Zugu Lck, Kaim Res, Limstella Res and Con): single-stat slips on the wiki pages. Dart's 4 cells in The Port of Badon are 1–4 higher on five stats, consistent with the page showing a different mode's unit. No pattern points at a decoder offset |
| Item table 0x0900EBA8, 36 bytes, 167 entries | items database | (a) clean decode vs the wiki item list (uses, worth); (b) hack decode vs the author's stat lines in P02 (Mt, hit, wt, crit, uses) | (a) 34 consumables; (b) 17 new weapons | 34/34; 17/17. The author lists Thoron as brave; the ROM's Thoron has no brave flag. The ROM wins (already in delta.md) |
| Magic tables 0x0900C418 (per character: base, growth) and 0x0900C618 (per class: base, enemy growth, cap, promotion gain) | Mag in every stat line | The hook's disassembly reads these addresses (rom-code.md, LT-05); plausibility: casters' Str growth is 5–10% and physical units' Mag growth 5%, with the mixed units (Fiora, Louise, Priscilla, Renault) between, as the author describes the split | 44 units, 75 classes | No independent numeric source exists; layout settled by the code that reads it |
| Unit groups (chapter event pointers, `rom-enemies.cjs`) | chapters database: bosses, starting enemies, reinforcements, drops | Same walker on the clean ROM vs the wiki's chapter pages (the 171 cells above come from this walk); hack vs clean diff matches delta.md's class swaps | 72 chapter-modes | As above |
| Shop lists and chest/village events (`rom-data.cjs`, `rom-events.cjs`) | chapters `shops`, `chests`; items `where` | rom-data.md's shop comparison (LT-08) and the vanilla pack's chapter records | 9 prices and 22 shop lines checked by the audit | 9/9 prices; shop lines in audit.md |
| Promotion item lists (literal pools 0x27500–0x27574) | units and classes `promotion`, items `users` | rom-data.md §6 and handbook 08's table, written from the same read earlier; vanilla lists from the decomp | every promotion item | Match |

## Not decoded, and why

- **Hard Mode Bonus per unit.** The LEM-HMB list at 0x00C9F9EC (which units are exempt) isn't decoded. Chapter cards say how many hidden levels a Hard mode adds; units that start on the enemy side carry a note that their stats on recruitment may sit above the listed bases.
- **Village and event gifts (ITGV).** Not walked by the generator. Items with no other source show "Event gift (not decoded)" and take their first-seen phase from the guide's first mention (Sonia's Ocean Seal, Lyn's-tale gifts).
- **Dancer rings** (Ninian's and Nils's) are listed without their effects.
- **Conditional reinforcements.** The walker follows non-mode branches both ways, so a few listed groups depend on choices or triggers; cards label groups by their trigger.
- **Final part 2 chests**: the map data holds two chests (Wyrmslayer, Hammerne) that the wiki pages don't mention. Listed as map data only.
- **Female labels on new classes** (0x64 onward) come from which character uses each copy (Ursula's Battlemage female, Renault's Warmonk male); the ROM stores no gender flag there.
