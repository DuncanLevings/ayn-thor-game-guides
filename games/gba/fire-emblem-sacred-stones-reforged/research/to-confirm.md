# To confirm — Fire Emblem: The Sacred Stones: Reforged

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Blocked**: pages that refused access (with relay request, if any)
-->

No open factual `verify` entries in the currently written phases. Separate device persistence/latency checks remain in the route.

## Resolved

<!-- Move entries here when settled: answer, source, date. -->

### e01-prologue-ch1-save-check
- **Answer (2026-12-10)**: no stale finished-map Resume after a completed Lunatic chapter-end slot save. The writer clears both Suspend copies; during Chapter 1's opening Resume is absent, and its first phase checkpoint creates a new Chapter 1 Resume. `verify` removed; the existing save-persistence/latency check remains.
- **Evidence**: R-S02 ROM, RF-76 [transition, opening, title-menu trace and 14 asserted execution cases](phase-notes/chapter-end-resume.md). RF-27/RF-73 had reversed reader and writer addresses; **RF-B12 withdrawn**. No device test needed for this rule.

### e02-ch2-skill-bone (and later skill drops, including e06-ch5x-skill-zonta)
- **Answer (2026-12-10)**: enemy-phase counter-kills count. Five displayed skills do not block a drop: the learner checks four learned slots separately from personal/class skills. Empty slot: append; all four occupied: forget-skill menu, choose a learned skill to replace. The active death-flag events call the surviving-combatant selector, then the event learner and its pending-skill writer. Both step `verify` flags removed.
- **Evidence**: R-S02 ROM, RF-75 [complete trace and 42 asserted isolated execution cases](phase-notes/marked-skill-transfer.md). No device test needed for these rules. Additional exception: Riev's Ephraim-route grant has an inverted ownership check (RF-B9); exclude that broken opportunity. Aias's Frontline is the +10 Avoid version.
