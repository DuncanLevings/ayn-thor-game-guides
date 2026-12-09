# Research request R02: Fire Emblem: The Sacred Stones (GBA) and its ROM hacks — RetroAchievements sets

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R02-retroachievements.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Fire Emblem: The Sacred Stones, Game Boy Advance, US release, plus three ROM hacks of it
- Purpose: the guides aim for 100%, and RetroAchievements sets define part of that checklist for each version.
- Already known (don't repeat unless a source contradicts it): the vanilla set reportedly has 114 achievements, including a Creature Campaign subset.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://retroachievements.org/hub/25574 | RetroAchievements hub listing Sacred Stones hacks |
| B | https://retroachievements.org/game/36943 | A Sacred Stones-related game page on RetroAchievements |

From hub A, also open the game page of the unmodified Fire Emblem: The Sacred Stones if it is linked, and label it C. If the hub doesn't link it, open https://retroachievements.org/achievement/63616 (an achievement of the unmodified game, label it D) and follow its link to the game page; label that page C.

## Questions
1. From hub A: is there an entry for any of these hacks? "Sacred Stones Reforged", "The Princess's Lament", "The Sacred Trilogy Reskin and Rebalance" (or "Sacred Trilogy"), "Sacred Stones Plus". For each one found: exact title as listed, game page URL, achievement count, points, and player count.
2. For the unmodified game (page C, or B if that is it): total achievements and points, the names of any subsets (for example Creature Campaign or a hard-mode subset) with their achievement counts, and the supported ROM hash or region.
3. For each hack set found in Q1: the supported patch version or ROM hash, and whether any achievements require a specific difficulty mode.
4. What is page B: its title, and whether it is the unmodified game, a subset or a hack.
5. From page C: the **complete achievement list** of the unmodified game, every achievement in page order, one line each: exact title | description as shown | points | type label if shown (e.g. progression, win condition, missable). Include subset achievements (e.g. Creature Campaign) if they're on the page or on a linked subset page; say which subset each belongs to. Count them at the end. Titles, descriptions and points are short factual data, so list them in full; skip unlock percentages and comments.
6. From page C or its linked hashes page: does the set list a supported hash for a patched ROM (for example "Sacred Stones Plus"), or only the unmodified US ROM? Quote the hash labels shown.

## Response format
```markdown
---
request: R02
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
