# Phase notes: hh-31-ch32x

Research pass 2026-12-11. Sources: `../chapters.md` (32xH), `doc-hector.md` §32x, `rom-enemies.md` 0x2D, ROM events 0x2D Legacy and clean (this pass), vanilla `phases/hh-30-ch32x.md`.

## Step evidence

- Chests (15,4) Fortify, (6,3) Runesword; door (10,13) (ROM, same as vanilla).
- Deploy: opening group has five player slots (both ROMs).
- Hard enemies (rom-enemies): Swordmaster ×4, Berserker ×11, Sniper ×2; droppables Light Brand, Wind Edge, Runesword (Swordmasters), Door Key and Swordslayer (Berserkers). Kishuna L18, no items.
- Waves (ROM mode 5): turns 2–4, 3–5, 7–9, and the same three plus one more on 12–17. Door event: four Berserkers, then two per turn (doc; rom-enemies asm and flag groups).
- collects chapter-hector-32x; requires the 20-turn step in hh-30.

## Legacy changes applied

- Swordmasters and Snipers among the enemies with weapon drops; levels raised. Achievement step dropped.

## Gaps

- Kishuna's and the enemies' stats not read.
- Which units never move, and exact stair positions, from the vanilla note only (kept vague).

## To-confirm entries

None.
