# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (Lament v1.17 on the US ROM, Hard, no mods, one run covering both twins, no Valni/Lagdou)
- Current stage: **Stage 4 writing** (skeleton approved by the owner 2026-12-10). Written: 00-setup, handbook 01–04, l01, l02, l03, l04, l05, l06, l07, l08. Phase notes in `phase-notes/`.
- Last updated: 2026-12-10
- Completed: Stage 0 scaffold; versions survey (../../fire-emblem-sacred-stones/research/versions.md); Stage 1 intake; **batch 1**: FEU thread captured and swept (L-S01) incl. all 1.1–1.17 release notes (private `source-notes/release-notes-raw.md`); author PDF read (L-S02); table locations, chapter flow and character diff from the patched ROM (delta LM-01 to LM-16, bugs LM-B1 to LM-B8); chapter order (chapters.md); device notes (device-compat.md); relay R01 written. **Batch 2**: all 35 story chapters dumped (private `source-notes/rom/ch-*.txt`); in-game chapter numbers settled (LM-17); every PDF recruit condition checked in talk lists and ending scripts (LM-18); post-game recruit table wiped (LM-19); enemy Hard bonus unchanged from vanilla (LM-20); dog bug moved to Ch 18 (LM-B2). **Batch 3**: every stat-raising talk with its gains (LM-21); exclusive-recruit data and recommendations, owner-approved (LM-22, intake); per-chapter objectives, bosses, chests, villages, shops and drops for all 34 maps (chapters.md); Member Card and secret-shop findings (LM-23). **Batch 4**: item and class diffs (LM-24, LM-25); every playable unit's bases, growths and ranks (LM-26); Gheb/Amelia flag, Salvador/Klimt choice, Member Card source, every scripted opening/ending reward with its condition (LM-27); support data and written supports (LM-28); Serenes LP cross-check Prologue–Ch 9 (LM-29); reinforcement turns for every map (chapters.md); arena settled, Sound Room out of scope. **Batch 5**: trainee paths (LM-30), support range 3 and unchanged cap (LM-31), Ch 25 allies partly open (LM-32), post-game (LM-33), Sound Room 80 tracks (LM-34), bug status (LM-35), save code hooked but SRAM unchanged (LM-36); area table and missables LMIS-01 to LMIS-25 in delta.md; rates.md, coverage-plan.md, gate.md written.
- Tools: `source-notes/tools/` (private): `foe.js` (enemy Hard stats and forecasts: `node foe.js <ch hex> "Seth:Silver Lance,Eirika:Rapier"`), `mapview.js` (terrain grid), `evdump.js`, `evlist.js`, `covsync.js`; `fe8.js` (Lament offsets), `chread.js` (chapter reader adapted from Reforged; `node chread.js R <hex id>`), `flow.js` (chapter flow), `cond.js` (condition listing of opening/ending scripts: `node cond.js <hex id> [opening|ending|both]`), `locate.js` (table finder), `ups.js`. The Reforged pack's other tools (mapd/mapr, ev.js, skill tools) can be adapted the same way.

## Open gaps and consequences

- Exclusive recruits: **decided** (owner, 2026-12-10): Salvador, Lorell, secret character (LM-22).
- **No complete second walkthrough exists** (searches 2026-12-10: web, YouTube, FEU). The Serenes LP (L-S03, readable in the built-in browser) stops at Ch 9. The two-source gate item will rest on ROM reads + the author PDF + the thread, with the LP for Prologue–Ch 9; the owner must accept that at the gate.
- Open (all play checks, listed in gate.md): Ch 25 green-unit count (LM-32), save/reset/Resume on device (LM-36), four new Sound Room track sources and any unreachable vanilla tracks (LM-34), Ch 29 Shadowshot crash (LM-35), convoy glitch (LM-B7), post-credits world map (LM-33).
- RetroAchievements: owner task O1 (expected none).

## Next

1. Stage 4: phases l02 onward in order, each with a phase research pass (`phase-notes/`), then the remaining handbook topics as phases need them. After each phase run `node source-notes/tools/covsync.js` (rebuilds coverage.json from skeleton-coverage.md and the `collects=` in written phases) and `npm run validate`.
