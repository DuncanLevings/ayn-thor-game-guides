# Research request R04: Disgaea 5 Complete (PC, Steam) — PC walkthrough: unlock points, recruits and Complete-only content

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R04-walkthrough-unlocks.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), latest build with all DLC included. Sources for the Switch/PS4 versions are fine; say so if a fact is marked as differing on PC.
- Purpose: a second complete walkthrough to cross-check what each episode and map unlocks, who joins when, and what the PC/Complete edition adds over the PS4 original.
- Already known (don't repeat unless a source contradicts it): Map names, enemy levels and bosses for Episodes 1–16 (two sources agree); the post-game bill chain (Phantom Copies → Cursed Witch → Possessed by Heart → Carnage); the 6 endings and their conditions.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72523 | GameFAQs "Guide and Walkthrough" by Draken70 (read every page: ?page=1, 2, 3, 4 … until the last) |

## Questions
1. For each episode (1–15 and Final): every shop, squad, bill, quest, class quest and Netherworld feature the guide says becomes available, and at which map or point.
2. For each episode: who joins the party and exactly when (before/after which map, or by which quest/bill).
3. For each story map: the one-time first-clear reward, if the guide lists it.
4. Every Generic Overlord recruit map (Overlord of Revenge, Mushroom King, Dragon Overlord, Prideful King, and any others): which character joins from each, and the quest that opens it.
5. Anything the guide calls missable, time-limited, or easy to lose, with the deadline.
6. Anything the guide says is new or different in Disgaea 5 Complete compared with the PS4 original (content, balance, DLC handling, quests).
7. How the DLC scenarios are opened in Complete (which NPC/menu, from which episode), and the order the guide recommends doing them.
8. The guide's post-game section: the order it recommends, and any step or map not covered by "Already known" above.
9. Any levelling, Mana or HL farming method the guide recommends, with its setup and any rate or time it states.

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
