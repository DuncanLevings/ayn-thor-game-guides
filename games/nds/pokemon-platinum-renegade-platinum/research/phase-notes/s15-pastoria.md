# Phase notes — s15-pastoria

Research pass 2026-12-13. Vanilla order from `pokemon-platinum/phases/s14-pastoria-great-marsh.md`; RP from S200 (TP Pastoria/Gym, SE:37-43, WP:426-458, IC:61-306, NPC:52) and the ROM (`mapcheck.cjs`, `trainer.cjs`, `coords.cjs`, `evdump.cjs`).

- **Barry:** coord trigger var 0x407c val 1 at the same spot as vanilla (both ROMs). With Chimchar he uses the Empoleon team (TP third variant): Staraptor @Muscle Band (Reckless) Double-Edge, Close Combat, Aerial Ace, Roost; Heracross @Coba; Snorlax @Leftovers Rest/Sleep Talk; Breloom @Focus Sash Spore; Arcanine @Expert Belt; Empoleon L42 @Sitrus Scald, Flash Cannon, Agility, Swagger.
- **Lapras:** north house old lady (text 141 lines 3-12), Lv 35 (SE:37-43).
- **Pastoria:** Mystic Water ball, hidden Zinc, Macho Brace (middle house), scarves (north-east house, contests). Move Tutor free (NPC:52).
- **Wake away:** Gym guide text 131 line 45 sends you to Route 212; Wake object on ROUTE_212_SOUTH at x474 z838 (flag 617), text 493 line 8 has him return to the Gym. Not in the skeleton; added as `s15-pastoria-find-wake`.
- **Wake (trainer 316):** Quagsire @Rindo, Gyarados @Wacan (DD), Poliwrath @Sitrus (Hypnosis), Ludicolo @Life Orb (Fake Out), Sharpedo @Focus Sash (Speed Boost), Floatzel L44 @Life Orb. Gym trainers Lv 39. Gym gift is HM07 Waterfall (was TM55; script 125). Cap 44.
- **Great Marsh:** fixed tables per area pair (WP:426-458), so no binoculars step. Balls Shed Shell (was Poké Ball), Black Sludge (was Great Ball), TM36 Sludge Bomb (was Great Ball); hidden Toxic Plate still in area 2 per the RP hidden table. Five-catch reward is TM17 Protect (was the Matchup Checker; text 136 lines 15-19). Poison-type Master upstairs (post-game).
- **Chase:** Valor Lakefront SecretPotion gift unchanged; grunt Toxicroak Lv 41 (TP Route 213). Moved from the skeleton's s16 story step into `s15-pastoria-valor-chase`, since it follows Wake directly.
- **s14 fix:** removed "Heart Scales pay the Move Reminder" (tutor is free, NPC:52).
