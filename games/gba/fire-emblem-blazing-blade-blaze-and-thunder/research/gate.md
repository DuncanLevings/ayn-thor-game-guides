# Research gate — Fire Emblem: Blaze and Thunder (v2.3)

Checked 2026-12-11. This is a version pack (`research-and-sourcing.md` → Version groups): the vanilla pack owns the shared research. This pack's evidence:
- `delta.md`: the area table, BT claims and bugs
- `chapters.md`: chapter lists per mode, and every map with HMB, armies and item changes
- `rates.md`
- `device-compat.md`
- `coverage.json`
- `to-confirm.md`

**Gate passed 2026-12-11:** the owner accepted the recommendation for each of decisions 1–5 (below). B01 stays open: if a set turns up, it is added before Stage 4.

## Checklist

- [x] **Core sources in the manifest.** P01 the patch, unlock save, itch page and devlog. P02 the FEU thread, the author's only changelog, read in full. P03 the patched ROM, compared with the clean ROM for code, tables and events. No design doc and no third-party walkthrough exist (searched 2026-12-11). P01 and P02 share one origin (the author), and the ROM wins conflicts.
- [x] **Every chapter and map, two sources agreeing.** The vanilla maps keep their layouts, objectives and loss conditions (BT-07). The vanilla pack's two LPs cover them. Every change is read from the ROM: armies for all 48 chapter ids per mode (BT-06), flow, recruits, waves and items (BT-07). chapters.md lists each map. Where the author and the ROM disagree, the ROM wins (BT-00).
- [x] **Every system in scope with unlock, caps and use.** Area table in delta.md. The code rules were read from the ROM (BT-05): hit, doubling, crit, effectiveness, HMB, stealing, supports, weapon ranks. Three systems stay open (decision 3).
- [x] **Every recruit: condition and timing.** All 44 vanilla recruits remain, plus Leila (Lyn's tale only). Changes:
  - Wallace and Harken join in Eliwood mode only.
  - Geitz and Karel join in Hector mode only.
  - Karla joins in Hector mode, from New Resolve on, with one attempt per run.
  - Leila replaces Matthew in Lyn's tale.

  Details in chapters.md and BT-07. The route therefore needs both main tales to get every recruit.
- [x] **Every coverage item has a method.** `coverage.json` has 167 items:
  - 45 recruits
  - 100 Sound Room tracks: 99–100 excluded as in vanilla, and BT-03 shows the table is unchanged
  - 21 side chapters, including both Four-Fanged versions, both Pale Flower maps, and Eliwood's new 19xx and 32x
  - the support log, excluded pending decision 1

  No RetroAchievements set is known (decision 4). Steps are mapped in Stage 4.
- [x] **Missables with deadlines.**
  - Leila: the Lyn Ch 6 village.
  - 19xx in each tale: Nils Lv 4+ by the end of 19x, Kishuna defeated in 19x, and Yes.
  - **Karla (Hector):** Bartre deployed as a Warrior Lv 5+ in New Resolve, either Four-Fanged map, or 31x. Only the first Bartre fight counts.
  - Wallace (Eliwood) and Geitz (Hector): the Four-Fanged map.
  - Harken (Eliwood) and Karel (Hector): Pale Flower, turn 10, by talk.
  - The Pale Flower map is chosen by the EXP split (Dart and Canas now count). Taking different maps in the two tales covers both.
  - 32x needs Victory or Death cleared in 20 turns or fewer.
  - Vanilla missables otherwise unchanged.
- [x] **Every grind in rates with a rate or labelled budget.** `rates.md` BR-01 to BR-09. The Nils grind shrinks to Lv 4. The Bartre-to-Warrior grind is new. Stat boosters from the final secret shop are new.
- [x] **Post-game mapped.** No post-game content, as vanilla. The final secret shop's stat boosters are the strongest-state lever (BR-09).
- [x] **Version changes from its own changelog and files.** The changelog posts were read in full and every claim checked in the ROM.
- [x] **Exploit classification.** Hack bugs BT-B1 and BT-B2 are fixed in v2.3. BT-B3 (Swordslayer vs Leila) is minor. Stealing consumables from bosses and buying boosters are intended. No exploit is routed.
- [x] **Device compatibility and `00-setup`.** Vanilla DC-01 to DC-15 carry over. Hack notes are in device-compat.md:
  - patch once on PC and check the CRC;
  - install the unlock save as the ROM's `.srm`;
  - soft reset unchanged;
  - Select shows enemy ranges and growths.

  Device tests wait for your hardware.
- [ ] **Relays and owner tasks.** B01 (the RetroAchievements search paste) is open. No other source blocked.
- [x] **Source registry.** No new site. The itch devlog and comments pages read fine with a plain fetch; the itch registry note is added.

## Owner decisions

1. **Support log.** The vanilla guide excludes "every support conversation" (decision 2026-12-10), and Legacy kept the exclusion. Blaze and Thunder keeps vanilla support rates and the cap, with 3-tile range. Carry the exclusion over? **Accepted 2026-12-11: excluded, as vanilla.**
2. **Playthrough order and modes.** Intake set Lyn Hard, then Eliwood Hard, then Hector Hard, all from the author's unlock save. Each tale now has its own recruits: Wallace and Harken only with Eliwood; Geitz, Karel and Karla only with Hector; Leila only in Lyn's tale. Eliwood Hard now also plays 15H, 25H, and optionally 19xx and 32x. That gives about 40 maps in each main tale, against vanilla Eliwood's 31. Keep three separate runs in that order, with the unlock save installed in `00-setup`? **Accepted 2026-12-11: three Hard runs in that order.** Fallbacks the route assumes: Eliwood's sword rank is E (the stricter case), and Farina is talked to on the first offer and never refused.
3. **Systems left open,** to be checked in play where a step relies on them (to-confirm.md):
   - the tactician Emblem gifts
   - Farina's Eliwood-mode behaviour
   - the New Resolve arena
   - the gem bands
   - Eliwood's starting sword rank
   - the Dragon Axe source

   None is in the 100% list. Accept? **Accepted 2026-12-11.**
4. **No achievement set.** No RetroAchievements set for this hack is known. B01 is unanswered; if a set turns up, it's added before Stage 4. The 100% list is recruits, Sound Room tracks and side chapters. Accept? **Accepted 2026-12-11.**
5. **Stat boosters.** All nine are for sale in the last secret shop (Victory or Death). Should "strongest possible state" include buying them with every spare gold, with a stealing and selling plan to fund it? Or only what the normal route affords? **Owner 2026-12-11: capped plan.** Buy boosters with spare gold at the last secret shop, prioritised for the final team. Steal consumables only where a thief is already safe on the map. No dedicated money-farming detours.

## Left for play confirmation

These become `verify` steps, listed in `to-confirm.md`.
