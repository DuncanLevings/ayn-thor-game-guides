# Phase notes: eh-26-final-2

Research pass 2026-12-12 (Stage 4), Run 1 Eliwood Hard, Final part 2 (hack chapter 0x2F) and the end of Eliwood's tale. Base: vanilla `eh-15-final-1-final-2` (part 2, ending) and its notes. Lightning facts: rom-enemies 0x2F, EH unit dump 0x2F (read 2026-12-12; clean compared), rom-data §1 (magic weapons), §3a (Flametongue), §4 (Fire Dragon class 0x46), §5b (Dragon Mag base 0, growth 50), rom-code (attack/defence hooks), the ×3 list at 0x093E3AA8, handbook 03 (runs).

## Checked per step

- **defeat-the-dragon**
  - Fire Dragon L20, Flametongue, never moves (AI unchanged, dump). Druids ×6 now **Eclipse + Fenrir** (were Druids/Sages/Bishops with Sleep, Berserk, Bolting, Silence, Purge).
  - Flametongue gained the magic flag (§3a), so attack = Magic + Mt 10 (rom-code: attack hook adds Magic for magic weapons) and the defending stat would be Res; it keeps negate-defence, and `ComputeBattleUnitSpecialWeaponStats` (0x08028EEC, where negate-defence zeroes the defender's defence for weapons without the old 0x40 flag) is byte-identical to the clean ROM (lt-d2 diff of 0x28000–0x2A000: no range in it). So the breath = dragon's Magic + 10, ignoring Def and Res. Fire Dragon class Mag base 17, cap 20 (§4 table, Mag inserted): at most about 30. The step tells the player to read Magic with R rather than quoting a number.
  - Effective ×3 against it: Durandal, Armads, Sol Katti, Forblaze, Aureola, Wyrmslayer, and the S-rank drops (Gleipnir, Luce, Excalibur, Audhulma, Vidofnir, Garm, Nidhogg). Athos (S in every magic) can use Gleipnir: Mt 23 ×3 + Mag 30 + 5.
- **ending**: save in file 1; Run 2 is a new game on file 2 (handbook 03 → The runs).

## Decisions

- Athos finishes with Gleipnir, gated on the forecast (40 HP; one breath at most about 30).
- Nils refreshes an attacker (vanilla).

## Gaps

- The dragon's exact HP, Def and Res under the hack (class bases 120 HP, Def 20, Res 30 plus the character's bases, not decoded); the plan reads them in game. Not a verify.
