# Research request R05: Disgaea 5 Complete (PC, Steam) — Quest list and recruit conditions

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R05-quests-recruits.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), latest build with all DLC included. Sources for the Switch/PS4 versions are fine; say so if a fact is marked as differing on PC.
- Purpose: the 100% route needs every one-time quest (including character, class and high-level boss quests) and every recruitable character's condition.
- Already known (don't repeat unless a source contradicts it): One-time quest chains for stats, weapon mastery, records, the Carnage key and challenge stages (from the Disgaea Wiki); class unlock quests (from Gamer Guides).

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72590 | GameFAQs "Guide and Walkthrough" by MasterVG782 (all pages) |
| B | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs | GameFAQs FAQ index for the PC version: use it only to find and then read a dedicated quest list or character/recruitment FAQ if one exists (report its URL) |

## Questions
1. Every quest that adds high-level boss enemies to an existing story map (examples seen elsewhere: "Magic Distortion" 1-1, "Base Security Class" 1-2, "Queen of Tennis" 3-5, "God of Muscles" 4-1, "Reinforcements" 6-1, "Show Your Strength" 6-3). For each: when it appears, the map, the boss levels, the reward, and whether it is one-time.
2. Every quest that recruits a character (story, Generic Overlord, post-game, DLC, Pleinair): name, when it appears, the condition, who joins.
3. Every quest that unlocks a squad, a shop feature or a Netherworld feature.
4. Any quest the source says disappears, is missable, or is only available during a certain episode.
5. Whether the source gives a total number of quests, and how the Quest Shop's rotating (repeatable) quests work.
6. Every recruitable unique character in the game and how each is recruited (one line each).

## Response format
```markdown
---
request: R05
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
