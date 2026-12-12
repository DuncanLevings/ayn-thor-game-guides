# Phase notes: hh-04-ch13x

Research pass 2026-12-12 (Stage 4), Run 2 file 2, Hector Hard Chapter 13x The Peddler Merlinus. Base: vanilla `hh-04-ch13x` and its notes (fog, Merlinus, village race, four-front turn 1, reinforcement schedule, Puzon numbers, S005 tactics). Shared facts from this pack's `eh-02` notes (Torch, Merchant rename). Lightning facts: chapters.md row 13x ("reinforcement kits changed"), rom-enemies 0x10 HH and the HH group in `lightning-groups.json`.

## Checked per step

- **gold-village**: 5,000 G village in the north-east corner, unchanged (rom-events §4). Vanilla HH: only Marcus reaches it before the south-east raider (turn 3, again on the turn-4 enemy phase).
- **clear**:
  - HH army (21): Puzon Mercenary L10 Steel Sword + Vulnerary (north-west island); Barbarians ×13 (two Steel Axe L3 by Puzon, **three Hatchets**, the rest Iron Axes); **Wizard L3 Fire** west of the river; Myrmidons L1 (Vulnerary), L3; Mercenary L3; Archers L2 (Vulnerary, right beside Merlinus), L3; Nomad L3. Classes: Barbarian and Wizard renames; Myrmidon, Mercenary, Archer, Nomad keep vanilla names on this map.
  - Merlinus: green Civilian L1 (vanilla 13 HP, Def 2), joins on turn 8 as a **Merchant** L5.
  - Reinforcements HH (rom-enemies 0x10): Myrmidon L3 + Nomad L2 from the north-west forts on the turn-1 enemy phase, turns 2 and 5, and the turn-6 enemy phase; Barbarian L3 + Nomad L2 from the south-east forts on turn 3 and the turn-4 enemy phase; Mercenary L3 + **Wizard L2 Fire** from the north-west forts on turn 4. All stop when Puzon dies (vanilla).
  - Puzon (vanilla HH, unchanged unit): 29–31 HP, Spd 10–11, Def 6–8; doubles Hector for 10–13 a hit; vs Oswin 5–7 doubled; Oswin's Iron Lance counter 13–15. Steel Sword is 1-range: Hand Axes from two tiles take no counter.
  - Hatchet: Mt 4, 1–2 range (rom-data §3a), lighter than vanilla's Hand Axe.

## Decisions

- Collects: `chapter-hector-13x` on the last step (the side chapter ends there). recruit-merlinus was collected in eh-02.
- Merlinus carried by Dorcas (vanilla precedent, S005); Dorcas only weakens anyway, so the carry costs no Linus or Kenneth EXP.
- Puzon kill to Hector by Hand Axe from two tiles after Oswin's counter and a chip.

## Gaps

None that change play.
