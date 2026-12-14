# Research state

- Scope / edition / patch / active mods: see ../intake.md. Renegade Platinum v1.3.0 (final release, 2019), 4997 patch on the US Rev 1 ROM; optional patches pending owner pick (gate Q1). Version pack of `pokemon-platinum`, which owns the shared research.
- Current stage: **Stage 2 done, research gate presented** (2026-12-13), awaiting owner approval. No route design yet.
- Last updated: 2026-12-13
- Completed:
  - Source library: S200 (16 official documentation files, raw) in `source-notes/docs/`; digests in `source-notes/notes/` (events/items, bosses, Pokémon changes + JSON, wild index); parsers in `source-notes/tools/`
  - `delta.md` RD-01–RD-90 (every base system, stage, missable and grind mapped), `dex-methods.md` (493/493), `changes-topic-plan.md` (handbook topic outline), `coverage.json` (Pokédex, prints, stars), `gate.md`
- Open gaps and consequences: see gate.md. Main ones: RetroAchievements set (owner paste S201); RD-90 file check of areas S200 doesn't cover (needs the patch zip, S202); RD-32 starter variant; script order of new story events
- Owner decisions: pending gate Q1–Q5
- Sources or private captures unavailable: retroachievements.org, PokéCommunity, Reddit (Cloudflare/blocked); nuzlockeuniversity.ca (429; optional)
- Next bounded investigation: after approval: (1) index the S201 paste and fill achievements in coverage.json; (2) with the zip, patch the base Rev 1 ROM, record SHA-1, run the base ROM tools and compare unchanged NARCs (RD-90), budget one session; (3) Stage 3 skeleton, adapting the base pack's 137-phase route with RP's boss ladder and the training NPC
- Search/time budget and stopping condition: Stage 2 used ~8 web searches and 18 fetches; RD-90 is file work only
- Gate / owner checkpoint status: intake ✅ (2026-12-12); research gate presented 2026-12-13, pending
