# Phase notes: l3-03-ch6-ch7-ch7x

Research pass 2026-12-11 for Run 3 (Lyn Hard for Nils and the White Gem), Chapters 6, 7 and 7x. **Reuses** `l1-03-ch6-ch7-ch7x.md` (layouts, switches, rosters, bosses, stealables, 7x gate) and `l2-03-ch6-ch7-ch7x.md` (Hard plans); this file adds the Nils plan and Run 3's funds. Sources: S001 Blood of Pride, Siblings Abroad, The Black Shadow, Side quest, A Glimpse in Time, The Distant Plains, Experience; S003 Calculations, inventory pages; S005 Update-06, -07, -08, -11; decomp ch06.c, ch07.c, ch08.c (= Ch7x); handbook 06 "Earning EXP", 09 "Dancers and bards", 03 "Resetting".

## Hard data check (decomp)

- ch06.c: Hard has its own group (Units_Ch06_InitialHard), matching S001's Hard tab (one hidden moving Soldier, two static Soldiers each dropping a Door Key). Already in l2-03.
- ch07.c: Hard uses the same enemy group as Normal (Units_Ch07_Initial in every slot). Settles l1-03's open question for Ch7.
- ch08.c (Ch7x): Hard uses the same enemy group as Normal (Units_Ch08_Initial in every slot). Settles l1-03/l2-03's open question: **no extra Hard items in 7x**. Items, from the UNIT lines: Beyard Steel Sword; Thief Iron Sword + **Lockpick**; Archer Lv2 Iron Bow + **Vulnerary**; Cavalier Iron Lance + Iron Sword + **Vulnerary**; Soldier Lv2 Iron Lance + **Vulnerary**; Mage Thunder + **Door Key**; Mercenary Lv2 Iron Sword + **Vulnerary**; others weapons only. Chest: **Hammer** (CHES line). Turn events: turn 3 (one Soldier), turn 4 (Mage with Fire + Shaman with Flux) (TURN lines; EventScr_08CC70E0 loads the Mage/Shaman group). Two doors (DOOR lines). So 7x's items are worth about 3,250 on both difficulties; the higher Hard 5★ funds target is just the rank table.

## Chapter 6 (Hard)

- As l2-03: Matthew via the northern house on turn 1 (or automatically turn 3); Rath fights from turn 1 and must survive for `recruit-rath`; 5,000 G from Rath either way (S001). Angelic Robe chest (centre, Lockpick), Armorslayer chest in the locked room next to Bool's area (its Soldier never moves), central village Door Key, two Soldiers drop Door Keys (Hard). Bool: Knight, Steel Lance, revealed by switch 2, never moves, hits Lyn for ~17; Erk from two tiles ~20 a round; Mani Katti effective vs armour (S001; S005 Update-06).
- Run 3: no turn target, so take the Armorslayer too (1,260 G of worth; S001).
- Funds: +18,130 (running 26,590 full value). Robe kept unused.

## Chapter 7 (Hard)

- As l2-03: Nils (Bard Lv1) and Lucius join turn 1; no forced moves on Hard (S001). Heintz (Shaman, 22 HP, never moves). Pure Water village in the north-east, raided by the southern Brigand (S002 visited turn 3). Iron Lance drop (Lv2 Brigand). Vendor: Vulnerary, Heal, Fire.
- **7x gate: Heintz defeated on turn 15 or earlier** (S001; S003; S005 Update-08). S001 Siblings Abroad: give Nils EXP at every opportunity, but don't inflate this chapter's turn count.
- Run 3 plan: Nils plays every turn from turn 1; the army kills all ten other enemies; Heintz dies on turn 12 (3-turn margin before 15). 12 plays.

## Nils to level 7 (the plan)

- Needs: Nils Lv1 → Lv7 = 6 level-ups × 100 EXP = **600 EXP** (S003 Base Stats Lv1; 100 EXP per level).
- Each Play gives **10 EXP** (S005 Update-07: "grants himself 10 XP every turn he uses his abilities"; S001 says always gives EXP; handbook 06). So **60 plays**, matching S005's "at least 60 turns" (Update-08, -11).
- Being attacked without dealing damage: 1 EXP (S003 Calculations; handbook 06). Not routed: it means Nils in enemy reach.
- Only one Play per turn; the target must be an adjacent ally that has already acted (handbook 09).
- Where plays come from (derived from map structure):
  - Ch7: capped by the 15-turn gate → 12 plays (Heintz on turn 12). Running: 120 EXP → **Lv2, E 20**.
  - 7x: no turn limit; Beyard never moves and gets no reinforcements after turn 4 (S001; decomp ch08.c), so once everything else is dead the map is safe while he lives. S005 parked "for 30 turns" (Update-08). Plan: play every turn of the rout, then park until **Nils reaches Lv5** (needs 280 more from Lv2 E20 = 28 plays in 7x). Running: 400 EXP → **Lv5, E 0**.
  - Ch8 (rout): plays every turn while routing, about 8–10 → **Lv5 E80 to Lv6**.
  - Ch9 (seize; fort waves end turn 4; Eagler never moves on the gate, S001): park after the waves until **Lv7**, then seize.
  - Ch10 (seize; cavaliers turns 5–9; Lundgren never moves): last chance per S001 ("level 7 or greater by the end of the chapter"); buffer only.
- Resets cost the whole chapter's plays (Restart Chapter after a death; handbook 03), so idle turns must be completely safe: nobody within reach of Beyard.
- S005 reached Lv7 during Ch10 after its 7x session (Update-11). This plan finishes one chapter earlier for margin.

## Chapter 7x (Hard)

- As l2-03: thief loots the Hammer chest on turn 3; kill the wall Soldier (Javelin helps), break the cracked wall, Matthew into the room by turn 2 (S001; S005 Update-08). Steal the thief's Lockpick after it opens door 2, Vulneraries from the Archer, upper-right Mercenary and Cavalier, the Door Key from the Mage; a Soldier drops a Vulnerary (S001; decomp ch08.c). Matthew's Spd ≥ target's, free item slot.
- Beyard: Mercenary Lv7, 24 HP, Steel Sword, never moves, no terrain bonus (S001). Hit from two tiles.
- Funds: +3,250 (running 32,030). Wear allowance Ch6–7x ≤ 3,000 (l3-01).
- `niniss-grace` fires on this clear (l1-03 settled 2026-12-11, owner paste V27); already earned in Runs 1–2 (or Run A under Plus). Kept on the step as coverage; nothing extra to do.

## Open questions

- None that block a step. Ch7 village and Hector-cameo house directions as l1-03 (village north-east).
