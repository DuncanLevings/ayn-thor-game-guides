# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (Lament v1.17 on the US ROM, Hard, no mods, one run covering both twins, no Valni/Lagdou)
- Current stage: **Stage 2 research, batch 3 done** (2026-12-10). Intake approved 2026-12-10.
- Last updated: 2026-12-10
- Completed: Stage 0 scaffold; versions survey (../../fire-emblem-sacred-stones/research/versions.md); Stage 1 intake; **batch 1**: FEU thread captured and swept (L-S01) incl. all 1.1–1.17 release notes (private `source-notes/release-notes-raw.md`); author PDF read (L-S02); table locations, chapter flow and character diff from the patched ROM (delta LM-01 to LM-16, bugs LM-B1 to LM-B8); chapter order (chapters.md); device notes (device-compat.md); relay R01 written. **Batch 2**: all 35 story chapters dumped (private `source-notes/rom/ch-*.txt`); in-game chapter numbers settled (LM-17); every PDF recruit condition checked in talk lists and ending scripts (LM-18); post-game recruit table wiped (LM-19); enemy Hard bonus unchanged from vanilla (LM-20); dog bug moved to Ch 18 (LM-B2). **Batch 3**: every stat-raising talk with its gains (LM-21); exclusive-recruit data and recommendations, owner-approved (LM-22, intake); per-chapter objectives, bosses, chests, villages, shops and drops for all 34 maps (chapters.md); Member Card and secret-shop findings (LM-23).
- Tools: `source-notes/tools/` (private): `fe8.js` (Lament offsets), `chread.js` (chapter reader adapted from Reforged; `node chread.js R <hex id>`), `flow.js` (chapter flow), `cond.js` (condition listing of opening/ending scripts: `node cond.js <hex id> [opening|ending|both]`), `locate.js` (table finder), `ups.js`. The Reforged pack's other tools (mapd/mapr, ev.js, skill tools) can be adapted the same way.

## Open gaps and consequences

- Exclusive recruits: **decided** (owner, 2026-12-10): Salvador, Lorell, secret character (LM-22).
- **No complete second walkthrough exists** (searches 2026-12-10: web, YouTube, FEU). The Serenes LP (L-S03, readable in the built-in browser) stops at Ch 9. The two-source gate item will rest on ROM reads + the author PDF + the thread, with the LP for Prologue–Ch 9; the owner must accept that at the gate.
- Open: whether a cleared save opens any post-game world map (LM-19; plan: guide ends at the ending + one check step), save/suspend code (LM-04), supports in code (LM-11), arena (LM-10), Sound Room (LM-16), item and class table diff, new units' bases/growths beyond the six in LM-22, flag 0xA1 writer (Ch 10 Gheb kill), Salvador/Klimt choice mechanism, secret-shop prices and an earlier Member Card source (LM-23), reinforcement turns per chapter (in the dumps, not yet written up), unit fields +0x1F/+0x40/+0x41 written by recruit talks.
- RetroAchievements: owner task O1 (expected none).

## Next bounded investigation (batch 4)

1. Item table and class table diff vs vanilla (new weapons, personal weapons, promotions incl. Amelia's path to General); bases/growths for every playable unit (one table).
2. Reinforcement turns and recruit-relevant events per chapter into chapters.md; trace flag 0xA1 (Gheb kill) and the Salvador/Klimt choice.
3. Secret-shop prices and any earlier Member Card; arena behaviour; Sound Room track list; support rules in code.
4. Serenes LP cross-check for Prologue–Ch 9 (capture pages to `source-notes/raw/` via the built-in browser).
5. Then write systems.md, missables.md, difficulty.md, endgame.md, rates.md and gate.md.

Budget: about one session for 1–4; stop when every open item above is settled or recorded with what was tried.

- Gate / owner checkpoint status: research gate not started.

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.
