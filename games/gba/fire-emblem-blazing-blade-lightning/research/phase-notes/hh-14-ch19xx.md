# Phase notes: hh-14-ch19xx

Research pass 2026-12-12 (Stage 4), Run 2 Hector Hard, Chapter 19xx A Glimpse in Time (hack chapter 0x19). Base: vanilla `hh-13-ch19xx` and its notes (fog, chests, thief behaviour, Teodor's Eclipse trick). Lightning facts: chapters.md row 19xx, rom-enemies 0x19 HH, the HH unit dump (chapter 0x19), rom-data §3 (Eclipse, Flame Lance, Ridersbane, Dracoshield), rom-events §3 and §5.

## Checked per step

- **deploy** (prep)
  - Deploy **9** (clean 8). Opens only after the 19x conditions (Nils Lv 5+, Kishuna, Yes). Fog, no reinforcements (vanilla; LT-06 groups unchanged: the HH dump has only the battle-start group).
- **chests** (collect)
  - Chest ids unchanged (LT-07); the Dragonshield is renamed **Dracoshield** (Def booster). South-east room: Dracoshield + Eclipse. North-west room: Talisman (Res booster).
  - Thieves (dump): L20 ×3 Iron Sword (flee AI), **L10 Lockpick** (east; opens the south-east chests, Dracoshield first per vanilla), L15 Chest Key, L15 Door Key. Vanilla behaviour (S005) kept: the Lockpick thief loots; the L20 ones leave by the north-east stairs.
- **clear-a-glimpse-in-time** (boss, collects `chapter-hector-19xx`)
  - Teodor HH: Druid L17 promoted (+5), Eclipse + Nosferatu, throne in the north, stays. Eclipse Wt 18 in this hack (vanilla 20): still far too heavy for him, so the vanilla trick (hit him while Eclipse is equipped) holds.
  - HH army (dump): Wyverniers L11 Steel Lance and Javelin by the throne; Archers L7 ×4 (Iron, Steel ×2, Longbow; two in the south, one climbs the eastern ballista per vanilla); **Sniper** L2 Steel Bow (crit +30 class bonus); Knights L7: Iron Lance ×2, **Ridersbane** (×3 against Paladin, Jouster, Troubadour, Cavalier), **Flame Lance** ×2 (magic lance, 1–2 range, hits Res; one carries an Antitoxin to steal), Steel Lance, Javelin; Wizards L7 Thunder ×3, Fire; **Troubadour L15 Sleep + Mend** (north-centre), **Troubadour L15 Silence + Physic** (south-east).
  - Poison Lances are gone in this hack (Flame Lance reused the slot).
  - Effective ×3 on Knights: Wolf Beil, Rapier, Mani Katti; on Wyverniers: bows, Galecut, Wyrmslayer (none on hand yet).

## Decisions

- Team: Hector, Eliwood, Lyn, Matthew, Marcus, Canas, Erk, Lucius, Serra. No fliers (four Archers, a Sniper and a ballista). Marcus stays away from the Ridersbane Knight. Lords take Teodor and the Knights (Linus); Erk and Lucius the Wizards, Troubadours and Wyverniers (Kenneth).
- No `verify`: everything the player does is in vanilla's map facts plus the dump.

## Gaps

- Start-area landmarks stay room-level, as in vanilla.
