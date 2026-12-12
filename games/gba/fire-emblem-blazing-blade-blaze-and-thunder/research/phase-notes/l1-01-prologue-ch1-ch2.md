# Phase notes: l1-01-prologue-ch1-ch2

Research pass 2026-12-11. Sources: `../chapters.md` (Lyn rows), `../delta.md`, `../gate.md`, `../rates.md` BR-01/BR-02, `../source-notes/rom-enemies.md` (chapters 0x00–0x02), `../source-notes/rom-events.md` §4, ROM event reads this pass (`tools/rom-events.cjs` on chapters 0x00–0x02) and unit positions from the private group dump (`bt-work/bt-groups.json`, Lyn Hard groups); vanilla `phases/l3-01` and Legacy `phases/l1-01` for structure and map landmarks.

## Step evidence

- new-file: tale/Hard choice from the unlock save (BT-DC4). Tactician month March → Wind (Legacy l1-01; tactician area unchanged, delta "Tactician").
- run-goals: Nils Lv 4 (BR-01, BT-07 threshold `cmp #3`). Lords' level rule for Lloyd's map (BT-07 `sub_0807D368`; vanilla e1 notes say Lyn's Lyn-tale level counts). Lyn ≤ 10 is a planning target, not a ROM fact. Kent/Sain to Lv 10 for the Chapter 9 Earth Seal (Wallace's Hard group carries an Earth Seal: rom-events §2, rom-enemies 0x0A). Dorcas tie-break: Pale Flower uses `PidStatsGetExpGain`, a run-wide per-unit stat (rom-events §1); whether Lyn's-tale EXP is counted was not traced, so the step only says it "can only help". Gem rule: vanilla event rule unchanged, bands open (to-confirm).
- options: Select = danger zone (BT-DC5); no animation toggle on L (BT-DC5).
- save-check: suspend written to the game's own save (BT-DC3).
- Prologue: Batta Brigand L2 + HMB 2, Iron Axe, AI stationary (3,3); gate at (3,2). Hard turn-1 script moves the bandit (0x090493A4) to (5,6), nearer Lyn's start (14,9). Lyn carries an Iron Sword and two Vulneraries (group 0x08CC5B50).
- Chapter 1: HMB +3. Four Brigands plus the Hard-only Mercenary group 0x09049440 (Iron Sword, droppable) and Zugu (Brigand L4, Iron Axe) at (13,1), north-east. Hard turn-1 script moves three units and changes Zugu's AI (`CHAI_POS` → AI 0/6): he no longer stands still. Sain (Iron Lance) and Kent (Iron Sword, Iron Lance, Vulnerary) on the west edge. An `ITGC Sain Iron sword` exists in a tutorial script; whether it runs on Hard wasn't traced, so the step says to check and uses the Mercenary's dropped sword.
- Chapter 2: HMB +3. Glass Mercenary L3, Iron Sword + Vulnerary (drops it), stationary; throne (11,1). Five Brigands; Hard turn-1 script repositions three (0x09049578). Three houses at the west edge (1,7), (0,9), (0,7). Mani Katti given by `ITGC` in the ending. Effectiveness ×3 (BT-05).

## Changes from the stub

- Stub step "Learn what this Lyn's tale is for" written as `run-goals`; no S-rank step (rankings out of scope, delta "Rankings").
- The Mani Katti equip is the last instruction of the Chapter 2 step (no separate step).

## Gaps

- Exact Hard positions are known only as coordinates; the steps use landmarks and the danger zone instead of tile positions.
- No stat numbers for Hard enemies (HMB auto-levels are random-free averages in the ROM but not computed here): plans use the forecast.
