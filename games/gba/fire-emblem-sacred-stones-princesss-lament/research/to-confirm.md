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
- **Question**: Does the game survive the Deck sleeping and waking with RetroArch running, and does RetroArch resume cleanly after the Game Guides Switcher freezes it while the guide is up?
- **Settled 2026-12-17**: R4 brings the guide up and returns, with the game frozen and resumed by the plugin in Gaming Mode (owner check on the Deck with Disgaea 5 Complete; not yet with RetroArch).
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

### data-audit: boss stats (narrowed 2026-12-17)
- **Done**: stated boss HP (and Def/Res/Spd where written) corrected to the data's Hard average in l06, l07, l08, l09, l13, l17, l18, l20, l21, l22, l23, l24, l29 and l31 (Zonta 28, Novala 27, Einar 31, Murray 34, Pablo 33, Tarvos 41, Bartholomew 42, Cyclops 63, Selena 42, Carlyle 43, Vigarde 54, Valter 47/48, Caellach 46/47, Pratau 40, Jude Ch 28 51). Every kill plan still works on the lower HP; Jude (Ch 28) got harder (Def 21, Res 15).
- **Still open**: (1) the "about N" damage figures beside bosses (damage dealt and taken) were not recomputed; damage dealt to bosses is understated and Str-based damage taken mostly overstated, so plans stay on the safe side. (2) Speed-doubling thresholds now look too high: Caellach Ch 26 is Spd 17 (text says "Speed 19 or less"), Jude Ch 28 is Spd 22 (text says "15 or less"), Valter Spd 21/22. Check the in-game forecast. (3) Stats written for bosses that passed the HP check were not re-audited. (4) A few points of variance either way on the map; Hard bonus on this ROM matches the vanilla model (4/4).
- **Tried**: decomp load path; vanilla Hard check; gen-data's `enemyStats` output on all 34 chapter cards.

### l28-ch25-clear: Riev, Brave Bow, Goddess Icon (owner decision, APPLIED 2026-12-17: steps l28-ch25-icon, l28-ch25-brave-bow, l28-ch25-riev, all optional)
- **Data** (ROM reader, `source-notes/rom/ch-13.txt`, phase-notes/l28.md): Riev (Bishop Lv 16, Aura, drops it) is at (2,23), bottom-left, AI 03 03 (never moves), Hard avg HP 51, Def 16, Res 20. His death sets flag 0x24; the early win needs flag 0x24 and Jude's flag 0x26 (arrives turn 8), so killing Riev alone does not end the map. The Brave Bow is carried by the top-right Warrior at (27,3) and drops (last item). The Goddess Icon is the second item of the Archer at (18,3) in the top room; it is not a drop, so stealing is the only way. That Archer is Spd 14 against Rennac's Spd 18 (Rennac is deployed for the Mansel talk).
- **Recommendation** (applied): add optional steps. (a) Rennac steals the Goddess Icon from the (18,3) Archer when it reaches the ring (turns 2-4; use the Steal command if it is offered: the Speed rule itself was not read from the decomp, so the in-game command list is the check). +4 Lck, one more copy for the 100% stat run. (b) Kill the Brave Bow Warrior during the top-right waves (turn 3-5; the Brave Bow, B bow, strikes twice). Aura (A-rank Light, Mt 14, 30 uses) needs an A-rank Light user (a promoted Artur); only worth it if that unit exists. Kill Riev between turns 10 and 13, after the bottom-left waves (which end on turn 9), with a fast group (fliers or cavalry; he is about 27 tiles from the throne) and a ranged non-counter hit if possible; do not kill Jude before turn 14. Skipping loses only these items.
- **Unchecked** (still open; the Riev step avoids it by keeping Jude alive to turn 14; the Icon step falls back if Steal is absent): whether an early win (Riev and Jude both dead) still runs the turn-14 reward script (Ivaldi, Latona, Swiftsole); the Steal speed rule; Aura user readiness.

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
