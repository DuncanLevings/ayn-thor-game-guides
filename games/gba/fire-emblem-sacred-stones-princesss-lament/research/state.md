# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (Lament v1.17 on the US ROM, Hard, no mods, one run covering both twins, no Valni/Lagdou)
- Current stage: **Stage 2 research, batch 1 done** (2026-12-10). Intake approved 2026-12-10.
- Last updated: 2026-12-10
- Completed: Stage 0 scaffold; versions survey (../../fire-emblem-sacred-stones/research/versions.md); Stage 1 intake; **batch 1**: FEU thread captured and swept (L-S01) incl. all 1.1–1.17 release notes (private `source-notes/release-notes-raw.md`); author PDF read (L-S02); table locations, chapter flow and character diff from the patched ROM (delta LM-01 to LM-16, bugs LM-B1 to LM-B8); chapter order (chapters.md); device notes (device-compat.md); relay R01 written.
- Tools: `source-notes/tools/` (private): `fe8.js` (Lament offsets), `chread.js` (chapter reader adapted from Reforged; `node chread.js R <hex id>`), `flow.js` (chapter flow), `locate.js` (table finder), `ups.js`. The Reforged pack's other tools (mapd/mapr, ev.js, skill tools) can be adapted the same way.

## Open gaps and consequences

- **Owner decision at the gate: exclusive recruits.** Salvador or Klimt (Ch 11), Lorell or Avery (Ch 21x), Drau or the secret character (Ch 23 needs Drau dead). One run can't get all of them (LM-09).
- **No complete second walkthrough exists** (searches 2026-12-10: web, YouTube, FEU). The Serenes LP (L-S03, readable in the built-in browser) stops at Ch 9. The two-source gate item will rest on ROM reads + the author PDF + the thread, with the LP for Prologue–Ch 9; the owner must accept that at the gate.
- Post-game existence (LM-07), save/suspend code (LM-04), stat-talk list (LM-12), supports in code (LM-11), arena (LM-10), Sound Room (LM-16), unit stats/classes and item diff: open.
- RetroAchievements: owner task O1 (expected none).
- In-game chapter numbers are inferred (chapters.md); confirm from title cards.

## Next bounded investigation (batch 2)

1. Run `chread.js` on every chapter in chapters.md order (Prologue → 29): units, recruits, talks, chests, villages, shops, reinforcements; check every PDF recruit condition in the event scripts.
2. Post-game: read the 0x16 ending and world-map event after MNC4; check whether any node opens 0x24–0x37.
3. Chapter-data difficulty fields, objectives, fog flags.
4. NarrowFont decoder so names read cleanly.

Budget: about one session; stop when every chapter has a reader dump and the recruit conditions are checked; leave per-chapter loot cross-checks for batch 3.

- Gate / owner checkpoint status: research gate not started.

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.
