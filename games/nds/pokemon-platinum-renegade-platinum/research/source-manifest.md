# Source manifest — Pokémon Renegade Platinum

Version pack of `pokemon-platinum` (vanilla Platinum owns the shared research: see `games/nds/pokemon-platinum/research/source-manifest.md`, sources S001–S112). This file lists only Renegade Platinum's own sources. Source IDs S200 onward, so they never collide with the base pack.

## Private library

- Location: `research/source-notes/` (git-ignored by `games/**/research/source-notes/`)
  - `docs/`: the 16 official v1.3.0 documentation text files (S200)
  - `notes/`: original-words digests and parsed data (`RP-events-items.md`, `RP-bosses.md`, `RP-pokemon-changes.md` + `.json`, `RP-wild-index.json`, `RP-obtain-wild.json`)
  - `tools/`: parsers (`wild.cjs`, `obtain.cjs`, `parse-pokemon-changes.cjs`)
  - `raw/`: owner pastes (`S201-retroachievements-renegade-p01.md` awaiting paste)
- Restore: re-download S200 with `curl` from the raw.githubusercontent.com URLs below (one file per document name), then rerun the tools: `node tools/wild.cjs`, `node tools/obtain.cjs`, `node tools/parse-pokemon-changes.cjs`. The base pack's library (decomp clone, vanilla ROM, ROM tools) is needed by `obtain.cjs` for vanilla evolution data.
- Availability: present on this machine, 2026-12-13. No backup configured.

## Sources

### S200 — Renegade Platinum v1.3.0 official documentation (Drayano)

- URL: https://github.com/zhenga8533-archive/renegade-platinum-wiki/tree/main/data/documentation (mirror of the text files shipped in `RenegadePlatinumV130.zip`; Drayano also posted them at https://pastebin.com/u/RenegadePlatinum)
- Author / underlying source: Drayano (hack author). The GitHub repo is a third-party mirror; its generated site (zhenga8533.github.io/renegade-platinum-wiki) and fredericdlugi.github.io/platinum-renegade-wiki are both built from these same files, so they are **not** independent evidence.
- Game edition: Renegade Platinum v1.3.0 (16/04/2019, latest release), on the US Platinum ROM (patches for both the "3541" Rev 0 and "4997/4998" Rev 1 dumps; both produce the same ROM)
- Accessed: 2026-12-13
- Capture status: raw (all 16 files, byte-for-byte)
- Capture path: `source-notes/docs/<Document Name>.txt`
- Files: Action Replay Codes, Changelog, Evolution Changes, Forum Post, Frequently Asked Questions, Item Changes, Move Changes, NPC Changes, Patching Guide, Pokemon Changes, Randomise Guide, Special Events, Trade Changes, Trainer Pokemon, Type Changes, Wild Pokemon
- Capture completeness: complete. Checked against the zip's own copies (S202): same content apart from formatting, typo fixes and one added line (Giratina's Griseous Orb, PC:18).
- Reviewed sections: read in full by the main session: Forum Post, FAQ, Patching Guide, Changelog v1.3.0 + v1.2.1, Evolution, Move, Trade, NPC, Type Changes, Item Changes (head). Read in full by bounded readers with digests: Special Events + Item Changes (`notes/RP-events-items.md`), Trainer Pokemon (`notes/RP-bosses.md`), Pokemon Changes (`notes/RP-pokemon-changes.md`). Parsed by script: Wild Pokemon (`notes/RP-wild-index.json`, every area row).
- Not reviewed: Changelog entries before v1.2.1 (superseded; save-fix NPC only matters for saves from v1.0.x), Randomise Guide (out of scope), Action Replay Codes (cheats, out of scope).
- Original research files and claim IDs: `delta.md` (RD-nn), `gate.md`
- Evidence locators: `<file>:<line>`, e.g. `Evolution Changes.txt:40`

### S201 — RetroAchievements "~Hack~ Pokémon Renegade Platinum" set

- URL: https://retroachievements.org/game/16196 (109 achievements, 1,777 points, by Brylefi)
- Capture status: raw (owner paste, 2026-12-13); the site blocks the agent (Cloudflare)
- Capture path: `source-notes/raw/S201-retroachievements-renegade-p01.md`; parsed to `notes/RP-ra.json` by `tools/ra.cjs`
- Reviewed sections: all 109 entries
- Original research files: `coverage.json` achievements (own-words descriptions, `tools/ra-cov.cjs`), gate.md Stage 3 notes

### S202 — Renegade Platinum v1.3.0 patch download (RenegadePlatinumV130.zip)

- URL: https://drive.google.com/drive/folders/1gM7nse4qGKJMkcvlQwf5wPVbXwPcC4XV (Drayano's folder, via the forum post's short link)
- Accessed: 2026-12-13, downloaded with the owner's OK to the owner's Downloads folder; zip SHA-1 `3cc7f834fdf1dea6f020e9f24af9b9294a8e23c6` (no executables inside; the old patcher was dropped from the pack)
- Contents: two base patches, four optional patches with README, the 13 documentation files, changelog, patching PDF
- Capture: documentation copied to `source-notes/docs-official/`; the patched ROM (applied with the pack's own `tools/vcdiff.cjs`) is `source-notes/rom/RenegadePlatinum-v130.nds`; the play ROM with the Speed-up patch is in the owner's Downloads folder. Hashes in `delta.md` RD-01
- Reviewed: file-level diff against vanilla, shops, prices, species data, type chart (`delta.md` RD-90)

### S203 — Nuzlocke University: "The definitive guide to a Renegade Platinum Nuzlocke" (2020)

- URL: https://nuzlockeuniversity.ca/2020/09/22/the-definitive-guide-to-a-renegade-platinum-nuzlocke/
- Capture status: not captured (HTTP 429 on the one fetch, 2026-12-13). Covers only the first three gyms, Nuzlocke-focused; optional supplementary source for boss strategy, not needed for the gate.

### S204 — Renegade Platinum v1.3.0 ROM data (decoded)

- File: `source-notes/rom/RenegadePlatinum-v130.nds` (SHA-1 `d4ee068b…`, the owner's build minus the code-only Speed-up patch)
- Decoded 2026-12-17 by `tools/rpdb.cjs`: species, learnsets, evolutions, moves, TM table, trainers (with computed personality), encounter tables, map headers, name banks. Validation and coverage: `data.md`; validation output `notes/RP-validate.txt`
- Generates `data/*.json` (`tools/gen-db.cjs`); audit `tools/audit-data.cjs` → `audit.md`
- Validation sources: S202 docs (author's sheets) and the base pack's decomp S001 with its vanilla ROM

### Base-pack sources reused (not recaptured)

S001 decompilation (vanilla scripts, systems, Frontier, contests, Underground), S002/S003 vanilla walkthroughs (story structure), S020–S027 device sources, S070 vanilla RetroAchievements set, S071–S112 system sources. See the base manifest.
