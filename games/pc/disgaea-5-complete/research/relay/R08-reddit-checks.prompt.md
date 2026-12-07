# Research request R08: Disgaea 5 Complete (PC, Steam) — Reddit checks: Statisticians, bill cost, Lv 99 EXP effect, 100% records

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R08-reddit-checks.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), latest build. PS4/Switch posts are fine; note the platform when the post says it.
- Purpose: three facts the guide still needs, which other sites didn't answer.
- Already known (don't repeat unless a source contradicts it): Statisticians cap at 900; a maxed Hunter Squad multiplies subdued Innocents ×8; the Innocent Farm (Innocent Aid Squad, Ep 9) breeds them. The bill "All Out Attack!" (dispatch limit 20 for the next battle): one source says 50,000 Mana, another 1,000,000 Mana. The "level 99 enemies give EXP like level ~320" effect: Gamer Guides and ludo.guide call it a "glitch"; older Disgaea threads call it a trick of the EXP formula.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://www.reddit.com/r/Disgaea/ | r/Disgaea: search inside it for each question. Add every thread you use to the header as its own source (A1, A2, …). |
| B | https://steamcommunity.com/app/803600/discussions/ | Steam discussions for Disgaea 5 Complete: same. Add each thread as B1, B2, … |

## Questions
You may search inside these two sites (not elsewhere). Keep each poster's claim as a separate fact with the poster's setup.
1. **Statisticians to 900**: how long players report it takes, the fastest method (where to subdue, item rank, Hunter Squad level, Innocent Farm), and any numbers (stack sizes found, time per run).
2. **"All Out Attack!" bill**: its Mana cost, initial approval, when it unlocks, and whether the cost differs between versions. Quote the number exactly as the post gives it.
3. **The level 99 EXP effect**: do posters call it a bug, glitch or exploit, or say it's the intended EXP formula (the curve changing at level 100)? Has it been patched or changed in Complete/PC? Report every opinion with who said it; say if any post cites NIS or a patch note.
4. **100% records**: is 100% of the item list, the watched-skill list and the Netherworld index possible? What's hardest to fill, and how (e.g. Carnage versions counting as separate entries, items only from one boss or bill, Rank 40 Netherworlds)? Report reported completion times.

## Response format
```markdown
---
request: R08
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
