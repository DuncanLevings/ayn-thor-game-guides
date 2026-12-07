# Research request R16: Disgaea 5 Complete (PC, Steam) — Item World routes and invaders, Episodes 14–15

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R16-episodes-13-15-item-world.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), all DLC included.
- Purpose: confirm details for the guide's Item World block, Martial Training Second Trial, and Episodes 14–15.
- Already known (don't repeat unless a source contradicts it): Item World route names (Normal, Item Enhance, Innocent Enhance, Treasure Chest, Mystery Room, Invader, Bonus Character), set at Innocent Town on floors that are multiples of 10; invaders can appear from floor 11 on the Invader Route and usually after floor 30 otherwise; invaders have normal (unreduced) stats; Hot Springs is a random Mystery Room. Episode 14 and 15 rosters, levels and One Time Bonuses. Ending 4 needs 50+ ally kills and losing 15-5.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72523 | GameFAQs Draken70 walkthrough (split into pages): Item World section, Early Leveling / Martial Training, Episodes 14–15, Endings |
| B | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72496 | GameFAQs RenamonFOX walkthrough: Item World, Chapters 14–15, endings |
| C | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/78308 | GameFAQs Item Maximization guide |
| D | https://www.reddit.com/r/Disgaea/wiki/index/d5/gameplay/itemworld | r/Disgaea wiki, D5 Item World page |
| E | https://www.gameskinny.com/tips/disgaea-5-endings-guide-every-conclusion-from-humilating-loss-to-true/ | GameSkinny endings guide |

## Questions
1. Item World routes: what each route does (numbers if given, e.g. Item Enhance "one level per N floors"), how long a route lasts once set (until the next Innocent Town? the whole run?), and whether setting one costs anything.
2. Item World **Give Up** (battle menu inside the Item World): what the item keeps (levels, Innocents, Kill/Training Bonus) compared with a Mr. Gency Exit, an Innocent Town exit and a party wipe.
3. Item World invaders: what an invasion looks like (message, portal, where they appear), what must be defeated to "repel" it, the Training Bonus gained, and what raises the invasion rate (Invader Route, Cheat Shop room "Lure Invaders", the Item Adventure Squad and how it unlocks).
4. Hot Springs Mystery Room ("Prinny Hot Springs"): what you interact with, and every possible effect (e.g. HP/SP full, HP/SP −50%).
5. Martial Training **Second Trial**, first visit: enemy species, counts and levels at 0 stars, and what the map looks like.
6. Episode 14 base chests (three locations) and Episode 15 base chests (three locations); whether 14-5 forces a fixed party or deploys Seraphina automatically.
7. Stage 15-5 Bridge to Depths: Bloodis's HP and Overload at this fight; any layout notes (where you start, how the bridge narrows).
8. Ending at 15-5 (lose with 50+ ally kills): the ending's name, and whether the ally-kill count or anything else is lost afterwards.

## Response format
```markdown
---
request: R16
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
