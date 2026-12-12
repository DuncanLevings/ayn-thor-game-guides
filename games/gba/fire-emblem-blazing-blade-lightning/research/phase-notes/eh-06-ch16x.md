# Phase notes: eh-06-ch16x

Research pass 2026-12-12 (Stage 4), Run 1 Eliwood Hard, Chapter 16x The Port of Badon. Base: vanilla `eh-04-ch16-ch16x` (Ch 16x steps) and its notes. Lightning facts: chapters.md row 17x (Hector numbering), rom-enemies 0x15 (Eliwood Hard group read from `lightning-groups.json`), rom-data §7 (0x15 vendor), §3 prices, §5a (Canas), rom-events §2/§4.

## Checked per step

- **recruit-canas**
  - Deploy **7** (rom-events §5: clean 6 → 7). Canas comes from the village at map (17,6), a few tiles west of the east start, as vanilla (recruit unchanged, rom-events §2).
  - Canas: Shaman L8, Flux, Secret Book, Vulnerary. Lightning bases 23 HP, Mag 11, Skl 10, Spd 8, Def 8, Res 6 (rom-data §5a). Secret Book is now Skl +4.
  - Vendor (west): Fire, Thunder, Light, Shine, Flux, Demon, Heal, Mend, Restore, Vulnerary (rom-data §7). Demon = Dark D, Mt 8, 35 uses, 1,085 G (item table read). Canas has Dark B.
  - Villages otherwise vanilla (rom-events §4: only two Lyn gifts changed): Devil Axe, Short Bow, Sleep, Lancereaver. Short Bow is now 1 range (rom-data §3a).
- **rout-the-crew**
  - EH initial army (21): Fargus (Berserker L18, Killer Axe) and Dart (Pirate L8) never act. Crew: Killer Axe Pirate L12, Silver Axe Pirate L10, Hammer Pirate L13, **Hunter** L17 Killer Bow (vanilla Archer), **Wizard** L15 Elfire (vanilla Mage), Shaman L14 Flux, two Silver Axe Pirates L12 in the south-middle, 11 Iron/Hand Axe Pirates L4–5.
  - Turn-2 enemy phase, south-west (2,14): **Damian** Paladin L5 promoted, **Killing Edge and Killer Lance** (both 1 range); Jouster L10 Steel Lance; Cavalier L10 Steel Sword; Troubadour L5 **Steel Sword + Mend** (vanilla Heal). Vanilla had two Cavaliers and a staff-only Troubadour.
  - HMB +5 on all of them: no damage numbers given for Damian; the plan uses forecasts and 2-tile attacks (none of his weapons reach 2).
  - Anti-cavalry weapons are ×3 on every unit of Damian's group (rom-code §2 corrections). Ridersbane from Erik (Ch 14 drop, rom-enemies headline) is offered conditionally, since eh-03 decides whether it's taken.
- **talk-to-fargus**: clear condition unchanged (event and objective identical, LT-07). Dart must not be defeated (vanilla). Covers `chapter-eliwood-16x`.

## Decisions

- Team: Eliwood, Marcus, Guy, Raven, Dorcas, Bartre, Priscilla (Canas joins on turn 1). Kills to the Jerme four and Canas; Eliwood none (Lloyd branch).
- Fargus-defeat and achievement steps dropped (no achievement set).

## Gaps

None that change play.
