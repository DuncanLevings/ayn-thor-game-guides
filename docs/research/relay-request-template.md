# Relay request template (blocked sources → owner → ChatGPT)

Relays are for **targeted questions** (facts spread across threads, searches on sites the agent can't open). **Whole pages** go to the owner as a paste list instead (`research-and-sourcing.md` → The source library): relay assistants refuse to reproduce copyrighted guides (GameFAQs FAQs) and condense long ones.

When a source blocks the agent (`research-and-sourcing.md` → Blocked sources), the agent writes a **relay request**: a prompt the owner pastes into ChatGPT (or another assistant that can open the page). The assistant returns a **response file** in a fixed format that the agent can check and use.

## Files (per game pack)

```
research/relay/
  requests.md                 index: every request, its status and what it unblocks (committed)
  R01-<topic>.prompt.md       the prompt the owner copies whole into ChatGPT (committed)
  R01-<topic>.response.md     ChatGPT's reply, saved as-is (git-ignored: it quotes the source)
```

- One request per **topic**, at most about 4 URLs and 10 questions. Smaller requests come back more complete.
- IDs (`R01`, `R02`, …) are never reused.
- ChatGPT returns the reply as a downloadable `R01-<topic>.response.md` file (rule 6 of the prompt). The owner saves it next to its prompt, or pastes it into chat and the agent saves it.
- **When reporting new or changed requests to the owner, list every prompt file by its full repo path** (e.g. `games/<platform>/<slug>/research/relay/R01-<topic>.prompt.md`), plus `requests.md`. The owner works through them in that order.

## Writing the prompt

Copy the block below into `R01-<topic>.prompt.md` and fill the `<…>` parts. Keep the **Rules** and **Response format** sections word for word: they're what makes the reply checkable.

````markdown
# Research request R01: <game, exact version> — <topic>

You are helping another AI assistant research a game guide. It can't open the pages below, so you will open them and report what they say. Accuracy matters more than completeness: never guess.

## Rules
1. Open every URL in **Sources**. Use only those pages, plus further pages of the same guide when it is split across pages. Don't use memory, search results or other sites unless a question says so.
2. Answer every question in **Questions**. Report facts only, one fact per line. If a source doesn't say, write `NOT FOUND`. Never fill gaps with guesses or general knowledge.
3. Every fact gets: the source ID, the section or heading where it appears, a short **verbatim** evidence quote from the page (at most 20 words), and a confidence level (`high` when the page states it plainly, `med` when you had to combine nearby sentences, `low` when it's implied).
4. Keep sources separate. If two sources disagree, report both facts and list the disagreement under **Conflicts**.
5. For each URL, report whether you could read it fully, partly or not at all.
6. Give your answer as a **downloadable Markdown file** named `R01-<topic>.response.md`, in the exact format below. Don't write the answer in the chat; just give the file. Only if you can't create files, reply with one fenced ```markdown block instead.

## Context
- Game: <title, platform, edition, patch/DLC>
- Purpose: <one line: what the guide needs this for>
- Already known (don't repeat unless a source contradicts it): <short list>

## Sources
| ID | URL | What it is |
|---|---|---|
| A | <url> | <title / author / version it covers> |

## Questions
1. <exact question, naming the fields wanted, e.g. "For every DLC scenario: name, how to unlock it, its maps with enemy levels, which characters it recruits">
2. <…>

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
````

## How the agent uses a response

1. **Check the header**: which sources were read fully. An unread source stays blocked.
2. **Spot-check**: evidence quotes must support their facts. Facts that contradict known sources, or that have no evidence, are treated as leads only.
3. **Trust level**: a fact with a `high`/`med` evidence quote counts as that source (cite it in `sources.md` as "[Sx] via relay R01, YYYY-MM-DD"). The normal verification rules still apply: anything that changes what the player does needs two sources or one official source.
4. **Fold in**: paraphrase the facts into the research files (`stages.md`, `systems.md`, …). Never copy the evidence quotes into shipped content.
5. **Close the request** in `requests.md` (done / partial, plus a follow-up request if needed).
