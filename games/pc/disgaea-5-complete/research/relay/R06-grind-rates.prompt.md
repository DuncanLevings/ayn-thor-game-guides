# Research request R06: Disgaea 5 Complete (PC, Steam) — Grind rates and time per goal

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R06-grind-rates.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), latest build with all DLC included. Sources for the Switch/PS4 versions are fine; say so if a fact is marked as differing on PC.
- Purpose: the route's time estimates must come from sourced rates (levels, floors, Mana, HL per run or per hour), not guesses.
- Already known (don't repeat unless a source contradicts it): Methods: Martial Training 1 at 1-star (Lv 99 enemies), MT4 Bears, MT5 Lucky Boards with 900 Statisticians, Sandcano challenge for extracts, Carnage MT4 captures, Item World with a Land Decimator Sage, reincarnation. Missing: how long each takes.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://gamefaqs.gamespot.com/boards/835980-disgaea-5-alliance-of-vengeance | GameFAQs Disgaea 5 board (PS4) — search the board for threads about levelling, reincarnation, Item World and Carnage speed |
| B | https://gamefaqs.gamespot.com/boards/204217-disgaea-5-complete | GameFAQs Disgaea 5 Complete board (Switch/PC) — same |
| C | https://www.reddit.com/r/Disgaea/ | r/Disgaea — search for Disgaea 5 levelling/Item World/reincarnation speed posts |
| D | https://steamcommunity.com/app/803600/discussions/ | Steam discussions for Disgaea 5 Complete |

## Questions
You may search inside these four sites (not elsewhere). Report every thread you use as its own source (add it to the header with its URL), and keep each poster's claim as a separate fact with the poster's setup.
1. Levels gained per run and runs per hour at Martial Training 1 (1-star), MT4 (Bears) and MT5 (Lucky Boards): with what Statisticians/Cheat Shop EXP setting.
2. Total time reported to get a first character from story-end level (~100–150) to 9999, and to repeat it after reincarnation.
3. Item World: floors cleared per hour with a Land Decimator Sage or similar, and time to take one item to level 500 / to max Kill and Training Bonus.
4. Time reported to reach ~10M base stats per character (extracts, Chara World), and how many runs/prisoners.
5. Time reported to master all classes (Class Master), to reach weapon mastery 100, and to finish Chara World Super Overlord.
6. Time reported for the whole post-game (story end → Evil God of Tyranny → Carnage Baal) and for the full platinum/100%.
7. Mana and HL per run/hour from the best reported farms.

## Response format
```markdown
---
request: R06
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
