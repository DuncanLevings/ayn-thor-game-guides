# Intake — Fire Emblem: The Sacred Stones: Reforged

Recorded 2026-12-09 (Stage 1); **owner-approved 2026-12-09**. Versions survey is settled in the base pack (`../fire-emblem-sacred-stones/research/versions.md`, row Reforged, source V1). Owner decisions that carry over from the vanilla intake are marked "as vanilla".

- **Edition / version / DLC:** *Sacred Stones Reforged* (Struedelmuffin, released Nov 2024) applied as a UPS patch to the clean US ROM ("Fire Emblem: The Sacred Stones (USA)", SHA-1 `c25b145e37456171ada4b0d440bf88a19f4d509f`, the base pack's `00-setup-rom-check`). Target version **v1.0.4**, the latest in the FEU thread's changelog (V1). The thread's only download is a Dropbox file named `Sacred-Stones-Reforged-1.0.ups`; its version, base ROM and checksum are unstated. The owner downloaded `Sacred Stones Reforged (1.0.4).ups` (2026-12-09); it applies to the clean US ROM with matching UPS checksums (patch and patched-ROM SHA-1 in `research/source-manifest.md` → R-S02). Stage 2 confirms the in-game version and checks the Discord for a newer build.
- **Mods planned:** none. Reforged is a whole-ROM hack; Sacred Stones Plus can't be stacked on it.
- **Already tested on the Odin 3 Portal?:** no. Expected to run like vanilla (RetroArch + mGBA, base pack DC-01); Stage 2 checks the patched ROM boots there and whether Reforged's save handling differs.
- **Difficulty:** **Lunatic** (owner, 2026-12-09), the hardest of Reforged's Normal / Hard / Lunatic. All targets and strategies are calibrated for Lunatic. Owner rule on top: **no one dies** except deaths the story forces (as vanilla).
- **Iron Mode (enforced ironman option):** **Off** (owner, 2026-12-09, after the Stage 2 finding in `research/state.md`: Iron Mode forbids resetting to undo a death and blocks a new save file while a suspend exists, which conflicts with zero-loss and the route-split save copy).
- **Permadeath policy:** **zero-loss** (as vanilla). Any unit death means a reset and reload. Scripted story deaths don't count.
- **Save discipline:** in-game saves only, no save states or rewind (fixed owner rule).
  - Reset method: as vanilla. Primary reset is RetroArch's Reset Content on R3; the in-game soft reset is the fallback. Stage 2 checks that Reforged keeps the vanilla soft-reset combo (base pack DC-04).
  - Game-native undo: **death-only** (as vanilla). After a death or a lost map, reset and Resume or Restart Chapter. Never reset to reroll level-ups, crits, hits, drops, fishing or a bad turn.
  - Native PC games: save-file restores: n/a (emulated).
- **RetroAchievements:** checklist content only (as vanilla). **No Reforged set exists** (owner checked retroachievements.org, 2026-12-09; vanilla sets are tied to the unmodified ROM and don't load on the patched one), so coverage comes from the 100% audit alone.
- **100% scope:** as vanilla: **both story routes** on Lunatic as two playthroughs (Eirika's first, then Ephraim's from a copy of the route-split save), plus the **full post-game Creature Campaign**. Includes everything Reforged adds: new recruits, the two added chapters, world-map districts (shops, fishing, the Rausten statue), secret events (e.g. "Save Glen" on Eirika's route), new supports, skills, classes and weapons, and anything else the 100% audit finds.
- **Grind types to de-prioritise:** none (as vanilla).
- **Exploit policy:** standard (actual exploits and bugs excluded; every intended system is fair game, see guide-authoring.md).
- **Prior experience:** new to Fire Emblem before the vanilla guide; Reforged will be played after the vanilla run. The handbook treats the player as never having played (owner rule, 2026-12-10): it teaches every system in full, and the delta map only decides what the "What Reforged changes" topic lists.
- **Starting point:** new game (fresh Lunatic file).
- **Extra spoiler notes:** default progressive reveal.
