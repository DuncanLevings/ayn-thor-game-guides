# Phase notes: hh-09-ch17x

Research pass 2026-12-12 (Stage 4), Run 2 file 2, Hector Hard Chapter 17x The Port of Badon. Base: vanilla `hh-09-ch17x` and its notes (trigger zone, crew, HH stat ranges, Damian, S005 tactics). Landmarks from this pack's `eh-06` notes (east start, Canas village a few tiles west of it, village items and places, vendor). Lightning facts: chapters.md row 17x, rom-events §5 (deploy 6 → 7) and §2 (Canas unchanged), rom-enemies 0x15 HH and the HH group in `lightning-groups.json`, rom-data §3, §5a, §7 (0x15).

## Checked per step

- **recruit-canas**: deploy **7** (rom-events §5). Canas village a few tiles west of the east start (HH join group: village at the same tile as EH). Canas Shaman L8 **Flux, Secret Book, Vulnerary** (Secret Book Skl +4). Canas isn't counted by either branch.
  - Villages (rom-events §4, ids unchanged; places per eh-06): Short Bow (north-middle; 1 range in this version), Devil Axe (middle), Sleep staff (west, inside the crew's zone), Lancereaver (north-west).
- **rout-the-crew**:
  - HH army differs from EH. Crew (HH group): **Killer Axe** Pirate L17, **Devil Axe** Pirate L17, **Hammer** Pirate L17, **Killer Bow Hunter** L17, **Elfire Wizard** L15, **Nosferatu Shaman** L17 in a cluster west of the middle; **Bolt Axe** Pirate L17 and **Poleaxe** Pirate L17 in the south-middle, attacking in reach from the start (vanilla's Swordslayer and Halberd Pirates); 11 Pirates L4–5 (Iron Axe, Hand Axe).
  - Bolt Axe: magic axe, 1–2 range, uses the Pirate's near-zero Magic against Resistance (rom-data §3a; eh-18 notes). Poleaxe: ×3 against every mounted class (rom-data §3 effectiveness). Hammer ×3 against armour.
  - Vanilla HH: level 17 Pirates 32–38 HP, Def 4–6, Res 1–4. Magic is the natural killer.
  - Turn-2 enemy phase, south-west: **Damian** Paladin L5 **Steel Sword + Steel Lance** (no killer weapons on HH; the Killer Lance is the EH group), **Jouster L5 Iron Lance, Troubadour L5 Iron Sword + Heal, Nomad L5 Iron Bow**. Vanilla HH Damian 37–38 HP, Def 14–15. Wolf Beil ×3 vs Paladin ≈ 30 + Str ~12 − 14–15 ≈ 27; Lyn's Mani Katti ×3 ≈ 18. Both his weapons are 1-range.
  - Fargus Berserker L18 **Silver Axe**, Dart Pirate L8: never act; never attack them.
- **talk-to-fargus**: clear condition unchanged (LT-07). Covers `chapter-hector-17x`. Dart joins at the start of Ch 19 (Dread Isle) if not defeated (vanilla hh-11, eh-08; corrected at Stage 5).

## Decisions

- Team (7): Hector, Eliwood, Lyn, Marcus, Erk, Lucius, Priscilla (+ Canas). Casters earn Kenneth EXP on low-Res Pirates; Sain left out (the Poleaxe Pirate triples against riders, and Marcus and Priscilla already need watching).
- Vanilla's Fargus-defeat throwaway play and achievement steps dropped (no achievement set).
- Damian: chip from two tiles, lord kill (Wolf Beil or Mani Katti).
- Collects: `chapter-hector-17x`. Canas was collected in eh-06.

## Gaps

None that change play.
