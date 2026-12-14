# To confirm — <Game Title>

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Blocked**: pages that refused access (with relay request, if any)
-->

### MS-19 (Spiritomb needs other players)
- **Question**: the Spiritomb counter (32) is raised only by talking to other human players in the Underground (S001 src/underground/player.c:237). Can the chosen DS core on the Steam Deck do local wireless or Wi-Fi at all? If not, Spiritomb is unobtainable and coverage.json (dex-442) needs an exclusion with this reason.
- **Tried**: S001 route_209 script, system_vars.c, underground/player.c (no other writer); device-compat.md has no wireless note.
- **Left**: emulator wireless support (device research), not game data.

### AC-068 and AC-070 (Shaymin tablet, Arceus flute)
- **Question**: confirm exclusion in `coverage.json`. Both need Mystery Gift items (Oak's Letter via a Shaymin distribution check; Azure Flute via an Arceus distribution check).
- **Tried**: S001 `route_224/scripts.s:12-24`, `common.s:1536-1548`, `main_menu_util.c:554`; no in-game source for either item.
- **Left**: nothing in game data; only the owner's choice to mark them excluded.

### AC-086 (Battle Tower ribbons)
- **Question**: which ribbons the set counts as "possible". Four are reachable alone (Ability, Great Ability, Double Ability, Multi Ability); Pair Ability (link) and World Ability (Wi-Fi) are not.
- **Tried**: S001 `src/ribbon.c`, `src/battle_tower.c:813-861`.
- **Left**: the set's own definition.
- **Re-tried 2026-12-13**: retroachievements.org still blocks the agent; web search found no published logic script or forum note for this achievement. Owner asked to paste the achievement page (description and comments).

### AC-089 (fully furnish the secret base)
- **Question**: whether "fully furnish" means the current slot limit (10 with no flags) or 15 (needs 3 captured flags, other players).
- **Tried**: S001 `src/underground.c:1112-1125`, `base_decoration.c:327-340`.
- **Left**: the set's definition; if it needs 15, mark the achievement excluded.
- **Re-tried 2026-12-13**: retroachievements.org still blocks the agent; web search found no published logic script or forum note for this achievement. Owner asked to paste the achievement page (description and comments).

### AC-090 (Underground traps)
- **Question**: which traps the set calls multiplayer. All 26 spawnable traps can be held alone; the likeliest multiplayer ones are Alert 1 to 4.
- **Tried**: S001 `traps.c`, `vendors.c`, `trap_prices.c`; Bulbapedia and Serebii Underground pages name no multiplayer-only trap.
- **Left**: the set's definition.
- **Re-tried 2026-12-13**: retroachievements.org still blocks the agent; web search found no published logic script or forum note for this achievement. Owner asked to paste the achievement page (description and comments).

### 00-setup-app-switching (PD-19)
- **Question**: whether bringing up the Steam menu or the guide over RetroArch in Gaming Mode pauses the game cleanly (pause_nonactive is on by default) and returns with sound and controls.
- **Tried**: RetroArch defaults (GBA SD-12), libretro/desmume issues (none about focus), Steam Deck searches (nothing for this core).
- **Left**: a test on the Deck.

## Resolved

### AC-064 to AC-066 (Regirock, Regice, Registeel) — resolved 2026-12-13: impossible on one cartridge
- The cave entrances (Route 228, Mt. Coronet 1F north room 2, Iron Island B3F) check for a fateful-encounter Regigigas in the party on map load and move the warp to the puzzle room off the map when there is none, so the player only ever reaches the plain item rooms (route_228_rock_peak_ruins, mt_coronet_iceberg_ruins, iron_island_iron_ruins) with no dots or statue [S001 route_228/scripts.s:12-34, mt_coronet_1f_north_room_2/scripts.s:10-32, iron_island_b3f/scripts.s:11-30]. Marked excluded in coverage.json; p06 step turned into an item step; p13 ruin steps dropped (items already taken in s20 and s23).


### AC-099 (Croagunk laugh) — resolved 2026-12-13 (s14)
- The trigger is a one-tile coord event at x 608, z 814 on Pastoria City (S001 `pastoria_city/events.json` `PastoriaCity_CoordEvent_FaceBoard`). The Great Marsh gate door is at x 610–611, z 809, so the tile is 5 south and 2 west of the door. Written into `s14-pastoria-great-marsh-croagunk`.

### AC-092 (accessories) — resolved 2026-12-13 (d02)
- The route collects all 95 accessories a Chimchar save can get (`d02-accessories`). If the achievement counts a smaller set it unlocks earlier; either way the steps are the same, so nothing is left to confirm.

<!-- Move entries here when settled: answer, source, date. -->

### MS-13 (Uxie / Azelf after a blackout) — resolved 2026-12-13
- **Answer**: a loss hides it until the next Hall of Fame, like a knock-out. Both caverns set the map-local remove flag before the battle and the map reloads on return from battle with that flag still set, so OnLoad hides the Pokémon whatever the result; the Hall of Fame clears the hide flag if it was not caught [S001 acuity_cavern/scripts.s:15-45, valor_cavern/scripts.s, pokemon_league_hall_of_fame/scripts.s:131-177]. s30 steps say to soft reset on a loss too.

### AC-100 (birthday talk, DS firmware profile)
- **Answer**: keep the built-in firmware default birthday, June 23; no external firmware. The talk is done on June 23 after the Hall of Fame (earliest June 23, 2027). Owner decision, 2026-12-13.
