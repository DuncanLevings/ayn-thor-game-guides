# Research request R07: Disgaea 5 Complete (PC, Steam) — DLC scenario maps and enemies

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R07-dlc-scenario-maps.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Disgaea 5 Complete, PC (Steam), latest build, all DLC included. Japanese (魔界戦記ディスガイア5) and PS4/Switch sources are fine. Translate Japanese facts into English, and keep the original Japanese term in brackets for map and character names.
- Purpose: the route needs the 8 DLC scenarios map by map: map names, enemies, levels, bosses and anything that makes a map hard to clear.
- Already known (don't repeat unless a source contradicts it): the scenarios are The Legend Begins (Laharl, Etna, Flonne, Sicily), The Prinny Coach (Valvatorez, Fenrich, Artina), I, Girl Theater (Fuka, Desco, Emizel), The Field Trip (Mao, Raspberyl, Salvatore), Lover's Quarrel (Almaz, Sapphire), C. Tournament (Adell, Rozalin, Axel), Time Traveling (Zetta, Pram, Petta), The Crazy Overlord (Priere). Each has 3 maps, opened at the Dimensional Travel NPC; clearing all 3 recruits the characters. Enemy levels scale with story progress. Gamer Guides, Fandom and MagicalJaye's DLC guide do NOT list the maps.

## Sources
| ID | URL | What it is |
|---|---|---|
| A | (search) | Japanese Disgaea 5 strategy wikis and sites: search for 魔界戦記ディスガイア5 追加シナリオ / DLC シナリオ 攻略 (e.g. atwiki, seesaa wiki, gamewith, game8, famitsu). Add every page you use to the header as its own source (A1, A2, …). |
| B | https://gamefaqs.gamespot.com/pc/210402-disgaea-5-complete/faqs | GameFAQs D5 Complete guide index: check whether any guide covers the DLC scenario maps; read only those sections. |
| C | (search) | Any other English text guide or wiki page that lists the D5 DLC scenario maps (not videos). Add each page used as C1, C2, … |

## Questions
You may search the web for this request only. Use text pages only; no videos.
1. For each of the 8 scenarios: the names of its 3 maps, in order (English if known, plus Japanese).
2. For each map: enemy classes or named characters with their levels (or the scaling rule if levels scale), and the boss.
3. Exactly how the level scaling works: what it depends on (story episode, highest-level ally, something else), and the level range at the end of the story and in the post-game.
4. Any special clear condition, restriction or hazard (e.g. Prinny-only units, a unit that must survive, geo effects). One guide hints that The Prinny Coach maps are hard early "due to the nature of the maps": what is it?
5. Rewards for clearing each map or scenario, other than the recruits (items, curry, bills).
6. Anything that differs in Disgaea 5 Complete from the PS4 DLC.

## Response format
```markdown
---
request: R07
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
