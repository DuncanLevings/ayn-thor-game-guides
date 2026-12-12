# Phase notes: eh-14-ch22x

Research pass 2026-12-12 (Stage 4), Run 1 Eliwood Hard, Chapter 22x Genesis (hack chapter 0x1E). Base: vanilla `eh-08-ch22-ch22x` (Genesis steps) and vanilla notes `eh-08` → Chapter 22x (Kishuna's door choice, tiles, chests, doors, Eliwood-Hard-only behaviour). Lightning facts: chapters.md row "23x Genesis", rom-enemies 0x1E (EH), the EH unit dump (chapter 0x1E, read 2026-12-12), rom-events §1 and §5, rom-data §3, §4 and §5a.

## Checked per step

- **clear-genesis** (boss, collects `chapter-eliwood-22x`)
  - Deploy 10 on Hard (rom-events §5: 8 → 10); Eliwood and Hawkeye forced (dump: both preloaded), so 8 picks.
  - Kishuna: Magic Seal L10 (+5 hidden), no items, attack-in-range AI (he has no weapon, so he never attacks). Class Spd 22, Def 11 in this hack (to-confirm Resolved). Eliwood Hard has no turn-5 retreat or turn 6–10 reinforcements: those groups are Hector Hard only (dump; vanilla eh-08).
  - Army (EH dump, all promoted L5 + 5 hidden): around Kishuna a Sniper (Silver Bow), a **Champion** (the renamed Hero; Silver Axe, Hand Axe), a General (**Wide Spear**) and a Swordmaster (**Light Brand**). Elsewhere: Sage Elfire + **Bolting** (north-west quarter, charge AI), Sage Elfire (south-west), Bishops Shine ×2 (one drops a Door Key), Druids Luna ×3 (the two northern ones attack in range) and Nosferatu (drops a Door Key, just south of the start), Generals Silver Lance ×5 (one drops a Door Key, one carries a stealable Door Key), Sniper Silver Bow on the south-middle chest.
  - Snipers and Swordmasters have the +30 crit class bonus (rom-data §2; handbook 05).
  - Door choice as vanilla: opening Kishuna's door brings an Archer, Mercenary, Knight and Fighter (L12) dropping Silver Bow, Silver Sword, Silver Lance, Silver Axe; attacking him brings a Wizard, Shaman, Pilgrim and Troubadour (Elfire, Nosferatu, Shine, Light Brand + Recover drops). Plan: open the door.
  - Chests unchanged ids: Silver Blade (south-west), **Secret Book** (south-middle, under a Sniper; **Skl +4** in this hack), Berserk staff (south-east).
  - Light Brand now carries the magic flag (rom-data §1, §3). Whether Kishuna's field stops it wasn't traced. The step tells the player to treat the Swordmaster as able to strike from two tiles anywhere, which is safe either way.
- **afas-drops-and-level-check**
  - Afa's Drops at the end if the tactician is present (unchanged event; handbook 13).
  - Lords' total under 50 → Lloyd map (unchanged test, rom-events §1). Restart Chapter here replays Genesis from the end-of-22 save (vanilla eh-08).

## Decisions

- Picks: Ninian, Legault, Raven, Guy, Bartre, Dorcas, Isadora, Priscilla. Fighters take the big promoted-enemy EXP (Jerme group). Canas is left out: the field stops tomes in the centre.
- Eliwood fights nothing (lords' total).

## Gaps

- The Light Brand inside the field (above). Not a verify: the plan already allows for its reach.
