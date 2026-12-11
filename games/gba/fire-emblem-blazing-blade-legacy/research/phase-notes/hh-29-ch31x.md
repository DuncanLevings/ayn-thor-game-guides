# Phase notes: hh-29-ch31x

Research pass 2026-12-11. Sources: `../chapters.md` (31xH, Settled §3), `source-notes/rom-events.md` §5, `doc-hector.md` §31x, ROM events 0x2B, decomp `src_eventcall_0807D9E4.c`, Legacy vs clean ROM bytes at 0x7D9E4 (this pass), vanilla `phases/hh-28-ch31x.md`.

## Step evidence

- 30,000 G: turn-1 script `MONE gold 30000` (ROM).
- **Karla's appearance check (new finding):** the turn-1 script loads Karla (Swordmaster L5, Wo Dao, green, at (5,7)) only if `sub_0807D9E4` returns true (`IFAF label 9 func 0x807D9E5`, skipped in Eliwood mode). In the decomp that function needs Bartre (pid 9) **deployed**, in class 0x13 (**Warrior**) and level > 4. Legacy changes one byte in it: the compare is `level > 1` (clean `cmp r0,#4`, Legacy `cmp r0,#1`), so Legacy needs **Bartre deployed as a Warrior of level 2+**. This matches the doc's "level 2 Warrior Bartre". It contradicts chapters.md Settled §3 / rom-events §5 ("no Bartre level or class check"): those checked the talk/fight functions, not the appearance check.
- Karel → Karla talk (flag 0xD, Hector only) changes her faction at once, no fight (rom-events §5). Bartre → Karla starts a real fight.
- Shops (ROM lists, Legacy prices): swords (7,3), lances (10,2), axes (13,2), bows (10,8), tomes (1,4), items (12,5); stock and prices as in the step.
- Deploy: opening group lists 10 player slots; Hector forced.

## Legacy changes applied

- Karla via Karel's talk; Bartre's threshold lowered to Warrior level 2; vanilla's Iron Bow/Iron Rune duel prep dropped. Achievement and S-rank steps dropped.

## Gaps

- Arena: vanilla note says the town has one; the Legacy doc is silent and the location list wasn't decoded for it (one code 5 entry at (13,8)). The step mentions it only as optional.

## To-confirm entries

None. For the coordinator: chapters.md Settled §3 and rom-events §5 should be corrected (Karla's appearance still needs Bartre deployed as a Warrior, level 2+).

## Addendum: Lyn–Hector talk (Sound Room)

- Talk entries Hector ↔ Lyn (code 4, flag 6, condition `sub_0807A1F8` = `ArePidsAtMaxSupport(Hector, Lyn)`) run script 0x8CBE0E8, which only plays song 0x6A. Handbook 09-supports names this as the Respite in Battle (track 81) unlock; the step collects track-081 and depends on the A support being built earlier in the run.
