# Source manifest — Pokémon Platinum (base pack for the Platinum group)

This pack owns the shared research for `pokemon-platinum`, `pokemon-platinum-renegade-platinum` and `pokemon-platinum-redux` (`research-and-sourcing.md` → Version groups). The hack packs cite these IDs by path.

## Private library

- Location: `source-notes/` (git-ignored)
  - `cap/pokeplatinum/`: sparse clone of the decompilation (S001)
  - `decomp-digest/`: generated digests of S001 (`maps.md` per-map encounters, items, hidden items and trainer parties; `bosses.md` full story and boss parties; `trainers-not-on-maps.md`)
  - `tools/digest.js`: the generator (`node tools/digest.js cap/pokeplatinum decomp-digest`)
  - `notes/`: reader extraction notes, one file per source
  - `raw/`: owner pastes (none yet)
- Restore: `git clone --depth 1 --filter=blob:none --sparse https://github.com/pret/pokeplatinum.git cap/pokeplatinum`, then `git sparse-checkout set res/trainers res/field res/items res/npc_trades res/pokemon/species include/data src/data src`, check out commit `518e4067ae03e4ebf92da7682b238d1e5be8cbd5`, and rerun the digest. Reader notes have no backup; if lost, re-read only the sections a task needs.
- Availability: present (2026-12-13)

## Sources

### S001 — pret/pokeplatinum decompilation

- URL: https://github.com/pret/pokeplatinum (commit 518e406, 2026-12-10)
- Author / underlying source: pret community; the game's own data and code
- Game edition, platform and patch: Platinum US (`platinum.us`)
- Accessed: 2026-12-13
- Capture status: raw (sparse clone of data folders and `src`)
- Capture path: `source-notes/cap/pokeplatinum`
- Capture completeness / missing material: maps (597), trainers (928), items, NPC trades, species, `src`. Not captured: graphics, sound, text banks (`res/text`).
- Reviewed sections: `src/main.c` (soft reset); map events, encounters and trainer data via the digest
- Shared origins / independence: primary game data; independent of every walkthrough
- Original research files and claim IDs: device-compat.md (reset combo), stages.md (levels, items, trainers)
- Evidence locators: file paths in the repo
- Next action: use as the authority for levels, parties, encounters and item placement; walkthroughs supply order and context

### S002 — Bulbapedia, Walkthrough:Pokémon Platinum (all parts)

- URL: https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pok%C3%A9mon_Platinum
- Author / underlying source: Bulbapedia editors
- Game edition, platform and patch: Platinum (all regions)
- Accessed: 2026-12-13
- Capture status: extraction (read in the built-in browser; curl and the fetch tool get 403)
- Capture path: `source-notes/notes/S002-bulbapedia-walkthrough.md`
- Capture completeness / missing material: see the notes file header
- Reviewed sections: see the notes file header
- Shared origins / independence: independent of S003
- Original research files and claim IDs: stages.md
- Evidence locators: part number and section heading
- Next action: full map-by-map review (walkthrough 1 of 2)

### S003 — GameFAQs, Guide and Walkthrough by Drayano (v1.60, 2022)

- URL: https://gamefaqs.gamespot.com/ds/946308-pokemon-platinum-version/faqs/55950
- Author / underlying source: Drayano (also the author of Renegade Platinum)
- Game edition, platform and patch: Platinum US
- Accessed: 2026-12-13
- Capture status: extraction (one ~837k-character page, read in the built-in browser in chunks; curl gets a Cloudflare 403)
- Capture path: `source-notes/notes/S003-gamefaqs-drayano.md`
- Capture completeness / missing material: see the notes file header
- Reviewed sections: see the notes file header
- Shared origins / independence: independent of S002
- Original research files and claim IDs: stages.md, systems.md, missables.md, endgame.md
- Evidence locators: the guide's section codes and headings
- Next action: full map-by-map review (walkthrough 2 of 2)

### S004 — Serebii, Platinum section and Pokéarth (Sinnoh)

- URL: https://www.serebii.net/platinum/ and https://www.serebii.net/pokearth/sinnoh/
- Author / underlying source: Serebii.net
- Game edition, platform and patch: Platinum
- Accessed: 2026-12-13
- Capture status: not captured (curl works)
- Capture path: —
- Reviewed sections: none yet
- Shared origins / independence: independent reference
- Next action: coverage sweep (exclusives, missing Pokémon, gifts, legendaries, Battle Frontier) and system pages

### S070 — RetroAchievements, Pokémon Platinum base set

- URL: https://retroachievements.org (game page for Pokémon Platinum, base set)
- Author / underlying source: set authors on RetroAchievements
- Game edition, platform and patch: Platinum (US ROM hash supported by the set; not checked, per the owner rule)
- Accessed: 2026-12-13 (owner paste; the site blocks the agent)
- Capture status: raw
- Capture path: `source-notes/raw/S070-retroachievements-platinum-p01.md`; part 2 (comments on Jack of All Trades, Home Away from Home, Secret Squares; owner paste 2026-12-13): `source-notes/raw/S070-retroachievements-platinum-p02-comments.md`
- Capture completeness / missing material: the whole base set, 101 achievements with descriptions. Subsets (Oak Challenge, Shiny) not captured: outside the base set.
- Reviewed sections: all 101
- Original research files and claim IDs: coverage.json achievements (original paraphrases)
- Next action: classify each achievement against the scope at the research gate (e.g. ribbons, seals, shiny, birthday, weather); settle "374 obtainable" against coverage-research.md (377)

### S071–S087 — Serebii system pages (per-system sweep)

- URLs: listed with titles and coverage in `systems.md` → "Sources added in this file"
- Accessed: 2026-12-13 (curl, readable)
- Capture status: extraction (read once; findings in systems.md, endgame.md, rates.md)
- Shared origins / independence: one site; independent of S002/S003. Gen-wide mechanics pages (S081–S087) may describe later generations: Platinum-specific numbers were checked against S001 where it mattered.
- Next action: none unless a named gap needs a section

### S088–S089 — decompilation extracts (species data, Frontier sets)

- Underlying source: S001 (same commit); not independent of S001
- Capture path: `source-notes/cap/pokeplatinum`

### S100, S110–S112 — Serebii and Bulbapedia contest pages (batch 3)

- URLs: listed at the end of `stages.md` (S100) and `systems.md` (S110–S112)
- Accessed: 2026-12-13
- Capture status: extraction (read once for named gaps)

### S005 — Owner ROM: Pokémon Platinum (USA) (Rev 1)

- Extracts (2026-12-13): `source-notes/decomp-digest/rom-evolutions.json` (evo.narc, tool `tools/evo.js`) and `rom-learnsets.json` (wotbl.narc, tool `tools/learn.js`); both cross-checked against S001 species data where present.

- Capture path: `source-notes/rom/` (git-ignored; never committed or shared)
- Checked 2026-12-13: 134,217,728 bytes; header title POKEMON PL, game code CPUE, ROM version 1; SHA-1 `0862ec35b24de5c7e2dcb88c9eea0873110d755c` = S001 `platinum.us/rom_rev1.sha1` (Rev 0 would be `ce81046e…dec7`); CRC32 `69d628e8`
- Use: confirms the revision (Rev 1 bugs and patches that require Rev 1); the clean base for checking hack patch CRCs and for comparing hack data against vanilla

- Retrofit 2026-12-17: full decode by `tools/romlib.cjs` (species, moves, TMs, evolutions, learnsets, trainers, encounters, map headers, type chart), validated by `tools/check.cjs` against S001; generates `data/*.json` (`tools/gen.cjs`). See data.md.

### S120 — Renegade Platinum "Move Changes.txt", vanilla-side values

- Location: `../pokemon-platinum-renegade-platinum/research/source-notes/docs/Move Changes.txt` (that pack's library, read only)
- Use: independent check on the decoded move table (33 values; data.md). Written source, not game data

### Other candidates (not yet assigned)

- GameFAQs Platinum guide index: https://gamefaqs.gamespot.com/ds/946308-pokemon-platinum-version/faqs (curl reads the index; individual guides need the built-in browser). Notable: howellgames walkthrough 54062 (3.6 MB), Drayano Legendary FAQ 47678, Battle Frontier FAQ by _nza 56174, Boss Guides 48918 and 57389, Underground FAQ 48281, Sidequest FAQ 48198, EV Training Hotspot Guide 48969.

A full capture is not proof of full review. Different URLs that repeat the same underlying evidence do not count as independent sources.
