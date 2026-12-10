# Research gate — Fire Emblem: The Sacred Stones, The Princess's Lament

Checked 2026-12-10 after batch 5. This is a version pack (`research-and-sourcing.md` → Version groups): the vanilla pack owns the shared research, and this pack's evidence is `delta.md` (area table, LM claims, missables, bugs), `chapters.md` (every map, read from the patched ROM), `rates.md`, `coverage-plan.md` and `device-compat.md`. **Gate passed 2026-12-10:** the owner accepted all four recommendations under "Owner decisions".

- [x] **Core sources in the manifest.** L-S01 FEU thread (351 posts, full, including all 1.1–1.17 release notes), L-S02 patched v1.17 ROM and the author's recruitment PDF, L-S03 Serenes LP (Prologue–Ch 9). Base sources stay in the base pack.
- [x] **Every chapter and map, two sources agreeing (Q1 accepted).** All 34 maps are in `chapters.md` from the ROM (objective, bosses, chests, villages, shops, drops, scripted rewards, reinforcement turns). Second sources: the author's PDF for every recruit condition (all checked against the scripts, LM-18); the LP for Prologue–Ch 9 (agrees, LM-29); the thread for bugs and design notes. **No complete second walkthrough of Lament exists** (searched FEU, Serenes, YouTube, the web), so Ch 10–29 map contents have one source, the ROM. Owner decision Q1.
- [x] **Every system in scope with unlock, caps and use.** Area table in `delta.md`: difficulty, route merge, classes and promotions (LM-25, LM-30), items and prices (LM-24), supports (LM-28, LM-31), stat talks (LM-21), shops, saves (LM-36), Sound Room (LM-34); removed: arena, Tower, Ruins, skirmishes, fog, post-game content.
- [x] **Every recruit and class: condition and timing.** 57 recruits plus 3 excluded (coverage-plan.md); conditions traced in the scripts, including the secret character's chain (LM-27, LM-30) and the Salvador/Klimt dialogue.
- [x] **Every coverage item has a method (Q2–Q4 accepted).** `coverage-plan.md`: recruits, side chapters, 45 stat talks, conditional rewards, written supports, Sound Room. Two scope questions are Q2 and Q3. `coverage.json` is written in Stage 4, as in the base pack.
- [x] **Missables with deadlines.** LMIS-01 to LMIS-25 in `delta.md`.
- [x] **Every grind in rates with a rate or labelled budget.** `rates.md` LR-01 to LR-09: no grinds exist; gold, boosters, supports and story timing are budgets.
- [x] **Post-game mapped.** Nothing in scope (LM-19, LM-33).
- [x] **Version changes from the hack's own changelog and files.** Release notes 1.1–1.17 and the patched ROM compared with the clean ROM throughout.
- [x] **Exploit classification.** No bug or exploit the route would use. Known bugs (LM-B1 to LM-B8, LM-35) are things to avoid: Autoend Turns off, protect the Ch 18 dog.
- [x] **Device compatibility and `00-setup`.** Base DC-01 to DC-14 carry over; `device-compat.md` LDC-01 to LDC-05; save type unchanged (LM-36). Device tests wait for the owner's hardware.
- [x] **Relays.** R01 withdrawn (LP read directly). Owner task O1 (RetroAchievements search) open but not blocking: no set was found.
- [x] **Source registry.** Serenes forums note updated (built-in browser works).

## Owner decisions (all accepted 2026-12-10)

1. **Q1. One source for Ch 10–29 map contents.** Every map's units, loot and events are read straight from the v1.17 ROM, and every recruit condition is also in the author's PDF and matches the scripts. Only the LP's Prologue–Ch 9 gives an independent playthrough. Reforged passed on the same basis (ROM primary, one partial second source). **Recommended: accept;** anything the ROM reading can't settle is already a play check below. **Accepted.**
2. **Q2. Supports.** The intake put "every support that exists" in scope. One run can't see every pair: the vanilla per-unit limit still applies (LM-31) and there are about 60 units. The vanilla guide excluded the support log. **Recommended:** the eight new written conversations, each as far as the route can take it (A where possible), plus the pairs other content needs (Elaine–Harriett A for the Ch 28 talk, Amelia–secret character); the rest of the support log excluded, as vanilla. **Accepted.**
3. **Q3. Sound Room.** Not named in the intake, but the vanilla and Reforged guides count every track. **Recommended: include all 80** with vanilla's handling of tracks 61, 64 and 65 (`coverage-plan.md`), excluding any vanilla track that only the removed content played once the final check confirms it. **Accepted.**
4. **Q4. Super trainees.** Excluded in vanilla (they need a new game on a cleared file). **Recommended: excluded here too.** **Accepted.**

## Left for play confirmation (become `verify` steps, listed in `to-confirm.md` when steps are written)

- Ch 25: how many allied (green) units are on the map, for the six-survivor Swiftsole (LM-32).
- Save → core reset → Resume and Restart Chapter on the device, given the hooked save code (LM-36).
- Where four new Sound Room tracks play, and which vanilla tracks are now unreachable (LM-34).
- Ch 29 Gorgon Shadowshot crash report (LM-35); convoy glitch between Ch 17 and 18 (LM-B7).
- Whether the world map opens after the credits (LM-33; no coverage depends on it).
