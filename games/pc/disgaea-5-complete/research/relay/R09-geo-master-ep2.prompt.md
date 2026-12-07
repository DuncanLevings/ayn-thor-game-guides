# Research request R09: Disgaea 5 Complete (PC, Steam) — Geo Master puzzle and Episode 2 base

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R09-geo-master-ep2.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), all DLC included.
- Purpose: a step-by-step instruction for the "Geo Master" achievement on stage 2-3 Death Promenade, and the Episode 2 base chest locations.
- Already known (don't repeat unless a source contradicts it): the condition is "Nullify all Geo Panels with a Geo Chain of 5 or more"; 2-3 is a single path up with a Geo Symbol on each landing (four Movement +1 symbols in red, green, yellow and purple, a blue Ally Boost +50% and a Null EXP +50% at the top); one guide says to throw the symbols onto panels while climbing, place the Null at the top, then destroy the first symbol from a fresh unit.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://steamcommunity.com/sharedfiles/filedetails/?id=1983449973 | Steam guide "Disgaea 5 Tips and Achievements Guide" |
| B | https://psnprofiles.com/guide/disgaea-5-complete-trophy-guide | PSNProfiles trophy guide (or the Disgaea 5 Alliance of Vengeance one, if this URL is gone) |
| C | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72523 | GameFAQs PC walkthrough by Draken70, Episode 2 section |
| D | A YouTube video of the Disgaea 5 "Geo Master" trophy or achievement on Death Promenade (search YouTube; give its URL and use its description and transcript) | Video solution |

## Questions
1. Geo Master: list every Geo Symbol on 2-3 with its colour and starting position (which landing, from the bottom).
2. Geo Master: the colour of the Geo Panels on the map, and where they are (which landings or stairs).
3. Geo Master: the exact placement: onto which panel (colour and position) each symbol must be thrown or carried. Can two symbols be stacked on one panel?
4. Geo Master: which symbol to destroy to start the chain, from where, and with what. Does it matter whether the enemies are still alive? Does the unit that breaks it survive?
5. Geo Master: any common mistakes or reasons the chain fails to give the achievement.
6. Episode 2 base: where are the three base chests? Describe each location by nearby NPCs or rooms.

## Response format
```markdown
---
request: R09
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
- NOT FOUND | <what was asked but not stated>

## Q2 <short title>
- F2.1 | …

## Conflicts
- <F-id> vs <F-id>: <what differs>

## Gaps
- <anything you couldn't read or answer, and why>
```
