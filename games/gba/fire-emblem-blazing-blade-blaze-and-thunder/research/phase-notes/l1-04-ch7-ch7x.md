# Phase notes: l1-04-ch7-ch7x

Research pass 2026-12-11. Sources: `../chapters.md`, `../rates.md` BR-01, `../source-notes/rom-enemies.md` (0x07, 0x08), `../source-notes/rom-events.md` §2 and §4, ROM event reads this pass (0x07, 0x08) and the Lyn Hard group dump; vanilla `phases/l3-03` (Nils schedule, 7x Hammer and steal plan) and Legacy `phases/l1-03` (structure).

## Step evidence

- nils-songs: 19xx threshold Nils Lv 4 (BR-01; BT-07 `cmp #3`). Nils joins Bard L1 (turn-1 group 0x08CC6BF0); Lucius Monk L3 with Lightning (0x08CC6C10). 10 EXP per Play and the Lv-from-EXP math are vanilla (vanilla l3-03 notes). Schedule: Ch 7 ~12 turns, 7x ~8–10, Ch 8 ~8–10 → 30 Plays by the end of Ch 8; Ch 9/10 are buffer. No dedicated 7x grind (vanilla's 28-turn wait at Beyard is unnecessary for Lv 4, and Beyard's Hard AI differs, see below).
- Chapter 7: HMB +4. Fog: Lyn Hard only, `VCBF 4` from turn 2 (0x0904B744). Hard army 0x0904B4BC: Heintz Shaman L5 (Flux, Eclipse; stationary) at (7,10); Brigand ×2 (one village raider, AI 0/4, from the south), Mercenary ×2, Archer, Knight (Iron Axe, Iron Lance, drops the lance), Shaman ×3, Mage, Soldier ×2 = 12 + boss. Village (17,2) `ITGV Pure water`; house (17,11) is Leila's scene (repointed from Matthew); vendor (7,2) Vulnerary, Heal, Fire. 7x opens on the turn-15 rule and Yes (vanilla, chapter flow unchanged). Eclipse halves current HP (vanilla behaviour; BT changes only its weight).
- Chapter 7x: HMB +5. Hard army 0x0904B650 vs Normal 0x08CC6F18: Beyard Mercenary L7 Steel Sword with AI 3/6 on Hard (3/3 Normal) — not decoded, so the step says not to count on him staying put. Hard weapons: Soldier Javelin, Cavalier Javelin/Iron Sword/Vulnerary, Mercenary Longsword, Mercenary Steel Sword/Vulnerary, Brigand Hand Axe, Archer Iron Bow/Vulnerary, Mage Thunder/Door Key, Soldier L2 Iron Lance/Door Key (droppable), Thief Iron Sword/Lockpick (steal/flee AI). Hammer chest (3,9). Waves: turn 3 Soldier and turn 4 Mage + Shaman at **enemy phase on Lyn Hard** (0x0904B5A0, 0x08CC70E0 `LOU1_IF_MODE mode 1 hard 1`), player phase otherwise. Steal rule: thief Speed ≥ target; items always stealable (BT-05); Leila's Speed ~20 beats every 7x enemy. Steals limited to consumables/keys per the owner's capped plan (gate decision 5).

## Changes from the stub

- `nils-songs` target 30 Plays / Lv 4 (stub said 60 songs, vanilla's Lv 7).
- Stub's "steal everything, then kill all but the boss", "play for Nils until level 5" and "defeat Beyard" merged into `clear-the-black-shadow`; the Nils grind is dropped (Lv 4 needs no wait) and the fallback moves to Chapters 9–10.
- Matthew → Leila for the Hammer and the steals.
- `pure-water` made recommended (no checklist item depends on it).

## Gaps

- Beyard's Hard AI value 6 not decoded: plan works whether he moves or not (two-tile attacks, danger zone).
- Exact stair positions of the 7x waves are coordinates (turn 3 Soldier at (11,9), turn 4 at (1,1)/(3,1) by Beyard at (2,1)); the steps name "the stairs near your start" and "the stairs next to the boss", as vanilla does.
