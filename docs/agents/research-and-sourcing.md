# Research & sourcing

## Start here: the source registry

Before researching, read **`docs/research/source-registry.md`**: the shared list of sites that proved useful in earlier sessions (general, by series, Thor compatibility). When you finish, **add any new useful site** to it (what it's good for, caveats, the game and date). Update entries you found unreliable.

## Search strategy: cast a wide net

Game info is published under many names, and a single phrasing misses a lot. For each game (and each major system, boss or post-game goal), search with several variants:

- **Content type terms**: guide, walkthrough, FAQ, strategy guide, step by step, progression guide, roadmap, route, tips, tips and tricks, beginner's guide, advanced guide, mechanics explained, checklist, 100% guide, completion guide, trophy/achievement guide, missables, postgame/endgame guide, grinding/leveling/farming guide, min-max, build guide, tier list, best team/party, boss guide, speedrun route (for efficient ordering), reddit tips, "what I wish I knew".
- **Name variants**: full title, short title, abbreviations (e.g. "D5", "Disgaea 5 Complete"), subtitle, regional/original names, and series name plus number.
- **Version qualifiers**: target platform first (e.g. "PC", "Steam"), then other platforms (see below).
- **System-specific**: search each important system by name ("<game> item world guide", "<game> innocent farming"), not just the game as a whole.
- **Formats**: text FAQs, wiki pages, forum/Reddit threads, Steam guides, spreadsheets (Google Sheets data tables are common for data-heavy games), videos (via transcripts).

If a search returns thin results, rephrase before concluding the information doesn't exist.

## Completeness: nothing missed

- **Two complete sources minimum** for the story and post-game structure: two full walkthroughs (different authors, ideally one for the target version) read map by map and cross-checked into `stages.md`. A summary, a table of contents or a partly read page doesn't count.
- **Read whole pages.** If a tool truncates or summarises a long page, read the rest (next page, a section at a time) before relying on it. Mark anything taken from a summary as such, and confirm it later.
- **Per-system sweep.** For each system in `systems.md`, search it by name (`<game> <system> guide`) and read at least one dedicated source, not just the walkthrough's mention of it.
- **Coverage sweep.** Every achievement and collectible needs a known method from a source, not an inference.
- **Rates, not guesses.** A grind's time estimate needs a sourced rate (`rates.md`). If none exists, say so and mark the estimate `verify`.
- **Track gaps.** Anything you couldn't confirm goes in the research gate (`guide-authoring.md` → Research gate) as an open gap with the reason.

## Source notes: read a page once, reuse it

Re-reading the same page for every phase wastes time and fetches. Keep one notes file per source page in the pack's `research/source-notes/`, so a page is read **once, in full**, and every later phase reads the notes instead.

1. **Check the notes before any fetch.** Open `research/source-notes/index.md` first. If the page has a notes file that covers the section you need, use it and don't fetch. Fetch only pages with no notes, or the sections a notes file marks as not read.
2. **Read the whole page when you first fetch it**, not only the part the current phase needs. A long page is read a section at a time until it's done. Fetch tools often return a condensed rendering: ask for every fact on the page (every table row, caption and list entry), not a summary, and keep fetching (next offset or page) until the whole page is covered. Say in the notes header when a file was built from a rendering rather than the raw text. If any part can't be read (blocked, cut off, behind a login), write a relay request for the missing part straight away (see Blocked sources) and mark it missing in the notes file; the relay response becomes that page's notes.
3. **Record every fact, by section.** One file per page, named `<source-id>-<short-slug>.md` (e.g. `S12-item-world-overview.md`). It starts with the URL, page title, game version it covers, date read, and how much was read (full, or which sections are missing). Then one heading per section of the page, with every fact in it as a short line: names, numbers, locations, menu paths, conditions, strategies, levels. Keep a short verbatim quote only where the exact wording matters (to check a claim later). Note the page's own uncertainties and contradictions with other sources.
4. **Keep the index current**: one line per notes file with the source ID, the page, and the topics, maps or phases it covers. Relay responses count as sources too: list them in the index with the questions they answered.
5. **Extend, don't duplicate.** When a later visit reads a new section or a page has changed, add to its existing file and update the date.
6. **Owner-pasted page text** goes in `source-notes/raw/`, one file per page (`<source-id>-<slug>-p<NN>.md`). When a relay assistant balks at a page (copyright notices, blocks), the owner can paste the page text there instead. Raw text is the best record, so it replaces fact notes for that page: keep a section map (`source-notes/raw-map.md`: each heading with its file and line) and read the matching section in full when a phase needs it. Search it with grep before any fetch. A paste that only says a page had nothing useful counts as read.
7. **Notes are research input only.** They hold third-party content, and the repo is public, so `source-notes/` is git-ignored. Never copy from them into committed files: paraphrase into the research files and content as usual, and cite the source in `sources.md`. They stay on the machine that wrote them; a fresh checkout starts with none.

## Blocked sources (flag, never work around)

A source is **blocked** when you can't read it normally: an HTTP 402/403/429, a bot check (Cloudflare "verify you are human", CAPTCHA), a login or paywall, a fetch tool that refuses the host, or a permission prompt or safety check that denies the request.

1. **Try another normal reading tool** of your session once (e.g. a browser instead of a fetch tool, one page at a time). That's fine.
2. **Never work around a block**: no solving or bypassing bot checks or CAPTCHAs, no retrying a denied request through a different command, no scraping APIs to dodge a refusal, no cached or archived copies unless the owner OKs that site.
3. **Write a relay request** in the pack's `research/relay/`, following `docs/research/relay-request-template.md`: a prompt the owner pastes into ChatGPT, which opens the page and returns a response file in a fixed, checkable format. Group blocked pages by topic (one request per topic). Log it in `research/relay/requests.md`.
4. **Flag it to the owner in the same turn**: which pages are blocked, and **every prompt file you created or changed, listed by full repo path** (in the order to run them), plus `requests.md`. Downloads that ChatGPT can't open (e.g. a mod's readme inside a zip) are listed in `requests.md` as owner tasks: the owner pastes the file's text directly.
5. **Treat a response as a relayed source, not gospel.** Use only facts that carry the source, section and a verbatim evidence quote; spot-check them. Facts without evidence, or AI summaries in general, are leads to confirm, never sources. The normal verification rules still apply.
6. **Responses and pasted text are research input only**: paraphrase them into the research files, cite them in `sources.md` (e.g. "[S7] via relay R01, 2026-12-06"), and never commit them. `*.response.md` files are git-ignored.
7. Record the blocking behaviour in `docs/research/source-registry.md` so the next session writes the relay request straight away.

Don't let a blocked source become a silent gap: either a relay response (or an owner paste) covers it, or the owner explicitly accepts the gap at the research gate.

## Sources, in rough order of trust

1. **Official**: in-game text, official manuals, patch notes, the platform's achievement list (e.g. the Steam achievement page for PC).
2. **Data-mined / community reference**: dedicated wikis, data sheets, well-known FAQ authors.
3. **Mod pages**: the mod's own readme/changelog (Nexus, GitHub, the mod's forum thread) is the authority on what it changes.
4. **Community routes**: forum, Reddit and Steam guide discussions of efficient grinding and post-game routes.
5. **Videos**: useful for confirming a strategy works; cite the timestamp if you rely on one.

### Other versions of the same game

Many games exist on several platforms (e.g. Disgaea 5 on PC, Switch and PS4). Sources written for **other versions are fair game**, and often the richest ones (older GameFAQs walkthroughs, for example), **as long as they don't contradict the target version**:

- Prefer target-version sources; use other versions to fill gaps.
- Watch for what typically differs: included DLC, balance patches, achievement vs trophy lists, platform-exclusive content, QoL features (speed-up, auto-battle), and the numbers they affect.
- When an other-version source disagrees with a target-version source, the target version wins. If it can't be resolved, use `verify=` and note it in `sources.md`.
- In `sources.md`, tag each source with the version it covers (e.g. `[S3] (PS4)`).

## Video transcripts

To extract information from a YouTube video, get its transcript:
1. Use the video's own captions/transcript if your tools can read them.
2. If not, use **https://www.youtube-transcript.io/** to fetch the transcript.
3. If neither works, cite the video only as a supplementary link and don't base factual claims on it.

Transcripts are research input like any other source: paraphrase, never copy.

## Thor compatibility research

For every game (and every mod the owner chose):
- Search for reports on the **Ayn Thor** first, then on handhelds with the same chip and runtime: other Snapdragon 8 Gen 2 Android handhelds such as the Ayn Odin 2 family and the Retroid Pocket 5/Mini. Use similar emulator/Windows-layer setups too.
- Good sources: community compatibility spreadsheets and databases for Android handhelds, Reddit (r/SBCGaming, r/EmulationOnAndroid, r/AYN), YouTube performance tests, emulator/Windows-layer compatibility lists.
- Record: runtime and version, key settings, expected performance, known issues and workarounds, and dual-screen behaviour (does the game/emulator use the bottom screen?).
- For emulated games, also research the **save lockdown** (`guide-authoring.md` → Save discipline): the exact settings to unbind, disable and hide save states, load states, slots and rewind in that emulator version; a menu/hotkey combo that doesn't collide with the soft-reset combos; the emulator's core Restart path; the game's own soft-reset combo; and whether the emulator loses SRAM writes if killed rather than quit.
- Single-screen games leave the bottom screen free for the guide. Note if the emulator wants the bottom screen (e.g. DS/3DS), because then the guide needs swapping in and out.
- It's always `verify` until the owner confirms it on device.

## Verification

- A fact that changes what the player does (requirements, missable deadlines, unlock conditions, stat targets) needs **two independent sources**, or one official source.
- If sources conflict, or you only have one weak source: write the most likely version, add `verify="<what's uncertain>"` to the step, and note the conflict in `sources.md`. First work through "Settle it before flagging it" below.

### Settle it before flagging it

`verify` sends the owner to check something while playing. Use it only when research really can't settle the fact. Before adding one, try every route that applies:
1. **More sources.** Search further: other sites, other-version sources (marked as such), videos and their transcripts.
2. **The game's own files.** Data tables, string lists, menus and config keys in the game's data or executable often settle names, menu order, costs and unlock text. Decode them if needed, and keep the decoded files out of the repo. Write original text; never copy data wholesale into a pack.
3. **Mod files.** Each chosen mod's readme, changelog, configs and data tables.
4. **Runtime or tool sources.** The emulator's or Windows layer's docs, source code, issues and pull requests.

Record what you tried in the phase notes. Flag `verify` only when nothing settles the fact. Then:
- End the `verify` text with **"To be confirmed while playing"**, after saying what's uncertain and what was tried.
- Add the item to the pack's `research/to-confirm.md`: step ID, the open question, what was tried, and which sources were blocked. The owner may give this list to another agent (such as Codex) to settle before playing. When an item is settled (by that agent, a relay or the owner), update the step, remove `verify`, and move the item to the file's Resolved section with its source.
- This applies to blocked sources too: write the relay request (Blocked sources above), flag the step, and list it in `to-confirm.md`.
- Never fill gaps from memory alone for niche specifics (exact numbers, recruitment conditions). If you can't confirm it, flag it.
- Efficiency claims ("fastest method") need a source or must be phrased as a recommendation.
- **Classify every fastest method** against the exploit policy (AGENTS.md → Fixed decisions): is it a bug or exploit (a glitch, a patched or patch-worthy behaviour), or an intended system? Record the evidence for that call in the research notes. Intended systems are routed without asking; possible bugs go to the owner.
- Max-difficulty specifics: many sources assume normal difficulty. Check that level targets and boss strategies hold at the hardest setting, or flag them.

## `sources.md` format

```markdown
# Sources — <Game Title>

## References
- [S1] <Title> — <URL> — used for: item world mechanics, phases 03–06
- [V1] <Video title> by <creator> — <URL with timestamp> — used for: boss X strategy (transcript via youtube-transcript.io)

## Conflicts & open questions
- Innocent cap value: S1 says X, S3 says Y. Used X; step 07-…-innocents flagged verify.
```

Steps don't cite inline, because it clutters a tiny screen. `sources.md` is the audit trail.

## Copyright & originality

- **Don't copy** text, tables or structure from FAQs, wikis, transcripts or published guides. Read, understand, then write original instructions in this project's format and voice.
- Facts (numbers, names, requirements) are fine to state. The wording must be your own.
- Database descriptions: paraphrase. Don't paste in-game descriptions wholesale.
- No images from other sites. See the media rules in `content-schema.md`.
- Video links are fine (linking is not copying). Credit the creator in the `::video` directive.
