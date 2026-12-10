# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (Lament v1.17 on the US ROM, Hard, no mods, one run covering both twins, no Valni/Lagdou)
- Current stage: **Stage 2 research, batch 2 done** (2026-12-10). Intake approved 2026-12-10.
- Last updated: 2026-12-10
- Completed: Stage 0 scaffold; versions survey (../../fire-emblem-sacred-stones/research/versions.md); Stage 1 intake; **batch 1**: FEU thread captured and swept (L-S01) incl. all 1.1–1.17 release notes (private `source-notes/release-notes-raw.md`); author PDF read (L-S02); table locations, chapter flow and character diff from the patched ROM (delta LM-01 to LM-16, bugs LM-B1 to LM-B8); chapter order (chapters.md); device notes (device-compat.md); relay R01 written. **Batch 2**: all 35 story chapters dumped (private `source-notes/rom/ch-*.txt`); in-game chapter numbers settled (LM-17); every PDF recruit condition checked in talk lists and ending scripts (LM-18); post-game recruit table wiped (LM-19); enemy Hard bonus unchanged from vanilla (LM-20); dog bug moved to Ch 18 (LM-B2).
- Tools: `source-notes/tools/` (private): `fe8.js` (Lament offsets), `chread.js` (chapter reader adapted from Reforged; `node chread.js R <hex id>`), `flow.js` (chapter flow), `cond.js` (condition listing of opening/ending scripts: `node cond.js <hex id> [opening|ending|both]`), `locate.js` (table finder), `ups.js`. The Reforged pack's other tools (mapd/mapr, ev.js, skill tools) can be adapted the same way.

## Open gaps and consequences

- **Owner decision at the gate: exclusive recruits.** Salvador or Klimt (Ch 11), Lorell or Avery (Ch 21x), Drau or the secret character (confirmed in code, LM-18). One run can't get all of them.
- **No complete second walkthrough exists** (searches 2026-12-10: web, YouTube, FEU). The Serenes LP (L-S03, readable in the built-in browser) stops at Ch 9. The two-source gate item will rest on ROM reads + the author PDF + the thread, with the LP for Prologue–Ch 9; the owner must accept that at the gate.
- Open: whether a cleared save opens any post-game world map (LM-19; plan: guide ends at the ending + one check step), save/suspend code (LM-04), which talks raise stats and by how much (LM-12), supports in code (LM-11), arena (LM-10), Sound Room (LM-16), unit stats/classes and item diff, flag 0xA1 writer (Ch 10 Gheb kill), Salvador/Klimt choice mechanism.
- RetroAchievements: owner task O1 (expected none).

## Next bounded investigation (batch 3)

1. Per-chapter write-up into chapters.md from the dumps: objective (chapter data), boss, recruits, chests/villages/shops/steals, reinforcement turns, missables. Cross-check Prologue–Ch 9 against the Serenes LP (capture its pages to `source-notes/raw/` through the built-in browser).
2. Talk scripts: find the stat-change commands to list every stat-raising talk and its gains (LM-12).
3. Item and class table diff vs vanilla (new weapons, personal weapons, promotions); unit bases/growths for the new cast.
4. Arena behaviour; Sound Room track list; supports code.

Budget: about one session; stop when every chapter row has objective, boss, recruits and loot, and LM-12 is settled.

- Gate / owner checkpoint status: research gate not started.

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.
