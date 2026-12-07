# Research request R12: Disgaea 5 Complete (PC, Steam) — Episode 5, Curry Shop, Fairy Dust

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R12-episode-5.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), all DLC included.
- Purpose: the guide's Episode 5 phase (Icic-Hell, maps 5-1 to 5-5, plus the Mushroom King quest map 4-6) and its Curry Shop topic.
- Already known (don't repeat unless a source contradicts it): the Curry Shop opens in Episode 5 and needs a unit in the Curry Connoisseurs squad; the curry of the day costs 1,000 HL; homemade curry ages one step per battle, up to 100; the achievement "Aren't You Tired of It...?" is eating a homemade curry aged through 100 battles. Class quests: Small Friend (Fairy: hand in a Fairy Dust), Serious Warrior (Rabbit: defeat 3 Imps), Eri Eri Poko Poko (Shroom: break 3 mushroom objects). The item-collector quests are "Let's Collect Items", "Fun Collections" and "Road to Completion" (Item Collector Timmy).

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72496 | GameFAQs RenamonFOX walkthrough: Episode 5, the Curry Shop section (13.00), quests, items |
| B | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72523 | GameFAQs Draken70 walkthrough: Episode 5 pages, item lists (Consumables), Curry Shop |
| C | https://disgaea.fandom.com/wiki/Curry_Shop | Disgaea Wiki, Curry Shop (Disgaea 5) |
| D | https://disgaea.fandom.com/wiki/List_of_Disgaea_5_Items | Disgaea Wiki, Disgaea 5 item list (Fairy Dust row) |

## Questions
1. Fairy Dust: what it does, and where to get one by Episode 5 (shop and Product Rank and price, drop, steal, chest, quest).
2. Curry Shop: what the fixed menu curries do and cost early on; who gets the buff (whole team?) and for how many battles.
3. Homemade curry: how ingredients are chosen (slots, how many, what decides the effect), where the curry is kept while it ages, and whether buying or eating another curry, or making a new homemade one, resets or replaces the aging one.
4. Map 5-4 Class-A Frozen Soil: which Geo Symbol (colour and effect) sits on which panel colour. One guide says DEF +50% on yellow panels and ATK +50% on blue; another says the reverse.
5. Item collector quests: what item-list percentage each needs (5%, 15%, 25%?) and what each gives.
6. Episode 5: the full list of new Quest Shop quests, any new Dark Assembly bills, and anything missable.
7. Map 4-6 Mushroom King (quest "Mushroom Challenge!"): what the quest requires first, strategy for Erynder Z, and whether Erynder Z joins after the clear.

## Response format
```markdown
---
request: R12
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
