# Research request R01: Advance Wars 1+2: Re-Boot Camp (Switch, US, version 1.0.0, title ID 0100300012F2A000) — emulator reports

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R01-emulator-reports.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: Advance Wars 1+2: Re-Boot Camp, Nintendo Switch, US release, version 1.0.0 (no later update exists), title ID 0100300012F2A000
- Purpose: choose a Switch emulator and settings for playing this game on a Steam Deck (SteamOS)
- Already known (don't repeat unless a source contradicts it): Eden v0.2.1 has an official Steam Deck AppImage; Ryubing's latest is reportedly 1.3.3; a GameBanana mod (676577) replaces the game's Bink 2 videos with 360p versions to reduce stutter and audio desync under emulation

## Sources
| ID | URL | What it is |
|---|---|---|
| A | https://www.reddit.com/search/?q=%22re-boot+camp%22+emulator | Reddit search for emulation reports (open the relevant threads from 2023 onward) |
| B | https://www.reddit.com/r/SteamDeck/search/?q=advance+wars+re-boot+camp | r/SteamDeck search |
| C | https://git.ryujinx.app/ryubing/ryujinx/-/issues?search=0100300012F2A000 | Ryubing issue tracker / compatibility entries for this title ID |
| D | https://www.youtube.com/results?search_query=advance+wars+re-boot+camp+steam+deck | YouTube search: report video titles, channels, dates and what their descriptions say only |

## Questions
1. Which Switch emulators (name and version) have people reported running this game on, and with what result (boots, playable, perfect, crashes)? Give the date of each report.
2. Which of those reports are on a Steam Deck? Give the frame rate or smoothness reported, and the settings named (graphics backend, GPU accuracy, resolution, docked or handheld mode).
3. What problems are reported: cutscene or CO Power video stutter, audio desync, crashes, graphical glitches, long shader stutter, save problems? Which emulator and version, and what fixed each one?
4. Does any report mention the 360p video mod (GameBanana 676577) or replacing the game's videos? What result?
5. Does any report mention suspending the Steam Deck or switching windows mid-game, and whether the game resumed correctly?
6. What is this title's status on the Ryubing compatibility list or issue tracker (source C)?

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
- NOT FOUND | <what was asked but not stated>

## Q2 <short title>
- F2.1 | …

## Conflicts
- <F-id> vs <F-id>: <what differs>

## Gaps
- <anything you couldn't read or answer, and why>
```
