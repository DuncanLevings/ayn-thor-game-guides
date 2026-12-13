# Phase notes — s01-twinleaf-to-jubilife

Research pass 2026-12-13. Built from `stages.md` ST-01 to ST-03, `missables.md` MS-01/MS-02, `rates.md` RT-26, S002 Parts 1–2, S003 MW001–MW005, with S001 script checks for the order of events.

- **Order of events (S001):** Route 201 scene (Rowan stops the rival, asks "do you love Pokémon", Yes/No repeats, starter from the counterpart's briefcase, `GivePokemon` Lv 5), rival battle on the spot, then home (`twinleaf_town_player_house_1f`: Bag, Potion, Running Shoes), then Lake Verity with the rival (`lake_verity_low_water`: no Poké Balls), then Sandgem (TM27 at `sandgem_town`), then home again (Journal and Parcel both given in `twinleaf_town_player_house_1f`).
- **Rival 1:** Piplup Lv 5 for a Chimchar player (`bosses.md`); Pound, Growl at Lv 5 and Chimchar Scratch, Leer from species learnsets (`cap/species`).
- **Starter reset:** the nature is fixed at `GivePokemon`; the battle follows automatically, so the nature check is after the battle. Ten natures accepted (+Spe/+Atk/+SpA without lowering Atk or SpA): 10/25 per try (RT-26 arithmetic), cap 15 tries.
- **Trainer ID parity:** coverage-research.md Correction 2 (odd = Skull/Cranidos, even = Armor/Shieldon). The excluded line in `coverage.json` is set once the owner reports the parity.
- **Pokétch:** campaign state 1 is set in the Trainers' School after the Parcel, state 2 when the president meets you; clowns answer only after that; all three questions' right answer is Yes (`jubilife_city/scripts.s` Clown1–3); apps registered: Digital Watch, Calculator, Pedometer, Party Status. Clown locations from S003 (S002 has none): moderate confidence, phrased loosely.
- **Quick Claw:** the Beauty on Condominiums 1F (`jubilife_city_condominiums_1f/scripts.s`), no condition.
- **Encounters (S001 encounters.json + `wild_encounters.c:181`):** morning uses the base table; day and evening replace slots 2 and 3 with the day pair, night and late night with the night pair. Kricketot sits in slot 3 on every early route and in no day pair, so it never appears 10:00–19:59. Route 202 Shinx is slots 0 and 4 (30 percent). Magikarp: Old Rod on Route 218 (all five rod slots).
- **Not used:** hidden Stardust in Jubilife and hidden TinyMushroom at Verity Lakefront (no Dowsing Machine yet, no tile known; not 100% items).
- **Verify:** none.
