# Research request R04: Sacred Stones US Hard — Taizel arena landmark

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R04-taizel-arena.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Fire Emblem: The Sacred Stones, GBA US release, Hard; Ephraim Chapter12 Landing at Taizel.
- Purpose: optional visual corroboration of the arena landmark, for a clearer navigation instruction.
- Already known: arena existence and one required win are settled by preserved Serenes Forest and achievement evidence. Ewan village5,5 and Marisa13,3 are confirmed from game events/unit data. This request does not block writing: the unique in-map Arena building can be identified by its terrain label. The agent's web reader cannot reopen this page; no alternate retrieval was attempted.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://fireemblemwiki.org/wiki/Landing_at_Taizel | Chapter reference, US Hard map |

## Questions
1. Does the map show the Arena building? State its position relative to Ewan's village or another labelled landmark, and its zero-based tile coordinates if unambiguous. For visual findings, identify the map caption and explicitly label the finding as read from the image; do not invent textual evidence.
2. Is any arena deadline, destruction event or special access condition stated? If absent, say NOT FOUND.

## Response format
```markdown
---
request: R04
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