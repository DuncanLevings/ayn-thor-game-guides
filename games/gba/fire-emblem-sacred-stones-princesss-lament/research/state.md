# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (Lament v1.17 on the US ROM, Hard, no mods, one run covering both twins, no Valni/Lagdou)
- Current stage: **Stage 2 research, batch 4 done** (2026-12-10). Intake approved 2026-12-10.
- Last updated: 2026-12-10
- Completed: Stage 0 scaffold; versions survey (../../fire-emblem-sacred-stones/research/versions.md); Stage 1 intake; **batch 1**: FEU thread captured and swept (L-S01) incl. all 1.1–1.17 release notes (private `source-notes/release-notes-raw.md`); author PDF read (L-S02); table locations, chapter flow and character diff from the patched ROM (delta LM-01 to LM-16, bugs LM-B1 to LM-B8); chapter order (chapters.md); device notes (device-compat.md); relay R01 written. **Batch 2**: all 35 story chapters dumped (private `source-notes/rom/ch-*.txt`); in-game chapter numbers settled (LM-17); every PDF recruit condition checked in talk lists and ending scripts (LM-18); post-game recruit table wiped (LM-19); enemy Hard bonus unchanged from vanilla (LM-20); dog bug moved to Ch 18 (LM-B2). **Batch 3**: every stat-raising talk with its gains (LM-21); exclusive-recruit data and recommendations, owner-approved (LM-22, intake); per-chapter objectives, bosses, chests, villages, shops and drops for all 34 maps (chapters.md); Member Card and secret-shop findings (LM-23). **Batch 4**: item and class diffs (LM-24, LM-25); every playable unit's bases, growths and ranks (LM-26); Gheb/Amelia flag, Salvador/Klimt choice, Member Card source, every scripted opening/ending reward with its condition (LM-27); support data and written supports (LM-28); Serenes LP cross-check Prologue–Ch 9 (LM-29); reinforcement turns for every map (chapters.md); arena settled, Sound Room out of scope.
- Tools: `source-notes/tools/` (private): `fe8.js` (Lament offsets), `chread.js` (chapter reader adapted from Reforged; `node chread.js R <hex id>`), `flow.js` (chapter flow), `cond.js` (condition listing of opening/ending scripts: `node cond.js <hex id> [opening|ending|both]`), `locate.js` (table finder), `ups.js`. The Reforged pack's other tools (mapd/mapr, ev.js, skill tools) can be adapted the same way.

## Open gaps and consequences

- Exclusive recruits: **decided** (owner, 2026-12-10): Salvador, Lorell, secret character (LM-22).
- **No complete second walkthrough exists** (searches 2026-12-10: web, YouTube, FEU). The Serenes LP (L-S03, readable in the built-in browser) stops at Ch 9. The two-source gate item will rest on ROM reads + the author PDF + the thread, with the LP for Prologue–Ch 9; the owner must accept that at the gate.
- Open: whether a cleared save opens any post-game world map (LM-19; guide ends at the ending plus one check step), save/suspend code (LM-04), per-unit support cap (LM-28: one changed comparison in the support code not identified), Lament's trainee promotion table for Amelia's path to General (LM-25), item bonus/effect fields for the new weapons (LM-24; the in-game descriptions name them), Ch 25 which green units count toward the Swiftsole (LM-27).
- RetroAchievements: owner task O1 (expected none).

## Next bounded investigation (batch 5)

1. Trainee promotion table (Amelia → Knight → General); support cap routine at 0x284E4; Ch 25 green units.
2. Save/suspend and post-game check (LM-04, LM-19), within a small budget; otherwise record what was tried.
3. Write systems.md, missables.md, difficulty.md, endgame.md and rates.md from the delta claims, then gate.md (the two-source item rests on ROM reads + author PDF + thread, with the LP for Prologue–Ch 9; the owner accepts or rejects that at the gate).

Budget: one session; the gate is the stop point.

- Gate / owner checkpoint status: research gate not started.

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.
