# Skeleton coverage map: Fire Emblem: Blaze and Thunder

Generated at Stage 3 (2026-12-11); approved by the owner 2026-12-11. Maps each `coverage.json` group to its planned phases (first = primary, later = fallback). `coverage.json` gets the real `steps` as each phase is written in Stage 4. Every phase stub lists the hack's changes for its maps and the vanilla step plan to adapt.

## Runs

| Run | Phases | Budget |
|---|---|---|
| Setup (patch, unlock save, lockdown) | 00-setup | 0h30 |
| 1. Lyn Hard (l1), then Eliwood Hard (eh) on the same file | l1-01 to l1-07, eh-01 to eh-32 | 8h10 + 39h15 |
| 2. Lyn Hard again (l2), then Hector Hard (hh), new file | l2-01 to l2-07, hh-01 to hh-33 | 7h15 + 42h15 |
| **Total** | 80 phases | **about 97h25** |

Why this shape:
- 19xx needs Nils at Lv 4 from Lyn's tale (BR-01), and both main tales now reach 19xx. So each main tale is fed by its own Lyn's tale on the same file.
- l2 is a lighter replay. Its goals are Nils's levels and the carry-over units, and its steps adapt l1's text.
- Eliwood comes first because it is the gentler Hard tale (no ambush waves).
- Hector Hard is last and hardest.

Phase splits:
- One map per phase from Ch 11 on.
- 19x is split in two in both tales: the Kishuna strike, then the rest of the map.
- Final is in two parts.
- Lyn's tale is paired where two maps fit in about 80 minutes.

Nine single-map phases run 95–115 minutes and can't be split at a map boundary:
- Eliwood: 25, 28 and 32.
- Hector: 25, 27, 28, 31, 32 and Final part 1.

## Branch sets

- **Eliwood (eh):**
  - **Lloyd** map: lords' total level under 50 at the end of Living Legend or Genesis.
  - **Jerme** map: EXP fed to Raven, Guy, Dorcas, Bartre and Dart.
  - Wallace and Harken join in this tale.
- **Hector (hh):**
  - **Linus** map: lords' total level 50+.
  - **Kenneth** map: EXP fed to Erk, Lucius, Canas, Priscilla and Serra.
  - Geitz, Karel and Karla join in this tale.

## Coverage groups

- **Recruits (45).** Primary: l1 and eh for the Lyn's-tale and shared units. Fallback: l2 and hh. Tale-only recruits:
  - Leila: l1-03, fallback l2-03.
  - Wallace: eh-19.
  - Harken: eh-22.
  - Geitz: hh-20.
  - Karel: hh-23.
  - Karla: hh-20, with Bartre a Warrior Lv 5+ (Hero Crest from hh-11). Fallback hh-29 (31x). Only one attempt per run.
  - Farina: eh-20, fallback hh-21.
- **Side chapters (21).**
  - Lyn 7x: l1-04, fallback l2-04.
  - Eliwood: 13x eh-03, 17x eh-08, 19x eh-11/eh-12, 19xx eh-13, 23x eh-18, 28x eh-24, 31x eh-28, 32x eh-30.
  - Hector: 13x hh-04, 17x hh-09, 19x hh-12/hh-13, 19xx hh-14, 23x hh-19, 28x hh-25, 31x hh-29, 32x hh-31.
  - Four-Fanged: Lloyd eh-19, Linus hh-20. Pale Flower: Jerme eh-22, Kenneth hh-23.
- **Sound Room (100, with 99–100 excluded).** The table is unchanged from vanilla (BT-03). Each track maps to the first phase where it plays, from the vanilla SYS-17 list, in Stage 4. Tracks 85 and 97 are excluded too (owner decision 2026-12-11, as Legacy): 85 needs Normal-mode fortune-telling, and 97 needs every track up to 94.
- **Support log:** excluded (gate decision 1).

## Missables handled before their deadlines

- Leila: Lyn Ch 6 village (l1-03).
- 7x: Chapter 7 in 15 turns (l1-04).
- Nils Lv 4 by the end of Lyn's tale (l1-07, l2-07).
- 13x: Merlinus protected (eh-03, hh-04).
- 19x: Dread Isle cleared by turn 15 (eh-10, hh-11).
- 19xx: Kishuna defeated in 19x (eh-11, hh-12).
- Genesis: the Living Legend EXP rule (eh-17, hh-18).
- Lloyd/Linus: the lords' total level (eh-17, hh-18).
- Pale Flower EXP split: eh-21, hh-22.
- Karla: Bartre promoted by hh-20.
- 32x: Chapter 32 in 20 turns (eh-29, hh-30).
- Stat boosters (capped plan): eh-29, hh-30.
