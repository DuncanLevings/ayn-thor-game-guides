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

## Resolved

<!-- Move entries here when settled: answer, source, date. -->
