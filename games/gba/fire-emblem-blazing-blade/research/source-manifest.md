# Source manifest

## Private library

- Location: source-notes/ (git-ignored)
- Backup/restore: not configured
- Availability: present on the owner's PC (2026-12-10)
- Contents: `cap/feu/<topic-id>.md` (FEU threads as text, first 20 posts or whole thread), `cap/other/` (FE7 Legacy doc text v1.1, FE Wiki version differences wikitext, FEU vetted-list CSV, FEU topic stats), `cap/owner-downloads/` (readmes from the owner's downloads, Blaze and Thunder itch.io page), `raw/` (owner paste files)

Keep credentials and private access links out of this file. If captures are unavailable, record the limit and use existing original research summaries before re-fetching.

## Sources

Survey sources V1–V20 and S1 are listed in `versions.md` → Sources, with captures in `cap/feu/` and `cap/other/`. Stage 2 adds full entries here as sources are reviewed.

### V25 — FE7 Plus readme and changelog

- URL: https://feuniverse.us/t/12603 (download `FE6 + FE7 + FE8.zip`, SHA-1 `94a4165e74e1305439701f497cafc24cd21db3cf`)
- Author / underlying source: Mkol103
- Game edition, platform and patch: FE7 Plus V3.2 (changelog 2023-02-16), US ROM
- Accessed: 2026-12-10 (owner download)
- Capture status: raw
- Capture path: cap/owner-downloads/fe7-plus-*.txt
- Capture completeness / missing material: complete readme and changelog
- Reviewed sections: all FE7 parts
- Original research files and claim IDs: mods.md MOD-01 to MOD-06
- Next action: none

### V26 — Base ROM check

- Owner's file: `Fire Emblem (USA, Australia).zip` → `Fire Emblem (USA, Australia).gba`, 16 MiB, header `FIREEMBLEME AE7E01`, CRC32 `2a524221`, SHA-1 `c735fdbb9e8abe19e0c6a44708df19acc962e204`
- Matches: Legacy readme's required SHA-1; the source CRC of every FE7 Plus, Lightning and Legacy patch (checked 2026-12-10)
- Original research files: mods.md MOD-01; hack packs' source manifests

### D01 — Owner's US ROM, decoded

- File: V26's ROM, copied to `source-notes/rom/fe7u.gba` (SHA-1 `c735fdbb…`, CRC32 `2a524221`)
- Use: primary evidence for unit, class, item, chapter, enemy and boss data (data.md); generator `source-notes/tools/gen-data.cjs`
- Original research files: data.md, audit.md, data/*.json

### D02 — FE7 Plus (JP) ROM, built locally

- Built from D01 with `FE7 (JP).ups` from V25 (patch SHA-1 `f3cf1a0f…`; output SHA-1 `c0fe54b5…`, CRC32 `f6fc178f`, both footer CRCs matched)
- Use: FE7 Plus variants in data/*.json; Plus checks in audit.md

### D03 — FE7 US decomp headers

- Capture: `source-notes/cap/decomp/` (S014; constants, unit and chapter structs, event macros, `src/unit.c`)
- Use: table layouts, enums and the enemy stat model for D01/D02

### S001 — Fire Emblem Wiki, Blazing Blade pages

- URL: https://fireemblemwiki.org/wiki/List_of_chapters_in_Fire_Emblem:_The_Blazing_Blade (and linked pages)
- Author / underlying source: community wiki; enemy and boss data read from the game
- Game edition: US. Every chapter page has **Eliwood Normal / Eliwood Hard / Hector Normal / Hector Hard** tabs for chapter data and enemies, and Normal/Eliwood Hard vs Hector Hard boss tabs
- Accessed: 2026-12-10
- Capture status: raw wikitext (`action=raw`) for the chapter list, every chapter page linked from it (46, plus The Distant Plains and Light part 2), and system pages: gameplay modes, difficulty, support, tactician rank, side quest, arena, secret shop, morph, weapon level, fog, RNG, Sound Room, Support Library, tactician, fortune telling, Link Arena, weather, availability chart, character/class/item/support lists, experience, promotion, stat boosters, bonus damage, rescue, steal, ending
- Capture path: `source-notes/cap/few/raw-*.wiki`; per-chapter extraction (private): `source-notes/few-extract.md` (script: chapter data per tab, recruits, items, enemy level ranges, reinforcements, Hector Hard boss stats)
- Capture completeness / missing material: wikitext only; templates not expanded. Script subpages not captured
- Reviewed sections: extraction run over every chapter page (2026-12-10); map-by-map review pending (stages.md)
- Shared origins / independence: enemy numbers are game data, like Serenes Forest's: one source for numbers, two for interpretation. Strategy sections are the wiki's own
- Next action: stages.md from the extraction, cross-checked against S002 and S005

### S002 — Let's Play Archive, Fire Emblem: Blazing Sword by Artix74

- URL: https://lparchive.org/Fire-Emblem-Blazing-Sword/
- Author: Artix74 (Something Awful LP, 2011, archived 2012)
- Game edition: US. Lyn's and Eliwood's tales, then a Hector's tale run; shows both versions of the split chapters (Lloyd/Kenneth on Eliwood, Linus/Jerme on Hector). Difficulty per part to check
- Accessed: 2026-12-10
- Capture status: raw HTML, all 127 parts (`source-notes/cap/lp/`)
- Capture completeness: text only; screenshots not captured
- Reviewed sections: none yet
- Shared origins: independent playthrough
- Next action: per-chapter cross-check of recruits, items and gaiden conditions against S001

### S003 — Serenes Forest, Blazing Sword section

- URL: https://serenesforest.net/blazing-sword/
- Author: Serenes Forest (data-mined reference)
- Game edition: US unless a page says otherwise. **No chapter guide for FE7** (its chapter-guide URL redirects to Sacred Stones)
- Accessed: 2026-12-10
- Capture status: raw HTML, paced at 9 s per page to stay under the Cloudflare rate limit (FE8 hit error 1015 at about 40 quick requests): characters (average/base stats, boss data, growths, NPC data, recruitment, starting items, supports), classes (bases, growths, caps, promotion gains, terrain), general (FAQ, introduction, prototype), inventory (all weapon types, items, staves), miscellaneous (calculations, chapter maps, character relations, gaiden chapters, hidden treasure, hints and secrets, item locations, rankings, secret shops, shops, sound room, tactician, weather, world map), support script
- Capture path: `source-notes/cap/sf/*.html`
- Reviewed sections: none yet
- Next action: gaiden chapters, recruitment, rankings, hidden treasure, secret shops for missables.md and systems.md

### S005 — Let's Play Archive, Fire Emblem: Blazing Sword by Melth

- URL: https://lparchive.org/Fire-Emblem-Blazing-Sword-(by-Melth)/
- Author: Melth (Something Awful LP, 2015, archived 2017)
- Game edition: US. **Hector Hard Mode, max-ranking run**, with "War Room" mechanics essays per part (HHM enemy bonuses, funds, zero-requirement chapters, weapon EXP, Hammerne and so on)
- Accessed: 2026-12-10
- Capture status: raw HTML, all 57 parts (`source-notes/cap/lpm/`)
- Capture completeness: text only; screenshots not captured
- Reviewed sections: none yet
- Shared origins: independent playthrough. A ranking run optimises turns and funds, so its choices aren't zero-loss-first; use it for HHM facts and map events, not as the route
- Next action: the second complete walkthrough for HHM cross-checks; War Room parts feed systems.md and rates.md

### S014 — FE7 US decompilation (7ucina/fireemblem7u)

- URL: https://github.com/7ucina/fireemblem7u (matching decompilation of Fire Emblem (USA, Australia); last push 2026-10-03)
- Capture: `source-notes/cap/decomp/fe7u-src-hardware.c`
- Reviewed sections: soft-reset code (`src/hardware.c` 876–891, 440–449)
- Original research files: device-compat.md DC-04

### V21: RetroAchievements game page (owner paste)

- URL: retroachievements.org, "Fire Emblem" (GBA) game page (reached via the search link in the paste file)
- Pasted by the owner 2026-12-10; private at `source-notes/raw/V21-ra-fe7-game-p01.md`
- Content: base set, 87 achievements, 730 points, one author; names, points and descriptions (paraphrased in `coverage.json`). Hash list not included
- Reviewed: fully (coverage-notes.md)

A full capture is not proof of full review. Different URLs that repeat the same underlying evidence do not count as independent sources.
