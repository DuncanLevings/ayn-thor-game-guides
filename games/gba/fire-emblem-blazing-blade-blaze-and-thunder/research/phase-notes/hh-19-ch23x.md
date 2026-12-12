# Phase notes: hh-19-ch23x

Research pass 2026-12-11. Sources: `../chapters.md`, `../source-notes/rom-events.md` (Lloyd/Linus rule, Genesis), `../source-notes/rom-enemies.md` (0x1E HH); ROM event read (`tools/rom-events.cjs <rom> legacy-work/decomp 1e --text`) and unit groups from the private dump `bt-work/bt-groups.json` (key `HH`, initial group index 3 = 0x08CD2BC4); BT `phases/eh-18-ch23x.md` for shared facts (chests, Kishuna's door, Afa's Drops); Legacy `phases/hh-19-ch23x.md` as the structural model. Chapter 0x1E.

## Step evidence

- Goal: rout. Hector forced (turn-1 camera on Hector in Hector mode); Hawkeye forced (deployment check in the turn-1 script).
- HH army (0x08CD2BC4, 21): Kishuna (10,10) with General Spear (11,10), Hero Silver Axe + Hand Axe (9,10), Swordmaster Light Brand (10,11), Sniper Silver Bow (10,9); Bishops Shine (18,14), Shine/Purge/Berserk on the Secret Book chest (10,14), Divine + Door Key (10,6, drop), Shine + Door Key (2,2, drop), Divine/Purge (2,10); Sages Elfire/Bolting (6,6) and (18,10), Elfire (6,18), Elfire/Sleep/Door Key (14,18), Elfire/Silence (14,14); Druids Luna (2,14), (6,2), (2,6), Luna/Eclipse (6,14), Nosferatu + Door Key (14,6, drop), Nosferatu/Eclipse (10,18). All promoted L5, HMB +9.
- Turn 1: wall map change (MNCH_MAP 3). Turn 5 (modeSel 4, Hector Hard): if Kishuna is still on the map he warps away and many map changes open walls/doors.
- HH wave: turns 6–10 enemy phase, Elfire Mage (2,2) and Flux Shaman (18,2).
- Kishuna's door/attack outcomes and their spawns as eh-18 notes (four Silver-weapon morphs east of the room on the door path).
- Ending: Afa's Drops (ITGM 0x88, tactician check), then `sub_0807D368`: Lloyd map (0x1F) under 50, Linus map (0x20) at 50+, no prompt.

## BT changes applied

- Hector Hard's caster army (no Generals outside the centre room) makes physical attackers the right picks; magic users benched.
- Lords take kills; save gate inverted from eh (50 or more).

## Gaps

- Turn-1 player group `LOU2_BY_MODE` H 0x090210DC (a hack group) wasn't dumped; deploy count not read, so the step gives a priority order.

## To-confirm entries

None new.
