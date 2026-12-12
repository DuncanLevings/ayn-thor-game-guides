# Phase notes: eh-03-ch13x

Research pass 2026-12-11. Sources: `../chapters.md`, `../delta.md`, `../gate.md`, `../to-confirm.md`, `../source-notes/rom-enemies.md`, `../source-notes/rom-events.md`, `../source-notes/rom-data.md`; ROM event reads this pass (`tools/rom-events.cjs <rom> legacy-work/decomp <ch> --text`) and unit groups with positions from the private dump `bt-work/bt-groups.json` (Eliwood Hard key `EH`); vanilla `phases/eh-0*` and phase notes, Legacy `phases/eh-01`/`hh-0*` for structure and landmarks. Chapter 0x10.

## Step evidence

- Goal "Protect Merlinus for 7 turns"; turn 8 player phase loads Merlinus as Transporter L5 (joins). Fog vision 4 (table byte, BT-07).
- gold-village: village (14,3) `MONE 5000`.
- protect-merlinus: Merlinus Civilian at (7,9). Puzon Mercenary L10 (HMB +5) Steel Sword + Vulnerary at (1,3). 16 others: Brigand ×11 (most AI 27, tree-chopping per vanilla), Myrmidon, Mercenary, Archer ×2, Nomad.
- Waves, all mode 5 at **enemy phase** (turn list 0x08CA1D98): turns 2 and 5 Myrmidon + Nomad at (1,2)/(0,1); turn 3 Brigand (AI 4 raider) + Nomad at (16,12)/(16,13); turn 4 Mercenary + Mage (Fire) at (1,2)/(0,1). Mode-5 entries stop on flag 2 (Puzon dead).

## Gaps

- None that change play.
