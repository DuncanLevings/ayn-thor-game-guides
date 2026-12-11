# Phase notes: hh-04-ch13x

Research pass 2026-12-11 (S001 The Peddler Merlinus, Hector Hard tab; S005 Update-17 (13x HHM); decomp src/events/ch10.c; h1-02 notes for the shared layout). Local sources plus the decompilation only.

## Chapter 13xH: The Peddler Merlinus (HHM)

- Opens if the 13H north-west village was visited (S001).
- Objective: protect Merlinus for 7 turns. Loss: Eliwood, Hector or Merlinus dies. Fog. 17×15. 11 allies + Merlinus (green). **21 enemies + 10 reinforcements** on Hector Hard (S001). Last chapter with no preparations (S005).
- Merlinus (green): Civilian Lv 1, HP 13, Def 2, doesn't move except to heal. Joins at the end as Transporter Lv 5 (S001).
- Village (decomp VILL 14,3 → north-east corner): **5,000 G** (S001). S005: only **Marcus** can reach it in time; the mid-right Brigand waits a turn to chop a snag and then prefers units to the village. S001: send Marcus or Lowen; the gold matters for Farina.
- Enemies (S001 Hector Hard): Puzon; 2 Brigands Lv 3 (Steel Axe); 3 Brigands Lv 2; **Mage Lv 3 (Fire)**; Myrmidon Lv 1 (Vulnerary steal); Mercenary Lv 3; Archer Lv 2 (Vulnerary steal; no movement note); Brigand Lv 2 (Vulnerary steal); 4 Brigands Lv 3; Myrmidon Lv 3; Nomad Lv 3; Archer Lv 3; **3 Brigands Lv 2 with Hand Axes**. Most chop the nearest snag, then come for you unprovoked.
  - S005 HHM: a horde **west of the western river** (with two ranged units) tears down the snag and charges **on turn 1**; fighting on four fronts for the first turns; Nomads "great at taking down your very injured guys or people like Serra"; enemy Myrmidons are scary only on this map.
- Reinforcements (S001 Hector Hard; all stop when Puzon dies):
  - **Enemy phase of turn 1, turn 2, turn 5, enemy phase of turn 6**: a Myrmidon from the lower north-west fort and a Nomad from the upper north-west fort.
  - Turn 3 and the turn-4 enemy phase: a Brigand from the upper south-east fort (raids the village) and a Nomad from the lower south-east fort.
  - Turn 4: a Mercenary from the lower north-west fort and a Mage from the upper north-east fort.
  - S005: last spawns on turn 6.
- Puzon (S001 HHM): Mercenary Lv 10, HP 29–31, Str 11–13, Skl 9–11, Spd 10–11, Def 6–8, Res 6–8, Steel Sword, Vulnerary; attacks units in range; doesn't seek you out otherwise (S005).
  - S005: "he'll wreck even an excellent Hector and absolutely murder anyone else who isn't Oswin or Marcus"; S005 weakened him with Hector and Marcus, Matthew finished.
  - Calc: vs Hector (Def 9–10, HP ~22–25): 8 + 11–13 + 1 (sword beats axe) − 9–10 = 10–13, and **he doubles Hector** (AS 10–11 vs ~6) → 20–26 in one round: can kill. vs Oswin (Def 13–14, lance beats sword): 8 + 11–13 − 1 − 13 = 5–7, doubled → 10–14. Oswin Iron Lance back: 7 + 13 + 1 − 6–8 = 13–15 (once). Marcus Silver Lance: 14 + 15 + 1 − 6–8 = 22–24 (no double).
- Fog: units see 3 tiles; Matthew 8; Torch +4 shrinking by 1 a turn (S005 War Room 13). Enemies see you regardless.
- Turn count: protect map counts 8 (S005: "the map actually takes 8 turns. No matter what"). Killing Puzon doesn't end it.
- S005 turn 1: Bartre Hand-Axed the archer near Merlinus, Lowen took the Torch to Matthew, Dorcas rescued Merlinus and carried him; S005 recommends **not** carrying him with a key unit all map (carrier's Skl/Spd halved), drop him once you know where is safe.
- S001: kill the top-left Archer first (likeliest to shoot Merlinus); let enemies chop the left snag; Oswin handles the left spawns; swords or Dorcas/Bartre for the bottom-right Brigands.
- Steals: Vulneraries from Puzon, a Myrmidon, the Archer, a Brigand (S001).
- Coverage: `hocus-pocus` (Run 1/2 earned) → protect step; **`recruit-merlinus` placed here too** (he joins at this chapter's end; the hh-08 stub's "recruit Merlinus — enemy, talk with Priscilla" is wrong: S001 13x/17 character data, h1-02 precedent). Stub step `hh-08-ch17-recruit-merlinus` dropped.

## Open questions

- None blocking. Exact tile of the top-left Archer isn't converted; S001 names it and the step tells the player to find it with Matthew's vision.
