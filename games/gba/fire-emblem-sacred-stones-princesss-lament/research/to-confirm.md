# To confirm — Fire Emblem: The Sacred Stones: The Princess's Lament

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Blocked**: pages that refused access (with relay request, if any)
-->

### l24-ch21x-clear
- **Question**: which unit gets the Seize command in Chapter 21x (Margaret, Na'amah, or both). Neither has the lord attribute; the hack uses the "multiple seize units" patch (L-S01 #1 patch list).
- **Tried**: character and class attribute words for Margaret, Na'amah, Eirika, Ephraim (patched ROM); byte and halfword searches of the ROM for a unit-ID list holding Eirika, Ephraim and Margaret/Na'amah (no list found); vanilla decomp (seize usability code not in the saved files); FEU thread (a 1.6 report describes "the shaman" going to the throne at the end of 21x).
- **Unchecked**: the patch's hook and table address; disassembly of the seize usability routine.
- **Blocked**: none.

## Resolved

<!-- Move entries here when settled: answer, source, date. -->

### l05-ch5-villages — resolved 2026-12-10
- **Answer:** yes. Seth reaches the Dragonshield village on player turn 2 via the bottom road (10 movement from his default square, 8 Move per turn). Harold and the Battle Axe brigand have 5 Move and need 8 and 9 movement respectively to reach its entrance. They can act on enemy turn 2, but cannot pillage it that phase. AI2 0x04 really does pillage villages; the safety comes from the terrain and Seth's opening.
- **Evidence:** L-S02 patched ROM: actual preparation formation, map/terrain, class movement costs and reinforcement data; base S014 AI scripts, looting handler and faction activation code, checked against the patched ROM. Detailed offsets, route and limits: `phase-notes/l05.md`, claim LM-L05-VILLAGES. Removed the step's `verify` and replaced the speculative fallback with an executable opening.
