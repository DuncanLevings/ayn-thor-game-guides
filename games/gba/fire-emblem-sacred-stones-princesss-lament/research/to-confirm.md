# To confirm — Fire Emblem: The Sacred Stones: The Princess's Lament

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

### l24-ch21x-clear
- **Question**: which unit gets the Seize command in Chapter 21x (Margaret, Na'amah, or both). Neither has the lord attribute; the hack uses the "multiple seize units" patch (L-S01 #1 patch list).
- **Tried**: character and class attribute words for Margaret, Na'amah, Eirika, Ephraim (patched ROM); byte and halfword searches of the ROM for a unit-ID list holding Eirika, Ephraim and Margaret/Na'amah (no list found); vanilla decomp (seize usability code not in the saved files); FEU thread (a 1.6 report describes "the shaman" going to the throne at the end of 21x).
- **Unchecked**: the patch's hook and table address; disassembly of the seize usability routine.
- **Blocked**: none.

### l26-ch23-drau
- **Question**: does the secret character join when Drau is left alive and green? (The Soldier's own survival is settled separately: his death sets flag 0x1F, which blocks him; the guide protects him.) The Ch 23 ending clears every green unit (CLEN) before it checks whether Drau is alive, so code says a Drau nobody recruited counts as gone; the hack's author speaks of sacrificing him (FEU 18764 #113).
- **Tried**: the patched ending script (0x966E714) command by command; vanilla Event34 and CHECK_ALIVE code (decomp eventscr.c) and GetUnitFromCharId/ClearUnit (bmunit.c); byte comparison of Lament's Event34 against vanilla (one changed byte, unrelated to CLEN); search for anything setting flag 0x1F in this chapter (none).
- **Unchecked**: an actual play of the ending with Drau alive and green.
- **Blocked**: none.

### l33-wrap-up-sound-room
- **Question**: which of the 69 original tracks still play anywhere in Lament: 6 Grim Journey and 12 Determination (Ephraim-route themes in the original), 8 Ray of Hope (Extras → Map), 58–60 (arenas, removed), 62–63 (dungeon floors, removed); and where the new tracks 74, 76, 77 and 80 play.
- **Tried**: Lament Sound Room table at 0x1617700 (80 entries, no unlock conditions); every chapter's map-music fields (LM-34); delta rows for the arena, Tower, Ruins and post-game removals.
- **Unchecked**: event-script music commands (cutscene and boss themes) and the Extras → Map / world map after the credits.
- **Blocked**: none.

### data-audit: boss stats (owner decision, no verify flag)
- **Question**: the phases state boss HP and damage from foe.js, which over-levels bosses. The decomp-based model (validated 4/4 on vanilla Hard bosses) puts 18 stated boss HPs 5–16 lower and Jude (Ch 28) 7 higher. Re-derive the boss numbers and kill plans, or confirm in play?
- **Tried**: decomp bmunit.c/eventscr.c load path; vanilla check against Fire Emblem Wiki "Difficult" rows (research/data.md, audit.md).
- **Unchecked**: on-map values in Lament (randomness of a few points either way).
- **Blocked**: none.

### data-audit: Dark Pearl (owner decision)
- **Question**: the item data gives the Dark Pearl the Metis’s Tome use routine (growth boost) plus a stat-bonus list. Does using it raise growths in play, and should the route use it?
- **Tried**: item table use-effect id 46 (same as Metis’s Tome), bonus pointer, attributes (unsellable).
- **Unchecked**: whether it can be used from the item menu, and whether the bonus list applies to a non-weapon.
- **Blocked**: none.

## Resolved

<!-- Move entries here when settled: answer, source, date. -->

### l05-ch5-villages — resolved 2026-12-10
- **Answer:** yes. Seth reaches the Dragonshield village on player turn 2 via the bottom road (10 movement from his default square, 8 Move per turn). Harold and the Battle Axe brigand have 5 Move and need 8 and 9 movement respectively to reach its entrance. They can act on enemy turn 2, but cannot pillage it that phase. AI2 0x04 really does pillage villages; the safety comes from the terrain and Seth's opening.
- **Evidence:** L-S02 patched ROM: actual preparation formation, map/terrain, class movement costs and reinforcement data; base S014 AI scripts, looting handler and faction activation code, checked against the patched ROM. Detailed offsets, route and limits: `phase-notes/l05.md`, claim LM-L05-VILLAGES. Removed the step's `verify` and replaced the speculative fallback with an executable opening.
