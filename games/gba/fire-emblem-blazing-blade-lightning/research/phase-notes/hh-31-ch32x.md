# Phase notes: hh-31-ch32x

Research pass 2026-12-12 (Stage 4), Run 2 Hector Hard, Chapter 32x The Value of Life (hack chapter 0x2D). Base: vanilla `hh-30-ch32x` and its notes (Hector + 4, magic and staves sealed, counter-clockwise route, Door Key Berserker, stair waves, Kishuna can't counter). Lightning facts: chapters.md row "32x", rom-enemies 0x2D (HH), HH unit dump 0x2D (read 2026-12-12), rom-data §2 (critBonus +30), §3a (Swordslayer slot is now the Bolt Axe; Swordreaver), §4 (Berserker critBonus, Magic Seal class), rom-events §5 (deploy 5).

## Checked per step

- **deploy**: deploy 5 (rom-events §5). Oswin gains Sword B (§5a rank rewrites). Iron Runes: Lloyd's (Ch 29) and the 31x flier shop.
- **defeat-kishuna** (collects `chapter-hector-32x`)
  - All 16 generics are **Berserkers** (critBonus → +30 in the hack). Items (dump): Tomahawk ×9, Devil Axe ×6, Killer Axe (reinforcement), **Swordreaver** (L20 at (11,15), with a Tomahawk), **Brave Axe** (L20 at (14,18), drop), Door Key (L18 Devil Axe at (9,15), drop, attack-in-range AI).
  - The vanilla Swordslayer is gone (slot became the Bolt Axe; the HH groups carry Swordreavers instead), so the vanilla "keep sword classes out" warning is dropped; swords now only lose to the Swordreaver holder.
  - Stationary: (10,4) and (5,10) (AI 3.3), north and west of the room at (10,10).
  - Reinforcements (dump): NE (18,6) Devil Axe 2–4 and 12–17; N (9,2) Killer Axe 3–5 and 12–17; SW (2,14) Devil Axe 7–9 and 12–17; SE (13,14) Tomahawk 12–17; door-open pairs at (8,10), (12,10) on flags 8/9; warp-in group (asm) with Swordreavers.
  - Kishuna Magic Seal L18, no items (dump); class Spd 22, Def 11 (to-confirm Resolved).
  - Chests Runeblade (renamed Runesword) west, Fortify east: ids unchanged.

## Decisions

- Swordmasters Karel and Karla recommended (swords beat axes; vanilla's Swordslayer threat is gone).

## Gaps

- Whether magic swords (now magic-flagged) are blocked by Kishuna's seal isn't decoded; the step neither recommends nor forbids them. Not a verify.
