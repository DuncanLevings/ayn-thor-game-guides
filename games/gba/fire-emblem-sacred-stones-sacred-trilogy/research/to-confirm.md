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
- **Question**: Does the game survive the Deck sleeping and waking with RetroArch running, and does RetroArch resume cleanly after the Game Guides Switcher freezes it while the guide is up?
- **Settled 2026-12-17**: R4 brings the guide up and returns, with the game frozen and resumed by the plugin in Gaming Mode (owner check on the Deck with Disgaea 5 Complete; not yet with RetroArch).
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

### e24-ch19-sniper-steal (also p14-ch19)
- **Question**: should the route steal the north officer Sniper's (tile 18,3) non-weapon item: Defense Phial (+2 Defence, Eirika route) or Spirit Draught (+2 Luck, Ephraim route)? Checked 2026-12-17: it is in the second slot behind his equipped Gold Bow, he does not drop it (no drop flag), so stealing is the only way to get it. His Speed is 16 on Hard; Rennac (Rogue, base Speed 17 at level 1, higher by Ch 19) can steal it, Colm (base 10) likely cannot. Recommendation: add an optional collect step after the chests are done (Rennac, turn 6+, escort); owner decision because it is a route change. Still to check in play: that Rennac's Speed beats 16 on the status screen and where the sniper's AI lets him stand.
- **Tried**: patched ROM unit load for Chapter 19 (both routes), recovered after the chread.js event-arithmetic fix. Owner approved 2026-12-17; applied as optional steps e24-ch19-sniper-steal and p14-ch19-sniper-steal. Play check remains (Rennac Speed, Steal appears, Sniper position).
- **Blocked**: none.

### cc08-catch-up-track-52
Sound Room track 52 "Into the Shadow of Victory": no chapter in 2.1.3 uses it as map music (chapter music settings read for every map, TM-25). Not checked: event scenes that change music mid-chapter. If it's still locked after both routes, exclude it as unreachable. To be confirmed while playing.

## Resolved

### boss-stats-data-pass (settled 2026-12-17, partly)
- **Stat caps**: the patched ROM's stat-clamp routine (0x181B2, same address as vanilla) still clamps Str, Skl, Spd, Def, Res and Lck to the class caps after the Hard bonus; only the HP part is replaced by a hook (0x15E8D8), which gives enemies a fixed 120 HP cap and players the class cap, as vanilla. So bosses' HP is never cut to 60 or 70: written HP now plain (Riev 80, Morva 87, Lyon 85, Uhai 75 ...), Fomortiis and the Champion 120. Other stats were already shown capped. Confidence high for the clamp (code compared byte for byte against the vanilla ROM); Magic's clamp goes through a separate call not traced (medium).
- **Morva**: the 33/32 had no source. Data: Defence 10, Resistance 21 (cap 20, so 20) before weapon; Wretched Air adds Def +9 (about 19), the Dragonstone Def +15 and Res +20 if he swaps. Text fixed. One status-screen check in Chapter 20 would confirm which weapon he holds.
- **Damage figures**: recomputed as attack minus defence from the data: Zonta 16 -> 11-12, Caellach 28 -> 27, Lyon Fenrir 41 -> 38 minus Resistance, Chapter 18 Gorgon boss 30 -> 34 minus Resistance (also its stats 81/22/20/22 -> 73/18/19/19), Orson unchanged. Valter's Luna: his Magic is 3, so it is not the 25-a-hit threat the text said; his Spear/Killer Axe do about 20-25. Plans unchanged; thresholds still safe.

<!-- Move entries here when settled: answer, source, date. -->
