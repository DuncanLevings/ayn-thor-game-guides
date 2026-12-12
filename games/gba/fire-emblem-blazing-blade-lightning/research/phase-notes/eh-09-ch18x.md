# Phase notes: eh-09-ch18x

Research pass 2026-12-12 (Stage 4), Run 1 Eliwood Hard, Chapter 18x Imprisoner of Magic. Base: vanilla `eh-06-ch18x-ch19` (Ch 18x) and its notes. Lightning facts: chapters.md row 19x, rom-enemies 0x18 EH, rom-events §4–5, rom-data §3 (Divine Icon, Holyspike, Bolting), class table (Magic Seal).

## Checked per step

- **divine-icon**
  - Deploy **10** (clean 8). The ruin south of the start still gives the luck booster, renamed **Divine Icon** and now Lck +4 (rom-data §3a; gift id unchanged).
  - Raiders: Barbarian L6 Swordreaver at (8,15), raid AI, drops the Swordreaver; Barbarians from the south-west corner on turns 1–2. Vanilla timing: visit on turn 1 or 2.
  - Two Fire Wizards stand in the lower east, near the ruin (15,15) and (19,16), attacking in reach: the plan screens Priscilla with fighters and visits on turn 2.
- **holyspike**
  - The vanilla L10 Nosferatu Shaman in the south-middle is now a **Pilgrim L10 with Holyspike** (9,14), droppable. Holyspike: Light, rank C, Mt 6, 1–2, ×3 against all cavalry (Paladin, Cavalier, Jouster, Troubadour, Knight Lord, Nomad, Wayfarer). It attacks in reach. So mounted units stay out of its reach; infantry kills it.
  - Lucius is the only light user (Light D); Holyspike needs C.
- **clear-imprisoner-of-magic**
  - EH army: Aion (Sage L4, Elfire, Bolting, Silver Card steal); Knights ×7 (one Javelin, two with Steel Sword + Iron Lance); **Wizards** ×8 (Fire/Thunder; one drops Fire); Shaman L7 **Demon**; Pilgrims L6–7 **Shine** ×2; **Pegasi** ×5 north-west (one Elysian Whip to steal; two attack in reach).
  - Bolting in this version: hit 40 (vanilla 60), Mt 12, 3–10.
  - Turn-3 enemy phase: Kishuna + two Knights L15 (Silver Lance, Javelin) + two Snipers L15 (Silver Bow) at the north-west fort. Kishuna's class: Spd 22, Def 11. Eliwood's tale has no 19xx, so he's skipped.
  - Turns 8–9: two Wizards at the north-east forts by the start (stop if Aion dies first).
  - Covers `chapter-eliwood-18x`.

## Gaps

None that change play.
