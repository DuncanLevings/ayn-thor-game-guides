Agent working notes, NOT shipped in the build. See docs/agents/guide-authoring.md (Stage 2 and Stage 4).

Start each session with state.md and source-manifest.md, then search relevant existing evidence before browsing.

Committed:
- state.md: brief scope/version, progress, open questions and next bounded tasks.
- source-manifest.md: source IDs, metadata, capture/review status, missing sections and private-library restore instructions.
- Original research: data.md (first: what game data was read, from which build, and how each table was validated), device-compat.md, systems.md, difficulty.md, missables.md, endgame.md, mods.md, stages.md, rates.md, gate.md.
- phase-notes/<phase-id>.md: coverage audit, decisions and gaps, linking to existing claim evidence.
- Replayable build-driven games: builds.md (build-guide survey and the chosen builds) and build-notes/<build-id>.md (each build's research pass: patch differences, data checks).
- relay/requests.md and R##-<topic>.prompt.md: targeted questions and request tracking.

Private and git-ignored:
- source-notes/: permitted captures, extraction notes, raw/ owner-pasted pages and raw-map.md.
- relay/R##-<topic>.response.md: relayed source evidence.

Preserve permitted core sources once. Track capture completeness separately from reviewed sections. Keep detailed original findings in research files, with source IDs and precise locators; don't repeatedly transcribe sources or duplicate evidence in phase notes. Never commit third-party captures or relay responses.
