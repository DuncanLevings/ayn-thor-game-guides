# Research gate — Fire Emblem: Legacy (FE7 Legacy v1.1)

Checked 2026-12-11. This is a version pack (`research-and-sourcing.md` → Version groups): the vanilla pack owns the shared research. This pack's evidence is:
- `delta.md`: the area table, LG claims and bugs
- `chapters.md`: every map, with HMB and changes
- `rates.md`
- `device-compat.md`
- `coverage.json`

**Gate passed 2026-12-11:** decisions 1–4 accepted (T1 skipped).

## Checklist

- [x] **Core sources in the manifest.** P01 patch and readme. P02 the team's design doc (v1.0 PDF, 400 pages, plus its 175 map images). P03 the GitHub releases with the full v1.1 changelog. P04 the FEU thread (read in full). P05 the patched ROM, compared with the clean ROM. P02, P03 and P05 share one origin; the ROM wins a conflict.
- [x] **Every chapter and map, two sources agreeing.** All three tales are in `chapters.md`, from P02's chapter pages with P03 folded in. The enemy armies for all 48 chapter ids, per mode, are read from P05 (LG-06). The route-deciding events are read from P05 (LG-07). Where the doc and the ROM disagree, the ROM wins and the row says so: Pent is a loss condition, the Dragon's Gate turns, the Battle Before Dawn seal.
- [x] **Every system in scope with unlock, caps and use.** Area table in `delta.md`. Some systems the doc doesn't mention are left open (owner decision 2).
- [x] **Every recruit: condition and timing.** All 44 vanilla recruits remain. Legacy's changes:
  - Karel and Harken both join in one run.
  - Karla joins via Karel's talk, or Bartre's; she only appears if Bartre is deployed as a Warrior Lv 2+ (vanilla Lv 5+; corrected 2026-12-11).
  - Either lord recruits Legault, Hawkeye, Karel, Nino and Vaida.
  - Ninian copies Nils's stats.

  Details in `chapters.md` and LG-07.
- [x] **Every coverage item has a method.** `coverage.json` has 162 items:
  - 44 recruits
  - 100 Sound Room tracks: 99–100 excluded as in vanilla, and LG-04 shows the table is unchanged
  - 17 side chapters, including both Four-Fanged Offense versions
  - the support log, excluded (decision 1)

  No RetroAchievements set is known (decision 3). Steps are mapped in Stage 4.
- [x] **Missables with deadlines.**
  - 19xx: Kishuna must be killed in 19xH before he leaves (turn 12 enemy phase, or after his first combat).
  - The Linus version needs a lord total of 50+ at the end of Living Legend or Genesis, plus Yes at the prompt.
  - Genesis keeps its vanilla EXP rule.
  - Karla needs Bartre deployed as a Warrior Lv 2+ (so he must be promoted by 31x), plus Karel deployed or Bartre with a weapon (corrected 2026-12-11).
  - Steals and drops per map are listed in `chapters.md` (for example the Energy Ring in 16H and the Emblem Seal).
- [x] **Every grind in rates with a rate or labelled budget.** `rates.md` LR-01 to LR-07. The Nils grind is gone. Supports are faster.
- [x] **Post-game mapped.** Same as vanilla: no post-game content. The doc lists none.
- [x] **Version changes from its own changelog and files.** P03 (v1.1) and P02 (v1.0), checked against P05.
- [x] **Exploit classification.** Light part 1 warp bug LG-B1: avoided by killing on player phase. The Mine glitch is removed (LG-B2). Casual Mode is never used (zero-loss).
- [x] **Device compatibility and `00-setup`.** Vanilla DC-01 to DC-15 carry over. The Legacy notes are in `device-compat.md`: patch once on PC with the CRC match, soft reset unchanged, the L-button animation toggle, and Select for danger zone and growths. Device tests wait for the owner's hardware.
- [x] **Relays and owner tasks.**
  - T1 (the v1.1 doc as PDF): skipped by the owner 2026-12-11.
  - L01 (the RetroAchievements search paste) is open.

## Owner decisions

1. **Support log.** The vanilla guide excludes "every support conversation" (owner decision 2026-12-10). Legacy makes supports faster but keeps the vanilla support system. Carry the exclusion over? **Accepted 2026-12-11: excluded, as vanilla.**
2. **Systems the doc doesn't mention.** These would follow the vanilla research and be checked in play where a step relies on them:
   - the tactician and Afa's Drops
   - arena payouts
   - endings and the extended epilogue
   - ranking scores
   - the S-rank limit
   - support partner caps
   - Lyn's tale gem rule
   - the exact dance and steal EXP

   None is in the 100% list. Accept? **Accepted 2026-12-11.**
3. **No achievement set.** No RetroAchievements set for Legacy has been found (L01 is unanswered). The 100% list is recruits, Sound Room tracks and side chapters. If a set turns up, it is added before Stage 4. Accept? **Accepted 2026-12-11.**
4. **v1.0 doc.** The only full doc is v1.0. The guide uses it, overridden by the v1.1 changelog and the ROM. Accept, with T1 optional? **Owner 2026-12-11: first chose to wait for T1, then skipped it** (the file supplied was the v1.0 PDF again, same SHA-1). Proceed on v1.0 + changelog + ROM.

## Left for play confirmation

These become `verify` steps, listed in `to-confirm.md`:
- Lyn and Hector starting gold
- the Emblem Seal's carry bonus
- the third Heaven Seal
- what the new villages in New Resolve give
- Lyn Ch 3's gold
