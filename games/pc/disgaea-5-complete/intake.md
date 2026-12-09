# Intake — Disgaea 5 Complete

Interview held 2026-12-06. Owner answers are recorded as given. Agent notes in *italics* are open items for Stage 2.

- **Edition / version / DLC:** Steam (app 803600), latest build, all DLC (Complete includes every earlier DLC). **Japanese voices, English text**; the owner believes this is how they played before. *Stage 2: confirm where the voice-language option is (in-game Options or Steam language) and put it in `00-setup`.*
- **Mods planned:** the guide supports **vanilla**, **Overlord Edition V3** and **Classic Disgaea 5 Enhanced (CD5E)** (decided 2026-12-06, Stage 2 review):
  - **Overlord Edition V3** by Cryswar (Aryuto): new classes (Majin, Battle Suit, Android) and characters (Stella, Rutile, plus recruit bills for Baal and others), special-attack rebalance, raised caps, lots of quality-of-life changes. The owner supplied its changelog and a summary of the Reddit post. Details in `research/mods.md`.
  - **CD5E** by iHaku: classic-style rebalance, no Overloads, harder Item World, extra permanent characters. v1.2 (May 2019).
  - **Overlord and CD5E are never used together** (owner: each changes the game a lot). `conflictsWith` is set both ways.
  - **Dropped:** D5 Mod Kit (the owner will likely never use it) and Disgaea Unleashed (older; Overlord is effectively its successor).
  - **Steam achievements still unlock with these mods** (owner-confirmed).
- **Already tested on Thor?:** no (agent researches compatibility). Device changed to the Odin 3 Portal on 2026-12-08; not tested there yet either (research in research/device-compat.md).
- **Difficulty:** the **hybrid** option. A moderate Cheat Shop enemy boost during the story so fights stay challenging, then the maximum multipliers and Carnage for post-game. The owner asked that the exact numbers and timing **follow what the researched guides recommend**. *Stage 2: `difficulty.md` sets the concrete Cheat Shop values per phase from sources.*
  - **Approved calibration (2026-12-06, Stage 3):** Cheat Shop Enemy Strength 3–5★ for Ep 3–7, 5–10★ for Ep 8–15 (one step up per episode while clears stay comfortable), 10★ for the Final Episode, 20★ plus Carnage versions in post-game.
- **Permadeath policy:** n/a (Disgaea 5 has no permadeath).
- **Save discipline:** in-game saves only (fixed owner rule).
  - Game-native undo/rewind mechanic: *none known yet; Stage 2 to check.* The owner's rule below rules out using any such mechanic to reroll luck.
  - Native PC game, save-file restores to undo outcomes: **no.** Backups (including Steam Cloud) are for data safety only.
  - **No reloading to reroll luck either**: no quit-to-title reloads to reroll Item World floors, gambles or other random results. Reload the last in-game save **only after a lost battle**.
  - **Retry / Give Up / Return to Stage Select** (battle menu): only once a battle is **clearly lost**. Never to reroll a bad start, a missed hit or an Item World floor (decided 2026-12-06).
- **100% scope** (decided 2026-12-06): all 51 achievements, every class at 5★, every recruitable character, the strongest-state targets, **plus the in-game encyclopedias/records (Data/Memories NPCs) and all 51 unique Innocents**.
- **CD5E and "Switching to Overload!":** **excluded under CD5E** (Overloads are removed); vanilla and Overlord runs earn it normally.
- **Grind types to de-prioritise:** none. Route purely by efficiency.
- **Exploit policy:** **legitimate only**: actual exploits and bugs are excluded; any intended system is fair game, however extreme. *Owner ruling 2026-12-06: Prinny Instructor stacking is allowed and routed. The "level 99 trick" was later **excluded** (2026-12-06: Reddit and Steam posters call it an exploit, see research/gate.md). When the fastest method is a real exploit/bug, route the best legitimate alternative and label it as such.*
- **Prior experience:** **new to the series.** The handbook explains everything from scratch: Item World, Innocents, reincarnation, Geo Panels, Cheat Shop, Netherworld Investigation and the rest.
- **Starting point:** new game.
- **Extra spoiler notes:** none given (default progressive reveal).
- **Mod visibility** (owner, 2026-12-07): hide every mod-specific instruction unless its matching mod is checked in Game settings. This includes inline notes, handbook sections and future phase introductions. Keep shared instructions visible without mentioning inactive mods.

## Owner difficulty clarification (2026-12-07)
This supersedes earlier blanket 20-star post-game instructions. Use a mix depending on efficiency while keeping progression challenging. Low stars are allowed for initial unlocks and setup. Raise stars when the current team comfortably outclasses progression fights; use efficient farming settings rather than grinding solely to force every first clear to maximum. Retain maximum-strength endgame targets. Default-strength roster numbers describe 0 stars only; higher-star readiness needs calibration on the active team/mod.
