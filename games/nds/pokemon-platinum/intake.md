# Intake — Pokémon Platinum

Recorded 2026-12-12 (Stage 1). One of three version packs grouped under `pokemon-platinum`: vanilla Platinum (base), Renegade Platinum and Platinum Redux. Each has its own intake; the shared answers are the same in all three. The versions survey is in `games/nds/pokemon-platinum/research/versions.md`.

- **Edition / version / DLC:** Nintendo DS, North American (US) English release, unpatched. No DLC. **Owner ROM checked 2026-12-13: US Rev 1** (game code CPUE, ROM version 1), SHA-1 `0862ec35b24de5c7e2dcb88c9eea0873110d755c`, CRC32 `69d628e8`. It matches the decompilation's Rev 1 hash exactly (S001 `platinum.us/rom_rev1.sha1`). See `research/source-manifest.md` S005.
- **Mods planned:** none chosen yet. Stage 2 lists the notable quality-of-life patches for plain Platinum, with what each changes, and the owner picks.
- **Already tested on the Steam Deck?:** no (agent researches the DS emulator, its settings and the single-screen layout in Stage 2). Target changed from the Odin 3 Portal to the Steam Deck on 2026-12-13.
- **Difficulty:** the hardest settings the game itself offers, and nothing else (owner, 2026-12-12). Pokémon has no difficulty menu, so "max" is the in-game options: **Battle Style: Set** (no free switch after a knockout), plus any difficulty option the version adds (checked in Stage 2). **No self-imposed rules:** no level caps, no item bans, no Nuzlocke-style limits.
  - **Training stays sensible:** recommended levels and grinds are what's efficient for the whole run, never brute-force overlevelling (no "level to 80 for a level 30 gym"). Strategy, team building and type matchups do the work; grinding is only as much as the next fights and the 100% goal actually need.
- **Permadeath policy:** n/a. **No zero-loss rule** (owner, 2026-12-12): fainted Pokémon and lost battles are fine and follow the game's own rules (blackout to the last Pokémon Center), then retry. No resets after a loss.
- **Save discipline:** in-game saves only, no save states or rewind (fixed owner rule)
  - Reset method: the game's soft reset (DS Pokémon: L + R + Start + Select, confirmed in Stage 2) or the emulator's core restart. Stage 2 checks no hotkey collides with it.
  - **Resetting for good one-time Pokémon: allowed** (owner, 2026-12-12). Before a legendary, static encounter or gift Pokémon, save and soft reset until it has a good nature and stats. Always an **optional, skippable** step with a concrete done condition and a fallback. Never used to undo a lost battle or a bad turn.
  - Native PC games: save-file restores: n/a (emulated)
- **100% scope** (owner accepted, 2026-12-12): story and post-game; the National Pokédex as far as one cartridge allows: everything obtainable in this game alone. Pokémon that need trading, another game (Diamond/Pearl exclusives, Pal Park from GBA games) or a past distribution event are excluded with a reason in `coverage.json`; every Battle Frontier gold print; every Trainer Card star; every legendary; the RetroAchievements set for this version (if one exists) as **checklist content only** (no account, no Hardcore, no automatic unlocks). Breeding and stat training (IVs, and EVs where the version has them) for the Battle Frontier are **optional grinds**, each skippable with what it grants and what skipping changes.
- **Research gate decisions (owner, 2026-12-13):** starter **Chimchar** (the Turtwig and Piplup lines are excluded from the Pokédex checklist); calendar-gated content (swarms, Trophy Garden, honey trees) is kept as daily, skippable post-game steps; the console clock is **never changed** (classed as an exploit); every RetroAchievement possible on one cartridge is kept as an optional, skippable checklist item except "Shiny Hunter"; vanilla is played **unpatched**.
- **Grind types to de-prioritise:** none
- **Exploit policy:** standard (actual exploits and bugs excluded; every intended system is fair game, see guide-authoring.md)
- **Prior experience:** treated as **never played** (owner rule, every game). The handbook teaches everything from scratch.
- **Starting point:** new game (fresh file)
- **Writing order:** vanilla Platinum first (its handbook is the base the hacks build on), then Renegade Platinum, then Platinum Redux. Research is shared across the group, not repeated.
- **Extra spoiler notes:** default progressive reveal
