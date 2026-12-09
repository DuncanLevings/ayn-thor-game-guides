# Research request R01: Fire Emblem: The Sacred Stones (GBA, US) — Sacred Stones Plus patch

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R01-sacred-stones-plus.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Fire Emblem: The Sacred Stones, Game Boy Advance, North American (US) release
- Purpose: decide how the guide handles the optional "Sacred Stones Plus" patch, which the player may apply instead of the unpatched game.
- Already known (don't repeat unless a source contradicts it): made by Mkol103, released around May 2022, described as quality-of-life and bug fixes, an "enhanced" rather than "alternate" way to play.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://www.romhacking.net/hacks/6494/ | romhacking.net page for the hack |

If page A links a readme, a FEUniverse thread or a GitHub page for the hack, open those too and label them B, C, ….

## Questions
1. Hack name, author, latest version number and its release or last-modified date.
2. Required base ROM: region, revision, and any checksum (CRC32, MD5, SHA-1) or header given. Patch format (IPS, UPS, BPS).
3. The complete list of changes the page or readme gives, one per line, each tagged as quality of life, bug fix, balance, difficulty, content (units, chapters, items) or other.
4. Anything that changes gameplay numbers: unit stats or growths, enemy stats, weapon stats, shop or item availability, chapter maps or objectives, recruitment, support conversations, or the post-game (Tower of Valni, Lagdou Ruins, Creature Campaign).
5. Whether it keeps or changes the game's difficulty modes, and whether saves from the unpatched game work with it.
6. Known bugs, compatibility notes for emulators, and whether it works with RetroAchievements.
7. User reviews or ratings shown on the page: count, average, and the main praise and complaints.

## Response format
```markdown
---
request: R01
assistant: <your name and model, if known>
date: <YYYY-MM-DD>
sources:
  - id: A
    url: <url>
    title: <page title as shown>
    access: full | partial | blocked
    notes: <e.g. "pages 1–3 of 5 read">
---

## Q1 <short title>
- F1.1 | <fact> | A § <section> | "<verbatim evidence, ≤20 words>" | high
- F1.2 | <fact> | A § <section> | "<evidence>" | med
- NOT FOUND | <what was asked but not stated>

## Q2 <short title>
- F2.1 | …

## Conflicts
- <F-id> vs <F-id>: <what differs>

## Gaps
- <anything you couldn't read or answer, and why>
```
