# To confirm — <Game Title>

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Blocked**: pages that refused access (with relay request, if any)
-->

### MS-13 (Uxie / Azelf after a blackout)
- **Question**: if the player is knocked out by Uxie or Azelf, does it stay in the cave? S003 says yes; the cave scripts set the hide flag before the battle and the loss path has no un-hide (unlike Turnback Cave Giratina, which does un-hide).
- **Tried**: S001 acuity_cavern and valor_cavern scripts, turnback_cave_giratina_room script, StartLegendaryBattle in src/scrcmd.c (does not show when OnLoad runs).
- **Left**: the map load order after a battle. Low consequence: the Hall of Fame re-arms both either way.

### MS-19 (Spiritomb needs other players)
- **Question**: the Spiritomb counter (32) is raised only by talking to other human players in the Underground (S001 src/underground/player.c:237). Can the chosen DS core on the Steam Deck do local wireless or Wi-Fi at all? If not, Spiritomb is unobtainable and coverage.json (dex-442) needs an exclusion with this reason.
- **Tried**: S001 route_209 script, system_vars.c, underground/player.c (no other writer); device-compat.md has no wireless note.
- **Left**: emulator wireless support (device research), not game data.

### AC-064 to AC-066 (Regirock, Regice, Registeel "solve" achievements)
- **Question**: what exactly triggers the "Memory of" achievement: stepping on all eight lit tiles, or examining the statue (any message), or only the statue message after all tiles are lit.
- **Tried**: S001 `rock_peak_ruins`, `iceberg_ruins`, `iron_ruins` scripts: after the game is completed, the dots set a state; the statue shows a "something spoke out" text without a fateful-encounter Regigigas. No Braille or item check was found.
- **Left**: the RetroAchievements trigger logic (retroachievements.org is blocked; only the owner paste exists). Plan covers both actions in one visit.

### AC-068 and AC-070 (Shaymin tablet, Arceus flute)
- **Question**: confirm exclusion in `coverage.json`. Both need Mystery Gift items (Oak's Letter via a Shaymin distribution check; Azure Flute via an Arceus distribution check).
- **Tried**: S001 `route_224/scripts.s:12-24`, `common.s:1536-1548`, `main_menu_util.c:554`; no in-game source for either item.
- **Left**: nothing in game data; only the owner's choice to mark them excluded.

### AC-086 (Battle Tower ribbons)
- **Question**: which ribbons the set counts as "possible". Four are reachable alone (Ability, Great Ability, Double Ability, Multi Ability); Pair Ability (link) and World Ability (Wi-Fi) are not.
- **Tried**: S001 `src/ribbon.c`, `src/battle_tower.c:813-861`.
- **Left**: the set's own definition.

### AC-089 (fully furnish the secret base)
- **Question**: whether "fully furnish" means the current slot limit (10 with no flags) or 15 (needs 3 captured flags, other players).
- **Tried**: S001 `src/underground.c:1112-1125`, `base_decoration.c:327-340`.
- **Left**: the set's definition; if it needs 15, mark the achievement excluded.

### AC-090 (Underground traps)
- **Question**: which traps the set calls multiplayer. All 26 spawnable traps can be held alone; the likeliest multiplayer ones are Alert 1 to 4.
- **Tried**: S001 `traps.c`, `vendors.c`, `trap_prices.c`; Bulbapedia and Serebii Underground pages name no multiplayer-only trap.
- **Left**: the set's definition.

### AC-092 (accessories)
- **Question**: whether the set counts 95 accessories (all but Crown, Tiara, Comet, Narrow Scale, Narrow Leaf) or a smaller starter-specific subset.
- **Tried**: S001 `accessories.h`, every accessory source (Amity Square pools by species, massage, flower shop, contests, masks, Jubilife).
- **Left**: the set's definition.

### AC-099 (Croagunk laugh)
- **Question**: the exact trigger tile on Pastoria City's map (the event is a step trigger with a 10 percent roll per map entry).
- **Tried**: S001 `pastoria_city/scripts.s` and `events.json` (coordinates only; the in-game tile was not mapped). Bulbapedia not searched for the tile.
- **Left**: read the town map or a short walk-through to locate the tile.

### 00-setup-app-switching (PD-19)
- **Question**: whether bringing up the Steam menu or the guide over RetroArch in Gaming Mode pauses the game cleanly (pause_nonactive is on by default) and returns with sound and controls.
- **Tried**: RetroArch defaults (GBA SD-12), libretro/desmume issues (none about focus), Steam Deck searches (nothing for this core).
- **Left**: a test on the Deck.

## Resolved

<!-- Move entries here when settled: answer, source, date. -->

### AC-100 (birthday talk, DS firmware profile)
- **Answer**: keep the built-in firmware default birthday, June 23; no external firmware. The talk is done on June 23 after the Hall of Fame (earliest June 23, 2027). Owner decision, 2026-12-13.
