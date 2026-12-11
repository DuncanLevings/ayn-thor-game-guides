# Intake — Fire Emblem: The Sacred Stones: The Princess's Lament

Recorded 2026-12-10 (Stage 1); **owner-approved 2026-12-10**. Versions survey is settled in the base pack (`../fire-emblem-sacred-stones/research/versions.md`, row Princess's Lament, source V2). Owner decisions that carry over from the vanilla and Reforged intakes are marked "as vanilla".

- **Edition / version / DLC:** *The Princess's Lament* (SaintRubenio, first released Dec 2022) applied as a UPS patch to the clean US ROM ("Fire Emblem: The Sacred Stones (USA)", SHA-1 `c25b145e37456171ada4b0d440bf88a19f4d509f`, the base pack's `00-setup-rom-check`). Target version **v1.17** (2023-07-27), the last release in the FEU thread (L-S01 #271). Downloaded 2026-12-10 from the author's Dropbox link in the thread's first post: `The Princess Lament v1.17.ups` plus the author's `Recruitment and Gaiden Guide.pdf`. The patch applies to the clean US ROM with matching UPS checksums (`research/source-manifest.md` → L-S02).
- **Mods planned:** none. Lament is a whole-ROM hack; Sacred Stones Plus can't be stacked on it.
- **Already tested on the Odin 3 Portal?:** no. Expected to run like vanilla (RetroArch + mGBA, base pack DC-01); the author tested on mGBA and warns against VBA (L-S01 #1). Stage 2 checks save handling.
- **Difficulty:** **Hard** (owner, 2026-12-10). Lament removes Easy mode and keeps Normal and Hard; the author balanced and tested on Hard (L-S01 #42) and gives no hard-mode bonus levels by design (#20). Owner rule on top: **no one dies** except deaths the story forces (as vanilla).
- **Permadeath policy:** **zero-loss** (as vanilla). Any unit death means a reset and reload. Scripted story deaths don't count.
- **Save discipline:** in-game saves only, no save states or rewind (fixed owner rule).
  - Reset method: as vanilla. Primary reset is RetroArch's Reset Content on R3; the in-game soft reset is the fallback. Stage 2 checks that Lament keeps the vanilla soft-reset combo.
  - Game-native undo: **death-only** (as vanilla). After a death or a lost map, reset and Resume or Restart Chapter. Never reset to reroll level-ups, crits, hits, drops or a bad turn.
  - **Autoend Turns: off** (owner, 2026-12-10). The author's workaround for a known bug where waiting with some units ends the player phase early (L-S01 #1). Goes in `00-setup`.
  - Native PC games: save-file restores: n/a (emulated).
- **RetroAchievements:** checklist content only (as vanilla). Vanilla sets are tied to the unmodified ROM; Stage 2 checks whether a Lament set exists. If none, coverage comes from the 100% audit alone.
- **100% scope** (owner, 2026-12-10): **one Hard playthrough**. Lament has no route split: both twins' stories are played in one run. Covers both missable side chapters (gaiden), every recruit including the secret character, every stat-raising talk conversation, every support that exists (vanilla supports plus the few new ones the author wrote), every chest, village, steal and shop item worth having, and **whatever post-game Stage 2 finds in the ROM**. The Tower of Valni and Lagdou Ruins are removed and the arena and skirmishes are disabled (L-S01 #13, #138, #336 to #338), so there is no grinding.
  - **Exclusive recruits** (owner, 2026-12-10): one run is fine; take the agent's recommended side of each either/or choice: **Salvador** (not Klimt, Ch 11), **Lorell** (not Avery, Ch 21x), the **secret character** (not Drau, Ch 23). Reasons in `research/delta.md` → LM-22. The skipped units are excluded from 100% with that reason.
- **Grind types to de-prioritise:** none (as vanilla); the hack has none to offer.
- **Exploit policy:** standard (actual exploits and bugs excluded; every intended system is fair game, see guide-authoring.md).
- **Prior experience:** vanilla and Reforged guides come first. The handbook treats the player as never having played (owner rule, 2026-12-10): it teaches every system in full, and the delta map only decides what the "What Lament changes" topic lists.
- **Starting point:** new game (fresh Hard file).
- **Extra spoiler notes:** default progressive reveal. Lament's story changes begin at Chapter 8 (L-S01 #1), so new-character and plot text from there on stays behind spoilers until reached.
