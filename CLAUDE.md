@AGENTS.md

All project rules live in `AGENTS.md` and `docs/agents/`. Keep them tool-agnostic; do not add Claude-only rules here unless they are about Claude Code mechanics.

## Subagents (every game guide and every task)

Every Agent call sets both `model` and `effort`, picked for that task:

- **Effort**: never above `medium`. Use `low` for bounded extraction, transcription or formatting. Use `medium` for ROM or file decoding, conflicting evidence, and route reasoning.
- **Model**: never above Opus 5.5 (`opus`). Use `sonnet` or `haiku` for bounded reading and extraction.
