# Research request R14: Disgaea 5 Complete (PC, Steam) — Episode 8 maps

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R14-episode-8.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), all DLC included.
- Purpose: the guide's Episode 8 phase (Dark Testament), especially stage 8-4's two Legendary chests.
- Already known (don't repeat unless a source contradicts it): rosters and levels of 8-1 to 8-5; 8-4 is a set of ships joined by Warp panels at each ship's front, one unit per turn per ship, a purple Warp leads to an area with two green chests that hold Legendary items on the first visit only (Common on later visits); Bloodis (Lv 50) is alone on 8-5 with Fighting Aura, Pressure and Destruction Shot; the Bear quest "Are We Friends?" needs 3 Muscles.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72523 | GameFAQs Draken70 walkthrough: Episode 8 pages (8-1 to 8-5, base chests, Strategy Assembly), Geo Effects / panels section |
| B | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72496 | GameFAQs RenamonFOX walkthrough: Chapter 8 |
| C | https://disgaea.fandom.com/wiki/Main_Deck_-_4th_Area | Disgaea Wiki map page for 8-4 (try the List of Disgaea 5 Maps if the title differs) |

## Questions
1. Stage 8-4 Main Deck – 4th Area: which ship (by position: start ship, first enemy ship, etc.) holds the **purple** Warp panel, and how does a unit get onto it? When does a Warp panel move a unit: as soon as it stops there, or at the end of the turn? Can a unit in the chest area get back? What are the two chests' item names on the first visit?
2. How does a unit open a treasure chest standing on a battle map in Disgaea 5: attack it, a command when adjacent, or lift it? Quote the sentence.
3. Stage 8-1 Escort Fleet Messier: its Netherworld Effect, exactly as the source words it. Stage 8-2 Zodiac Airframe: each Geo symbol's colour and effect (one guide's table and text disagree).
4. Stage 8-5: Bloodis's HP, his Unique Evility and Overload as described for this fight, and any advice.
5. Episode 8: every new Quest Shop quest (name, requirement, reward), and anything missable in this episode.

## Response format
```markdown
---
request: R14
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
