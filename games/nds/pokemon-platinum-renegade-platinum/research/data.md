# Game data — Pokémon Renegade Platinum v1.3.0

Data retrofit for hard rule 16 (2026-12-16/17). The game's own files are readable and decoded; they are the primary evidence for every fact below.

## Files

| File | Hash (SHA-1) | Build | Matches the owner's build? |
|---|---|---|---|
| `source-notes/rom/RenegadePlatinum-v130.nds` (decoded) | `d4ee068b7e0a19a848436369f145e3154afe13ca` | RP v1.3.0 "Complete", 4997 patch on US Rev 1 (`delta.md` RD-01) | Yes for all data: the owner plays this ROM plus the Speed-up patch (`b26f7412…`, Downloads). Every file in the two ROMs' file systems is byte-identical; Speed-up changes 22 code bytes only (checked by `validate-data.cjs`) |
| Vanilla US Platinum Rev 1 (base pack's library) | `0862ec35b24de5c7e2dcb88c9eea0873110d755c` | Patch source | Used only to validate the decoders |
| pokeplatinum decomp (base pack's capture, commit `518e406`) | — | Vanilla | Struct layouts and vanilla source data for validation |
| Drayano's v1.3.0 docs (`source-notes/docs-official/`, S202) | — | RP v1.3.0 | The author's own sheets: independent check for RP values |

No decomp exists for the hack. The Speed-up mod changes no data, so the databases need no mod variants.

## Tools (`source-notes/tools/`, private)

- `rpdb.cjs`: decoder library (file system, NARC, text banks including packed trainer names, species, learnsets, evolutions, moves, TM table, trainers with personality, encounter tables, map headers).
- `validate-data.cjs`: runs every check below; last output in `notes/RP-validate.txt`.
- `gen-db.cjs`: writes `data/pokemon.json`, `data/moves.json`, `data/teams.json` (deterministic: two runs give identical files). Entry ids: `species-NNN` (National Dex / personal index), `move-NNN` (move id), `team-NNN` (trainer id).
- `link-steps.cjs` (+ `link-manual.json`): adds team-card lines to boss steps and roster links to collect steps.
- `audit-data.cjs`: data audit of the written pack (`audit.md`).

## Decoded tables and their validation

| Table (ROM file) | Used for | Validation | Result |
|---|---|---|---|
| Species data (`poketool/personal/pl_personal.narc`, 44-byte SpeciesData) | types, abilities, base stats, TM compatibility | RP stats vs PokemonChanges "Complete/new" rows; types vs its type rows; abilities vs its ability rows | stats 125/125, types 29/29, abilities 220/222 (Cyndaquil/Quilava: ROM Adaptability, doc Flash Fire; ROM wins) |
| Level-up learnsets (`wotbl.narc`) | `level` field, default trainer moves | full lists vs PokemonChanges for 492 species | 479/492 identical; 13 differ (Snorlax, Meganium, Flaaffy, Bellossom, Octillery, Gardevoir, Wailord, Castform and 5 more): ROM wins |
| Evolutions (`evo.narc`) | `evolution` field, audit | Skorupi Lv. 30 matches EvolutionChanges:51; methods per decomp `evolution_methods` | spot checks agree |
| Moves (`poketool/waza/pl_waza_tbl.narc`, 16-byte MoveTable) | moves database | RP values vs MoveChanges "new" side; vanilla vs its "old" side | 36/37 (Cross Poison PP: ROM 10, doc 15); vanilla 32/37 (doc's old column is not always Platinum's) |
| TM/HM table (arm9, anchored on the HM block) | `machine` fields | vanilla decode vs decomp `res/items/data/tm*.json` | 100/100; RP's six new TMs read from its own table |
| Trainer headers and parties (`trdata.narc`, `trpoke.narc`) | teams database | vanilla decode vs decomp `res/trainers/data/*.json` (class, double flag, species, level, item, moves); RP boss sets vs TrainerPokemon detail rows | 927/927 vanilla; RP 431/437 boss sets (6 doc rows have items or moves the ROM lacks, e.g. Cheryl's Sitrus Berries) |
| Trainer personality (computed as `TrainerData_BuildParty` does) | nature check, ability slot | RP natures vs TrainerPokemon | 188/193; abilities 421/431 (personality is always even, so every trainer Pokémon has its first ability, as `05-boss-ai` says) |
| Encounter tables (`fielddata/encountdata/pl_enc_data.narc`, 424-byte WildEncounters; RP member 166 is stored 44 bytes short and is zero-padded) | `catch`/`location` fields | vanilla vs decomp encounter JSON (all slots); RP aggregated Day and Surf tables vs WildPokemon | 158/158 vanilla; RP Day 81/82, Surf 44/49 |
| Map headers (arm9, 24 bytes each) | encounter table → location name | names read from text bank 433 | used as is |
| Text banks 392, 412, 433, 610, 618, 619, 647 | item, species, location, ability, trainer, class, move names | names match the docs (RP's 11 replaced moves show their new names) | one packed trainer name loses its "&" (Tara & Tim), fixed in the generator |

Sample sizes are the denominators above. The type chart is the vanilla overlay-16 table (byte-identical in RP); RP adds Fairy by code hooks that were not located (`delta.md` SY-01), so the Fairy rows in the `weak` field use the Gen 6 matchups the author documents (Type Changes). Rotom forms and other alternate forms are not given their own cards.

## Not decoded

- **Frontier facilities** (Tower, Factory, Arcade, Castle, Hall sets and Brains): separate frontier data, unchanged from Platinum per the author; no team cards. Frontier and League-challenge steps (`f01`–`f17`, `n01`–`n06`, `k01`) carry no team line.
- **Honey trees, Great Marsh, Trophy Garden and swarm schedules**: held outside the encounter NARC; those species' cards link their steps but list no wild odds for those places.
- **Map scripts**: gifts, trades and events come from the pack's steps (coverage links), not from a script decode.
- **Trainer → map placement**: trainers are placed in areas by matching their party against Trainer Pokemon.txt (773 of 885 matched); the other 112 show "Not listed by area" and take the phase that first names them (57 fall back to the Pokémon League phase so they stay hidden until late).
