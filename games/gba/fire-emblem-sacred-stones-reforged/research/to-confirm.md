# To confirm — Fire Emblem: The Sacred Stones: Reforged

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

### e28-ch21-southwest and p16-ch21-southwest (same trigger on both routes)
- **Question**: do the three Summoners (one drops a Speedwing) ever appear in Eirika's Darkling Woods, and what makes them appear?
- **Tried**: chapter event group 94, area list entry 7 (flag 0x20, script 0x966B3E0): it loads the Summoners (0x166B2E8) and an Entombed for player units only, but its rectangle bytes are (15,20)-(0,4), with x1 > x2. The other area entries in the chapter use x1 ≤ x2, and vanilla's area check needs the unit inside x1..x2. Probably meant (0,15)-(4,20), the south-west corner.
- **Unchecked**: Reforged's area-check code (whether it normalises swapped corners); no player or author report found in the source library.
- To be confirmed while playing: stop a unit in the south-west corner and see whether Summoners appear.

### cc14-catch-up-sound-room
- **Question**: where do the new tracks **Precious Things** (song 0x3D8) and **Fodlan Winds** (song 0xA8) play?
- **Tried**: Sound Room table 0x19776A0 (song IDs); every chapter's music fields (found Companions, Distant Travels, Inescapable Fate, Valley, Premonition, Friendship and Adventure); event music command 0x1220 across the ROM (only Companions and Inescapable Fate hits); the boss-music table at 0x1FA8CA0 (Rise to the Challenge, Softly with Grace, Everything into the Dark). No hit for these two.
- **Unchecked**: other music opcodes (0x1420/0x1520 variants), world-map and menu music, arena and district scripts.
- To be confirmed while playing: note when each one first appears in the Sound Room.

Separate device persistence/latency checks remain in the route.

## Resolved

<!-- Move entries here when settled: answer, source, date. -->

### e01-prologue-ch1-save-check
- **Answer (2026-12-10)**: no stale finished-map Resume after a completed Lunatic chapter-end slot save. The writer clears both Suspend copies; during Chapter 1's opening Resume is absent, and its first phase checkpoint creates a new Chapter 1 Resume. `verify` removed; the existing save-persistence/latency check remains.
- **Evidence**: R-S02 ROM, RF-76 [transition, opening, title-menu trace and 14 asserted execution cases](phase-notes/chapter-end-resume.md). RF-27/RF-73 had reversed reader and writer addresses; **RF-B12 withdrawn**. No device test needed for this rule.

### e02-ch2-skill-bone (and later skill drops, including e06-ch5x-skill-zonta)
- **Answer (2026-12-10)**: enemy-phase counter-kills count. Five displayed skills do not block a drop: the learner checks four learned slots separately from personal/class skills. Empty slot: append; all four occupied: forget-skill menu, choose a learned skill to replace. The active death-flag events call the surviving-combatant selector, then the event learner and its pending-skill writer. Both step `verify` flags removed.
- **Evidence**: R-S02 ROM, RF-75 [complete trace and 42 asserted isolated execution cases](phase-notes/marked-skill-transfer.md). No device test needed for these rules. Additional exception: Riev's Ephraim-route grant has an inverted ownership check (RF-B9); exclude that broken opportunity. Aias's Frontline is the +10 Avoid version.
