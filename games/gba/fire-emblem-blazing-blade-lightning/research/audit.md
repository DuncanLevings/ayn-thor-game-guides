# Data audit: The Lightning Hack

2026-12-17. `source-notes/tools/audit-data.cjs` checks the phases and handbook against the generated databases (data.md). Re-run it after any text or data change.

## Counts

| Check | Agree / checked |
|---|---|
| Item and class names: no vanilla name the hack renamed, except where the line explains the rename | 118 / 119 |
| Recruit class and level ("**Name** (**Class**, level N") vs the unit's join record | 81 / 81 |
| Boss class and level vs the chapter card | 76 / 76 |
| Stated prices ("**Item** … (N G") vs the item's price | 9 / 9 |
| Items named on shop lines vs that chapter's shop data | 19 / 22 |
| "Two tiles" / "three tiles" range claims vs the weapon's range | 38 / 40 |

Also checked by hand: the handbook's knife line (Mt and hit) and the strongest-tome line (Thoron Mt 11, Carreau Mt 13, Nebula 1–3) match the ROM.

## Findings

All six remaining hits were read in context. None is a contradiction:

- handbook/08-promotion.md:45 names the Fell Contract to say it is no longer sold. Correct.
- phases/eh-22-ch29.md:24 and hh-28-ch31.md:24: "Only **Warp** gets a unit there" on the secret-shop line describes how to reach it, not its stock.
- phases/hh-20-ch24.md:108: the **Member Card** is what the flier holds, not a shop item.
- phases/l1-02-ch3-ch4.md:53 and l2-02-ch3-ch4.md:53: "two tiles" refers to Wil's bow in the same sentence, not the Axereaver.

## Text fixes

None needed. The data contradicted no stated number, name or list.

## Generator fixes found by the audit

- Nils's card first showed level 3 (the Lyn Ch 7 opening cutscene places him at level 3; the playable unit is level 1). The generator now prefers the gameplay record. The step text (level 1) was right.

## For the owner

Nothing. No finding changes the route, step order, a missable deadline or a strategy.

## Not checked

- Whether every item a step uses is obtainable by that step: items' first-seen phases are built from the same text, so the check would be circular. Shop stock was checked instead (above).
- Hidden Hard-mode levels on individual bosses: chapter cards give the mode's bonus; per-unit exemptions aren't decoded (data.md).
