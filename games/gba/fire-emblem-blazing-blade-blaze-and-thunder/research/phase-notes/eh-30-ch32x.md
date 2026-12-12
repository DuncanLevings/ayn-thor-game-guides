# Phase notes: eh-30-ch32x

Research pass 2026-12-11. Sources: `../chapters.md` (32x new in Eliwood mode), `../source-notes/rom-enemies.md` (0x2D), `../source-notes/rom-events.md` §3 (32x waves now in both modes), ROM reads this pass (`tools/rom-events.cjs` 0x2D; Eliwood Hard group dump); vanilla `phases/hh-30-ch32x.md` and its phase notes (map, chests, Kishuna, seal, counter-clockwise route, Merlinus without a slot).

## Step evidence

- prepare: goal "defeat Kishuna". Five-unit template; Eliwood forced (Eliwood mode). Chests: Fortify (north-east), Runesword (north-west); door on the south side of Kishuna's room. Seal stops magic and staves (vanilla research).
- clear-the-value-of-life, Eliwood Hard army (never playable in vanilla Eliwood mode): 8 Generals (Spears or Tomahawks; the ones due north and west of the room stationary; the one south of the door holds and drops the Door Key), 4 Snipers (Silver Bow + Longbow) in the north, Swordmasters with Runesword (north-west, drops it) and Wo Dao (inside the room), Heroes with Brave Sword and Light Brand (south). All promoted L20, HMB +12.
- Reinforcements (all player phase): any mode — General turns 2–4 (north-east stairs), Sniper 3–5 (north stairs), General 7–9 (south-west stairs); any Hard — Berserker Devil Axe 2–4 (north-east), Killer Axe 3–5 (north), Devil Axe 7–9 (south-west), and 12–17 from all four stairs (south-east one with a Tomahawk).
- Door: opening it sets the door flag; the follow-up flag-9 waves load **nothing** in Eliwood modes (mode-split load has empty Eliwood entries). The four Swordslayer/Tomahawk Berserkers belong to a separate condition that only fires while the door is still shut (vanilla research: a unit warping into the room); staves don't work on this map, so the route never triggers it. Hence no Swordslayer enemies in this tale's version and sword users are safe.

## Changes from the stub

- Text rebuilt for the Eliwood army (Generals etc.) rather than Hector's sixteen Berserkers.

## Gaps

- Merlinus deployable without a slot: vanilla Hector-mode evidence, assumed for Eliwood mode.
- The warp-in trigger's exact condition (asm routine) not disassembled; irrelevant to the route.
