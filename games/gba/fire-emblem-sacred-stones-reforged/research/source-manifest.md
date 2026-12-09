# Source manifest

## Private library

- Location: source-notes/ (git-ignored)
- Backup/restore: not configured
- Availability: not checked

Keep credentials and private access links out of this file. If captures are unavailable, record the limit and use existing original research summaries before re-fetching.

## Sources

Base sources (S001–S017, V1–V16) live in the base pack: ../../fire-emblem-sacred-stones/research/source-manifest.md and versions.md. Never capture them again here.

### R-S01 — Sacred Stones Reforged FEU thread (base V1)

- URL: https://feuniverse.us/t/fe8-sacred-stones-reforged-v1-0-4/28486
- Author: Struedelmuffin (hack author); replies by players
- Game edition, platform and patch: GBA, UPS on the US ROM (base ROM not stated), v1.0.4 per changelog
- Accessed: 2026-12-09
- Capture status: not captured (first post and newest post read via web reader)
- Capture completeness / missing material: about 500 posts; pages 2–26 unread
- Reviewed sections: first post (features, changelog 1.0.1–1.0.4, download link), post #492
- Original research files and claim IDs: state.md (summary); delta.md to come
- Next action: capture the thread privately and read it for Iron Mode, Lunatic, bugs and emulator reports

### R-S02 — Reforged UPS patch (owner download)

- File: `C:/Users/Duncan Levings/Downloads/Sacred Stones Reforged (1.0.4).ups` (owner download, 2026-12-09), 17,552,506 bytes, SHA-1 `f2d6710223e5970a4c114884ea5ed08807fbeee1`. Not copied into the repo.
- Base ROM: the UPS header's input checksum matches the clean US ROM (16,777,216 bytes, SHA-1 `c25b145e37456171ada4b0d440bf88a19f4d509f`), so the patch targets the US release.
- Patched copy: `C:/Users/Duncan Levings/Downloads/reforged-work/FE8-Reforged-1.0.4.gba`, 33,409,172 bytes (expanded past 16 MiB, not padded to 32 MiB), SHA-1 `d39c61e2b197df109218d0868e096303d2dccefb`; UPS output checksum verified. Header game code unchanged (BE8E). Applied with a throwaway Node UPS applier in the session scratchpad (not kept). Never copied into the repo.
- In-game version string: not checked yet.
