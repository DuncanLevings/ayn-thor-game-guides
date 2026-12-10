# Phase notes: e13-port-kiris (Port Kiris district)

Written 2026-12-10, Stage 4.

## Sources
- Dump R/4f (district 0x4F): Eirika enters at (9,2) by the top gate; Lucan green Ranger L3 (13,3) with Cleaver Bow, Killer Bow, Vulnerary; two civilians (1,6) and (9,8); inn event (1,4) gives Elixir; vendor (7,4) Thunder/Shine/Luna/Vulnerary/Elixir; armory (4,8) Steel Sword/Lance/Axe/Bow. Two more shop entries at (0,0) are the reported out-of-bounds armory bug (RF-35) — excluded by the exploit policy, not routed.
- maps/4f: 15×10, lake in the south-east.
- Text 0x11F7/0x11F8 fishing prompt ("Go fishing for 800G?"); 0x11FB is the other villager's line (no fishing). Which of the two civilians runs the fishing isn't tied to a position in the dump, so the step says to talk to both.
- RF-35 / RR-06 fishing odds: Waterbass 6/14 (+3 fall-through), Puffbonnet and Shrimplet 2/14 each, Saberfish, Cure, Chest Key, Old Sword 1/14 each. Item help: Puffbonnet +1 Def, Shrimplet +1 Spd, Waterbass heals fully.
- RF-41: Lucan loads as an enemy in Queen of White Dunes (Eirika Ch 14) if not hired; then the district talk only says goodbye. RF-34: Port Kiris is Eirika-route only.

## Decisions
- Fishing done condition: stop at 5,000 G in hand (shops before Chapter 10). A guide choice, not a game fact.
- Old Sword kept for the Rausten smith (Gilded, 3,000 G; handbook 14).
- No verify flags.
