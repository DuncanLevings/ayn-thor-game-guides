# Research request R17: Disgaea 5 Complete (PC, Steam) — counter achievements before the finale

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R17-counter-achievements.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), all DLC included.
- Purpose: the guide's "Before the finale" phase, which finishes the counter achievements before the Final Episode.
- Already known (don't repeat unless a source contradicts it): Would You Like the Combo? needs a single 20-hit combo, and Gamer Guides suggests 8 Lv 1 Archers with weak bows plus a strong finisher. Take a Chill Pill = Revenge Mode 100 times. Bonus Master = 50 One Time Bonuses, which need the Bonus Gauge at its top level (9) and stay until claimed. Netherworld Night Live = 20 skits from "!" characters at the base after battles.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72523 | GameFAQs Draken70 walkthrough (split into pages): Trophies section, Bonus Gauge / One Time Bonus notes |
| B | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72496 | GameFAQs RenamonFOX walkthrough: trophy notes, battle basics |
| C | https://www.playstationtrophies.org/game/disgaea-5-alliance-of-vengeance/guide/ | PlayStationTrophies Disgaea 5 trophy guide |

## Questions
1. Would You Like the Combo?: what counts as one hit in the 20 (each queued attack? Team Attack participants? each hit of a multi-hit skill?), and any reliable method.
2. Take a Chill Pill: where the game shows how many times Revenge Mode has been entered (for example a Data Shop record), and any fast method.
3. Bonus Master / One Time Bonuses: how the player can see which story maps still hold an unclaimed One Time Bonus (does the Bonus List show it at level 9 until claimed?), how many story maps have one in total, and whether replays through the Dimension Guide give an unclaimed one.
4. We Have a Winner!: what "completely fill the Bonus Gauge" means (top level 9, or something beyond it).
5. Netherworld Night Live: where else skits can be watched (for example a skit viewer in a base menu), and how many exist.

## Response format
```markdown
---
request: R17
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
