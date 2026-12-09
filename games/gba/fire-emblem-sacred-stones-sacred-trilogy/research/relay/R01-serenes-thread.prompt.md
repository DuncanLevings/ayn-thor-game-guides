# Research request R01: Fire Emblem: The Sacred Stones (GBA) — The Sacred Trilogy Reskin and Rebalance

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R01-serenes-thread.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Fire Emblem: The Sacred Stones (GBA, US ROM) patched with "The Sacred Trilogy Reskin and Rebalance" by blood
- Purpose: pin down the hack's latest version and exactly how its campaign differs from the original, before the guide is planned.
- Already known (don't repeat unless a source contradicts it): classes and music from all three GBA Fire Emblem games, a third promotion option, a skill system (Full and Lite builds), an optional fixed-growth mode, six difficulty options.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://forums.serenesforest.net/topic/86929-fe8-100-completed-the-sacred-trilogy-reskin-and-rebalance/ | The hack's release thread on Serenes Forest (first post and the last page) |

## Questions
1. Latest version number and date, and the download's patch format and required base ROM.
2. Does the hack change the original campaign: chapters added or removed, maps changed, story changes, units added or joining at different times? List every change the first post gives. One source says one new chapter with a recruitable merchant; another says the campaign is unchanged apart from Hayden joining in Chapter 20. Report what this thread says.
3. Post-game changes: Tower of Valni, Lagdou Ruins, Creature Campaign, new recruitable units and how they unlock.
4. The six difficulty options: their names and what each changes.
5. The difference between the Full and Lite skill builds, and between the normal and fixed-growth versions.
6. Known bugs or softlocks reported in the thread, and whether the author says they were fixed.
7. Reception on the last page: whether players report finishing it, and main praise and complaints.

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
