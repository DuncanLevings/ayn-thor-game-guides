# Research request R01: Disgaea 5 Complete (PC, Steam) — DLC scenarios and guest characters

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R01-dlc-characters.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), latest build with all DLC included. Sources for the Switch/PS4 versions are fine; say so if a fact is marked as differing on PC.
- Purpose: a checkable route step for recruiting every DLC character and clearing every DLC scenario, at the right point in the story.
- Already known (don't repeat unless a source contradicts it): Complete includes all DLC. DLC characters arrive through the Special Content menu and/or bills in the Netherworld Senate. Pleinair is a separate recruit.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72610 | GameFAQs "DLC Character Guide" by MagicalJaye (all pages) |
| B | https://www.neoseeker.com/disgaea-5/faqs/1635988-dlc.html | Neoseeker Disgaea 5 DLC guide |

## Questions
1. List every DLC character, in the order the guide gives. For each: name, the series they come from, and how they join (free on obtaining, a scenario, a bill, a fight).
2. For every DLC scenario/episode: its name, what unlocks it (story point, menu, bill and its requirements), its maps, and the enemy levels on each map.
3. For every character recruited by beating them: the fight's enemy levels and anything the guide says makes the fight harder (Evilities, geo effects, map hazards).
4. Which DLC content requires finishing the main story, or a specific episode, first?
5. Anything the guide calls missable, time-limited or easy to overlook in the DLC content.
6. Pleinair: exactly how she is recruited (requirements, bill, Senate odds, cost).
7. Any DLC character or scenario the guide says differs between versions (PS4 vs Switch/PC Complete).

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
