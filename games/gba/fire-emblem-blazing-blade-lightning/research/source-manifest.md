# Source manifest: The Lightning Hack v1.0 (Apr 2026)

This is a version pack (`research-and-sourcing.md` → Version groups). Base-game sources (Fire Emblem Wiki, Serenes Forest, the two LPs, the FE7 decompilation) live in the vanilla pack's manifest (`../../fire-emblem-blazing-blade/research/source-manifest.md`). They are read from its library and never captured again. This manifest lists only The Lightning Hack's own sources.

## Private library

This pack's `research/source-notes/` is git-ignored. It holds:
- `rom-code.md`: battle formulas, Magic, Hard Mode Bonus, supports, stealing, EXP, modes, saves, deploy slots, the 19xx gate and Hold L (LT-05). Ends with main-session corrections.
- `rom-data.md`: items, the class table (145 entries), characters with Magic, promotion lists and shops (LT-08).
- `rom-events.md`: chapter flow, recruits, gifts, drops, the new 31x secret shop and Hard deploy counts (LT-07).
- `rom-enemies.md`: enemy armies per chapter for Lyn, Eliwood and Hector Hard, clean vs hack (LT-06).
- `tools/`: Node readers, adapted from the Blaze and Thunder pack's (`lt-*` and `rom-*.cjs`). New ones: `ups-apply.cjs`, `lt-msg.cjs`, `lt-notes.cjs`, `rom-unitgroups.cjs`, `deploy-slots.cjs`.
- `tools/gen-data.cjs`, `validate-decoders.cjs`, `audit-data.cjs`, `add-links.cjs`, `lt-config.cjs`: the database generator and its checks (D03, data.md).
- `raw/`: owner paste files (B01).

The survey captures stay in the vanilla pack: the FEU thread is at `../../fire-emblem-blazing-blade/research/source-notes/cap/feu/36315.md`, the credits file at `cap/owner-downloads/fe7-lightning-README-CREDITS.txt`.

ROMs stay outside the repo and are never copied in. `C:/Users/Duncan Levings/Downloads/lightning-work/` holds:
- the patched ROMs: `FE7-Lightning-LEM-HMB.gba`, plus `FE7-Lightning-base.gba` for the LEM-HMB comparison;
- the extracted archive (`archive/`);
- the army dumps (`clean-groups.json`, `lightning-groups.json`, `report-raw.md`).

The clean ROM is in `../legacy-work/rom/` and the decomp headers in `../legacy-work/decomp/`.

**Restore:** re-download the 7z (P01), extract it with 7-Zip, and apply the `[LEM-HMB]` patch to the clean US ROM with any UPS patcher (or `tools/ups-apply.cjs`). The output must have CRC32 `c5d69bf1`. Then re-run the tools on both ROMs.

Availability: present on the owner's PC (2026-12-11).

## Sources

### P01: Patch archive and credits file (the author's own)

- Owner's download: `Fire Emblem 7 - The Lightning Hack.7z` (SHA-1 `300081df0153f2a782c9f47e1cda92f30643cfb6`), files dated 2026-04-27. That's the deployment-slot update, the last one in P02.
- Four UPS patches. The **supported one is `Fire Emblem 7 - The Lightning Hack [LEM-HMB].ups`** (SHA-1 `9cd0e870fc4c1ca1be544ddf5f527bffb69d359f`).
  - Source CRC32 `2a524221` (the clean US ROM, vanilla V26). Target CRC32 `c5d69bf1`.
  - The base patch (SHA-1 `e72a09ec898ffe66c377d5abdbe6032f2ffb86d6`) gives CRC32 `54519749`.
  - The `[FG]` patches (fixed growths) weren't applied.
- Patched 2026-12-11 with `tools/ups-apply.cjs`. Both outputs match their footer CRCs.
  - LEM-HMB output: 22,278,900 bytes, SHA-1 `709b8f1e42cdeaafaaef39398ce44d2a03da4b94`.
  - Base output: SHA-1 `820c54f67a9cb1a1fd534f8db9af1a75a41e170f`.
  - Header unchanged (`FIREEMBLEME`, `AE7E`).
- `README-CREDITS.txt` (SHA-1 `e041bf9ea651324cb1e3de10cd0d619b2ba9a3df`): what `[FG]` and `[LEM-HMB]` mean, and the full patch and asset credit list. It names the engine patches behind the code changes (Magic Separation, Melee And Magic Fix, Anima Weapon Triangle, Map Danger Zone, HP Bars, Hold L, Gain Support At Various Ranges, Stat/Class Expansion, Make Stolen Items Droppable, Casual Mode, Change Effectiveness Damage, Unlock Mode Select, Tutorial Disabler, Unlock Sound Room, Skip Opening, Enemy HMBs in Lyn/Eliwood Hard). Read in full 2026-12-11.
- Used for: LT-01, device-compat.md, delta.md.

### P02: FEU thread "Fire Emblem - The Lightning Hack" (the author's changelog)

- https://feuniverse.us/t/36315: 40 posts from 2026-03-07 to 2026-04-27, titled "[COMPLETE]".
- Capture: vanilla pack `cap/feu/36315.md`, all 40 posts as text (2026-12-10). Reviewed in full 2026-12-11.
- Version history from the author's posts:
  - first upload (2026-03-07), with a Bolt Axe range fix the same day;
  - the 19x Bolting freeze fix plus Hold L and battle stats (03-11);
  - **v1.0** (03-14): portraits, Casual Mode, FG, the Fiora and Karla talks, the 19xx threshold;
  - the Pascal and palette fixes (03-15);
  - descriptions (03-16);
  - the LEM-HMB variants added (03-19);
  - final fixes (03-25);
  - Soldier Skill, early Pegasi lances, Lloyd/Linus/Jerme Magic (04-19);
  - **more Hard deployment slots** (04-27).
- Post 39 links a player's playthrough. The link wasn't captured, and the web search (below) didn't find it.
- Players' reports, all leads: Lyn Hard felt too easy before LEM-HMB (post 23); False Friends Pegasi crit Eliwood (post 33).
- Used for: delta.md (which changes to look for in the ROM), and the LT-B bugs.

### P03: Patched ROM (read in place)

- The P01 output, compared with the clean ROM (vanilla V26). The FE7 US decompilation (vanilla S014) gives each vanilla table's and function's meaning.
- Layout: LT-04. Reads: `rom-code.md`, `rom-data.md`, `rom-events.md`, `rom-enemies.md`.

### D01: Clean US ROM (owner's file, read in place)

- `Downloads/legacy-work/rom/Fire Emblem (USA, Australia).gba`, SHA-1 c735fdbb9e8abe19e0c6a44708df19acc962e204. The patch base; used for the vanilla comparison and for decoder validation (data.md).

### D02: FE7 decompilation headers (vanilla S014, local copy)

- `Downloads/legacy-work/decomp/`. Struct layouts and enums for the generator.

### D03: Generated databases (2026-12-17)

- `data/units.json`, `classes.json`, `items.json`, `chapters.json`, written by `source-notes/tools/gen-data.cjs` from P03 (hash-checked). Validation, gaps and re-run order: data.md. Text checks: audit.md.

### B01: RetroAchievements search for a Lightning Hack set (owner paste)

- https://retroachievements.org/gameSearch?title=Lightning. Blocked for agents (a site rule, see the registry).
- Paste file `source-notes/raw/B01-ra-lightning-search-p01.md`, awaiting your paste.
- Web searches (2026-12-11) found no set for this hack, but that isn't conclusive.

### Searched, nothing found (2026-12-11)

- Web searches for walkthroughs, Let's Plays and videos of The Lightning Hack found only the FEU thread. **No third-party walkthrough exists.**
- The two-source rule for maps is met two ways:
  - The vanilla pack's two LPs cover everything the hack keeps. The ROM shows armies, flow and map layouts identical to vanilla apart from the listed swaps (LT-06, LT-07).
  - The ROM (P03) covers everything the hack changes.

A full capture is not proof of full review. Different URLs that repeat the same underlying evidence do not count as independent sources. P01 and P02 share one origin (the author). P03 is the game itself and wins any conflict.
