# Phase notes: eh-15-final-1-final-2

Research pass 2026-12-11 (local only). Sources: S001 raw-Light_(part_1).wiki (Eliwood Hard enemy tab, boss tabs "Normal/Eliwood Hard" with Japanese-version values, reinforcements, item data, Strategy), raw-Light_(part_2).wiki (Eliwood Hard tab, Strategy on Flametongue), raw-Rankings.wiki via eh-run-wide.md; S014 decompilation `src/events/ch2E.c` (part 1). **Reuse:** e1-15 notes (Athos, legendary weapons, drop values, epilogue, Battle History), hh-31/hh-32 notes (Hard play; FE7 Plus door pace). research/mods.md MOD-04 (doors two at a time every other turn under the JP patch).

## Final part 1 (Eliwood Hard)

### Setup
- Win: defeat Nergal. Loss: Eliwood, Hector or Lyn dies (S001).
- **12 slots**, forced Eliwood, Hector, Lyn, Nils, Athos → **7 picks**. No map view or rearranging at preparations; positions by deployment order. Merlinus can't come: no convoy (S001).
- **17 enemies + 5 reinforcements** (S001). S014: one `Units_Ch2E_Initial` list for all four modes, so Eliwood Hard enemies are exactly Eliwood Normal's (S001 tab 2 lists the same stats).
- Athos joins on turn 1: Archsage Lv 20, HP 40, Mag 30, Spd 20, Def 20, Res 28; Forblaze, Aureola, Durandal, Armads, Sol Katti (e1-15 notes; S001).
- Player start: a block in the centre-south of the hall, between the left and right room columns (S014 `PlayerHard` slots).

### Rooms and door order (S014 turn events + unit positions; agrees with S002 order in e1-15 notes)
- The opening event (turn 1) opens the **bottom-right** room: **Uhai** + two **Snipers** (Silver Bow + Longbow). Uhai and the Snipers have no "won't act until revealed" note (S001), so they act from turn 1.
- Turn 2: **upper-left** room: **Kenneth** + a Druid with **Gespenst** (drop) + a **Sage with Bolting, Fimbulvetr, Physic** (S014 positions; S001 Strategy "Sage with Bolting in the upper left").
- Turn 3: **middle-left**: **Brendan** + a Warrior (Silver Axe, Silver Bow).
- Turn 4: **middle-right**: **Darin** + a General (Silver Axe, Silver Lance).
- Turn 5: **bottom-left**: **Ursula** and **Jerme** together.
- Turn 6: **upper-right**: **Lloyd** and **Linus** (A support with each other).
- Nergal's room at the top centre (Nergal, a Sage with Fimbulvetr + **Fortify**, a Druid with Nosferatu + **Berserk** + Eclipse) opens the moment every enemy in the six rooms is dead (S001; S014 ASME flag 0x29 event).
- Reinforcements: one turn after Nergal's door opens (from turn 7): 2 Druids (Nosferatu) from the north edge, 3 Generals (Silver Lance) from the south edge (S001; S014 TURN flag 0x2A, turns 7–99).
- S014 also lists four CHES entries (Elixir, Fortify, Barrier, Boots) on this map's location list; one sits outside the 17-column map and S001's item data doesn't list any chest: treated as unused leftovers, not in the text.
- FE7 Plus JP: doors open **two at a time, every other turn** (MOD-04). Pairing not documented locally (hh-31 notes); text says watch which pair opens.

### Bosses, Normal/Eliwood Hard (S001 boss tabs; JP values in brackets = FE7 Plus)
- **Uhai**: Nomadic Trooper, HP 55, Str 22 (23), Skl 26 (28), Spd 25 (28), Def 18 (19), Res 18 (19). **Rienfleche** (bow, 2 range only; ~42 attack, S001 Strategy). Drops it.
  - Bows can't counter at one tile: attacking him from an adjacent tile takes no counter (game rule, S003 weapons via e1 notes; bows range 2). Athos with a tome adjacent → no counter. At two tiles he counters and doubles anyone with AS ≤ 20 (≤ 23 with FE7 Plus): 42 − Def per hit. Athos (HP 40, Def 20) at two tiles would take 22 × 2 = 44: lethal. Text: attack him only from adjacent tiles.
  - S001 Strategy: wait for him to come into range or bait him.
- **Kenneth**: Bishop, HP 56, Mag 23 (24), Skl 19 (21), Spd 18 (21), Def 14 (15), **Res 29** (30). Luce (drop).
- **Brendan**: Warrior, HP 65, **Str 29** (30), Skl 20 (22), Spd 17 (20), Def 19 (20), Res 17 (18). Basilikos (drop), ~52 attack.
- **Darin**: General, HP 62, Str 23 (24), Skl 18 (20), Spd 15 (18), **Def 29** (30), Res 15 (16). Rex Hasta (drop).
- **Ursula**: Valkyrie, HP 48, Mag 24 (25), Skl 22 (24), Spd 22 (25), Def 16 (17), Res 25 (26). Excalibur (drop).
- **Jerme**: Assassin, HP 53, Str 19 (20), Skl 28 (30), Spd 23 (26), Def 19 (20), Res 16 (17). Runesword (1–2 range, drains). No drop.
- **Lloyd**: Swordmaster, HP 52, Str 21 (22), Skl 26 (28), **Spd 27** (30), Def 18 (19), Res 22 (23). Regal Blade (drop).
- **Linus**: Hero, HP 60, Str 24 (25), Skl 23 (25), Spd 19 (22), Def 21 (22), Res 19 (20). Brave Sword + Tomahawk.
- **Nergal**: Dark Druid, HP 75, Mag 30, Skl 18, Spd 15, Lck 20, **Def 28, Res 30**, Ereshkigal; doesn't move except to heal. Aureola is effective against him (e1-15 notes).
- Drop values at full uses: 150,000 G in all (e1-15 notes) vs 5★ assets 120,000 for this chapter.

### Rank (eh-run-wide)
- Final 1: 5★ **8** turns / 4★ 10, EXP 2,800, assets 120,000. Running total 340.
- Final 2: 5★ **2** / 4★ 3, EXP 200, assets 0. Running total 342.
- Tale totals: turns ≤ 342, EXP ≥ 41,750, assets ≥ 872,000.
- With the default door schedule the last rooms open on turn 6, leaving two turns for Lloyd/Linus and Nergal: Door Keys/Unlock to open rooms early (S001 Strategy: open a door not due next turn).

## Final part 2

- Kill the Fire Dragon. Only part-1 survivors carry over; no preparations (S001; e1-15).
- Dragon (S001 tab Normal/Eliwood Hard): HP 120, Def 40, Res 40 with Flametongue; **Flametongue = 37 fixed damage** on all modes except Hector Hard (up to 40), ignores Def, supports, Ninis's Grace; crit risk: 18 crit evade advised (S001 Strategy). Doesn't move. Range 1–3 (S002 via e1-15).
- Legendary weapons effective; part-1 drops are not (S001). S001: Lyn may lack the HP for one round; Sol Katti is weak against it.
- FE7 Plus: effective weapons triple might (MOD-04; handbook 16).

## Ending, rank and records
- Clearing part 2 = World Savior as Eliwood (coverage.json).
- Battle History on the title screen (Extras) per tale and difficulty; the achievement badge says view the lord's battle record (coverage.json; e1-15 notes). View the tale's record and Eliwood's.
- In-run: the tactician window at preparations shows the overall rank so far (e1-15 notes; S001 Rankings "Overall").
- If the rank falls short with FE7 Plus: this is the last run in that setup (handbook 02, Run C), so no later run carries a rank fallback; only the remaining chapters can move it. 29x arena (no turn cost) is the last free lever (eh-13); 30E EXP; Final part 1 funds (keep drops unused), EXP (no kills or staff casts by Athos), turns (Door Keys).

## Open questions
- Which screen the rank achievements read (carried from e1-15): the step opens both.
- FE7 Plus door pairs (carried from hh-31). The plan watches the doors.
