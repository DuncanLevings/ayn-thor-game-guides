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
- If sources conflict, or you only have one weak source: write the most likely version, add `verify="<what's uncertain>"` to the step, and note the conflict in `sources.md`.
- Never fill gaps from memory alone for niche specifics (exact numbers, recruitment conditions). If you can't confirm it, flag it.
- Efficiency claims ("fastest method") need a source or must be phrased as a recommendation.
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
