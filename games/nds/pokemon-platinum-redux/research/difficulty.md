# Difficulty — v4.0 Hardcore

Owner choice, 2026-12-14. D02 Different Versions, HC entry, and D01 version comparison establish enforced level caps, trainer battle item restrictions and resistances replacing type immunities. These are built into the patch. Use Set if selectable. No additional bans or loss resets.

Use stages.md for the next target. Check held items separately from bag commands. Do not assume a free switch on a type immunity. No EV grind (D01 difficulty).

D02 describes maximum trainer IVs but Bosses K3 lists 30 for Rival 1 A and K959 lists 29 for Cynthia 2 C. Use HC columns J–L as provisional per-opponent values. Confirm against trainer data before deriving speed thresholds. Check ability-based immunities separately.

## RX-07 — Checks against the HC copy

- bosses.md lists group maxima, not verified triggers. Bank 121 message 0 misnumbers Rival 2 as fight 20. The surrounding fights, name and level place it at 10. Bank 54 message 16 identifies Rival 4 at 55 as fight 20. Bank 184 message 5 covers the final League block. A search for the first ten maxima as consecutive 8-, 16- and 32-bit values found no direct sequence. See stages.md for script writes. Candy behavior at the cap still needs live testing.
- Four HC IV conflicts remain after matching species. D02 column K vs trainer byte scaled down by 31/255: trainer 476 Toxicroak 31 vs 29, 170 Mightyena 29 vs 30, 869 Drapion 29 vs 15 and Latios 29 vs 30. Check derived speeds and battle initialization before publishing exact breakpoints.
- Overlay 16 contains all 15 changes from D02 TC Change rows 3–17 plus seven conversions from immunity to half damage. Electric into Ground, Poison into Steel, Ground into Flying, Psychic into Dark, Ghost into Normal and Normal or Fighting into Ghost all deal half damage before secondary typing and abilities. The app lookup uses these 22 differences. The forum count of 13 omits two compared with the workbook list.
