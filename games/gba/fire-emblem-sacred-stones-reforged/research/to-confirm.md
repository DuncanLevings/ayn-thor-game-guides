# To confirm — Fire Emblem: The Sacred Stones: Reforged

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Blocked**: pages that refused access (with relay request, if any)
-->

### e01-prologue-ch1-save-check
- **Question**: on Lunatic, after a chapter-end slot save, does the title screen still offer Resume Chapter for the finished map (RF-B12)?
- **Tried**: ExModularSave routines read in the ROM (RF-27: the Lunatic difficulty flag is tested where vanilla tests the link-arena flag, so the Suspend isn't cleared); vanilla chapter-transition clears reasoned from the decomp (RF-39); FEU thread and Discord relay have no report. The transition code that might clear it later wasn't traced.
- **Blocked**: none. Needs one look at the title menu on the device; the step's rule (choose Restart Chapter on purpose) is safe either way.

### e02-ch2-skill-bone (and every later skill-drop step, e.g. e06-ch5x-skill-zonta)
- **Question**: how the Lunatic skill drop is handed over: does a kill on the enemy phase (counter-attack) count, and can a unit that already has 5 skills take it?
- **Tried**: marker events read in the ROM (RF-25, RF-37, RF-54); help text 0x922 (the unit that defeats the marked enemy gets its first skill only); community FAQ (R-S04: granted to the unit who kills them; 5-skill limit); four code searches for the consumer of state bit 0x20000000 (RF-45), none found. Next approach: trace from the unit-death routine.
- **Blocked**: none.

## Resolved

<!-- Move entries here when settled: answer, source, date. -->
