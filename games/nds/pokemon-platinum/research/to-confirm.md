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

## Resolved

<!-- Move entries here when settled: answer, source, date. -->
