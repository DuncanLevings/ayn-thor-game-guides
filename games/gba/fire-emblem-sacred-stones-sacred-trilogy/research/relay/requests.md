# Relay requests

Sources the agent couldn't read. Each request is a ready-made prompt for ChatGPT; see docs/research/relay-request-template.md.

| ID | Topic | Prompt file | Unblocks | Status |
|---|---|---|---|---|
| R01 | Serenes Forest release thread | R01-serenes-thread.prompt.md | Version, campaign changes, difficulty options | **withdrawn** 2026-12-10: the thread opens in the built-in browser (curl still gets 403). Its first post is an outdated 2021 "final version" text (8 builds, campaign unchanged except Hayden); the FEU thread (T-S01, first post edited 2023-12-12, 1,740 posts captured) is current and answers every question |

## Owner tasks (files ChatGPT can't open, e.g. a readme inside a download)

| # | File | Why | Status |
|---|---|---|---|
| O1 | https://retroachievements.org/game/22463 (Sacred Trilogy set) | Paste the full achievement list (title, description, points) into `research/source-notes/raw/ra-22463.md`, or into chat. The page shows a Cloudflare bot check to the agent. The list feeds `coverage.json` (checklist only, no RA login needed) | **closed** 2026-12-10: the owner found no achievements on the page |
