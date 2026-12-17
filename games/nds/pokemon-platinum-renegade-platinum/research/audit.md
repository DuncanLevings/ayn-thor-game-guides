# Data audit — Pokémon Renegade Platinum

Run with `source-notes/tools/audit-data.cjs` against the decoded v1.3.0 ROM (`data.md`). Re-run after edits.

## 2026-12-17 run

| Check | Count |
|---|---|
| `db:` links in phases and handbook (all resolve; none points at a card hidden at that phase) | 579 |
| TMxx/HMxx names checked against the ROM's TM table | 144 |
| "becomes X at level N" evolution claims | 5 |
| Boss threat entries (species, level) checked against the linked team cards | 474 |
| Boss moves checked | 734 |
| Boss held items checked | 30 |
| "1 encounter in N" odds checked | 2 |
| Pokédex entries with a wild table / reached by evolution or breeding / gift, event or special area only | 309 / 145 / 39 |

## Databases

- `pokemon` 493 cards, `moves` 467, `teams` 885 (Trainer 537, Named trainer 85, Team Galactic 78, Rematch 138, Elite Four 22, Gym Leader 17, Champion 5, Frontier Brain 3). 1.8 MB compiled.
- Boss steps with a team-card line: 86 of 107 (21 have none: two wild legendaries, frontier streaks, League challenge runs and the Battle Marathon). 34 boss matches were set by hand in `link-manual.json` (starter variants for a Chimchar player, the Elite Four's four random teams, Cheryl and Mira's real fights, Battleground rematches…), and 6 frontier streaks were left without a card on purpose.
- Collect steps: 462 roster links added to existing bold names.
- Handbook: 02, 05, 11, 13 got one line each pointing at the databases.

## Text fixes (data plainly contradicted the text)

- `s01-twinleaf-to-jubilife-barry-201`: Barry's level 5 Piplup knows only Pound and Growl (trainer data sets those two moves); the text said it had Bubble.
- `s03-floaroma-windworks` (Skorupi trade): Skorupi evolves at level 30, not 40 (evolution data; Evolution Changes:51 agrees).
- `s04-eterna-forest-cheryl`: Cheryl's Drifloon and Chansey hold no item. The author's sheet lists Sitrus Berries, but both of her ROM teams (608 and 1064) set none; Unburden therefore never triggers.
- `s26-galactic-hq-cyrus`: Cyrus's Weavile has Ice Shard, not Icicle Crash (the author's sheet says Icicle Crash; the ROM's move is Ice Shard, which fits its Technician ability).

## Checked and not errors

- Candice's Abomasnow "starts Hail" and Bertha's Tyranitar/Hippowdon "start a Sandstorm": abilities, not moves.
- `05-boss-ai` "enemy Pokémon always have their first ability": confirmed. The game's trainer personality is always even, so the first ability slot is used for all 2,463 trainer Pokémon with two abilities.

## Author's sheet vs ROM (ROM wins, recorded for reference)

Cyndaquil/Quilava first ability (Adaptability in ROM), 13 level-up lists, Cross Poison PP 10, 6 boss sets, 5 natures, 10 abilities, 1 Day and 5 Surf tables. Details: `source-notes/notes/RP-validate.txt`.

## For the owner

Nothing found that would change the route, a step's order, a missable deadline or a strategy.
