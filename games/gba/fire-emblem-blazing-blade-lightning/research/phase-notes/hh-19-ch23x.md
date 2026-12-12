# Phase notes: hh-19-ch23x

Research pass 2026-12-12 (Stage 4), Run 2 Hector Hard, Chapter 23x Genesis (hack chapter 0x1E). Base: vanilla `hh-18-ch23x` and its notes (split start, Kishuna moves and leaves at the start of turn 5 on Hector Hard, status-staff users, attack-Kishuna drop set, level check). Lightning facts: chapters.md row 23x, rom-enemies 0x1E HH, the HH unit dump (chapter 0x1E), rom-events §1 and §5, rom-data §2–§4 (crit bonuses, Secret Book, Light Brand), handbook 15 (Four-Fanged rule). This pack's `eh-14-ch22x` for Lightning wording.

## Checked per step

- **clear-genesis** (boss, collects `chapter-hector-23x`)
  - Deploy **10** (clean 8; rom-events §5). Hector and Hawkeye forced (vanilla), 8 picks. The wall that splits the start at turn 1 is an event (unchanged, LT-07); how the two new slots fall on each side wasn't decoded, so the step tells the player to read the Formation screen.
  - Kishuna HH: Magic Seal L10 (+5), no items, AI moves toward units (dump 0,28); leaves at the start of turn 5 (Hector Hard TURN event, unchanged); attacked → leaves at once. Class Spd 22 / Def 11 in this hack.
  - HH army (dump, all promoted L5 + 5): Kishuna's room: General (**Wide Spear**), **Champion** (Silver Axe, Hand Axe), **Swordmaster** (**Light Brand**, magic sword), **Sniper** (Silver Bow). Bishops ×5: Shine; **Shine + Purge + Berserk** (south-centre); Divine + Door Key (drops; north-centre); Shine + Door Key (drops; north-west); **Divine + Purge** (west). Sages ×5: **Elfire + Bolting** ×2 (north-west quarter; east of centre); Elfire (south-west); **Elfire + Sleep + Door Key** (south-east; steal only); **Elfire + Silence** (south-east of centre). Druids ×6: Luna ×2, **Luna + Eclipse**, Luna (north-west, attacks in reach), Nosferatu + Door Key (drops; north-east of centre), Nosferatu + Eclipse (south).
  - Lightning: Luna hit 75; Purge hit 50; Bolting hit 40; Snipers and Swordmasters +30 crit.
  - Attack Kishuna: Wizard (Elfire), Shaman (Nosferatu), Pilgrim (Shine), Troubadour (Light Brand + Recover) appear and drop Elfire, Nosferatu, Shine, Recover (dump). His door can't be opened before he leaves on Hector Hard (vanilla), so the Silver set doesn't appear.
  - Reinforcements HH: turns 6–10, a Wizard (Elfire) at the north-west and a Shaman (Flux) at the north-east each turn (dump).
  - Chests: Silver Blade (south-west), **Secret Book** (+4 Skl, south-middle), Berserk staff (south-east).
- **afas-drops-and-level-check**
  - Afa's Drops with the tactician present (unchanged).
  - Four-Fanged test unchanged: lords' total 50+ → Linus map (handbook 15; LT-07). Restart Chapter replays Genesis from the end-of-23 save.

## Decisions

- Picks: Eliwood, Lyn, Ninian, Priscilla (Restore, Physic, Pure Water), Legault (doors, chests, the Sleep Sage's Door Key), Isadora, Fiora, Marcus. Lords take kills; Hector too unless he's at level 20. Fighters benched (Kenneth).

## Gaps

- The Formation split with ten slots (above). The step covers it by telling the player to check. Not a verify.
- Whether the seal stops the Swordmaster's Light Brand (same gap as eh-14). The plan treats it as working anywhere.
