# Research request R01: Fire Emblem (GBA, US, "The Blazing Blade") and its ROM hacks — RetroAchievements sets and romhacking.net listings

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R01-ra-and-rhdn-hacks.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Fire Emblem (Game Boy Advance, 2003, US release; known as The Blazing Blade / Rekka no Ken), plus ROM hacks of it
- Purpose: choosing which hacks get their own guide, and finding the achievement list that defines part of the 100% checklist.
- Already known (don't repeat unless a source contradicts it): candidate hacks are "Fire Emblem 7 Legacy" (TheSmithPlays), "Blaze and Thunder" (Anarch16sync), "The Lightning Hack" (CrimsonFox), "FE6 + FE7 + FE8 Plus" (Mkol), "Fire Emblem '03" (Crow).

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://retroachievements.org/game/36979 | A RetroAchievements game page found while searching for FE7 Legacy |
| B | https://retroachievements.org/gameSearch?title=Fire%20Emblem | RetroAchievements game search (if this URL doesn't work, use the site's own search box for "Fire Emblem") |
| C | https://www.romhacking.net/?page=hacks&genre=&platform=17&game=&category=&perpage=200&title=fire+emblem | Romhacking.net GBA hacks filtered by "fire emblem" (if the filter differs, browse Hacks → GBA and search "Fire Emblem") |
| D | https://romhackplaza.org/?p=1827 | RomHack Plaza listing "Fire Emblem: The Blazing Blade +" |

## Questions
1. Page A: exact title, whether it is the unmodified game, a subset or a hack, achievement count, points, player count, and which hack or ROM it is for.
2. From B: the game page URL for the unmodified GBA "Fire Emblem" (FE7). On that page: total achievements and points, subset names with their counts, and the supported ROM hashes or regions (from its hashes page if linked).
3. From B or the FE7 game page: any RetroAchievements sets for FE7 ROM hacks (look for a hub of FE7 hacks, or titles starting "~Hack~ Fire Emblem"). For each: exact title, URL, achievement count, players, and the supported patch version.
4. From C: every hack that patches FE7 / "Fire Emblem (U)" (not FE6 or FE8): title, author, version, release or last-modified date, category (improvement, translation, complete, etc.), download count if shown, and one-line description.
5. From C: for "Fire Emblem 7 Legacy", "Blaze and Thunder", "The Lightning Hack" and "Fire Emblem 6 + 7 + 8 Plus" (or similar titles), any user reviews: count and a one-line gist of each.
6. Page D: author, version, date, and the listed changes (what "Blazing Blade +" adds or changes), and the base ROM it needs.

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
