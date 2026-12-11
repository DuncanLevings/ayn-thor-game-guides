# Phase notes: eh-02-ch13-ch13x

Research pass 2026-12-11. Sources: `../chapters.md` (13E, 13xE), `../source-notes/doc-eliwood.md` (pp.107–114), ROM group dump for 0x0F and 0x10 (Eliwood Hard: positions, items, AI, drops) and ROM event lists (location lists, `ITGV`/`MONE`; both ROMs); map image `p109-1`; vanilla `phases/eh-02-ch13-ch13x.md` and `phase-notes/eh-02-ch13-ch13x.md` (layout, AI meanings, damage logic).

## Step evidence

- visit-the-north-west-village: village (1,2) gives `ITGV TORCH` (the **item** torch, id 0x6f, same in both ROMs; the doc's "Torch (staff)" is wrong). Opens 13x (P02 p.107 unlock). Archer L3 (5,2) on the path, attacks in range. **New in Legacy:** two Cavaliers L3 (Iron Lance) at (2,4) and (0,4), wait-in-range AI (ROM group; vanilla had 16 initial enemies, Legacy 18). Hard raiders: Brigands (0,9) and (6,16) with AI2 4 (ROM). Armoury stock P02 p.110; armoury (5,4), vendor (6,4) (ROM location list).
- mine-village: (12,9) `ITGV MINE` (ROM). Brigand L1 (14,11) waits in range.
- recruit-guy: Guy Myrmidon L3 Killing Edge + Vulnerary, waits in range; Matthew talk (P02 p.107, vanilla). Raider Brigand reinforcements turns 2–4 from the south-bridge fort (ROM, Hard). **Legacy gives all the Hard raiders Iron Axes** (vanilla: Hand Axes), so they no longer throw from two tiles; the text says "raiding Brigand".
- clear-in-search-of-truth: Boies Knight L13 Steel Lance; seize tile (2,10) (ROM location list). Mercenary L3 at the castle **drops a Slim Sword** (ROM drop flag; P02 p.110). Reinforcements turns 5–6 (Soldier L1 + Archer L1, south forts) and turns 6–8 (Soldier L6, (0,13) west edge, Eliwood Hard) (ROM). HMB +5 (P02 p.109).
- gold-village: 13x `MONE 5000` (ROM, LG-07). North-east village per vanilla decomp (14,3).
- clear-the-peddler-merlinus: Puzon Mercenary L10 **Armorslayer**, drops it (ROM, P02 p.114). Legacy effective ×3 (P02 p.5) → vanilla's "Oswin baits Puzon" plan reversed: Marcus baits, Lowen/Guy finish. Waves turns 2/5, 3, 4 match vanilla (ROM). HMB +4 (P02).
- protect-merlinus: Merlinus joins turn 8 player phase as Transporter L7 (ROM; P02 p.4 "higher starting level"). Chapter clear = `chapter-eliwood-13x`.

## Gaps

- Unit stats (doc images): forecast-based plans.
- Whether the west raider can beat Marcus to the north-west village: same open point as vanilla; the plan covers both.
