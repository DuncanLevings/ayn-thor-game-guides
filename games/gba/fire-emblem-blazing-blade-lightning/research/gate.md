# Research gate: Fire Emblem: The Lightning Hack v1.0 (LEM-HMB)

Checked 2026-12-11. This is a version pack (`research-and-sourcing.md` → Version groups): the vanilla pack owns the shared research. This pack's evidence:
- `delta.md`: the area table, LT claims and bugs
- `chapters.md`: the chapter lists, and every map with its army, deploy, recruit, item and shop changes
- `rates.md`
- `device-compat.md`
- `coverage.json`
- `to-confirm.md`

**Gate passed 2026-12-11:** the owner accepted the recommendation for each of decisions 1–6 (below). B01 stays open: if a set turns up, it is added before Stage 4.

## Checklist

- [x] **Core sources in the manifest.**
  - P01: the patch archive and credits file, read in full.
  - P02: the FEU thread, the author's only changelog, 40 posts read in full.
  - P03: the patched ROM, compared with the clean ROM for code, tables, events and armies.
  - No design doc and no third-party walkthrough exist (searched 2026-12-11).
  - P01 and P02 share one origin (the author), and the ROM wins conflicts (LT-00).
- [x] **Every chapter and map, two sources agreeing.** The vanilla maps keep their layouts (except one tile in 31x), objectives, loss conditions, fog, flow, enemy counts, positions and reinforcement turns (LT-06, LT-07). The vanilla pack's two LPs cover them. Every change is read from the ROM. chapters.md lists each map.
- [x] **Every system in scope with unlock, caps and use.** The area table is in delta.md. The code rules were read from the ROM (LT-05): Magic split, triangles, crit, effectiveness, Hard Mode Bonus, supports, stealing, EXP, ranks, modes and saves.
- [x] **Every recruit: condition and timing.** The same 44 recruits as vanilla, with the same chapters and conditions. Changes:
  - **Fiora** (Dread Isle): Florina **or** Eliwood can talk to her. She joins as a Falcoknight.
  - **Karla** (Hector's 31x): still needs Bartre deployed as a Warrior Lv 5+. Then **Karel's talk recruits her with no duel** (if Karel was recruited in Pale Flower), or Bartre's duel as vanilla.
  - **Class changes:** Wallace a General in Lyn's tale too, Sain a Jouster, Renault a Warmonk.
- [x] **Every coverage item has a method.** `coverage.json` has 164 items:
  - 44 recruits
  - **100 Sound Room tracks, all open from the start** (LT-03, 99–100 included, so nothing is excluded)
  - 19 side chapters, including both Four-Fanged versions and both Pale Flower maps
  - the support log, excluded pending decision 1

  No RetroAchievements set is known (decision 4). Steps are mapped in Stage 4.
- [x] **Missables with deadlines.** Vanilla's missables carry over, with these changes:
  - 19xx needs Nils Lv 5+ at the end of 19x (was 7).
  - Fiora gets a second talker.
  - Karla can also be recruited through Karel's talk.
  - Casual Mode is a one-time prompt at the start of Ch 11, answered No.
  - The new 31x secret shop is usable only on that map and needs the Member Card (stolen in Dragon's Gate, vanilla SYS-28) plus a flier.
- [x] **Every grind in rates with a rate or labelled budget.** `rates.md` LR-01 to LR-09. Nils's grind roughly halves. Supports and weapon ranks come about twice as fast. No new grind.
- [x] **Post-game mapped.** No post-game content, as in vanilla. The strongest-state levers are the vanilla boosters (two of them buffed), the Energy Ring as the only Magic boost, and the new 31x shop (decision 5).
- [x] **Version changes from its own changelog and files.** The changelog posts and credits were read in full, and every claim was checked in the ROM. Four author claims were corrected (LT-00).
- [x] **Exploit classification.** LT-B1 to B3 were fixed before v1.0. LT-B4 (an unobtainable Magic booster record) and LT-B5 (Hard events also playing on Normal) don't affect the route. No exploit is routed. Casual Mode is an intended option that the zero-loss rule declines.
- [x] **Device compatibility and `00-setup`.** Vanilla DC-01 to DC-15 carry over. Hack notes are in device-compat.md:
  - patch once on PC with the LEM-HMB file and check CRC32 `c5d69bf1`;
  - start from an empty save (the save format changed, and no unlock save is needed);
  - soft reset unchanged;
  - Select shows the danger zone, and holding L swaps battle animations.

  Device tests wait for your hardware.
- [ ] **Relays and owner tasks.** B01 (the RetroAchievements search paste) is open. No other source was blocked.
- [x] **Source registry.** No new site was used. The FEU thread capture already existed.

## Owner decisions

1. **Support log.** The vanilla guide excludes "every support conversation" (decision 2026-12-10). Legacy and Blaze and Thunder kept the exclusion. Lightning doubles per-turn support gains (capped at 8) and gives points within 3 tiles, but keeps the partner lists and the per-unit cap of five. Seeing every conversation still needs many extra runs. **Accepted 2026-12-11: excluded, as vanilla.** The route will still pick up useful supports more cheaply.
2. **Playthrough order and modes.** Intake set Lyn Hard, then Eliwood Hard, then Hector Hard, as separate runs, all with LEM-HMB.
   - The chapter lists and recruits are vanilla, so Hector's tale is where the Hector-only maps and recruits sit (Talons Alight, 19xx, Crazed Beast, 32x, Farina, Karla). Eliwood's tale covers Valorous Roland and the Eliwood-only events.
   - A fresh save opens every mode, so `00-setup` needs no unlock save.
   - **Recommend: three Hard runs in that order on one blank save file, answering No to Casual Mode in both main tales.** For Karla: Bartre reaches Warrior Lv 5 by 31x. Use Karel's talk when Karel is the Pale Flower recruit, otherwise Bartre's duel. **Accepted 2026-12-11.**
3. **Items left for play confirmation** (to-confirm.md), none in the 100% list:
   - reaching the 31x flier shop;
   - the Hold L animation swap;
   - the Lyn's-tale gem bands under the new prices.

   **Accepted 2026-12-11.**
4. **No achievement set.** No RetroAchievements set for this hack is known. B01 is unanswered; if a set turns up, it's added before Stage 4. The 100% list is recruits, Sound Room tracks and side chapters. **Accepted 2026-12-11.**
5. **Stat boosters and the 31x shop.** No new booster source exists:
   - The vanilla booster pickups stand. The Secret Book and Divine Icon now give +4. The Energy Ring gives Str +2 and Mag +2 and is the only Magic boost.
   - The new 31x secret shop sells Brave weapons, the Delphi Shield and the Iron Rune to a flier holding the Member Card.

   **Recommend the same capped plan as Blaze and Thunder:** take every booster on the normal route, steal the Member Card as vanilla, visit the 31x shop in each main tale with a flier and spare gold, and make no money-farming detours. **Owner 2026-12-11: capped plan, as recommended.**
6. **Hack-specific choices.**
   - **Fiora's recruiter.** Florina or Eliwood. Recommend whoever is safer on the map that turn: Eliwood in Eliwood's tale, Florina where she's deployed. Either way Fiora joins as a Falcoknight. **Accepted 2026-12-11.**
   - **Weapon-rank and S-rank plans.** Weapon EXP is about doubled and S gives +10 hit and crit. Stage 3 can plan more S ranks within the vanilla one-S-rank rule. **Accepted 2026-12-11.**
   - **Patch variant locked to LEM-HMB with random growths** (intake). No change, listed for completeness.

## Left for play confirmation

These become `verify` steps, listed in `to-confirm.md`.
