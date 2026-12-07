Agent working notes, NOT shipped in the build. See docs/agents/guide-authoring.md (Stage 2 and Stage 4).

Stage 2, first: source-notes/ = the source library (index.md of core sources; <source-id>-<slug>.md notes per fetched page; raw/ for owner-pasted pages; raw-map.md from npm run raw-map). Git-ignored. Built once, then every stage works from it.
Stage 2: thor-compat.md, systems.md, difficulty.md, missables.md, endgame.md, mods.md, stages.md, rates.md, gate.md
Any time: relay/ for targeted questions only (requests.md index, R##-<topic>.prompt.md for ChatGPT, R##-<topic>.response.md replies, git-ignored)
Stage 4: phase-notes/<phase-id>.md (the research pass done before writing each phase)

Relay responses, source notes and owner-pasted text are research input only. Never commit them.
