# Phase notes: eh-25-final-1

Research pass 2026-12-12 (Stage 4), Run 1 Eliwood Hard, Final part 1 (hack chapter 0x2E). Base: vanilla `eh-15-final-1-final-2` (part 1) and its notes (door order, rooms, Nergal's door rule, reinforcements). Lightning facts: chapters.md Final row, rom-enemies 0x2E (EH and HH load the same groups), the EH unit dump 0x2E (read 2026-12-12; clean compared), rom-data §3a (legendaries), §4, §5a (Athos, Nergal), the ROM item table (effectiveness lists and ranks) and the ×3 list at 0x093E3AA8.

## Checked per step

- **deploy**: 12 slots, Eliwood, Hector, Lyn, Nils, Athos forced → 7 picks; no convoy (vanilla). Fliers out: Nidhogg, Excalibur, Luce, Gleipnir, Audhulma, Vidofnir, Garm all list Wyvernier/Dracoknight as effective targets; Nidhogg and Excalibur add pegasi (item table).
- **athos** (collects `recruit-athos`; the Hector run's Final can't collect it again)
  - Athos Arch Sage L20, 40 HP, Mag 30, S in Staff/Anima/Light/Dark (§5a). Group holds Forblaze, Aureola, Durandal, Armads (dump); Sol Katti as vanilla (chapters.md: it stays).
  - Durandal Wt 16 → 11; Sol Katti Wt 14 → 8, crit 25 (§3a). All five legendaries effective vs Fire Dragon, ×3. Aureola also lists Arch Druid (0x45), i.e. Nergal.
- **clear-the-rooms**
  - Door order unchanged (events). Bosses (dump): Uhai **Wayfarer** with **Nidhogg** (range 2–3, Skl +5); Kenneth Luce; Brendan **Garm** (Str +5); Darin **Vidofnir** (Def +5); Ursula **Battlemage** with Excalibur (Spd +5); Jerme **Runeblade** (magic, drains); Lloyd **Audhulma** (Res +5), Swordmaster +30 crit; Linus **Champion**, Brave Sword + Tomahawk. Room generics: Druid **Gleipnir** (drop) + Sage Fimbulvetr/Bolting/Physic (upper left); Warrior Silver Axe + Silver Bow; General Silver Axe + Silver Lance; Snipers Silver Bow + Longbow ×2.
  - All dropped legendaries need S rank (item table rank 251): only Athos can use the tomes; Gleipnir (Mt 23, Mag +5, ×3 vs the dragon) is the one kept for part 2.
  - Ursula (Battlemage) is in the anti-cavalry lists, so Mani Katti ×3.
- **defeat-nergal**
  - Nergal Arch Druid, Ereshkigal (dump); join stats 75 HP, Def 28, Res 30 (§5a, before hidden levels). Room: Sage Fimbulvetr + Fortify, Druid Nosferatu + Berserk + Eclipse.
  - Reinforcements turn 7+ (dump): pairs of Druids / Bishops (Divine) / Sages from the north edge; three **Barons** (Silver Blade, Elfire; were Generals) from the south. Baron is in the anti-armour lists (Hammer ×3).

## Decisions

- Vanilla's "keep drops unused for funds" dropped (no rank goal; the drops are unsellable now anyway).

## Gaps

- Boss stats under the new classes not tabulated; the plan uses R and the forecast. Not a verify.
