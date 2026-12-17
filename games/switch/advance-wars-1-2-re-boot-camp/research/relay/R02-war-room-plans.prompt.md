# Research request R02: Advance Wars 1+2: Re-Boot Camp (Switch, v1.0.0) — War Room map plans

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R02-war-room-plans.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Advance Wars 1+2: Re-Boot Camp, Nintendo Switch, version 1.0.0, no DLC.
- Purpose: write a step-by-step S-rank plan (Speed, Power and Technique all near 100) for each of the 30 War Room maps, in both styles (Style 1 = Advance Wars rules, Style 2 = Black Hole Rising rules).
- Already known (don't repeat unless a source contradicts it): the 30 map names and their S-rank day limits per style (Wars World News W0-01); scoring formulas (W0-00); every War Room map has fog off, clear weather and 1,000 G per property. GBA-era plans exist for 9 maps (Spann Island, Land's End, Point Stormy, Bounty River, Terra Maw, Stamp Islands, Rivers Four, Ring Islands, Last Mission).
- Missing: which CO the opponent is in Re-Boot Camp, each map's starting units and layout, and written S-rank plans for the other 21 maps (and Style 2 versions of all 30).

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://www.warsworldnews.com/wp/aw12r/warroom-aw12r/ | Wars World News Re-Boot Camp War Room section (open every per-map page listed there) |
| B | https://gamefaqs.gamespot.com/switch/315396-advance-wars-1-2-re-boot-camp/faqs | GameFAQs FAQ index for Re-Boot Camp (list only; don't summarise whole guides) |
| C | https://www.reddit.com/r/Advance_Wars/search/?q=war%20room%20s%20rank%20re-boot%20camp | Reddit search results for Re-Boot Camp War Room S-rank threads (open up to 5 threads that give per-map plans) |

## Questions
1. Source A: list every per-map War Room page (map name and URL). For each map page: the opponent CO for Style 1 and for Style 2 (or "same"), the number of cities, bases, airports and ports, and the units each side starts with.
2. Source A: for each map page, any S-rank strategy text: recommended CO, opening builds by day, win type (HQ capture or rout), the day the win comes, and any Power or Technique tip. One fact per line, per map.
3. Source B: list every FAQ or guide that covers the War Room (title, author, version, URL), and say which maps and which style each covers. Don't summarise their plans; the owner will paste the useful ones.
4. Source C: for each thread you open, the map(s) it covers, the CO used, the win type and day, and the plan in brief (one fact per line).
5. Any source: which War Room maps are open at the start and which must be bought in Hachi's Shop (map name, price, what unlocks it).
6. Any source: whether the War Room Technique score needs losses under 10% or under 20% of units built for 100 points.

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
