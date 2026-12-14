# To confirm — Pokémon Renegade Platinum

Facts research couldn't settle yet. Stage 2 items are settled by the ROM check (`delta.md` RD-90) or in the per-phase research pass; only what survives those becomes a `verify` step. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

### RD-90 leftovers (script-driven, settle in phase research)
- **Question**: villa/Ribbon Society sales, order and triggers of the new story events (Master Ball settled in s26: Cyrus still gives it, GALACTIC_HQ_4F script unchanged)
- **Tried**: all S200 files; file diff of the patched ROM (contest, Underground, Frontier, Safari and shop data settled; the script archive changed, so these need the scripts)
- **Next**: decode the relevant map scripts in the phase that holds each, else in play

### Jubilife TV opening (TM42 Facade, Chimchar Mask)
- **Question**: when the "busy filming" guard leaves the Jubilife TV door, so TM42 Facade (TV 1F actor) and the Chimchar Mask (TV 2F) can be routed
- **Tried**: Jubilife script decode (guard is object 27, hidden by flag 568); literal SetFlag 568 search across both ROMs found nothing (phase-notes/s03)
- **Next**: look for the flag set by a variable or C code; else check the door on each later Jubilife visit while playing

### Distortion World legendary pair
- **Question**: is Cyrus's Dialga/Palkia entry (TP:1022) a double battle or two singles in a row
- **Tried**: S200 Trainer Pokemon (no doubles marks anywhere)
- **Next**: decode the Distortion World script (trainer data grew by ~190 entries, so the entry can't be matched by index); else in play

## Resolved

- Valley Windworks Drifloon (2026-12-13): a normal 10% wild encounter at any time and day in RP (WP), no Friday event needed (phase-notes/s03).
- RD-32 starter variant (2026-12-13): unchanged from Platinum. RP's main code matches vanilla except the shiny threshold, so the rival-starter functions are vanilla, and the Route 201 script still branches on the rival's starter: Chimchar start → Barry Piplup line, Dawn/Lucas Turtwig line (phase-notes/s01).
- RD-90 file check (2026-12-13): contests, Underground, Frontier sets, Safari, shop stock and prices settled from the patched ROM (delta.md RD-90).
- Type chart: vanilla table unchanged; Fairy matchups added by code; Gen 6+ chart per the author, confirmed at the first Fairy fight (no step flag needed).

- Steven battle unlock: after beating the Pokémon League (CL:16), 2026-12-13.
- Underground on the DeSmuME core: needs bus-level timing (PG:56-58); the core option defaults to on (base device capture), 2026-12-13.
- **s07 Crimson Ribbon spot (Wayward Cave).** Mira now stands mid-cave (object at x38 z42; vanilla x72 z13) and script 8 of scr_seq 318 gives "found a Crimson Ribbon", but no bg, object or coord event on WAYWARD_CAVE_1F calls script 8. Tried: evdump of 1F events and coord triggers, level script 815, script byte decode, one web search. Unchecked: what calls script 8 (possibly a frame/step trigger). Guide says to start at the north-east corner. To be confirmed while playing.
- **s10 Pokémon Mansion unlock order.** The gatekeeper grunt's six-turn challenge (battles 952-954) ends with him refusing; a Clefairy escapes; the maid's Happiny later has four Clefairy Teleport and gives a Lucky Egg. Which of these opens the way to Saturn couldn't be followed in scr_seq 454. Tried: object list, message order, battle and item calls. To be confirmed while playing.
- **s11 Choice Scarf in the Solaceon Ruins.** IC:67 lists it, but no ball, hidden item or script gift in the ruins' 19 room maps gives it (mapcheck of every SOLACEON_RUINS map; hidden-item table). Unchecked: Unown-letter or maniac-tunnel events. To be confirmed while playing.
- **p04 Griseous Orb spot.** IC:90 says Distortion World; the original game leaves it in a Distortion World corner reached from Turnback Cave's Giratina chamber. No item ball or script gift containing it shows up in mapcheck for any map in either ROM. The step is marked `verify`. Unchecked: whatever script places it (item id 112).
- Battle Points shop (2026-12-14): the prize table (item + BP cost, 41 entries) is byte-identical in both ROMs (same offset); handbook 22 prices stand.
- Traynee level 25 tier (2026-12-14): the menu lists Lv. 25 to Lv. 85 (text bank 578 lines 23-29) and NPC Changes lists unlock conditions for 35 and up only, so 25 is open from the first visit.
- Berry patches (2026-12-14): all 118 soft-soil objects sit at the same positions in both ROMs and the starting-Berry table is identical, so the vanilla patch data holds. The x08 step uses the Pokétch Berry Searcher instead of landmarks.
- Battle Marathon order (2026-12-14): fixed, decoded from scr_seq 1101: Roark, Cheryl, Gardenia / Mars, Fantina, Mira / Maylene, Jupiter, Wake / Riley, Byron, Saturn / Candice, Marley, Volkner / Buck, Dawn or Lucas, Cyrus / Barry, Aaron, Bertha / Flint, Lucian, Cynthia (rematch teams 866-870), heal after each block. k01 updated.
