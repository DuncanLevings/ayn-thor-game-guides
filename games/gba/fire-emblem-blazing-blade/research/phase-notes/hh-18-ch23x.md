# Phase notes: hh-18-ch23x

Research pass 2026-12-11 (sources used: S001 Genesis, Hector Hard tab; S005 Update-32 (Genesis HHM); decomp `src/events/ch1e.c` (unit groups `Units_Ch1E_InitialHectorHard`, `Units_Ch1E_PlayerHard`, TURN list, chests). Local captures only.

**Reuse:** `h1-09-ch23x-ch24.md` (Genesis) and `e1-08-ch22-ch22x.md` for the room layout, the chests and Afa's Drops. Hector Hard changes the enemy set and Kishuna's behaviour a lot; details below.

## Chapter 23xH (Hector Hard) — Genesis

- Objective: defeat all enemies. Loss: Hector, Eliwood or Lyn dies. **Deploy 2–8**: Hector + Hawkeye forced, 6 free picks. **21 enemies + 14 reinforcements**. Map 21×20. Turn limit 25 (S001 Hector Hard; S005 Update-32).
- **Split army:** the start area is split by a wall that **rises at the start of turn 1** (not shown on the preparations map). Hector and Hawkeye are in the **right (east) group**; the other group is to the west (S005 Update-32). Use the preparations formation to choose who stands in which group.
- **Kishuna** (Magic Seal Lv10, HP 54–58, Spd 25, Def 13–16, Res 3–6, Mov 6) (S001 Hector Hard):
  - Starts in the central room (decomp (10,10)). **Moves unprovoked toward the closest player unit**, shifting his field (no magic or staves inside it, for either side) (S001; S005).
  - **Leaves at the start of turn 5** (S001; decomp ch1e.c TURN at turn 5, mode 4 = Hector Hard). S005 phrases it "end of turn 4" (same moment).
  - **If attacked, he leaves at once**: all walls and doors open, the four promoted weapon users in his room leave, and four magic reinforcements appear that drop **Elfire** (Mage), **Nosferatu** (Shaman), **Shine** (Monk) and **Recover** (Troubadour) (S001; S005 Update-32 "secondary objective: attack Kishuna on turn 4 or before").
  - The Silver-weapon set (Archer/Mercenary/Knight/Fighter) **can't appear on Hector Hard**: his door can't be opened before he leaves (S001).
  - After he leaves, every wall and door opens and every enemy is free and out of the field: "you WILL lose if you haven't used those turns to take out the most problematic enemies" (S005).
- **Enemies** (all promoted morphs, Lv5; S001 + decomp positions):
  - In Kishuna's room: General (Spear), Hero (Silver Axe, Hand Axe), Swordmaster (Light Brand), Sniper (Silver Bow). They leave if Kishuna is attacked.
  - Bishops ×5 (HP 30–37, Def 4–7, Res 16–22): Shine/Purge/**Berserk** staff; Divine + Door Key (drop); Shine + Door Key (drop); Shine/Purge; Shine.
  - Sages ×5 (HP 29–36, Mag 14–21, Def 6–10): **2 × Elfire + Bolting** (one in the west wing, one east of the centre: decomp (6,6), (18,10)); Elfire; Elfire + **Sleep** + Door Key (steal); Elfire + **Silence**.
  - Druids ×6 (HP 28–35, Mag 18–25): 3 × Luna; Nosferatu + Door Key (drop); Nosferatu + Eclipse; Luna + Eclipse.
  - Promoted enemies give big EXP (S005: about 70 a kill for low-level units).
- **Status staff users all sit in the bottom-right (south-east) part of the map** (Berserk Bishop, Sleep Sage, Silence Sage, Purge Bishops) (S005; decomp (10,14), (14,18), (14,14)). The west group can't be reached by them unless it walks into range or Kishuna leaves.
- **Reinforcements:** turns 6–10, one Shaman (north-east stairs) and one Mage (north-west stairs) each turn (S001; S005).
- **Chests** (decomp ch1e.c): Silver Blade south-west, Secret Book south-middle, Berserk staff south-east.
- **S005 route (turn 11 clear):**
  - Right group: Hector, Hawkeye, a Restore user (Priscilla with Restore, Physic, Mend, Unlock, **Pure Water**) and Eliwood. Left: Canas, Raven, Florina (Silver Lance), Ninian.
  - The Restore user must be in the right group and out of status range; Pure Water lets her survive a Bolting.
  - Kill both **Bolting Sages** first, then the Sleep/Silence Sages and the Berserk/Purge Bishops before turn 5. Attack Kishuna on turn 4 for the magic set.
  - Bring Door Keys and Chest Keys; no room for a thief. Unlock staff opens doors. Vulneraries work inside the field; Physic heals units in the field from outside it.
  - Hector at max level is better off not taking kills (EXP lost); give kills to low-level units. S005 had 14 restarts.
- **Merlinus:** S005 lists Genesis as safe for him (Update-32 notes); h1-09 deployed him.
- **Afa's Drops:** given after Genesis if the tactician is present (h1-09 notes; S001 Living Legend item data).
- **Lords' level check** for Chapter 24 happens after Genesis (handbook 14; h1-09 notes).

## Open questions

- Whether lord levels on Hector Hard reach 50 comfortably: depends on the run. The step gives the count-and-replay fallback (h1-09 pattern). Not a verify (readiness).
