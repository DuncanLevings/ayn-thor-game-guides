# Research request R13: Disgaea 5 Complete (PC, Steam) — Episode 6 items and quests

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R13-episode-6.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), all DLC included.
- Purpose: the guide's Episode 6 phase (Dragon Fang) and its class-unlock step.
- Already known (don't repeat unless a source contradicts it): Living Conditions (Sea Angel) needs one percentage healing item; Chimera Problems (Chimera) needs INT monster weapons (Draken70's quest table says 3, Gamer Guides says 4). Episode 6 base chests, map rosters 6-1 to 6-4 and Bloodis are known.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72523 | GameFAQs Draken70 walkthrough: item lists (Consumables; Monster Weapons INT), Quest Shop green quests, Episode 6 pages, Chara World |
| B | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72496 | GameFAQs RenamonFOX walkthrough: Chapter 6, quests, Chara World |
| C | https://disgaea.fandom.com/wiki/List_of_Disgaea_5_Consumables | Disgaea Wiki, D5 consumables (percentage healing items) |

## Questions
1. Which consumables heal a percentage of HP, and which of them the Item Shop sells by Episode 6 (Product Rank, price)? Which one is cheapest?
2. Which INT monster weapons the Weapon Shop sells by Episode 6 (names, Product Rank, price)? How many does "Chimera Problems" need: 3 or 4?
3. Episode 6 quests: the full list of new Quest Shop quests, including what "Combo Play, Oink!" asks for and gives.
4. Does reaching the Goal on Demon difficulty in Chara World complete "Demon Lord Task"? Any advice for a first Chara World run.
5. Netherworld Effects on the Episode 6 maps, Bloodis's HP, and anything missable in Episode 6.

## Response format
```markdown
---
request: R13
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
