# Phase notes: e07-ch5xx (Chapter 5xx), plus e06-ch5x route correction

Written 2026-12-10, Stage 4.

## Sources
- Dump R/54 (units, AI bytes, reinforcements), maps/54 terrain, event group 21 read from R-S02: location list (two escape tiles on the north edge top-left road, cmd 0x13; house at the north-centre, text 0x1162, flavour only), misc list (flag 2 → ending event with Myrrh scene).
- Death-quote table 0x1FA1FA0: Valter (0x45) row in chapter 0x54 sets **flag 2** (ends the chapter); Bram (0x67) row sets no flag. So Bram must die before Valter for the Body Ring.
- Objective text 0x112C "Escape with Ephraim"; Bram's taunt 0x1129. FEU author post (cap/feu/all.md #181–192): win by defeating Valter, not escaping; Eirika route; Glen survives Ch 11 scene.
- AI bytes: Valter, Bram and opening generics 00 03 (attack in reach); turn-5/7 Wyverns and turn-8 heavies 00 00 (pursue); Zonta in 5x 03 03 (stationary) for comparison. Exact AI2 semantics not traced; the step tells the player to read Valter's reach with Select each turn.
- Estimates (class + personal bases, ~5 levels of personal growth): Valter about HP 42, Str 15, Spd 15, Def 11; Killer Lance. Hits Kyle/Ephraim ~13, doubles all three, Forde ~19 a hit.

## e06-ch5x correction
- Author hint (FEU #142, #35): "use Orson, break the wall on the right". Map 05 rendered with terrain 0x1B separately: one cracked wall at the east side of the starting area, opening into the long central hall. Chapter field 0x2C (cracked wall HP) = **20** in Reforged (vanilla 50). BFS start→throne through it: 23 tiles (vs 47 the long way). Plan and clear steps rewritten around it; Orson now fights.

## Open
- Unit inventories on 5xx load: dump lists Forde Steel Bow / Kyle Steel Lance, but existing units keep their own items (vanilla load behaviour). Steps hedge Kyle's sword.
