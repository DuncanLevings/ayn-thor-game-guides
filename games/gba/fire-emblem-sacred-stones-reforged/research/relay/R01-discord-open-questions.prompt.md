# Research request R01: Fire Emblem: The Sacred Stones Reforged v1.0.4 (GBA ROM hack) — Discord open questions

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R01-discord-open-questions.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Fire Emblem: The Sacred Stones Reforged, a FEBuilderGBA ROM hack of Fire Emblem: The Sacred Stones (US), patch v1.0.4. Played on Lunatic difficulty, Iron Mode off.
- Purpose: a 100% walkthrough for Lunatic. These are the questions the ROM data and the public forum thread couldn't answer.
- Already known (don't repeat unless a source contradicts it):
  - Weapons don't break; only staves have uses.
  - Lunatic: arena usable 5 times per chapter; boss skill drops only on Lunatic; reduced EXP; Entombed Renewal removed.
  - Tower of Valni on Lunatic opens before Darkling Woods (from the game's code).
  - Supports: at most 3 partners per unit, only one at A (from the game's code).
  - Known 1.0.4 bugs: Lagdou final boss weapon info crash; Colm's Shadowstep not working after promoting to Assassin; Chapter 14 mini-boss may not reappear after Restart Chapter; Lyon/Summoners can pass level 20 by summoning.
  - Community sheets already in hand: "A Guide to looting Magvel" (Morgana, 1.0.2) and "Sacred Stones Reforged Skilldex + Unit Stats".

## Sources
| ID | URL | What it is |
|---|---|---|
| A | The Sacred Stones Reforged Discord server (the owner is a member; use their logged-in access) | Search announcements, patch notes, FAQ, guides/resources, bug reports and general chat, newest first |

## Questions
1. Release status: is a version newer than 1.0.4 (or a "final" release) out or announced? Date, and what it changes (especially post-game, Tower of Valni, Lagdou Ruins).
2. Skills per unit and class: is there an official or author-approved list of personal skills (every playable unit) and class skills (every class, including promotions) for 1.0.4? Name and where it is posted; list any differences from the "Skilldex + Unit Stats" sheet.
3. Lunatic boss skill drops: the full list of marked enemies, by chapter: enemy name, skill granted, route (Eirika/Ephraim/both).
4. Lunatic vs Hard: what exactly differs besides enemy levels (extra or different enemies, reinforcements, enemy weapons, enemy skills, stat boosts, AI, gold, EXP formula)?
5. Tower of Valni and Lagdou Ruins on Lunatic: when each becomes available; any per-floor changes or limits; whether Lagdou is in 1.0.4 at all.
6. Creature Campaign / post-game: what is available after the final chapter in 1.0.4 (Castle Frelia, Melkaen Coast, recruitable post-game characters, anything new).
7. Saving: how Suspend, Restart Chapter, saving between chapters and copying a save file behave with the new save system; any save bugs; emulator notes (mGBA, RetroArch, save type, flash size).
8. Bugs and softlocks in 1.0.4 not in the known list above, with any workaround the author gives.
9. Missable content: recruitment conditions and secret events beyond the vanilla ones (for example "Save Glen"), with conditions and turn limits.
10. Guide documents: any guide, FAQ or changelog files the author or moderators posted (file name, channel, date) so the owner can download them.

## Response format
```markdown
---
request: R01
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
