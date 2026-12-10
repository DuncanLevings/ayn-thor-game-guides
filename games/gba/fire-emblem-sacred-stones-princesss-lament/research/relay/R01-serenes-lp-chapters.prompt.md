# Research request R01: Fire Emblem: The Sacred Stones — The Princess's Lament (ROM hack, v1.15+) — chapter facts from the Serenes Forest LP

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R01-serenes-lp-chapters.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Fire Emblem: The Sacred Stones (GBA, US) with the ROM hack *The Princess's Lament* by SaintRubenio, latest version 1.17 (July 2023). The LP started around March 2023 (version 1.15 or 1.16).
- Purpose: a second, independent walkthrough to cross-check the chapter list, recruits, loot and gaiden (side chapter) unlocks the guide reads from the game files.
- Already known (don't repeat unless a source contradicts it): the hack has no route split; it adds four chapters (two optional sidequests, 6x "Night Break" and 21x "The Price of Betrayal", and two mandatory late maps, "The Ghosts of Grado" and "A Knight's Pride"); Chapter 8 is titled "Sacrifice"; the Tower of Valni and Lagdou Ruins are removed.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://forums.serenesforest.net/index.php?/topic/98016-rubens-ridiculous-romhack-rebalance-rant-fe-the-princesss-lament-lp/ | "Ruben's Ridiculous Romhack Rebalance Rant" screenshot LP of The Princess's Lament by Shaky Jones (read every page of the thread) |

## Questions
1. Which hack version does the LP say it uses, which difficulty (Normal or Hard), and how far does it get (last chapter covered; does it reach the ending)?
2. List every chapter the LP plays, in play order, with the in-game chapter number and title exactly as shown.
3. For each chapter: the map objective (seize, rout, defend, survive N turns, escape, defeat boss) and the boss's name and class.
4. For each chapter: every unit that joins the player and exactly how (talk with whom, auto at start, at turn N, by paying gold, by surviving).
5. For each chapter: items from chests, villages and houses, and items the LP stole or got as drops (item and where on the map, described by landmark).
6. For each chapter: reinforcements the LP mentions (turn, where they arrive, what they are).
7. How the LP unlocks (or misses) Chapter 6x and Chapter 21x, and what each requires; any either/or choice (e.g. Salvador or Klimt in Chapter 11, Lorell or Avery in Chapter 21x) and what the LP picks.
8. Anything the LP says about a secret or easter-egg character, the summoned dog in Chapter 13, or "Drau".
9. Any bug, freeze, softlock or glitch the LP reports, with the chapter.
10. Anything the LP says about the arena, the world map, skirmishes, shops, secret shops or a post-game after the ending.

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
