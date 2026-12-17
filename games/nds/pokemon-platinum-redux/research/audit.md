# Redux v4.0 Hardcore · Comparison audit

2026-12-14. Compared handbook indexes, phase order, checklist groups and postgame scope against the sibling Platinum and Renegade packs. Rechecked variant claims against D02 and D03. Binary and device limitations in state.md apply.

| Baseline area | Redux disposition |
|---|---|
| Setup, controls, saves, clock | Shared Deck setup with separate save and version marker. Check focus and reload on device. |
| Run plan, training, natures, IVs, experience, EVs | 03, 13, 14. Candy caps, role checks, Exp. Share, reminder. No EV grind. |
| Battles, AI, moves, items, team building | 02, 07, 10, 15. Lead variants and move lookup. Switch advice uses the HC matrix. Avoid assuming a deterministic move choice. |
| Friendship, breeding, evolution, forms | Level and gender branches plus Eevee stones in 05. Eggs in 11. No breeding or friendship prerequisite for the 493. |
| Calendar, honey, swarms, Radar, Garden, Marsh, legends | Land tables plus the Lodge. Alternate scripted draws in 12. No daily reset loop needed. |
| Pokétch, underground, travel puzzles | 13 and 16. Six gifts and seven fossil pickups have coverage IDs. Underground flags need other players. |
| Ribbons, rematches, Trainer Card | 20 rank steps and 24 rematch teams. See endgame.md for the three card checks, two excluded stars and ten excluded prints. |
| Battleground, Villa, Frontier facilities and teams | No supported crossing found. Do not import the vanilla postgame or Renegade Type Masters. |
| Achievements | D05. No imported base set. |

## Route review

Restored the post-Cyrus Surf handoff, warehouse Fly, Waterfall backtrack, lake return and Route 222 exit. Search Sendoff Spring before flying out. Finish the Steel Room before taking the boat to Canalave. Reordered north Route 204, the Surf circuit and upper HQ. Check the machine index and card destinations against coverage when moving a pickup. All 211 named catch-linked training examples pass their stage cap and named species learnset checks.

## Script review

D03 scr_seq Egg draws use 0x1B7 into 0x800C, a species write to 0x8004 and the Egg command 0x97. Scripts 1057, 1066, 31, 50, 278 and 71 yield 34, 11, 9, 9, 11 and 11 choices. For encounters follow each 13-byte comparison to the 0x2BD branch and check for 0xEC after species and level. Scripts in handbook order are 1064, 217, 337, 82, 318, 440, 117, 446, 153, 244, 221, 480, 459, 330, 317, 353, 357, 361 and 278. Eighteen lists have 20 draws each. The Lodge has 34. On Iron Island and in three lake caves, the event uses a different sprite from Palmer. Verify availability, repeatability and actual payouts in play.

## Database review

D02 Trainers includes seven tag partners omitted by a Walkthrough-only import. Added 613/616, 621/624 and 607/619/620. All 483 distinct numeric Trainers IDs resolve among 498 cards. Across 2,027 party slots, 1,922 listed abilities match species, level and a possible ability in personal. Other slots display possible abilities. No claim of a fixed runtime slot.

D02 All Moves provides 439 matching ID and name pairs. Use ROM values for power, accuracy, PP, priority and chance. Sparks shows a 20% vs 30% discrepancy. Mystical Mist has priority −7 in D03. Focus Punch and SharpenOLD lack D02 effect rows. The in-game description bank contains legacy descriptions, including Tail Whip. Effect summaries use the matched sheet and remain subject to battle testing.
