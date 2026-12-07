# Research request R11: Disgaea 5 Complete (PC, Steam) — Reincarnation and class ranks

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R11-reincarnation-class-ranks.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), all DLC included.
- Purpose: the guide's first reincarnation step and the step that unlocks Thief, Archer, Gunner, Armor Knight and Magic Knight.
- Already known (don't repeat unless a source contradicts it): reincarnation is a Strategy (Dark) Assembly bill, base cost 100 Mana; the unit returns to level 1 and keeps learned skills; every 5 reincarnations add aptitude, up to +25%; reincarnation resets the Chara World entry cost. Class unlock quests: Stealing Specialist (Thief: Brawler Rank 2), Hunter Intern (Archer: Fighter Rank 2 + Healer Rank 2), Seeking Partner (Gunner: Fighter Rank 2 + Mage Rank 2), Impregnable Guard (Armor Knight: Fighter Rank 3 + Brawler Rank 3), Magical Warrior (Magic Knight: Fighter Rank 3 + Mage Rank 3).

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://disgaea.fandom.com/wiki/Reincarnation | Disgaea Wiki, Reincarnation (Disgaea 5 section) |
| B | https://disgaea.fandom.com/wiki/Class_Mastery | Disgaea Wiki, Class Mastery / class ranks (Disgaea 5 section); if this page doesn't exist, the D5 class or "Rank" page the wiki links instead |
| C | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72496 | GameFAQs RenamonFOX walkthrough: Reincarnation, Dark Assembly and class sections |
| D | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs/72523 | GameFAQs Draken70 walkthrough: Reincarnation and class/Recruiter sections (later pages of the FAQ) |

## Questions
1. What makes Rank 2, Rank 3 and higher of a generic class available to create (class mastery level of a unit of that class, character level, or something else)? Give the numbers.
2. Reincarnation cost: how is the Mana cost calculated (does it depend on level, rank or number of reincarnations)?
3. Reincarnation: what exactly does the unit keep and lose (skills, Evilities, weapon mastery, class mastery, equipment, aptitudes)?
4. Reincarnation bonus points: how many points per level, what they buy, and any limit.
5. Can you change the unit's class or rank (or character type) while reincarnating? Any minimum level?
6. Any advice on when to reincarnate for the first time during the story.

## Response format
```markdown
---
request: R11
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
