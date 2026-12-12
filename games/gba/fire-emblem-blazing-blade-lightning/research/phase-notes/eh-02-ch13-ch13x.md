# Phase notes: eh-02-ch13-ch13x

Research pass 2026-12-12 (Stage 4), Run 1 file 1, Eliwood Hard Chapters 13 and 13x. Base: vanilla `eh-02-ch13-ch13x` (layout, positions, AI, reinforcement turns, Guy approach, Merlinus carry) and vanilla notes `eh-02`, `e1-02` (Matthew and Serra rejoin at the start of Ch 13 at their Lyn's-tale levels). Lightning facts: chapters.md rows 13 and 13x, rom-enemies 0x0F and 0x10 plus the EH groups in `lightning-groups.json`, rom-events §2 and §4, rom-data §3 and §7 (0xF), rom-code §3.

## Checked per step

- **north-west-village** (Torch, opens 13x): location entries and the 13x flag are unchanged (rom-events: locations identical; flow unchanged). Hard extras as vanilla, but the two raiding Barbarians now carry **Hatchets** (Mt 4, 1–2 range) instead of Hand Axes; the Archer L3 on the path is unchanged.
- **shops** (rom-data §7 0xF): armoury Iron Sword 440, Slim Sword 300, Iron Lance 360, Slim Lance 240, Iron Axe 480, Compact Axe 330, Iron Bow 560, Short Bow 420; vendor Fire 560, Shine 910, Flux 880, Heal 600, Vulnerary 300. **No Javelin or Hand Axe here any more** (vanilla's plan bought both); the Ch 14 armoury sells Javelin 400 and Hatchet 250. So no purchase step here.
- **mine-village**: unchanged (raider and Barbarian L1 near it, as vanilla's Brigand).
- **cleave-bow** (new step): EH group: a charging **Archer L4 with a Cleave Bow, droppable**, in the south-east, plus a charging Barbarian L1 (the vanilla Steel Bow Archer and Brigand L1 pair, swapped: "Archer→Barbarian", "Steel bow→Iron Axe", "added Bandit Archer L4 Cleave Bow", rom-enemies 0x0F). Cleave Bow: Bow D, Mt 9, 2 range, effective (×3) against Knights, Generals, Great Lords and fliers (rom-data §3b). Against Oswin (Def 14) it does about 18–19 a hit: the reason Oswin keeps out of its reach. Rebecca (Bow D) can use it.
- **recruit-guy**: Guy L3 Killing Edge + Vulnerary, attacks in range, beside the fort west of the south bridge (EH group). As a red unit he gets the +5 bonus auto-levels (rom-code §3: every red unit, chapter start or event-loaded). Recruiting doesn't remove stats, so he joins with them (inference from the same code; not stated in step text beyond "hits harder"). Turn 2–4 reinforcement from the fort beside him: Barbarian L2 **Hand Axe** raider.
- **clear-in-search-of-truth**:
  - Boies Knight L13 **Steel Lance + Steel Sword** (chapters.md). Castle group: Archer L3 (moves if it can attack within two turns), Militia L2 ×3 (Iron Lance), Mercenary L2. Guy group: Militia L2 + Vulnerary, Archers L2 ×2. Reinforcements: turns 5–6 Militia L2 + Archer L2 (southernmost forts, charging); turns 6–8 Militia L6 (western fort, EH). The vanilla "one generic Lv 4 → 1" is the charging Barbarian.
  - Boies estimate (+5, personal bases 28/12/–/6/4/14/7): about 32 HP, Str 14–15, Def 15 + gate. Steel Lance → Hector (Def 8) about 17 of 19–20 HP; Oswin about 11. Rebecca's Cleave Bow ×3 about 13 a hit with no counter (Boies's weapons are 1-range). Marcus Silver Lance about 12, doubles (Spd 10 vs about 5). Wolf Beil ×3 about 20.
  - Steals (Matthew: steal gives 15 EXP, LT-05; he's in neither branch group): Vulneraries from the castle Archer L3, the Guy-group Militia, Guy, both Hatchet Barbarians and the Archer L3 on the north-west path.
- **13x gold village and clear**: EH group identical to vanilla apart from renames (Brigand → Barbarian, Mage → Wizard with Fire); Nomads keep the Nomad class. Turn 4 Hard pair Mercenary L3 + Wizard L2 (Fire). Merlinus green Civilian L1; joins on turn 8 as a **Merchant** L5 (rename). 5,000 G village unchanged.
  - Puzon (+5): about 30 HP, Str 12, Spd 10; Steel Sword → Oswin about 6, doubles. Oswin's Iron Lance counter about 14 (lance beats sword).

## Decisions

- Collects: recruit-guy (Guy step), recruit-merlinus and chapter-eliwood-13x (last 13x step, where the side chapter ends and Merlinus joins). Matthew and Serra were collected in l1.
- Hector doesn't need a Javelin here; Rebecca's Cleave Bow replaces vanilla's Wolf Beil-first plan on Boies, keeping the kill off the lords.

## Gaps

None that change play. The west-edge raider's race to the Torch village is handled the vanilla way (Marcus kills it first if it's closing in).
