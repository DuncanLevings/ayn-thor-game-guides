# Phase notes: e06-ch5x (Chapter 5x)

Written 2026-12-10, Stage 4.

## Sources used
- research/chapters.md Ch 5x; dump source-notes/rom/chapters/R/05.txt (units, drops, chests); map dump for the route.
- 10-turn rule for Ch 5xx: author post (RF-20) and R-S03 sheet.

## Decisions
- Boss is **Zonta** on the throne (dump R/05); chapters.md said Tirado and was corrected. Tirado's Cleave is a Ch 8 drop.
- Route: walking path from the start corner to the throne is 47 tiles (BFS over passable tiles; doors, water, walls blocked): west side north, top hall east, single-tile corridor south, long hall, stairs into the throne room. Ephraim needs Rescue/Take chains with the mounted units to make 10 turns.
- Orson leaves after the chapter: trade his Steel Lance and Vulnerary to Kyle; never give him kills or the skill.
- Zonta's Lancereaver beats lances: Forde's Steel Axe takes the kill (Precision).
- Chests optional (Energy Ring, Javelin); keys from Knight (Door Key), Mage and Fighter (Chest Keys).
- Missing the 10 turns: finish anyway, no reset (timed goals are not reset targets in this pack).

## Transfer check resolved
- RF-75 (2026-12-10): Zonta's active death-flag grant uses the same survivor selector and learner as Bone. Enemy-phase counter-kills count; full learned storage opens the replacement menu. `verify` removed; see `marked-skill-transfer.md`.
