# Skeleton coverage map: Fire Emblem: The Lightning Hack

Generated at Stage 3 (2026-12-11); approved by the owner 2026-12-11. Maps each `coverage.json` group to its planned phases (first = primary, later = fallback). `coverage.json` gets the real `steps` as each phase is written in Stage 4. Every phase stub lists the hack's changes for its maps and the vanilla step plan to adapt.

## Runs

| Run | Phases | Budget |
|---|---|---|
| Setup (patch, empty save, lockdown) | 00-setup | 0h40 |
| 1. Lyn Hard (l1), then Eliwood Hard (eh), continuing the same file | l1-01 to l1-07, eh-01 to eh-26 | 8h05 + 30h25 |
| 2. Lyn Hard again (l2), then Hector Hard (hh), on a second file | l2-01 to l2-07, hh-01 to hh-33 | 6h55 + 38h45 |
| **Total** | 74 phases | **about 84h50** |

Both files sit on the one save (gate decision 2). There are two Lyn's tales because 19xx reads Nils's level, and Nils can't be deployed in the main tale before 19x. Only a Lyn's tale can train him, and its result carries only into the tale played on from it. So:
- l1 feeds Eliwood's tale. Nils's level doesn't matter there.
- l2 feeds Hector's tale. Its goals are Nils at level 5 (LR-01: about half of vanilla's dancing) and the carry-over units. Its steps adapt l1's text.

Eliwood's tale comes first because it is the gentler Hard tale. Hector Hard is the main target and comes last.

Phase splits:
- From Ch 11 on, one map per phase. The exceptions are three short pairs on Eliwood's side (11–12 and 13–13x) and Hector's 19x, which is split in two (the Kishuna strike, then the gate).
- Lyn's tale is paired where two maps fit in about 85 minutes.
- Final is in two parts in both tales.

Five single-map phases run 95–110 minutes. None can be split at a map boundary:
- Eliwood: 26x and 30.
- Hector: 23, 28 and 32.

## Branch sets

- **Eliwood (eh):**
  - **Lloyd** map: the lords' total level is under 50 at the end of Genesis.
  - **Jerme** map: feed EXP to Raven, Guy, Dorcas and Bartre.
  - Wallace and Harken join in this tale.
- **Hector (hh):**
  - **Linus** map: the lords' total level is 50+.
  - **Kenneth** map: feed EXP to Erk, Lucius, Canas, Priscilla and Serra.
  - Geitz, Karel, Farina and Karla join in this tale.

## Coverage groups

- **Recruits (44).** Primary: l1 and eh for the Lyn's-tale and shared units. Fallback: l2 and hh. Recruits that join in only one tale:
  - Wallace (main tale): eh-15. His Lyn's-tale join is l1-06 / l2-06.
  - Harken: eh-17.
  - Geitz: hh-20.
  - Farina: hh-21.
  - Karel: hh-23.
  - Karla: hh-29, through Karel's talk. Bartre must be deployed as a Warrior Lv 5+, so promote him with the Hero Crest or Master Seal by then.
  - Fiora: eh-08 (Eliwood or Florina talks). Fallback hh-11.
  - Renault: eh-24, fallback hh-30.
- **Side chapters (19).**
  - Lyn 7x: l1-04, fallback l2-04.
  - Eliwood: 13x eh-02, 16x eh-06, 18x eh-09, 22x eh-14, 26x eh-19, 29x eh-23.
  - Hector: 13x hh-04, 17x hh-09, 19x hh-12/hh-13, 19xx hh-14, 23x hh-19, 28x hh-25, 31x hh-29, 32x hh-31.
  - Four-Fanged: Lloyd eh-15, Linus hh-20.
  - Pale Flower: Jerme eh-17, Kenneth hh-23.
- **Sound Room (100).** The hack opens every track from the start (LT-DC4), so no track is missable. All 100 map to one check step in hh-33, with 00-setup as the fallback. No exclusions.
- **Support log:** excluded (gate decision 1).
- **Achievements:** none. No set is known (decision 4). Owner task B01 is still open; if a set turns up, it is added before Stage 4 writes the affected phases.

## Missables handled before their deadlines

- 7x: Chapter 7 in 15 turns (l1-04, l2-04).
- Nils Lv 5 by the end of Lyn's tale: l2-04 to l2-07, checked again in hh-12.
- 13x: the north-west village visited, then Merlinus protected (eh-02, hh-03/hh-04).
- 16x/17x: a Caelin soldier kept alive (eh-05, hh-08).
- 18x/19x: Dread Isle cleared by turn 15 (eh-08, hh-11).
- 19xx: Kishuna killed in 19x, Nils Lv 5+, then Yes (hh-12, hh-13).
- Genesis: Hawkeye talked into joining, and the Living Legend EXP rule (eh-13, hh-18).
- Lloyd/Linus: the lords' total level at the end of Genesis (eh-14, hh-19).
- Pale Flower EXP split: eh-12 to eh-16, hh-17 to hh-22.
- 26x/28x: Nino talks to Jaffar and both survive (eh-18, hh-24).
- Karla: Bartre promoted and at Lv 5+ by hh-29.
- 32x: Chapter 32 in 20 turns (hh-30).
- Stat boosters (capped plan): every booster on the route. The 29x/31x flier shop is visited with the Member Card in both tales (eh-23, hh-29), so the card from Dragon's Gate (eh-10, hh-15) has to be kept.

## High-risk maps (deathRisk high, zero-loss)

Every main-tale map is rated high: Lightning adds +5 hidden levels to every Eliwood and Hector Hard enemy and moves many generic weapons up a tier. The ones with known spikes:
- the Ch 11 openings (low-level lords);
- Dread Isle fog;
- Dragon's Gate;
- Living Legend;
- Battle before Dawn;
- Night of Farewells;
- Victory or Death;
- the Final chapter.

Their prep steps carry the threats in Stage 4.
