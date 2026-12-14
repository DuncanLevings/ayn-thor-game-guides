# Phase notes — s24-snowpoint

Research pass 2026-12-13, paused before writing. Sources: S200 (TP Route 216/217/Snowpoint, IC:62, 93-94, 119, 156, 233, 253, 281, 297, 348, NPC:6-14, SE:475-484, PC:13375), ROM (`mapcheck.cjs`, `evdump.cjs`, script 174/317 bytes, text 176/270/271).

**Big change from the skeleton:** Snowpoint's story is reworked. Candice is not in her Gym; she and Maylene are in **Snowpoint Temple** holding down a waking **Regigigas**. s24 needs a temple section, and s25 keeps only Candice's Gym.

- **Route 216 (revisit):** s05 already took the items and the Lv 20-23 trainers. New now: the lodge trainer gives **TM13 Ice Beam** with five badges (text 506 t7-t11). Four "With Rock Climb" trainers (Lv 54-56) wait for later.
- **Route 217:** Maylene gives **TM52 Focus Blast** (text 507 t5-t6). HM08 ball removed. Iron ball replaced by an **Icy Rock**. The icy boulder drops an Ice Stone when examined (t7, IC:93). West house no longer gives the Icicle Plate. North-east house now gives the **Member Card** (Lunar Wing needed: post-game, Darkrai). Hidden items unchanged from vanilla (Iron, Max Revive, two Ultra Balls, Revival Herb, Max Repel, Protein, Max Potion, Full Heal, Nugget).
- **Acuity Lakefront:** unchanged (Ultra Ball, Reaper Cloth needs Rock Climb).
- **Snowpoint City:** east house gives the **Super Rod**. West house is the evolution-item seller ($10,000 each). Two Ace Trainers in town: Aran (Heracross, Typhlosion, Tyranitar L54) and Nephenee (Blissey, Meganium, Feraligatr L54); trainers 936/937. They are the **temple guards**: a double battle (script 174 @636) before you may enter. Changelog:90 says you need at least two Pokémon. Ice-type Master (trainer 1049, Weavile L85, single Ice type only) beside the Gym gives the Icicle Plate (post-game).
- **Palmer text (176 t21-t30) is unreferenced in the script:** cut content, leave out.
- **Snowpoint Temple:** wild Lv 47-50 (Golbat, Graveler, Sneasel, Steelix, Jynx, Glalie, Froslass, Weavile). Items: B1F Calcium, B3F hidden Full Restore, B4F Ice Stone (Contest Pass replaced by Ice Stone, IC:362). B5F scene: Candice and Maylene, then **Regigigas Lv 70** in a single legendary battle (scrcmd 0x2BD species 486 level 70), then a capture check (0x2BC). It's catchable: text 271 t8 "You caught it!" / t9 "back to sleep". Then Candice gives **HM08 Rock Climb** (var 0x8004 = 427) and returns to her Gym.
- **Regigigas:** vanilla stats and Slow Start. Lv 70 moves = Nature Power, Crush Grip, Superpower, Giga Impact (PC:13375). If you beat it or run, it only returns post-game with Regirock, Regice and Registeel in the party, after beating the Elite Four (SE:480-484). Achievement `master-of-the-titans` (no Master Ball) can be earned here. Level 70 exceeds the Candice cap (56): box it before her Gym.
- **Wobbuffet** dex moved to s26 (Lake Acuity Radar) in the s23 pass.

**Done 2026-12-14:** phase written; skeleton moved Snowpoint Temple, Regigigas and master-of-the-titans to s24, p13 is the fallback. Route 216 blizzard guards (flag 2574) are cleared by the Lake Verity script (352), so Route 217 is open after s23. Snowpoint east house also has the move tutor (text 181). Superseded plan:
- Write s24 with areas Route 217 → Snowpoint → Temple. Steps: route-217, snowpoint (Super Rod, seller), ice-beam (TM13), temple guards (boss, double), temple descent, regigigas (one-shot catch, save first, fallback p13), catch.
- Update the skeleton: move `master-of-the-titans` and Regigigas dex to s24 with p13 as the fallback, and add the temple's wild species.
- Check the HM08 dependency for the Acuity Reaper Cloth.
