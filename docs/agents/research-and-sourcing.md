# Research & sourcing

## Start here: the source registry

Before researching, read **`docs/research/source-registry.md`**: the shared list of sites that proved useful in earlier sessions (general, by series, device compatibility). When you finish, **add any new useful site** to it (what it's good for, caveats, the game and date). Update entries you found unreliable.

## Scope and session budget

Keep full 100% coverage as the goal. Before a research batch, name the coverage items or open questions it will address and set a practical search or time budget. Search broadly during source discovery; later searches target named gaps. If the budget runs out, record the unresolved question, sources checked and the next useful investigation in `state.md`. A budget never turns an unsupported claim into a settled fact or passes a research gate.

Use a cheaper model at low reasoning for bounded extraction and formatting when model selection is available. Use stronger reasoning for conflicting evidence, route decisions and consequential audits. Parallel readers still consume usage: give each a distinct source or question, a bounded brief and a small report. Avoid overlapping assignments.

## Game data first

The game's own data is the best source there is: it is complete, exact and specific to the build being played. A walkthrough tells you what its author noticed. So before reading guides in depth, find out what data can be read, and use it for everything it holds (owner rule, 2026-12-14, all games).

**Find it (Stage 2, first).** Check, in this order: the owner's own ROM dump or install, plus any patch or mod files applied to it locally; a decompilation or disassembly of the game; community data tools and their documented formats; the hack or mod author's own data sheets. Record the result in `research/data.md`: what exists, the hash and revision of each file, the tools used, which tables were decoded, and which were not and why.

- **Owner-supplied files only.** Never download a ROM or commercial game files. Ask the owner for the dump at intake. Patches and mods are applied locally.
- **Match the build.** The decoded file must be the build the owner plays (same revision, same patch, same edition). If it isn't, say so in `data.md` and `state.md`, treat the affected tables as provisional, and list the recheck in `to-confirm.md`.
- **No readable data** (encrypted, no tools, nothing found within the batch's budget): record what was tried in `data.md` and work from written sources. Community spreadsheets are written sources, not game data.

**What it settles.** For facts the data holds (stats, growths, learnsets, enemy rosters and levels, encounter tables and slot weights, shop and item lists, costs, drop tables, type charts, evolution and class-change conditions, event script flags), a validated decode of the exact build outranks every written source and needs no second source. When a guide or the author's own sheet disagrees, the data wins for that build; record the disagreement in the research file.

- **Validate the decoder before trusting it.** Check each decoded table against something independent: a decomp struct, the author's sheet, or values a written source documents. Record the check and its sample size next to the table's entry in `data.md`. An unvalidated decode is a lead, not evidence.
- **What it doesn't settle.** Data says what exists, not how to get there or how it plays: route order, where to walk, how a fight unfolds, AI choices, anything decided at runtime. Those still need walkthroughs (Completeness, below), unless a decoded script answers the question directly. Say "listed" or "possible" where the data gives options and the game picks one at runtime.

**Use it by script, not by hand.**

- Keep small decoders in `source-notes/tools/`. In a version group the base pack owns them; other packs call them and diff their own files against the base. A table-level diff is the best evidence for `delta.md`, including its *unchanged* rows.
- **Generate** the reference databases (`content-schema.md` → Databases) and the data-derived facts in steps and handbook topics: boss and trainer teams, encounter lists and odds, level targets, where each thing is obtained. Generated ids come from the game's own stable ids (`move-287`), never from list positions, so a re-run can't shift a published id.
- **Write** instructions and strategy by hand around those facts. Generated text must still pass `writing-style.md`; a template repeated across forty boss steps does not.
- **Audit the pack against the data** with a script before each review pass: every named move, item or unit exists and is obtainable by the step that names it, every level fits its cap, every roster entry maps to a coverage item. Record the counts in `research/audit.md` and re-run after edits.

**What ships.** Facts and original wording only. ROMs, patches, decoded dumps, extracted text and sprites stay in `source-notes/` (git-ignored) and never enter the pack. Effect and description fields are written fresh from what the data shows the thing does, never copied from the game's text banks.

## Search strategy: cast a wide net

Game info is published under many names, and a single phrasing misses a lot. For each game (and each major system, boss or post-game goal), search with several variants:

- **Content type terms**: guide, walkthrough, FAQ, strategy guide, step by step, progression guide, roadmap, route, tips, tips and tricks, beginner's guide, advanced guide, mechanics explained, checklist, 100% guide, completion guide, trophy/achievement guide, missables, postgame/endgame guide, grinding/leveling/farming guide, min-max, build guide, tier list, best team/party, boss guide, speedrun route (for efficient ordering), reddit tips, "what I wish I knew".
- **Name variants**: full title, short title, abbreviations (e.g. "D5", "Disgaea 5 Complete"), subtitle, regional/original names, and series name plus number.
- **Version qualifiers**: target platform first (e.g. "PC", "Steam"), then other platforms (see below).
- **System-specific**: search each important system by name ("<game> item world guide", "<game> innocent farming"), not just the game as a whole.
- **Formats**: text FAQs, wiki pages, forum/Reddit threads, Steam guides, spreadsheets (Google Sheets data tables are common for data-heavy games), videos (via transcripts).

If a search returns thin results, rephrase before concluding the information doesn't exist.

## Completeness: nothing missed

- **Two complete sources minimum** for the story and post-game structure: two full walkthroughs (different authors, ideally one for the target version) read map by map and cross-checked into `stages.md`. A summary, a table of contents or a partly read page doesn't count. Validated game data (Game data first, above) can stand in for the second walkthrough on the facts it holds, such as enemy levels and rosters, but not on route order.
- **Preserve sources once; track what was read.** Keep full core-source captures privately when tools and permissions allow. A saved page is not a reviewed page: record capture completeness and reviewed sections separately. The two complete walkthroughs still need full map-by-map review; supplementary sources need detailed review of the relevant sections. Mark anything taken from a summary as such.
- **Per-system sweep.** For each system in `systems.md`, search it by name (`<game> <system> guide`) and read at least one dedicated source, not just the walkthrough's mention of it.
- **Coverage sweep.** Every achievement and collectible needs a known method from a source, not an inference.
- **Rates where they exist.** Base a grind's time estimate on a sourced rate (`rates.md`) when there is one; otherwise give a sensible budget and note in `rates.md` that it's a budget. **Never flag a time estimate `verify`** (owner rule, all games): times are rough guides, not facts to confirm.
- **Track gaps.** Anything you couldn't confirm goes in the research gate (`guide-authoring.md` → Research gate) as an open gap with the reason.

## The source library: capture once, then work from it

Research is the most expensive part of a guide. Most of the waste comes from reading the same pages again for each phase, from summaries that drop details and force re-checks, and from asking relay assistants for whole guides they won't reproduce. So every pack keeps a **source library** in `research/source-notes/` (git-ignored, because it holds third-party content and the repo is public). It is built in Stage 2, and every later stage works from it.

### Build it in Stage 2, before any design

1. **Pick the core sources first.** From source discovery and the registry, list the walkthroughs, reference lists, achievement guide and dedicated system guides the pack needs. Keep the source IDs stable.
2. **Maintain a committed `research/source-manifest.md`.** For each source, record its URL, title/author, version, access date, capture status (`raw`, `extraction`, `partial`, `blocked` or `not captured`), reviewed sections, missing sections, local capture path, and the original research files that use it. Record known shared origins: a wiki and a guide copying the same FAQ are not independent evidence. Include private-library restore instructions or its location without credentials or private access links.
3. **Preserve each core source once**, using a normal permitted reading or capture tool:
   - When the owner supplies text, keep it in `source-notes/raw/<source-id>-<slug>-p<NN>.md`, with the page URL on the first line. Give the owner one paste list for blocked whole pages; don't request a whole guide through a relay.
   - **Create the paste files yourself** (owner rule): for every page on the paste list, create `source-notes/raw/` if needed and write its file with the page URL on line 1 and, on line 2, `<!-- AWAITING PASTE: open the link above, select all, copy, and paste the whole page below this line. Then save. -->`. The owner only opens the file, copies from the link and pastes. A file still holding only those two lines hasn't been pasted yet; once text is below, delete the `AWAITING PASTE` line when you index it. When flagging the list to the owner, give each file's full path. For a GameFAQs guide that spans several pages, put the guide URL with `?single=1` added on line 1: it shows the whole guide on one page, so one paste captures it (owner tip, 2026-12-17).
   - When a tool supports saving a permitted full capture directly to a local file, save it without echoing its text into chat. Keep third-party captures private.
   - A rendered fetch, excerpt or model extraction is not a guaranteed full capture. Record exactly what it covers; don't claim completeness from a summary. If only extraction is available, preserve detailed relevant facts, conditions, exceptions, contradictions and source locators. Don't generate an exhaustive paraphrase of unrelated sections just to label the page captured.
   - Full captures preserve source material; original research files preserve the evidence needed by the guide. Neither a capture nor a short summary proves full coverage. Missing material stays visible in the manifest and research gate.
4. **Use parallel readers selectively.** Assign distinct sources or questions with one shared brief for naming, format, scope and blocked-source handling. Readers write their findings to files and return source IDs, evidence locations and gaps. Avoid relaying whole page text through the main session.
5. **Run `npm run raw-map -- games/<platform>/<slug>`** after any paste. It writes `raw-map.md`: every heading in the raw files with its file and line.
6. **Write original research files** (`stages.md`, `systems.md`, `missables.md`, …) from the library. For consequential claims, include a stable claim ID, source IDs and precise headings, page numbers, comment links or timestamps. Preserve quantities, conditions, exceptions and disagreements; link back to detailed evidence instead of repeatedly copying it into phase notes.

Re-fetch a source only for a named missing section, changed version, contradiction, owner correction or freshness requirement. Record the reason and update the manifest. A full capture should not require repeated model-written transcriptions.

### Work from the library, not the web

- **Look up, don't fetch.** For any fact: grep `raw/` and the notes (use `raw-map.md` to find a section), then read that section in full. A web fetch during phase writing is only for a named gap the library doesn't cover, and its result goes into the library.
- **Two sources come from the library.** The verification rule (two independent sources) is met by two library sources agreeing. It doesn't need new fetches.
- **Settled stays settled.** Once a fact is in the research files with its sources and applicable version, later phases use it without re-checking. Reopen it for contradictory evidence, an owner correction, a relevant patch/mod change, or a freshness requirement for changing runtime or compatibility guidance.
- **Record as you go.** Put each settled fact in the research file it belongs to (`stages.md`, `quests.md`, …). Phase notes link to its claim ID or section and record phase-specific decisions and gaps; don't duplicate the full evidence.
- **Batch the gaps.** Collect every gap a phase (or several) leaves into one relay request, or one paste list, instead of one at a time.
- **Keep the main context small.** Read `state.md` and the source manifest first, search local files, then open relevant sections. Use a bounded subagent for wide reading only when it helps. It returns findings with file:line evidence, not page text. Check consequential findings at the cited evidence before acting; a relay summary alone is not independent verification.
- **Checkpoint each batch.** Update affected files incrementally and refresh `state.md` with progress, unresolved claim IDs and next steps. Report changes and gaps in chat instead of reproducing saved notes.

### Notes are research input only

Never copy third-party wording from `source-notes/` into committed files. Write original research summaries and guide content, and cite sources in `sources.md`. Raw captures and extracted third-party text stay git-ignored. The source manifest, session state and original research summaries are committed so a fresh checkout can resume without rediscovering sources. Store the private library in an owner-managed backup or document how to restore it in the manifest. If it is unavailable, record that limit and use existing original evidence summaries; re-fetch only what the current task needs.

## Blocked sources (flag, never work around)

A source is **blocked** when you can't read it normally: an HTTP 402/403/429, a bot check (Cloudflare "verify you are human", CAPTCHA), a login or paywall, a fetch tool that refuses the host, or a permission prompt or safety check that denies the request.

1. **Try another normal reading tool** of your session once (e.g. a browser instead of a fetch tool, one page at a time). That's fine.
2. **Never work around a block**: no solving or bypassing bot checks or CAPTCHAs, no retrying a denied request through a different command, no scraping APIs to dodge a refusal, no cached or archived copies unless the owner OKs that site.
3. **Whole pages go to the owner as a paste list** (source library → Build it), not to a relay. **Targeted questions** (a fact spread across forum threads, a search on a site you can't open, a Japanese wiki) get a **relay request** in the pack's `research/relay/`, following `docs/research/relay-request-template.md`: a prompt the owner pastes into ChatGPT, which opens the page and returns a response file in a fixed, checkable format. Group blocked pages by topic (one request per topic). Log it in `research/relay/requests.md`.
4. **Flag it to the owner in the same turn**: which pages are blocked, and **every prompt file you created or changed, listed by full repo path** (in the order to run them), plus `requests.md`. Downloads that ChatGPT can't open (e.g. a mod's readme inside a zip) are listed in `requests.md` as owner tasks: the owner pastes the file's text directly.
5. **Treat a response as a relayed source, not gospel.** Use only facts that carry the source, section and a verbatim evidence quote; spot-check them. Facts without evidence, or AI summaries in general, are leads to confirm, never sources. The normal verification rules still apply.
6. **Responses and pasted text are research input only** (relay responses stay in `relay/`; owner pastes go in `source-notes/raw/`): paraphrase them into the research files, cite them in `sources.md` (e.g. "[S7] via relay R01, 2026-12-06"), and never commit them. `*.response.md` files are git-ignored.
7. Record the blocking behaviour in `docs/research/source-registry.md` so the next session writes the relay request straight away.

Don't let a blocked source become a silent gap: either a relay response (or an owner paste) covers it, or the owner explicitly accepts the gap at the research gate.

## Sources, in rough order of trust

1. **Official**: in-game text, official manuals, patch notes, the platform's achievement list (e.g. the Steam achievement page for PC).
2. **Data-mined / community reference**: dedicated wikis, data sheets, well-known FAQ authors.
3. **Mod pages**: the mod's own readme/changelog (Nexus, GitHub, the mod's forum thread) is the authority on what it changes.
4. **Community routes**: forum, Reddit and Steam guide discussions of efficient grinding and post-game routes.
5. **Videos**: useful for confirming a strategy works; cite the timestamp if you rely on one.

### Build guides (replayable build-driven games)

A build guide is the source for one build file. The owner chooses the builds and brings the guide or planner link (`guide-authoring.md` → Stage 1).

- **Patch first.** Builds go out of date with balance patches. Record the patch each guide was written for in the manifest and in the build's `sources`. If it is older than the owner's version, check the patch notes since then for every skill, item and set the build uses, and note each change in `research/build-notes/<build-id>.md`. A change that breaks the build goes to the owner before writing.
- **Check against game data.** Where the game's data can be read, check every skill, node, item, set, recipe and vendor the guide names against the decoded tables (names, level requirements, where it drops or is sold). The data wins on facts; the guide supplies the allocations and the order.
- **Planner links** (build calculators such as Grim Tools) hold the exact allocation per level when the author saved several. Record the link per stage; read it like any source, and capture only what is needed into the private library.
- **Forum threads change.** Authors edit the first post as patches land; capture the version you used with its date, and read the thread's later replies for known problems with the build.
- **The survey is separate.** The 6–10 guide survey in `builds.md` (`guide-authoring.md` → Stage 2) studies how builds change the route; it doesn't make those builds part of the guide.

### Other versions of the same game

Many games exist on several platforms (e.g. Disgaea 5 on PC, Switch and PS4). Sources written for **other versions are fair game**, and often the richest ones (older GameFAQs walkthroughs, for example), **as long as they don't contradict the target version**:

- Prefer target-version sources; use other versions to fill gaps.
- Watch for what typically differs: included DLC, balance patches, achievement vs trophy lists, platform-exclusive content, QoL features (speed-up, auto-battle), and the numbers they affect.
- When an other-version source disagrees with a target-version source, the target version wins. If it can't be resolved, use `verify=` and note it in `sources.md`.
- In `sources.md`, tag each source with the version it covers (e.g. `[S3] (PS4)`).

### Version groups: research once, record the differences

Packs that share a `variant.of` (vanilla plus ROM hacks or overhauls of it) are mostly the same game. Don't research the common parts again for each pack:

- **The base pack owns the shared research.** Usually the vanilla pack: its source library, systems, data, chapter and unit research. Its research passes the gate first, and it keeps stable claim IDs so other packs can cite them.
- **Each other version records only its differences** in `research/delta.md`. List every system, chapter, unit, item and post-game area as *unchanged* (link the base pack's claim by path), *changed*, *new* or *removed*, with that version's own evidence for each change. Its other research files hold only version-specific findings.
- **"Unchanged" needs evidence too.** The hack's own changelog, readme, thread or files must cover the area. "Not mentioned in the changelog" proves nothing. A table-level diff of its files against the base (Game data first) is the strongest evidence. When neither the documentation nor the files cover an area, mark the area `verify` in `delta.md` and list what was tried.
- **Its own library holds only the version's own sources** (the hack's thread, readme, patch notes and files). Base sources are read from the base pack's library, never captured again.
- **Content stays per pack.** Each version writes its own steps, handbook and coverage with its own step IDs. It may adapt the base pack's original text wherever the delta map shows the content is unchanged. The delta map also feeds the pack's version differences handbook topic (`content-schema.md` → Handbook), so record each change with its numbers.

## Video transcripts

To extract information from a YouTube video, get its transcript:
1. Use the video's own captions/transcript if your tools can read them.
2. If not, use **https://www.youtube-transcript.io/** to fetch the transcript.
3. If neither works, cite the video only as a supplementary link and don't base factual claims on it.

Transcripts are research input like any other source: paraphrase, never copy.

## Device compatibility research

The target is the **Steam Deck** (LCD or OLED, SteamOS). The AYN Odin 3 Portal and Ayn Thor are deprecated: don't research them, and leave the old `odin` / `thor` fields as they are.

For every game (and every mod the owner chose):
- Search for **Steam Deck** reports first: Valve's Deck Verified rating for Steam games, ProtonDB reports (say which Proton version), and emulator setups on SteamOS (EmuDeck, RetroArch, standalone emulators). Other Linux/Proton or x86 handheld reports are a weaker proxy; say where a report came from.
- Good sources: ProtonDB, Steam's Deck Verified details, EmuDeck documentation, Reddit (r/SteamDeck, r/EmuDeck, r/SBCGaming), YouTube performance tests, emulator compatibility lists.
- Record: runtime and version, key settings, expected performance, known issues and workarounds.
- **App switching**: the owner brings the guide up over the game with **R4** (the Game Guides Switcher plugin in Gaming Mode, which also freezes the game while the guide is up; the KWin toggle in Desktop Mode, which doesn't). Record whether the runtime survives being frozen and resumed, and losing focus in Desktop Mode (doesn't crash, lose audio, drop the controller or reload), any setting that helps (e.g. a "keep running in background" option), and anything in the game or emulator bound to R4 (it must be unbound). If switching is unsafe, `00-setup` says so and tells the player to pause or save first. The step's wording is in `guide-authoring.md` → "Bring this guide up with R4".
- **Dual-screen systems** (DS/3DS, Wii U): research the single-screen layout to use (side by side, stacked, swap hotkey), since both screens share the one display.
- For emulated games, also research the **save lockdown** (`guide-authoring.md` → Save discipline): the exact settings to unbind, disable and hide save states, load states, slots and rewind in that emulator version; a menu/hotkey combo that doesn't collide with the soft-reset combos; the emulator's core Restart path; the game's own soft-reset combo; and whether the emulator loses SRAM writes if killed rather than quit.
- It's always `verify` until the owner confirms it on device.

## Verification

- A fact that changes what the player does (requirements, missable deadlines, unlock conditions, stat targets) needs **two independent sources**, or one official source. Different URLs or authors aren't enough if they repeat the same underlying source. Record shared origins and version limits in the manifest.
- If sources conflict, or you only have one weak source: write the most likely version, add `verify="<what's uncertain>"` to the step, and note the conflict in `sources.md`. First work through "Settle it before flagging it" below.

### Settle it before flagging it

`verify` sends the owner to check something while playing. Use it only when research really can't settle the fact. **Time-based unknowns never qualify** (how long a grind, search or clear takes, drop or spawn luck, rates per session): leave the estimate as a budget and don't flag it or list it in `to-confirm.md`. **Neither does readiness** (owner rule, all games): "untested with your party, settings or mod" is true of every fight, so don't flag it. Give a readiness target and a fallback (lower the difficulty, defer, get stronger) in the step instead. Flag only a factual question about the fight itself, such as a mod changing its rules. Before adding one, investigate the relevant routes below within the batch's stated budget. Prioritize missables, irreversible choices and route-blocking facts. Record untried routes and a proposed follow-up when the budget is exhausted; don't imply every route was checked:
1. **The library, then more sources.** Grep the source library first. Then search further: other sites, other-version sources (marked as such), videos and their transcripts.
2. **The game's own files.** Data tables, string lists, menus and config keys in the game's data or executable often settle names, menu order, costs and unlock text. If Stage 2 already decoded them, query that first; otherwise decode what the question needs and add it to `data.md` (Game data first, above). Keep the decoded files out of the repo.
3. **Mod files.** Each chosen mod's readme, changelog, configs and data tables.
4. **Runtime or tool sources.** The emulator's or Windows layer's docs, source code, issues and pull requests.

Record what you tried in the phase notes. Flag `verify` when the investigation leaves the fact unresolved, with its limits stated. An open consequential gap still follows the research gate rules. Then:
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

Steps don't cite inline, because it clutters a tiny screen. `sources.md` lists references; original research files carry claim-level evidence locations. Link consequential claims to step IDs or phase IDs so an audit can trace a recommendation without rereading an entire guide.

## Copyright & originality

- **Don't copy** text, tables or structure from FAQs, wikis, transcripts or published guides. Read, understand, then write original instructions in this project's format and voice.
- Facts (numbers, names, requirements) are fine to state. The wording must be your own.
- Facts decoded from the game's data (numbers, names, lists, rosters) may be published as databases. Descriptions are written fresh; never paste in-game descriptions or dialogue.
- No images from other sites. See the media rules in `content-schema.md`.
- Video links are fine (linking is not copying). Credit the creator in the `::video` directive.
- **Build guides**: a build file states the build's facts (allocations, items, places, order) in original words. Never copy the guide's explanations, tables or level-by-level layout. Every build lists its guides in `sources`.
