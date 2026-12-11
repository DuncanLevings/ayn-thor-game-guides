# Skeleton coverage map: Fire Emblem: Legacy

Generated at Stage 3 (2026-12-11). Maps each `coverage.json` group to its planned phases (first = primary, later = fallback). `coverage.json` gets the real `steps` as each phase is written in Stage 4.

## Runs

The phases mirror the vanilla pack's Lyn Hard, Eliwood Hard and Hector Hard phases (same ids after the run prefix). Every stub lists the Legacy changes and the vanilla step plan to adapt.

| Run | Phases | Budget |
|---|---|---|
| Setup | 00-setup | 0h30 |
| 1. Lyn Hard (l1), then Eliwood Hard (eh) on the same file | l1-01 to l1-04, eh-01 to eh-15 | 6h10 + 26h40 |
| 2. Hector Hard (hh), new file | hh-01 to hh-32 | 39h55 |
| **Total** | 52 phases | **about 73h** |

Why this order: Legacy opens every mode from the start, so the vanilla Normal unlock runs (l1/e1, l2/h1) are gone. Lyn's tale feeds Eliwood's tale (Ninian copies Nils, units join at their Lyn's-tale levels). Hector's tale has every recruit, 19xx and Karla, so it is last and longest.

## Coverage groups

- **Recruits (44).** Primary: hh (Hector's tale can recruit all 44 in Legacy: Karel and Harken both join, LG-07). Fallback: l1/eh for every unit Eliwood's tale also recruits. Hector-only: Farina (hh-20), Karla (hh-28).
- **Side chapters (17).**
  - Lyn 7x: l1-03.
  - Eliwood 13x, 16x, 18x, 22x, 26x, 29x: eh-02, eh-04, eh-06, eh-08, eh-11, eh-13.
  - Hector 13x, 17x, 19x, 19xx, 23x, 28x, 31x, 32x: hh-04, hh-09, hh-12, hh-13, hh-18, hh-24, hh-28, hh-30.
  - Four-Fanged Offense: Lloyd in eh-09 (answer No, or lords under 50), Linus in hh-19 (lords at 50+, answer Yes).
- **Sound Room (98 + 2 excluded).** Tracks unlock by being heard; same table and conditions as vanilla (LG-04). Each track maps to the first phase where it plays, from the vanilla SYS-17 list, in Stage 4.
- **Support log:** excluded (owner, gate decision 1).

## Missables handled before their deadlines

- 7x: Chapter 7 in 15 turns (l1-03).
- 13x: Merlinus protected (eh-02, hh-04).
- 19xx: Kishuna killed in 19x (hh-12).
- Genesis: the Living Legend EXP rule (eh-08, hh-17).
- Lloyd/Linus: the lords' level total at the end of Living Legend or Genesis, then the prompt (eh-08/eh-09, hh-18/hh-19).
- 32x: Chapter 32 in 20 turns (hh-29).
- Recruits with talk deadlines: per phase.
