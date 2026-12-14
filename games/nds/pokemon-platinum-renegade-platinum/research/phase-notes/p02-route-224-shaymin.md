# Phase notes — p02-route-224-shaymin (moved before the League)

Research pass 2026-12-14. RP sources: TP:1130-1199 (Victory Road East, Route 224, Dawn and Lucas with full movesets), SE:533-545 (Shaymin), WP (Route 224), and the ROM:
- **VICTORY_ROAD_1F** (script 267, text 250). The vanilla collector who blocked the east door (obj 11, flag 638) now sits at x/z 999 off-map, so the east passage is open before the League. A new man (obj 12, script entry 3, hidden by flag 0xA12) stands near the north exit. t13-15: "not quite ready... Have you been to Route 224? It's through a passage to the east." Two healers (gfx 26, t16-17). Flag 0xA12 is set only by the Route 224 script (485), after Dawn/Lucas. So **Route 224 is required before the League**, and the phase now sits between s30 and s31 in game.json. `skeleton.cjs` was updated to match. s30's Victory Road step was corrected; its step ID is unchanged.
- **Marley** (VICTORY_ROAD_1F_ROOM_2, text 251 t12-13): battles you first (Lv 65-66), then asks to travel with you. The team she uses as a partner in the doubles wasn't traced, so the step says nothing about her partner team.
- **Route 224** (text 521): Dawn/Lucas t17-26 are pre-League ("on your way to the Pokémon League"). Healer t13-14. The Flying-type Master t27-34 is on this map (a01/a02). Items and hidden items are unchanged from vanilla.
- **Dawn/Lucas team**: with Chimchar as the player's starter they have Turtwig, so the Vaporeon + Torterra variant.
- **Oak's Letter**: Eterna south house t40, gated on 0xA12 (see p01 notes).
- **Shaymin** Lv 30, repeatable by re-entering Flower Paradise.
