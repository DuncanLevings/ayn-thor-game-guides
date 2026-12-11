# Phase notes: eh-08-ch18x

Research pass 2026-12-11. Sources: `../chapters.md` (18xE), `../source-notes/doc-eliwood.md` (pp.141–144), ROM group dump for 0x18 (Eliwood Hard) and event lists (location list, turn list, Kishuna's leave script); vanilla `phases/eh-06-ch18x-ch19.md` and its phase notes (seal, Bolting range, Aion can't counter while sealed).

## Step evidence

- goddess-icon: ruin moved to **(3,15)** south-west, below the gate (ROM location list; vanilla was elsewhere). Map 21×17, player start on the east side (ROM). Brigand L6 Iron Axe raider (AI2 4) from **(7,0)** turns 1–2, Hard only (ROM). Doc P02 p.141 notes the ruin move.
- clear: Aion Sage L4 promoted at (2,6), Elfire, Bolting, **Silver Card (steal; not last item)** (ROM). Kishuna "Magic Seal" + two Knights L15 Spear + two Archers L20 **Short Bow** from fort (6,5), turn 3 enemy phase (ROM). Short Bow range 1–2 and Spear 1–2 in Legacy (P02 p.5). Eliwood mode: Kishuna leaves after his first combat, no turn limit (ROM script; chapters.md). Charging units (AI 0,0): Knight L8 Steel Lance (3,10), Mages (5,5), (7,5, drops Fire), (3,12), (10,11), Peg Knights (3,1) Slim Lance + **Elysian Whip** (steal), (2,2), (4,2) (ROM). Two more Peg Knights (1,4), (3,4) wait in range. Shaman L10 Nosferatu (9,14), Mage L12 Thunder (13,13), Mage L8 Fire (15,15). Turns 8–9: Mages at (17,13)/(16,14) near the start (ROM). The vanilla Swordreaver Brigand is gone.
- Collects `chapter-eliwood-18x` on the seize step.

## Gaps

- Whether the turn 1–2 raider targets this ruin specifically isn't traced; the step treats the ruin as at risk.
- The flier's route to the ruin is judged from positions only; the step allows giving up the ruin.
