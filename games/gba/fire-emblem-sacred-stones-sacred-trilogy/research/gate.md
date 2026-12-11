# Research gate — Fire Emblem: The Sacred Stones, Sacred Trilogy

Checked 2026-12-10 after batch 4. This is a version pack (`research-and-sourcing.md` → Version groups): the vanilla pack owns the shared research, and this pack's evidence is `delta.md` (area table, TM claims, missables TMIS-01 to -21, bugs), `rates.md`, `coverage-plan.md`, `device-compat.md` and the private ROM dumps (`source-notes/rom/`). **Gate passed 2026-12-10:** the owner accepted Q1 to Q3 as recommended and chose "every promotion class" for Q4.

- [x] **Core sources in the manifest.** T-S01 FEU thread (all 1,740 posts, every release note to 2.1.3, the author's OP guide), T-S02 patched 2.1.3 Full ROM, T-S05 the author's class and skill sheets. T-S03 (Serenes) is the outdated 2021 text; T-S04 RetroAchievements has no set. Base sources stay in the base pack.
- [x] **Every chapter and map, two sources (Q1).** Every story chapter, Ch 19x, every Tower and Ruins floor and Castle Frelia read from the ROM (units, loot, villages, shops, rewards, conditions). The author's OP guide is the second source for every added reward, recruit and secret, and agrees with the ROM wherever both cover it (TM-20, TM-23, TM-24). Unchanged map layouts lean on the vanilla pack's two-source research. **No independent walkthrough or playthrough exists** (TM-29). Owner decision Q1.
- [x] **Every system in scope with unlock, caps and use.** Area table in `delta.md`: difficulty and Hard bonuses (TM-06, TM-07, TM-30), fixed growths (TM-27), Magic split (TM-17), classes, three-way promotions and caps (TM-18), skills and scrolls (TM-19, TM-20, TM-B3), items (TM-21), supports (TM-22, TM-26), arena (TM-13), Survey (TM-28), Sound Room (TM-25), saves (TM-05).
- [x] **Every recruit and class: condition and timing.** 36 story recruits (vanilla 33 + Anna, Jake, Hayden) and 10 Creature Campaign recruits (TM-10, TM-14, TM-24); class options per unit (TM-18); lord alternative promotions (TM-12).
- [x] **Every coverage item has a method.** `coverage-plan.md`: recruits, Ch 19x, route rewards (Ores, fixed scrolls, objective rewards), Lagdou secrets, written supports (Q2), Sound Room (Q3), optional build-only grinds. Scope calls are Q2 to Q4. `coverage.json` is written in Stage 4, as in the other packs.
- [x] **Missables with deadlines.** TMIS-01 to TMIS-21 in `delta.md`, on top of the base pack's MIS-*.
- [x] **Every grind in rates with a rate or labelled budget.** `rates.md` TR-01 to TR-10: Tower/Ruins, arena (300%), chance chests and Survey with odds, fixed-growth stat maths, strongest state.
- [x] **Post-game mapped.** Tower 1–8, Ruins 1–10, smithy, Champion, secret shops, legendary bosses, secret weapons, Creature Campaign recruits (TM-24, TMIS-20, TMIS-21).
- [x] **Version changes from the hack's own changelog and files.** Release notes 1.0–2.1.3 (T-S01) and the patched ROM compared with the clean ROM throughout.
- [x] **Exploit classification.** No bug the route would use. Known bugs to avoid: using a skill scroll outside a battle map (TM-B3); the fixed ones (Wishblade flag TM-B1, held-item growths TM-B2) need 2.1.3, which the intake uses.
- [x] **Device compatibility and `00-setup`.** Base DC-01 to DC-14 carry over; `device-compat.md` TDC-01 to TDC-05. Device tests wait for the owner's hardware.
- [x] **Relays.** R01 withdrawn; O1 closed (no RetroAchievements set).
- [x] **Source registry.** No new blocked sites; FEU raw export already recorded.

## Owner decisions (answered 2026-12-10)

1. **Q1. One source for map contents.** Every map's units, loot and events are read straight from the 2.1.3 ROM; the author's own guide covers every added reward, recruit and secret and matches the ROM. No independent walkthrough exists. Lament and Reforged passed on the same basis. **Recommended: accept;** what the ROM can't settle is in the play-check list below. **Accepted.**
2. **Q2. Supports.** **Recommended:** the nine new written pairs (Hayden ×5, Moulder–Dozla, Garcia–Gerik, Ewan–Knoll, Anna–Jake), each as far as the route takes it; the rest of the support log excluded, as vanilla. **Accepted.**
3. **Q3. Sound Room.** **Recommended:** all 69 tracks with vanilla's handling of #61, #64 and #65; track 52 excluded if it turns out never to play. **Accepted.**
4. **Q4. Classes and super trainees.** Without an achievement set, nothing requires every promotion class. **Recommended:** classes follow the team build (no "every class" goal); super trainees excluded, as vanilla. **Owner chose instead: every promotion class reached at least once across E, P and the Creature Campaign; super trainees still excluded.** The ROM's branch tables offer about 36 promoted classes (`source-notes/rom/classes.txt`, including the lords' Brace classes); Stage 3 assigns each to a unit and file, as vanilla did for its 20, and lists any class no unit can reach as excluded with the reason. **Team first (owner, 2026-12-10):** each main-team unit takes the promotion that is strongest for the route (new classes included where they beat the vanilla options). Coverage classes go to bench units, the other route's file or the Creature Campaign; a main-team unit takes a weaker class only when no other unit can reach it, and the step says what that costs.

## Left for play confirmation (become `verify` steps, listed in `to-confirm.md` when steps are written)

- Exact difficulty label on the new-game screen (TM-06).
- 33 MB ROM boot, and save → core reset → Resume and Restart Chapter on the device (TDC-02, TDC-04).
- Riev's Ch 19 Magvelian Ore; the Ch 19 warrior's Smite scroll; the skill on each enemy-carried scroll (TM-20, TM-23).
- Whether held growth items change fixed-growth level-ups (TR-07).
- Sound Room track 52 (TM-25).
- Whether a failed secret-weapon condition can be retried on a later visit (TM-32).
