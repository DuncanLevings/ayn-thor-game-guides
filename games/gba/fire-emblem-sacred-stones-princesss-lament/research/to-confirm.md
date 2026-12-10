# To confirm — Fire Emblem: The Sacred Stones: The Princess's Lament

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Blocked**: pages that refused access (with relay request, if any)
-->

### l05-ch5-villages
- **Question**: can any unit reach the south-east village (Dragonshield) before the turn-2 brigands (Harold and a Battle Axe brigand, loaded at the start of player phase 2 a few tiles away) destroy it? The Master Seal needs all four villages.
- **Tried**: chapter event and unit data (group 0x8B5860, AI bytes 00 04 09 00, same placement as vanilla), village and ending events (flags 8–B gate the Master Seal), Lament release notes and the FEU thread (no mention), the vanilla pack's plan (same placement; it routes the south-east village first).
- **Left unchecked**: FE8 AI byte meanings (whether AI2 0x04 targets villages) and whether units loaded on player phase move that enemy phase; not decoded within this phase's budget.

## Resolved

<!-- Move entries here when settled: answer, source, date. -->
