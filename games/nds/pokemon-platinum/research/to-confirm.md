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

### d14-underground-1-base — AC-089 (fully furnish the secret base)
- **Question**: whether "fully furnish" means the current slot limit (10 with no flags) or 15 (needs 3 captured flags, other players).
- **Tried**: S001 `src/underground.c:1112-1125`, `base_decoration.c:327-340`.
- **Left**: the set's definition; if it needs 15, mark the achievement excluded.
- **Re-tried 2026-12-13**: retroachievements.org blocks the agent; the owner pasted the achievement page: description only ("Fully furnish your Secret Base"), no comments. Still open: the step places the most decorations the base allows alone.

### 00-setup-app-switching (PD-19)
- **Question**: Does the game survive the Deck sleeping and waking with RetroArch running, and does RetroArch resume cleanly after the Game Guides Switcher freezes it while the guide is up?
- **Settled 2026-12-17**: R4 brings the guide up and returns, with the game frozen and resumed by the plugin in Gaming Mode (owner check on the Deck with Disgaea 5 Complete; not yet with RetroArch).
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

### AC-086 (Battle Tower ribbons) — resolved 2026-12-13
- **Answer**: the four ribbons a single player can earn (Ability, Great Ability, Double Ability, Multi Ability) are what the set counts. Players report earning it with Single, Double and Multi runs; one early report of it not firing on four ribbons led to a ticket and later players unlocked it (S070 comments, owner paste 2026-12-13). Verify flag removed from f21.

### AC-090 (Underground traps) — resolved 2026-12-13
- **Answer**: the excluded traps are the Digger Drill plus Warp, Hi-Warp, Run, Fade, Slow and Radar traps (S070 comment by a set author, owner paste 2026-12-13). None of those six are in the 26 obtainable trap types (they are unused or multiplayer-only ids), so all 26 obtainable traps, Alert 1 to 4 included, are needed. Verify flag removed from d15.

### MS-13 (Uxie / Azelf after a blackout) — resolved 2026-12-13
- **Answer**: a loss hides it until the next Hall of Fame, like a knock-out. Both caverns set the map-local remove flag before the battle and the map reloads on return from battle with that flag still set, so OnLoad hides the Pokémon whatever the result; the Hall of Fame clears the hide flag if it was not caught [S001 acuity_cavern/scripts.s:15-45, valor_cavern/scripts.s, pokemon_league_hall_of_fame/scripts.s:131-177]. s30 steps say to soft reset on a loss too.

### AC-100 (birthday talk, DS firmware profile)
- **Answer**: keep the built-in firmware default birthday, June 23; no external firmware. The talk is done on June 23 after the Hall of Fame (earliest June 23, 2027). Owner decision, 2026-12-13.

### d12-battleground-1-team-check and s25-snowpoint-team-check — resolved 2026-12-17: unobtained Pokémon removed
- d12 listed Cresselia (caught in p10, after d12 in game.json order) and s25 listed Lucario (first collected in dx09, post-game). Both removed from the suggestions; no step reordered, no IDs changed. The Riolu Egg comes in s20, before s25, so Lucario is possible by Snowpoint only if the player hatches and befriends it early; left as an unrouted option, not suggested.

### s25-snowpoint-lucario — added 2026-12-17 (owner-approved optional step)
- New optional step hatches the s20 Riolu Egg and evolves it by day (4:00 to 19:59, per hb 09/13) before Candice; dx09-evolve-special-happiness notes the Lucario row may already be done. Schema has no "step done" condition, so the team check uses a plain "if you did the optional step" line. No massage or haircut route is used (not accessible by Snowpoint). Hatch step count (about 6,400) and happiness figures come from existing handbook text.
