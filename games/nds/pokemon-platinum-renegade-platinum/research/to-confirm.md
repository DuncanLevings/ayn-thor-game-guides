# To confirm — Pokémon Renegade Platinum

Facts research couldn't settle yet. Stage 2 items are settled by the ROM check (`delta.md` RD-90) or in the per-phase research pass; only what survives those becomes a `verify` step. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

### RD-32 starter variant
- **Question**: which starter line Barry, Dawn and Lucas use against a Chimchar start (vanilla rule: Barry Piplup line, Dawn/Lucas Turtwig line)
- **Tried**: S200 Trainer Pokemon lists all three variants without the rule
- **Next**: ROM script check (RD-90), else the Route 201 fight

### RD-90 areas the documentation is silent on
- **Question**: contests/Poffins, Safari rules, swarms, villa/Ribbon Society, Master Ball source, shop prices, type-chart rows, Frontier sets, Valley Windworks Friday Drifloon, script order of new story events
- **Tried**: all 16 S200 files (full text search)
- **Blocked**: needs the patch (owner task 2 in `relay/requests.md`)

### Distortion World legendary pair
- **Question**: is Cyrus's Dialga/Palkia entry (TP:1022) a double battle or two singles in a row
- **Tried**: S200 Trainer Pokemon (no doubles marks anywhere)
- **Next**: ROM trainer data (battle type flag) in RD-90

## Resolved

- Steven battle unlock: after beating the Pokémon League (CL:16), 2026-12-13.
- Underground on the DeSmuME core: needs bus-level timing (PG:56-58); the core option defaults to on (base device capture), 2026-12-13.
