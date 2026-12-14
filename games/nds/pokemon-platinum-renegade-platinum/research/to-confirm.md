# To confirm — Pokémon Renegade Platinum

Facts research couldn't settle yet. Stage 2 items are settled by the ROM check (`delta.md` RD-90) or in the per-phase research pass; only what survives those becomes a `verify` step. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

### RD-32 starter variant
- **Question**: which starter line Barry, Dawn and Lucas use against a Chimchar start (vanilla rule: Barry Piplup line, Dawn/Lucas Turtwig line)
- **Tried**: S200 Trainer Pokemon lists all three variants without the rule
- **Next**: Route 201 script decode in the first phase's research, else the Route 201 fight

### RD-90 leftovers (script-driven, settle in phase research)
- **Question**: Contest Hall pass check, villa/Ribbon Society sales, Master Ball source, Valley Windworks Friday Drifloon, order and triggers of the new story events
- **Tried**: all S200 files; file diff of the patched ROM (contest, Underground, Frontier, Safari and shop data settled; the script archive changed, so these need the scripts)
- **Next**: decode the relevant map scripts in the phase that holds each, else in play

### Distortion World legendary pair
- **Question**: is Cyrus's Dialga/Palkia entry (TP:1022) a double battle or two singles in a row
- **Tried**: S200 Trainer Pokemon (no doubles marks anywhere)
- **Next**: decode the Distortion World script (trainer data grew by ~190 entries, so the entry can't be matched by index); else in play

## Resolved

- RD-90 file check (2026-12-13): contests, Underground, Frontier sets, Safari, shop stock and prices settled from the patched ROM (delta.md RD-90).
- Type chart: vanilla table unchanged; Fairy matchups added by code; Gen 6+ chart per the author, confirmed at the first Fairy fight (no step flag needed).

- Steven battle unlock: after beating the Pokémon League (CL:16), 2026-12-13.
- Underground on the DeSmuME core: needs bus-level timing (PG:56-58); the core option defaults to on (base device capture), 2026-12-13.
