# Game data — Pokémon Platinum (US, Rev 1)

Retrofit to the "Game data first" rule, 2026-12-17. This pack is the base of the Platinum group; its decoders are meant for reuse by the Renegade and Redux packs.

## What is readable

| Source | Id | Build | Matches the owner's build? |
|---|---|---|---|
| Owner ROM `source-notes/rom/Pokemon - Platinum Version (USA) (Rev 1).nds` | S005 | header POKEMON PL, CPUE, ROM version 1; 134,217,728 bytes; SHA-1 `0862ec35b24de5c7e2dcb88c9eea0873110d755c` (= the decomp's `rom_rev1.sha1`) | Yes: the owner plays this unpatched US Rev 1 (intake.md) |
| pret/pokeplatinum decompilation, `source-notes/cap/pokeplatinum` + `cap/species` | S001 | commit `518e4067ae03e4ebf92da7682b238d1e5be8cbd5`, target `platinum.us` | Same game (US); used as the independent check for every ROM decoder, and as the source of trainer placement |
| Renegade Platinum author's "Move Changes.txt" (left-hand, vanilla values) | S120 | v1.3.0 notes, held by the Renegade pack, read only | Written source: a check on move values only |

Nothing was downloaded. No ROM, dump or extracted text leaves `source-notes/`.

## Tools (`source-notes/tools/`, git-ignored)

- `romlib.cjs`: decoders for the ROM (uses the Renegade pack's `narc.cjs` and `msg.cjs` read-only, plus its own 9-bit compressed-string reader for trainer names).
- `check.cjs`: validates every decoder against the decomp. Re-run after any change.
- `gen.cjs`: writes `data/pokemon.json`, `data/moves.json`, `data/teams.json`. Deterministic (two runs, identical hashes). Ids: `slot-NNN` = national species number, `move-NNN` = move number, `team-NNN` = trainer number. Helpers: `packlib.cjs` (reads phases, steps, coverage), `effects.cjs` (original one-line effect text per battle-effect id), `bosses.cjs` (boss step → trainer constants).
- `link.cjs`: the linking pass (idempotent). `audit.cjs`: the data audit; writes `audit-findings.json`.
- Older one-off extractors (`evo.js`, `learn.js`, `moves.js`, `tmcompat.cjs`, `digest.js`) are superseded by `romlib.cjs` but kept for the existing digests.

## Decoded tables and their validation

| Table (ROM file) | Check | Sample | Result |
|---|---|---|---|
| Species names (msg bank 412), move names (647), ability names (610) | decomp constants | 493 / 467 / 123 | all match |
| Item names (bank 392) | decomp constants | 466 | 443 match; the rest are naming only (X Defend vs `X_DEFENSE`, unused `???` slots) |
| Base stats, types, abilities, catch rate (`pl_personal.narc`) | decomp species JSON | 493 species × 4 fields | all match |
| Level-up moves (`wotbl.narc`) | decomp species JSON | 493 | all match |
| TM/HM compatibility (personal bits 0x1C) | decomp species JSON | 493 | all match |
| Evolutions (`evo.narc`) | decomp species JSON | 493 | all match |
| TM/HM → move (arm9 `sTMHMMoves`) | decomp `res/items/data/tm*.json`, `hm*.json` | 100 | all match |
| Move table (`pl_waza_tbl.narc`, struct from `include/move_table.h`) | S120 vanilla-side values | 33 values | 31 match. Chatter 60 vs 65 and Shadow Claw 70 vs 65: the ROM's values are the Gen 4 ones; the doc's left column carries later-generation numbers there. Move ids and names: 467/467 vs decomp |
| Type chart (overlay 16 triples) | the pack's own matchup chart in game.json | 289 attacker/defender pairs | all match |
| Trainers (`trdata.narc`, `trpoke.narc`, names bank 618) | decomp `res/trainers/data` | 927 trainers; 1,878 party slots (species, level, item); 690 custom move sets | all match |
| Trainer default moves | Gen 4 rule (last four level-up moves at that level), same as the Renegade pack's `trainer.cjs` | — | rule, not data; cards mark these "(level-up moves)" |
| Trainer abilities | decomp `src/trainer_data.c` + `src/pokemon.c`: the trainer personality ends in 120 or 136, both even, so the first ability is always used | — | settled from code; cards state one ability |
| Map headers (arm9 0xE601C, 24-byte records) | decomp `header.json` location labels | 593 | all match |
| Wild encounters (`pl_enc_data.narc`, 424-byte records) | decomp `encounters.json` | 154 tables: land, day/night, swarm, radar, Surf, three rods | all match. 4 Turnback Cave rooms have no table id in their header; gen.cjs finds the identical ROM table by content |
| Trainers placed on maps (zone_event objects, script 3000 + id − 1) | decomp `events.json` | 87 maps | all match |

Encounter odds use the Gen 4 slot weights (land 20/20/10/10/10/10/5/5/4/4/1/1; water 60/30/5/4/1; day and night replace slots 3–4, swarms 1–2, the Poké Radar 5, 6, 11, 12). Cards say "listed" odds: where an area spans several maps (floors, rooms), the card shows the best single map.

## Not decoded, and why

- **Honey trees, Great Marsh, Trophy Garden and Turnback Cave's special draws**: separate tables and scripted draws (`encdata_ex` and scripts); not needed for the cards because the route's own steps cover them. Species found only there show their catch step with no wild line.
- **GBA dual-slot encounters**: decoded but left off the cards; the pack excludes Pal Park and dual-slot play.
- **Battle Frontier trainers and Frontier Brains**: not in `trdata`; their steps carry no team card.
- **Script-chosen battles** (rival and partner variants by starter): placed from the decomp's trainer names; the route's rival cards are the variant facing a Chimchar player.
- **Shops, item balls, move tutors**: not turned into databases in this pass (no item database in the Pokémon set).

## Databases built

| Database | Entries | Notes |
|---|---|---|
| `pokemon` | 493 | typing, abilities, stats, weaknesses (ROM chart), evolution with links, level-up moves with links, machines; `catch` links the first step that collects it, then up to three wild areas; excluded species show the coverage reason |
| `moves` | 467 | type, category, power, accuracy, PP, priority, machine, effect (written fresh from the battle-effect id and chance) |
| `teams` | 722 | every placed trainer, rematches, Battleground, rivals (all three starter variants), tag partners; 205 dummy, unused or never-fought trainer records left out (Beauty Lindsay in the Eterna Gym is flagged beaten by script) |

Compiled size: about 1.4 MB for the three files.
