# Research request R03: Sacred Stones US Hard — earliest Cormag talk

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R03-cormag-earliest-turn.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Fire Emblem: The Sacred Stones, Game Boy Advance, US release, Hard.
- Purpose: settle whether Eirika can talk to Cormag on his Chapter 13 arrival turn 5, or must wait until 6.
- Already known: only Eirika recruits him here (confirmed game event); Tana cannot. He arrives in the south-west before turn-5 player phase. The RA guide's Tana advice is wrong. Warp arrives in Chapter 15, and Rescue staff in Chapter 17, so neither is available in Chapter 13. Ordinary Rescue/Drop and Dance are allowed; glitches, enemy control and emulator states are excluded.
- The main route no longer depends on this answer: a turn-9 Body Ring conflicts with a five-turn clear anyway, so the approved copied-save exception separates full loot/recruits from the timed goal. This request is optional corroboration, not a blocker.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://www.reddit.com/r/fireemblem/comments/befmyl | Cormag LTC question; agent's reader could not open |
| B | https://www.reddit.com/r/fireemblem/comments/em7hag | FE8 promotion distribution discussion; agent's reader could not open |
| C | https://www.reddit.com/r/fireemblem/comments/de7udo | Cormag unit discussion; agent's reader could not open |
| D | https://fe8.triangleattack.com/chapters/hamill_canyon | Map and Cormag arrival diagram; readable, visually inspected |

## Questions
1. Do the comments explicitly say that the earliest Eirika talk is turn 5 or turn 6? Quote the relevant claims separately, with comment links if available. Do not treat a questioner's guess as a settled answer.
2. Does any source give an executable turn-5 method (exact Eirika landing/standing tile, carrier/drop/Dance sequence)? If not, say NOT FOUND. Do not invent a method by extrapolating from the diagram.
3. Does a source explicitly identify all tiles adjacent to his arrival tile as impassable Peaks for Eirika? Distinguish ordinary Mountain (passable at cost 4) from Peak. The diagram alone is insufficient if the terrain type cannot be read reliably.

## Response format
```markdown
---
request: R03
assistant: <your name and model, if known>
date: <YYYY-MM-DD>
sources:
  - id: A
    url: <url>
    title: <page title as shown>
    access: full | partial | blocked
    notes: <sections/comments read>
---

## Q1 Earliest talk
- F1.1 | <fact> | A § <section/comment> | "<verbatim evidence, ≤20 words>" | high
- NOT FOUND | <what was asked but not stated>

## Q2 Turn-5 method
- F2.1 | <fact> | B § <section/comment> | "<verbatim evidence, ≤20 words>" | med

## Q3 Adjacent terrain
- F3.1 | <fact> | D § <section> | "<verbatim evidence, ≤20 words>" | low

## Conflicts
- <F-id> vs <F-id>: <what differs>

## Gaps
- <anything you couldn't read or answer, and why>
```
