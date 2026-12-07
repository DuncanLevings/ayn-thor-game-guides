# Research request R10: Disgaea 5 Complete (PC, Steam) — Item World rules

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R10-item-world-ep3.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), all DLC included. The guide's player uses an Xbox-style controller (A confirm, B jump/cancel, X, Y main menu).
- Purpose: the guide's first Item World phase (Episode 3, Gate Key).
- Already known (don't repeat unless a source contradicts it): Item Generals on floors 10, 20, 40, 50, 70, 80; Item Kings on 30, 60, 90; Item God on 100. Clearing a floor levels the item; the Skip Gate goes to the next floor. Mr. Gency Exit is an item "useful for escaping from the Item World". 3-5 Fiendish Dance Floor opens once the Gate Key is levelled (one guide says level 10).

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://www.reddit.com/r/Disgaea/wiki/index/d5/gameplay/itemworld | r/Disgaea wiki, Disgaea 5 Item World page |
| B | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72523 | GameFAQs walkthrough by Draken70: Episode 3 section and the item lists (later pages of the same FAQ) |
| C | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72496 | GameFAQs walkthrough by RenamonFOX: Episode 3, Item World and quest sections |

## Questions
1. Item World: how does a run end? After clearing a floor that is a multiple of 10, does the game offer to return to the base? Are the item levels gained so far kept when you leave that way?
2. Item World: what happens to the item levels gained in the current run if your whole team is defeated, or if you choose to give up / return mid-floor? Does re-entering start from floor 1 or from where you left?
3. Mr. Gency Exit: what it does exactly (levels kept?), and where to get one early (shop and Product Rank, or drops).
4. Gate Key: when the game gives it, and the exact level (or floor) needed before stage 3-5 Fiendish Dance Floor opens.
5. Hunter Squad (Hunter Team): its unlock condition.
6. Episode 3 base chests: the three locations.

## Response format
```markdown
---
request: R10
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
