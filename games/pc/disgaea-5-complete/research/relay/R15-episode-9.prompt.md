# Research request R15: Disgaea 5 Complete (PC, Steam) — Episode 9

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R15-episode-9.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), all DLC included.
- Purpose: the guide's Episode 9 phase (Scorching Flame): the Succubus quest item, the first Combo (Alliance) skill, and the maps.
- Already known (don't repeat unless a source contradicts it): rosters and levels of 9-1 to 9-5; the Innocent Aid and Skill Training squads open; Seductive Demon needs 5 Strange Feelers (an ATK monster weapon); every enemy has Fire Body; 9-3's Effect lowers your fire resistance by 50; on 9-5 a Lilim and a Red Blob Magichange onto a Gunner; One Time Bonus items.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72523 | GameFAQs Draken70 walkthrough: Episode 9 pages (base chests, 9-1 to 9-5), Monster Weapons ATK item list (Product Rank, price), Combo Skills section |
| B | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72496 | GameFAQs RenamonFOX walkthrough: Chapter 9, Combo Skills, trophy notes |
| C | https://disgaea.fandom.com/wiki/List_of_Disgaea_5_Weapons | Disgaea Wiki, D5 weapons (monster weapons ATK: Strange Feelers) |

## Questions
1. Strange Feelers: item rank, the Weapon Shop **Product Rank** that first sells it, and its price. If shops never sell it, where it comes from.
2. Combo Skills ("Killia and friends can now use Combo Skills", Episode 9): how to use one (who must stand where, which menu, the "C" marker), and which pairs of story characters have one at the start of Episode 9. Does the achievement "This Calls For Teamwork" need a Combo Skill or a normal Team Attack?
3. Episode 9 base chests: the three locations.
4. Stage 9-2 Dissolving Wasteland: where to stand to throw a unit to the two Geo Symbols (the guide shows it only in a picture), and the symbols' colours and effects.
5. Stage 9-5 Scorching Heart: who the Gunner is (enemy or ally, name, level, HP), what the Magichange does, and any advice. Netherworld Effects on 9-1, 9-2, 9-4 and 9-5.

## Response format
```markdown
---
request: R15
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
