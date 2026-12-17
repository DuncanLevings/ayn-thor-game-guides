# Data audit — FE7 Legacy v1.1

2026-12-17. `source-notes/tools/audit-data.cjs` against `data/*.json` and the decoded ROM (D01, see data.md). Re-run after any content change.

## Counts

| Check | Checked | Agrees with the data | Findings |
|---|---|---|---|
| Bold item-like names in phases and handbook | 962 | 938 | 3 spellings fixed (below); the rest are plurals and generic words (Swords, Gems, Staff, Hotkeys) or the removed Ocean Seal named as removed |
| Item prices next to an item name | 8 | 7 | 1 false positive: the 30,000 G next to the White Gem is a gem threshold, not a price |
| Stat-booster table rows | 9 | 9 after the fix | Goddess Icon (fixed) |
| "level N Class" statements | 20 | 17 | 3 false positives: Bartre's own level (an ally), not an enemy |
| Boss names in boss-step titles | 57 | 55 | 2 false positives: Merlinus, the escort in the peddler chapter, isn't an enemy |
| Items named in `grants=` | 178 | 177 | 1 false positive: Lyn's gem comes from the tale-end routine |
| Recruits with a unit card linking their step | 44 | 44 | none |
| Decoder rows against the author's doc | 89 unit rows, 70 weapons | 77, 67 | All explained by the v1.1 changelog except Erk's Spd growth (data.md) |

## Text fixes made

- **Goddess Icon is Lck +3** in Legacy (vanilla +2): handbook 07 booster table and its note, eh-03 (Erk's talk), eh-08 (18x ruin `grants`), hh-27 (`grants`).
- **In-game spellings**: Dracoshield → **Dragonshield** (also the clean ROM's name), Knave's Seal → **Knaves Seal**, Speedwing → **Speedwings**, on 48 changed lines in phases and handbook (02, 07, 08, 11). Step ids untouched.
- **Wind Edge price**: 3,400 G (85 G a use × 40), not the changelog's 3,600 G: handbook 02 and 06, delta.md.
- **Nosferatu is a dark tome** (both ROMs), not light: handbook 06.
- **Lord seal**: promotes Eliwood or Hector only, not Lyn; no chest, shop, village or battle enemy gives one on the route (only a cutscene copy of Sonia carries it): handbook 02 and 08. The item card says the same.
- **Emblem seal card** follows the Stage 5 code check (no bonus), not its description.

## Links added

- 130 `Data:` lines: every chapter-clear step and boss step links its chapter card (72 cards, all linked); every recruit step links the unit card (spoilered where the step spoilers the name).
- Handbook 05, 06, 07, 08, 09 and 11 each gained one line linking the database they describe.

## For the owner

- **Recover's range**: Legacy's item data gives Recover range 1–3 (vanilla 1). The guide still says it heals an adjacent ally, because the staff-targeting code wasn't traced. If it does reach three tiles, healer positioning in late maps could be looser. Listed in to-confirm.md.
- Nothing else in the data contradicts the route, a step's order, a missable deadline or a strategy.

## False positives kept in the report

The script prints them each run; they are listed above so a later run isn't mistaken for new findings.
