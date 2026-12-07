# Research request R02: Disgaea 5 Complete (PC, Steam) — Item maximisation, unique Innocents and item records

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R02-items-innocents.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), latest build with all DLC included. Sources for the Switch/PS4 versions are fine; say so if a fact is marked as differing on PC.
- Purpose: the 100% scope includes all 51 unique Innocents and the item/encyclopedia records, and the post-game route needs the guide's best-item method.
- Already known (don't repeat unless a source contradicts it): The Item World, Innocent Town and Innocent subduing/merging basics; the Steam achievement list (51 achievements).

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/78308 | GameFAQs "Item Maximization" guide (all pages) |
| B | https://www.neoseeker.com/disgaea-5/faqs/3080337-item-maximization.html | Neoseeker copy/version of an item maximisation guide |

## Questions
1. The full list of unique Innocents (the ones that appear only in fixed places): name, effect, and where/how to get each one (map, Item World condition, item type, shop, quest).
2. How many unique Innocents the guide counts in total, and whether any can be missed.
3. What the item record/encyclopedia (item list completion) requires, and which items are hardest to obtain, with where to get them.
4. The guide's step-by-step method for maximising an item: order of Item World levels, Innocent targets and caps, rarity/rank goals, Item World Mystery Room uses, anything done before vs after levelling.
5. The stat and Innocent caps it states (per Innocent type, per item, overall), and the item level cap.
6. Which items it names as the strongest final weapons/armour per type, and how to obtain each (drops, Item World rank, Carnage, Baal, shops, Rank-up).
7. Any Evilities, bills or Senate options it says are required or strongly recommended for maximising (e.g. extra Item World floors, rarity changes).
8. Rough time per maximised item, if the guide gives any.

## Response format
```markdown
---
request: R02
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
