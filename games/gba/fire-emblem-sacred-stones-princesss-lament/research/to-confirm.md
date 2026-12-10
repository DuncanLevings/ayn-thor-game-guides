# To confirm — Fire Emblem: The Sacred Stones: The Princess's Lament

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Blocked**: pages that refused access (with relay request, if any)
-->

## Resolved

<!-- Move entries here when settled: answer, source, date. -->

### l05-ch5-villages — resolved 2026-12-10
- **Answer:** yes. Seth reaches the Dragonshield village on player turn 2 via the bottom road (10 movement from his default square, 8 Move per turn). Harold and the Battle Axe brigand have 5 Move and need 8 and 9 movement respectively to reach its entrance. They can act on enemy turn 2, but cannot pillage it that phase. AI2 0x04 really does pillage villages; the safety comes from the terrain and Seth's opening.
- **Evidence:** L-S02 patched ROM: actual preparation formation, map/terrain, class movement costs and reinforcement data; base S014 AI scripts, looting handler and faction activation code, checked against the patched ROM. Detailed offsets, route and limits: `phase-notes/l05.md`, claim LM-L05-VILLAGES. Removed the step's `verify` and replaced the speculative fallback with an executable opening.
