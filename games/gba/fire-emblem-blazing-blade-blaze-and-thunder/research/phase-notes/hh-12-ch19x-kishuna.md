# Phase notes: hh-12-ch19x-kishuna

Research pass 2026-12-11. Sources: `../chapters.md`, `../source-notes/rom-enemies.md` (0x18), `../source-notes/rom-events.md` §1; ROM event read this pass (`rom-events.cjs ... 18`) and `bt-groups.json` (HH army 0x08CCE000, 29); Hard placement group 0x08CCDB00 (8 tiles, east); `eh-11-ch19x-kishuna.md` notes (guard layout, Kishuna stats); Legacy `phases/hh-12-ch19x-kishuna.md`; vanilla `research/phase-notes/hh-12-ch19x.md`. Chapter 0x18.

## Step evidence

- Goal: seize the gate (2,6). Deploy 8; Hector forced (vanilla S005).
- Army HH: Aion Sage L4 promoted (2,6) Elfire, Bolting, Silver Card, AI 3/3. **Peg Knights ×6, all Axereaver, all AI 0/0** ((3,1), (2,2), (4,2), (2,0), (11,1), (10,3)); **no Elysian Whip on Hector Hard**. Knights ×8: Javelin (1,9), (0,8), (2,8), (4,8) by the gate; Iron/Steel Lances (6,11), (6,12), (1,11), (3,10) charge. Mages ×12: Fire (1,7), Thunder (3,7), Thunder (2,10) by the gate; Elfire (5,5), Fire drop (7,5) charge; others spread south and east ((13,12), (15,15), (3,12), (10,11), (12,16), (20,16), (4,15)). Shaman L10 Nosferatu (9,14). Brigand Swordreaver drop (8,15) raider. HMB +7.
- Ruin (18,14): Goddess Icon (flag 8). Brigand turns 1–2 **enemy phase** at (1,16) (mode 5), raider.
- Kishuna + guards: turn 3 **enemy phase** (mode 0, flag 9) or at once if Aion dies first; guards Knights L15 Silver Lance + Javelin ×2, Snipers L15 promoted Silver Bow ×2, AI 3/3; positions round Kishuna per eh-11 (vanilla layout: Knights N/S, Snipers E/W).
- Leaving: misc code 1 afterFlag 0xB (first fight survived) → warp script 0x08CB339C; turn-list entry **turn 12 enemy phase modeSel 4** (Hector Hard) → same script; mode-gated entries stop once flag 2 is set (Aion's death), so killing Aion removes the timer.
- Mages turns 8–9 (mode 5) and 10–12 (mode 4) **enemy phase** at (18,3), (17,3): north-east forts by the start; stop on Aion's death.
- Bolting range 3–10, rank A; Aion can cast it (eh-11 notes).
- 19xx condition (rom-events §1): Nils Lv ≥ 4, Kishuna's death flag 0xA, Yes. Link to `l2-07-ch10-confirm-nils`.
- Reaver rule (reverses and doubles the triangle) per vanilla; handbook 06 notable/special weapons.

## Route decisions

- Physical team of 8 (seal): Hector, Eliwood, Lyn, Bartre, Marcus, Sain, Florina, Matthew. Bartre promoted turn 1 (Hero Crest); Iron Bow from Ch 18 for the Axereaver Pegasus Knights. Strike uses three 2-tile attackers plus three or four adjacent, so no rescue shuffle is needed.
- Lords take Aion's and Kishuna's kills (Linus).

## Gaps

- Guard class per side not decoded (CHAI_POS); vanilla layout assumed, the step tells the player to check reach with Select.
- Kishuna's BT stats not computed (class table not re-read this pass); forecast-based strike, resets expected.
- Ridge crossing by fliers: carried from eh-11/vanilla; no map image read.
