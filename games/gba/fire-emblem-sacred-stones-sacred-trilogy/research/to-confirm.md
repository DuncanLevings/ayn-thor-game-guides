# To confirm — Fire Emblem: The Sacred Stones: Sacred Trilogy

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Blocked**: pages that refused access (with relay request, if any)
-->

### 00-setup-app-switching (device test only)
- **Question**: In Gaming Mode on the Steam Deck, does bringing up the Steam menu or a guide tab over RetroArch pause the game (`pause_nonactive`), and does the game come back with picture, sound and buttons after that and after sleep?
- **Tried**: RetroArch source (`pause_nonactive` defaults to true on every platform); Steam and libretro forum threads. See the Sacred Stones pack's research/device-compat.md SD-12. No report covers the Steam overlay or a Decky tab over RetroArch.
- **Blocked**: none. Only a run on the device can answer this.

### e21-ch16-lord-promotion
- **Question**: the ending's promote prompt (Yes/No) for Eirika then Ephraim, and whether the Lunar/Solar Brace needs level 10 to use.
- **Tried**: ROM event code at 0x9F7400–0x9F7540 (Yes branch promotes; otherwise GIVE item 0x98 Lunar Brace to Eirika / 0x99 Solar Brace to Ephraim); the author's release notes (decline, then use the Brace); item descriptions. Level requirement not found in the item data read so far.
- **Blocked**: none.

### e25-ch19x-rewards (also p15-ch19x-rewards)
- **Question**: the Melkaen Sniper (west village) and Hero (south-west village) start on village tiles with a stay-put AI (AI2 = 3); can the player Rescue them off the tile, and does the village visit then count for Nihil (flags 0xD–0xF)?
- **Tried**: patched ROM unit data (0x1CAA22C, AI bytes) and the ending script (five Melkaen alive checks + three village flags → Nihil); the author's guide only says to visit all villages and keep the NPCs alive.
- **Blocked**: none.

### boss-stats-data-pass (e06, e16, e17, e19, e21, e22, e24, e28, e29, p04, p09, p10, p12, p14, p18, p19, cc04, cc06, cc07, cc20 boss steps)
- **Question**: (1) do late bosses whose bases exceed their class caps get cut to the cap on Hard (Riev, Morva, Lyon in the final, Fomortiis, the Champion, Ruins 2–10 bosses; text shows both values)? (2) the per-hit damage figures beside bosses came from an older estimate that overstated boss Strength and Magic; are the written damage numbers and full-HP thresholds still right? (3) Morva's Defence/Resistance in Ch 20 (text 33/32, unit data 10/21 before weapon bonuses).
- **Tried**: patched ROM unit and class tables with the decomp load model, validated on 7 vanilla units against documented Difficult stats (data.md); the hack's cap code was not traced. See audit.md → For the owner.
- **Blocked**: none. One status-screen check per boss settles it. To be confirmed while playing.

### e24-ch19-sniper-steal (also p14-ch19)
- **Question**: should the route steal the north officer Sniper's (tile 18,3) non-weapon item: Defense Phial (Eirika route) or Spirit Draught (Ephraim route)? Stealability follows the usual non-weapon rule.
- **Tried**: patched ROM unit load for Chapter 19 (both routes), recovered after the chread.js event-arithmetic fix. Not decided because it adds a route action (owner decision).
- **Blocked**: none.

### cc08-catch-up-track-52
Sound Room track 52 "Into the Shadow of Victory": no chapter in 2.1.3 uses it as map music (chapter music settings read for every map, TM-25). Not checked: event scenes that change music mid-chapter. If it's still locked after both routes, exclude it as unreachable. To be confirmed while playing.

## Resolved

<!-- Move entries here when settled: answer, source, date. -->
