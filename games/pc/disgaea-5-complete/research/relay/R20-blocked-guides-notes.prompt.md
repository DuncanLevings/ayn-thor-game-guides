# Research request R20: Disgaea 5 Complete — full source notes for pages the agent couldn't read

For: the owner's Codex (it has this repo checked out). These pages returned 403 or 429 to the guide-writing agent, or were only partly reachable. Accuracy matters more than speed: never guess.

## Task
Read each page below **in full** (every page of multi-page guides, every reply page of threads), once, and save exhaustive research notes into `games/pc/disgaea-5-complete/research/source-notes/` (git-ignored; don't commit anything).

## Rules
1. Use only the listed pages. No memory, search results or other sites.
2. File format (see `S73-gg-final-episode-postgame.md` in the same folder as the example):
   - Header: `# <id> — <site> <page title> (<version the page covers>)`, URL, date read, and how much was read: **full**, or what is missing and why.
   - One heading per section of the page, its own headings in order.
   - Under each, **every fact** as a short bullet in your own words: every table row and list entry (DLC characters with scenario, unlock and stats; item-max steps with numbers; settings, paths, fixes; strategies). Don't summarise, don't skip minor items.
   - A short verbatim quote (≤ 20 words) only where the exact wording matters.
   - Forum threads: each post's useful claims with the poster's name.
3. If a page won't open, don't work around it (no archives, caches or mirrors): mark it missing.
4. **Existing files**: `S12-steam-threads.md` and `S16-ludo-walkthrough.md` already exist. Add the missing parts to them under the right heading and update their headers; don't rewrite what's there.
5. Update `research/source-notes/index.md` with a row per new file, and fix the rows of the two existing files.
6. When done, reply with the list of files written or extended and anything still missing.

## Context
- Game: Disgaea 5 Complete, PC (Steam), all DLC included.

## Pages
| ID | URL | File |
|---|---|---|
| S21 | https://www.neoseeker.com/disgaea-5/faqs/1635988-dlc.html (all pages) | `S21-neoseeker-dlc-guide.md` |
| S22 | https://www.neoseeker.com/disgaea-5/faqs/3080337-item-maximization.html (all pages) | `S22-neoseeker-item-maximization.md` |
| S7 | https://www.pcgamingwiki.com/wiki/Disgaea_5_Complete | `S7-pcgamingwiki.md` |
| S12 | https://steamcommunity.com/sharedfiles/filedetails/?id=1550979800 (Steam guide) | `S12-steam-guide-1550979800.md` |
| S12 | https://steamcommunity.com/sharedfiles/filedetails/?id=1612230088 (Steam guide) | `S12-steam-guide-1612230088.md` |
| S12 | Reply pages 2+ of three Steam threads: https://steamcommunity.com/app/803600/discussions/0/1733216893879441591/ (comments 16–19), https://steamcommunity.com/app/803600/discussions/0/3275815819067088379/ (comments 16–39), https://steamcommunity.com/app/803600/discussions/0/3417685728360209611/ (posts 16–28) | extend `S12-steam-threads.md` |
| S16 | https://www.ludo.guide/guide/disgaea-5-complete/walkthrough — the Episode 6 page from stage 6-4 to the end, and each episode page's prose and captions beyond the per-stage lists | extend `S16-ludo-walkthrough.md` |
