# Phase notes: l1-01-prologue-ch1-ch2

Research pass 2026-12-11. Sources: `../chapters.md` (Lyn rows), `../delta.md`, `../source-notes/doc-lyn.md` (P02 pp.56–67), `../source-notes/rom-enemies.md` (LG-06), map image `p60-1`, ROM event reads with `tools/rom-events.cjs` (chapters 0x00–0x02, this pass), handbook 03, 04, 12; vanilla `phase-notes/l1-01`, `l2-01`, phase `l2-01`.

## Step evidence

- new-file: modes all open (P02 p.4); Casual chosen at new game (handbook 12; P02 p.4). Three files expected (LG-DC3), checked here. Tactician month March → Wind (vanilla l2-01; tactician is an open area that follows vanilla, gate decision 2).
- rank-rules: vanilla S-rank targets (vanilla l2-01 notes, S001). Legacy is silent on rankings except the Hector-tale fix (delta "Rankings"): **verify**, optional step. No achievement to chase (gate decision 3).
- options: vanilla options list; L toggles animation, Select danger zone, A on a boss shows "won't move" (P02 p.4).
- save-check: LG-DC3 (suspend written to the game's save, name must match).
- Prologue: Batta Iron Axe, doesn't move, gate at (3,2) (ROM); HMB +1 (v1.1, P03). Legacy adds a turn-5 "any Hard" event that loads an empty unit group (0x09263770, all zeros): no effect. Vanilla's power-on RNG sequence dropped: Legacy stats differ (HMB, unit changes), so it can't be assumed. Plan is forecast-based; no damage numbers (Legacy Lyn bases and v1.1 boss stats not in text form).
- Chapter 1: HMB +2; Brigands advance; Zugu waits one turn then advances; NW fort holds three (P02 p.63). Five enemies (ROM). Whether Sain has a sword on Hard: not checked; step says to check items.
- Chapter 2: HMB +3; SE Brigand goes for the cracked wall, southern Brigands advance; Glass static, drops a Vulnerary (P02 p.66; ROM drop flag). Throne (11,1); three hint houses on the west edge (ROM location list) that explain Legacy changes (P02 p.66).
- mani-katti: effective weapons ×3 in Legacy (P02 p.5). Vanilla achievement step dropped (no set).

## Gaps

- Boss and Lyn stat numbers (images only, v1.0 values): plans use forecasts instead.
