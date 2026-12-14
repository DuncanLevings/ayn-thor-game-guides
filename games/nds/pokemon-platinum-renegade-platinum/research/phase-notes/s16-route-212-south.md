# Phase notes — s16-route-212-south

Research pass 2026-12-13. Vanilla from `pokemon-platinum/phases/s15-route-212-mansion.md` (south half); RP from S200 (NPC:50-60, WP Route 212 South, TP Route 212 South, IC:40, 187, 243, 265) and the ROM (`mapcheck.cjs` ROUTE_212_SOUTH, ROUTE_212_HOUSE; hidden-item table).

- **Items (script 457):** same ball list as vanilla except TM62 is Bug Buzz (IC:40 renames Silver Wind) and TM84 Poison Jab moved a few tiles (471,855). Hidden Dawn Stone, Rare Candy, Max Ether, Full Heal, Hyper Potion, Max Repel, Ultra Ball, Big Mushroom unchanged. Raw gift scan hits (HM02, Damp Rock, Dome Fossil, Quick Powder) are false positives: no matching gift text.
- **Tutor house (script 458, text 494):** all tutors from Route 212, Snowpoint and the Survival Area in one house, free (NPC:56-60; text line 19). Move lists not extracted; the step tells the player to check each tutor per Pokémon.
- **Trainers:** 12 at Lv 36-39 (TP).
- **Skeleton change:** the stub's "Follow the Galactic story north" step moved into s15 (`s15-pastoria-valor-chase`); replaced by an optional route step. `skeleton.cjs` updated.
