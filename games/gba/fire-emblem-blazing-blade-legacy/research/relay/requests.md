# Relay requests

Sources the agent couldn't read. Each request is a ready-made prompt for ChatGPT; see docs/research/relay-request-template.md. The owner doesn't run relay prompts: blocked pages go to the owner as downloads or paste files.

| ID | Topic | Prompt file | Unblocks | Status |
|---|---|---|---|---|

## Owner tasks (files ChatGPT can't open, e.g. a readme inside a download)

| # | File | Why | Status |
|---|---|---|---|
| T1 | The v1.1 design doc: open https://docs.google.com/document/d/1NJh9DqqKv7DK41ukvpfnqRTphNN_hftbmQ1VOZxJ2Ec, then File → Download → PDF, and save it as `games/gba/fire-emblem-blazing-blade-legacy/research/source-notes/cap/github/FE7-Legacy-doc-v1.1-google.pdf` | The only full doc the agent can read (GitHub PDF) is v1.0; the Google Doc was updated for v1.1 but blocks export without sign-in (HTTP 410, 2026-12-11). The owner chose to wait for it before Stage 3 (research gate decision 4, 2026-12-11) | skipped by the owner 2026-12-11 (the supplied PDF was v1.0 again) |
| L01 | `games/gba/fire-emblem-blazing-blade-legacy/research/source-notes/raw/L01-ra-legacy-search-p01.md` (paste file) | Whether RetroAchievements has a set for Legacy (it decides the coverage checklist). retroachievements.org blocks agents | open |
