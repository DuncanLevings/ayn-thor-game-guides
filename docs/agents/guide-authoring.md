# Guide authoring workflow

How to create (or extend) a game guide. Follow the stages in order. **Stages 1, 2 (the research gate) and 3 end with an owner checkpoint: stop and wait for approval.** Never start a stage until the previous one's gate or checkpoint has passed.

## Owner defaults (assume unless intake says otherwise)

- **Goal: full 100%.** Every grind, collectible, boss, achievement and the strongest possible state. Every *optional* grind stays skippable, and skipping adapts later steps.
- **Max difficulty.** The hardest available setting, so grinds and optional unlocks actually matter. All recommended levels, targets and strategies are calibrated for it.
- **Progressive spoiler reveal.**
- **The player has never played the game (owner rule, 2026-12-10).** Every handbook teaches from scratch, for every game and every version pack, whatever the owner's real experience. See `writing-style.md` → Handbook topics.
- **Permadeath games: zero-loss.** Every death means a reset to the last in-game save, because a dead unit usually locks out recruits, supports or endings.
- **Save discipline: in-game saves only.** No emulator save states or rewind, ever. See the next section; it applies to every game.
- **Replayable build-driven games** (action RPGs such as Grim Dawn, where each playthrough follows a build): **one shared route** written once, adjusted per character by **build files** (`content-schema.md` → Characters, passes and builds). Builds come only from build guides or planner links the owner brings; never invent one. No Hardcore character mode: the owner never plays one (2026-12-17).
- **Achievement sets are checklist content only (owner, 2026-12-09).** For emulated games, the RetroAchievements set (or a similar community set) is a *source* for the 100% checklist: its achievements go into `coverage.json` and map to steps the owner ticks off in the app. The owner never uses the integration: no RetroAchievements account or login, no Hardcore mode, no automatic unlocks or pop-ups, and the setup never depends on the ROM hash the set supports. Pick the ROM for the game and its mods, not for the set. Achievements whose conditions read emulator data still map to in-game actions.

## Save discipline (owner rule, every game)

The owner deliberately removes every shortcut that would undo a mistake outside the game's own rules: *if a quick-undo exists, it will eventually get used*. Guides must make those shortcuts **near impossible to use**, not just unmentioned.

**Never** recommend, mention as an option, or bind:
- Emulator save states: Save State, Load State, State Slot +/−, Undo Save/Load State, auto save/load state on close/open.
- Emulator rewind (and its buffer).

**Progress relies only on the game's own saves** (SRAM `.srm`/`.sav`, or native save data written by the game). Manual in-game saves before a gym or a chapter are fine and expected; that's the game's design.

**Resetting** (after a death in a zero-loss permadeath game, a lost major battle, etc.) uses only:
1. **The game's soft reset**, i.e. the console reset combo sent to the game. Owner-supplied defaults (confirm per game, some games differ or have none):

   | Platform | Soft reset |
   |---|---|
   | GB / GBC / GBA | A + B + Start + Select (some GBA Fire Emblem titles: A + B + L + R) |
   | SNES / DS / Switch (Fire Emblem) | L + R + Start + Select |
   | 3DS (Fire Emblem, Pokémon) | L + R + Start, or L + R + Select |
   | GameCube (Path of Radiance) | Hold B + X + Start (~0.5 s) |

2. **The emulator's core reset** (RetroArch Quick Menu → Restart; the Restart item in Azahar/Dolphin and similar). It acts like a console power cycle and boots back to the title screen, so the owner reloads the last manual save, or picks *Restart Chapter* (Fire Emblem) to skip a mid-map suspend save.

**Fire Emblem games (owner, 2026-12-08): one-button core reset is the primary reset.** The soft-reset combos are awkward to press by hand, so `00-setup` binds the emulator's core-reset hotkey (RetroArch: Reset Content) to one button the game never uses (L3 or R3 on GBA), optionally behind a Hotkey Enable button. The game's soft-reset combo stays documented as the fallback. Research the exact hotkey setting for that emulator, and check it against the collision rule below. Other series keep the default order above unless the owner extends this.

Steps and handbook text say exactly this: "soft reset (combo) and load the save from [step]", never "load a state" or "rewind".

**Clean exits.** Emulators (RetroArch especially, possibly others) may not flush buffered SRAM writes if they are killed (for example with Steam's Exit Game) instead of quit, so the save can be lost. Assume the owner always quits via the emulator's Close Content / Quit, and tell them to in `00-setup`.

**Hotkeys must not collide with the reset combos.** No emulator hotkey or menu-toggle combo may use Start + Select, L + R + Start + Select, or any other soft-reset combo above (or the current game's own reset combo). Research a combo or dedicated button that's free for that emulator on the Steam Deck (Steam Input can remap back paddles for this). **R4 is reserved for the guide toggle**: never bind it in a game or emulator layout, and never route a hotkey to it.

**`00-setup` for every emulated game** includes a lockdown step: unbind every save-state, load-state, slot and rewind hotkey; turn rewind and auto save/load state off; hide those entries from the emulator's menus where it allows (e.g. menu-visibility settings). It also includes a step to learn the game's reset method and the clean-exit routine. Research the exact settings for that emulator; don't guess menu paths.

**`00-setup` for every game has a "Bring this guide up with R4" step** (owner, 2026-12-17). Keep the pack's existing step ID if it has one (`00-setup-app-switching`, `000-setup-switching`, `00-setup-guide-switch`); new packs use `00-setup-app-switching`. The step says, in this order:

1. Start the **Game Guides** shortcut first, then the game or emulator. If Steam asks to quit an app, choose **Cancel**. Point to the app's **Help → Using it alongside a game** for the one-time Deck setup (shortcut, KWin script, Game Guides Switcher plugin).
2. **R4** shows the guide; **R4** again returns to the game. In Gaming Mode the plugin pauses the game while the guide is up, so button presses reach only the guide. Desktop Mode doesn't pause it, so the game-specific "when it's safe" line still matters there.
3. Never use the Steam menu's **Exit Game** to switch: it closes the game.
4. The game-specific part: when to bring the guide up (your own turn, standing still, not while saving), what to do before sleep, and the reset or restart if the game comes back frozen or silent.

Done when: the player has pressed R4 to bring the guide up in the game and again to go back, and the game carried on where it was. R4 switching and pausing were checked on the Deck with Disgaea 5 Complete (Proton); flag `verify` only for what that doesn't cover for this runtime, such as sleep and wake or an emulator not yet tried.

**Grey areas: ask at intake, don't decide.** Game-native undo mechanics (a limited-use in-game turn rewind, for example) are part of the game, not the emulator. Ask whether the owner wants to use them. For non-emulated games (native PC), ask whether restoring backed-up save files to undo an outcome is off-limits too. Backups for data safety are always fine.

## Stage 0 — Scaffold

1. Copy `templates/game-pack/` to `games/<platform>/<slug>/`.
2. Fill the obvious `game.json` fields (`id`, `title`, `series`, `platform`, `edition`, `theme.family`). Set `status: "draft"`. Keep `"cover"` only once `media/cover.webp` exists (see Cover art below); delete the line until then.
3. If no theme family exists for the series, add one to the app (see `ui-guidelines.md` → Themes). Same series = same family.
4. Replayable build-driven games: add `"characters": {}` to `game.json` and an empty `builds/` folder. Passes, options, choices and the build list are filled in after the Stage 3 checkpoint. Start each build from `templates/build.md` (kept outside `game-pack/`, because the validator rejects build files not listed in `characters.builds`).
5. Reuse the existing `series` slug across platforms and variants. The library groups distinct games with that slug on each platform as soon as there is more than one title.

## Stage 1 — Intake interview ⛔ checkpoint

Ask the owner (batch the questions, offer defaults) and record answers in `intake.md`:

- **Exact version/edition**, DLC owned, patches, region/language. If the game has versions that can't be combined (regional ROMs, ROM hacks and overhauls), list them with a summary and reception, and ask which get guides. Each becomes its own pack under one `variant.of` group (`content-schema.md` → Versions vs mods).
- **Mods**: does the game have a mod scene? List the notable mods with a one-line summary each and their known device compatibility, then ask which the owner plans to use. The guide supports *those* (the owner toggles them in the app); don't research every mod in existence.
- **How it runs on the Steam Deck**: don't ask the owner to know this. Research it in Stage 2 and present the findings. Ask only whether they've already tested it.
- **Difficulty**: confirm max. If the game has no difficulty menu, propose what "max" means (in-game levers, self-imposed rules) based on research.
- **Permadeath** (if the game has it): confirm the zero-loss policy.
- **Save discipline grey areas** (see Save discipline): game-native undo/rewind mechanics, and for native PC games, save-file restores.
- **Skip tolerance**: grind types the owner already knows they dislike.
- **Replayable, build-driven?** If the game is played many times with different builds, say so and ask:
  - **Builds**: which builds to write first. The owner supplies a build guide or planner link for each; it may be "later", in which case the shared route is written first.
  - **Difficulty passes**: whether the full route covers each campaign difficulty in turn (Normal, then Elite, then Ultimate), and which of them count towards 100%.
  - **Second characters**: whether a per-character option such as a fast route (main quests and bosses only) is wanted for alts.
  - **Account-wide vs per-character 100%**: propose which coverage items count once per game (achievements, account-wide unlocks such as blueprints) and which per character.
- **Exploit policy**: fixed by the owner, no need to ask. Only **actual exploits and bugs** are excluded (glitches, unintended behaviour the game was never meant to allow, things a patch fixed or would fix). Everything reached through intended systems is fair game, however extreme the result: formula quirks hit through normal settings, Evility/skill stacking, AFK or auto-battle loops. Route the fastest method that qualifies.
- **Prior experience** with this game or series: for context only. It never reduces handbook depth (Owner defaults: the player has never played the game).
- **Starting point**: new game, or already partway (where)?
- **Cover art**: ask the owner for the game's primary cover image for its library tile. Never fetch one yourself. Save it as `media/cover.webp`, about 300 px tall and ≤ 40 KB, and set `"cover"` in `game.json` (`content-schema.md` → Media). For a version group, only vanilla needs one: ROM hacks and other versions without their own cover show vanilla's. Until a cover arrives, leave `"cover"` out of `game.json` (the validator fails on a missing file) and list it in `research/state.md` as outstanding. Existing guides without a cover get one the same way the next time they're worked on.

Don't proceed until the answers are in `intake.md`.

## Stage 2 — Research & system map ⛔ research gate

Research is the foundation. A route or step built on thin research gets rewritten later, and a step ID is permanent once published. So **no design work (Stage 3) starts until the research gate below passes.** The interview comes first only because it decides the scope (mods, difficulty, what counts as 100%). Map the whole scope and establish the evidence required by the research gate here. Full coverage is checked against coverage items and reviewed source sections; a large capture alone doesn't establish it.

Follow `research-and-sourcing.md`. **Build the source library and manifest first** (`research-and-sourcing.md` → The source library): pick core sources, preserve permitted captures privately, track reviewed and missing sections, run `npm run raw-map` after pastes, and write original evidence summaries. Use bounded, distinct parallel assignments where useful; full captures don't need model-written transcriptions. Start from `docs/research/source-registry.md`, and add any new useful sites to it when done. When a source blocks you, follow its **Blocked sources** rule: flag it to the owner and log it in `research/relay/requests.md`; never work around the block. Produce, in `research/` (not shipped):

- `device-compat.md`: how the game (and each chosen mod) runs on the Steam Deck (SteamOS), including whether it survives bringing the guide up and going back. Covers the runtime/emulator, recommended settings, known issues and the source of each claim. For emulated games it also covers the **save lockdown** (exact settings to unbind/hide save states and rewind), a hotkey layout that avoids the reset combos, the game's soft-reset combo, and the clean-exit path. This feeds `game.json` `device` and the `00-setup` phase. Leave `verified: false` until the owner confirms on device.
- `data.md`: **done first** (`research-and-sourcing.md` → Game data first). Whether the game's own data can be read, the hash and revision of each file and whether it matches the build the owner plays, the tools, each decoded table with its validation check, and what couldn't be decoded and why. The other research files take their numbers from it.
- `systems.md`: every system that matters for 100% and for playing well: how it unlocks and when it becomes efficient. This becomes the **handbook outline**.
- `difficulty.md`: what max difficulty means here and how it shifts the route (higher level targets, mandatory prep, harder bosses).
- `missables.md`: everything permanently missable and its deadline. For permadeath games, also every character whose death locks content.
- `endgame.md`: what "strongest possible state" concretely means (stat caps, gear targets, key unlocks) and the known efficient routes to it.
- `mods.md`: for each chosen mod, what it adds, removes or changes relative to vanilla, mapped to the systems and phases it affects.
- `stages.md`: every story and optional map in order (chapter/episode, map name, enemy levels, what it unlocks, who joins, bosses, chests and one-off events), from **at least two complete walkthroughs** cross-checked. This is what makes "nothing missed" checkable.
- `builds.md` (replayable build-driven games only): how build guides for this game change the route, from a survey of **6–10 build guides of different kinds** (starter, gear-dependent, endgame farmer) in the source library. Record, with source IDs: which parts of the campaign are fixed and which can be reordered, with their entry conditions (`opensAfter`); per-pass and per-character choices; detours for key items and their fallbacks; how builds stage themselves (levelling, budget, final); background goals such as reputation; what spans characters (account-wide unlocks, shared stash). Then one section per build the owner chose: its guide's patch, stages, brackets, goals, gear, picks and the route changes it needs. [The Grim Dawn build survey](../research/grim-dawn-build-survey.md) is the worked example.
- `rates.md`: every grind the route will use, its setup and done condition, and a sourced rate when available. Otherwise record an explicitly labelled planning budget and its assumptions. Derive phase estimates from this file and preserve the distinction between measured rates and budgets.
- `source-manifest.md`: committed source IDs, metadata, capture/review status, precise evidence locations and private-library restore instructions.
- `state.md`: a short committed handoff: scope/version, current stage, completed work, open claim IDs, relevant files and next bounded tasks. Link to evidence rather than repeating it.
- `source-notes/`: the private source library: captures, detailed extraction notes, `raw/` for owner-pasted pages and `raw-map.md`. Git-ignored; the committed manifest is its portable index.
- `relay/`: a relay request for every source that blocked you, and the responses (see `research-and-sourcing.md` → Blocked sources and `docs/research/relay-request-template.md`).
- Fill `coverage.json` with the **full** achievement list for the platform and the collectible lists (including whatever the owner put in the 100% scope, such as encyclopedias). Steps can be empty for now.

### Research gate (end of Stage 2)

Write `research/gate.md` with this checklist, each item ticked or listed as an open gap with the reason. Present it to the owner, with the open relay requests, and get approval before Stage 3. An open gap is acceptable only if the owner accepts it.

- [ ] Every core source is listed in the committed manifest with capture status, reviewed sections and missing material; the required walkthroughs are fully reviewed, and remaining coverage gaps are explicit
- [ ] `data.md` says what game data was read, from which build, with each decoded table validated; or records what was tried and why none is readable
- [ ] Every story chapter and map is in `stages.md` with enemy levels and unlocks, from two sources that agree, or from validated game data plus one walkthrough (or the conflict is noted)
- [ ] Every system in the 100% scope is in `systems.md` with its unlock point, caps and efficient use
- [ ] Every recruitable character and unlockable class/job has a known condition and timing
- [ ] Every coverage item (achievements, collectibles, records) has a known method and the phase it fits in
- [ ] Every missable has a deadline from a reliable source (or is flagged `verify` with what's uncertain)
- [ ] Replayable build-driven games: `builds.md` has the survey, the route's fixed and reorderable parts with their entry conditions, every choice, and every account-wide item; each chosen build's guide is in the manifest with its patch, and patch differences from the owner's version are noted
- [ ] Every grind the route needs is in `rates.md` with a sourced rate and derived time, or an explicitly labelled planning budget and assumptions
- [ ] Post-game is mapped to its end: every unlock chain, every superboss, the strongest-state targets
- [ ] Each chosen mod's changes come from its own changelog or files, mapped to systems and phases
- [ ] Every fastest method is classified against the exploit policy (bug/exploit vs intended system); only genuinely unclear cases (e.g. a possible bug) go to the owner
- [ ] Device compatibility research is done (or the lack of reports is stated) and `00-setup` is planned
- [ ] Every relay request is answered and folded in, or the owner has accepted the gap
- [ ] New useful sites are in `docs/research/source-registry.md`, including which ones block agents

## Stage 3 — Route skeleton ⛔ checkpoint

Write `phases` and `handbook` in `game.json`, plus a stub for each:
- **Phase stubs**: frontmatter, a 2–4 line summary, and a bullet list of planned step titles with `kind`/`priority`.
- **Handbook stubs**: frontmatter and the planned `##` sections. Version packs and overhaul mods include the version differences topic (`content-schema.md` → Handbook).

Present to the owner:
- The handbook topic list
- The phase list with time estimates computed from `rates.md`, and the total (no phase over about 90 minutes; long grinds are split and interleaved)
- Where the big grinds sit and which are optional
- Where missables (and, for permadeath games, high-risk maps) are handled
- How the chosen mods change the route
- Device compatibility findings and the planned `00-setup`
- Any coverage items you intend to exclude, and why
- Replayable build-driven games:
  - which phases repeat per pass (`repeat`), and which can be reordered and what opens them (`opensAfter`)
  - the choices (per pass or per character) and options
  - which coverage items are account-wide (`scope: account`)
  - for each chosen build: its stages, its phase order if it differs, the detours it inserts and the shared steps it suggests skipping

Get explicit approval. Adjust and re-present if asked.

### Routing principles

- **Order by efficiency, not by the game's menu order.** Unlock power multipliers before grinding anything they'd speed up.
- **Never let a missable pass silently.** Handle each missable in the phase before its deadline, with `missable=` set.
- **Front-load setup that compounds** (permanent bonuses, unlocks that affect every later grind).
- **Interleave.** Don't stack 6 hours of grind in one phase. Break it into commute-sized phases.
- **Post-game is phases too**, ordered by power curve and ending with the hardest content and the final "strongest state" targets.
- **Every optional grind is skippable** without breaking the route; later steps carry `::skipnote` advice.
- **Build-driven games: the shared route is build-neutral.** It covers the world (campaign, quests, areas, bosses, factions, endgame unlocks) in the default order, with no build's skills or gear. Anything only some builds want goes in those build files: detours, extra farming, reorders. Steps that every build needs stay shared, even if a build would do them sooner; the build reorders phases instead.
- **Teach before you test.** A mechanic gets its handbook topic (`firstSeen`) and a `learn=` chip on the first step that needs it.

## Stage 4 — Write the handbook, then the phases

1. Write the handbook topics that early phases need first (`01-basics` at least), then the rest alongside the phases that introduce them.
2. **Before writing each phase, do a phase research pass**, and note it in `research/phase-notes/<phase-id>.md`:
   - Work from the source library, not the web (`research-and-sourcing.md` → Work from the library): start with `state.md`, the source manifest, `stages.md` and relevant earlier phase notes. Audit the stub against existing claim evidence for chests, quests that open or close, one-off events, recruits, unlocks, achievements and records. Reuse the Stage 2 cross-checks; search `raw/` and notes and read source sections only for named missing or conflicting evidence.
   - For every planned step, check that existing evidence covers the facts the self-sufficiency rule needs (`writing-style.md`): exact location or menu path, names, numbers, costs, done condition. Two sources for anything that changes what the player does (`research-and-sourcing.md` → Verification).
   - Check each active mod's changes against the phase.
   - Anything new goes into the phase stub and the research files first. If it changes the route or another phase, tell the owner before writing.
   - Before marking anything `verify`, investigate the relevant evidence routes within the batch's stated budget (`research-and-sourcing.md` → Settle it before flagging it). Record what was checked, what remains untried and the next useful follow-up. Keep consequential gaps visible at the research gate.
   - Facts already settled in the research files aren't re-checked. Gaps the library can't fill are batched into one relay request or paste list for the phase (or several phases), flagged to the owner; write the phase once they're resolved, or mark the affected steps `verify` and say so.
   - Every remaining `verify` ends "To be confirmed while playing" and goes into `research/to-confirm.md`, so the owner can hand the list to another agent to settle.
3. Write phases in order, **one or a few per session**. Update `writtenThrough`, set `status: "in-progress"`, and refresh `research/state.md`. Phase notes link to existing claim evidence and record new decisions or gaps; don't repeat the full research.
4. Follow `writing-style.md` and `content-schema.md` exactly. Steps go in **play order** inside `::area` bands, each step with an `at=` (omit the bands only when the steps have no logical place in the game, such as device setup) (`writing-style.md` → Play order and areas). Split by stretches of play, not by topic.
5. Fill the `coverage.json` step mappings as you go.
6. **Builds** (replayable build-driven games): write the shared phases first; write a build file once every phase its anchors and `order` name is written. Do a research pass per build in `research/build-notes/<build-id>.md` (as for phases), checking each allocation, item and place against game data where it can be read, and noting where the guide's patch differs from the owner's version. Follow `writing-style.md` → Builds.
7. Where `data.md` has decoded tables, generate the reference databases from them by script and link them from the steps and topics that use them (`content-schema.md` → Databases). Without game data, add database entries only when something links to them.
8. Add a `::video` only for real-time or precision content where text can't carry the strategy alone. Add images only where the media rules allow.
9. Run `npm run validate` after each phase. Fix all errors.

## Stage 5 — Review pass

Before setting `status: "complete"`:

- [ ] `research/gate.md` passed and every phase has its `phase-notes` research pass
- [ ] No open relay request that a written step depends on
- [ ] Every coverage item is mapped, or excluded with a reason, for vanilla **and** each supported mod setup
- [ ] Every `grind` has `est`, `grants` and `Done when:`
- [ ] Every boss has prep / `:::threats` / `:::plan`, and no layer leaks the next one (prep never says what the boss does)
- [ ] Every other step that gives an exact solution hides it in `:::plan`, with its important notes (conditions, limits, missables, retry checkpoints) left visible
- [ ] Every skippable step that affects others has `ifSkipped` and `affects`
- [ ] Every missable has `missable=` and sits before its deadline
- [ ] Every phase's steps sit in `::area` bands in play order (phases with no logical in-game place, such as device setup, may omit areas), each area has `ends=`, each step inside one has `at=`, and no step ends an area while a later step in it still has work
- [ ] Build-driven games: every build has sources with their patch, its brackets cover every stage it lists, every random-drop detour accepts a fallback, every goal with a deadline has `by`, and the build is checked in the app (route order, inserts, current bracket, goals) with the build chosen
- [ ] Permadeath games: every phase has `deathRisk`; recruit dependencies on survival are linked
- [ ] Every mechanic referenced in a step has a handbook topic or a database entry
- [ ] Where game data was decoded: databases are generated from it, and the data audit was re-run after the last edit with its counts in `research/audit.md`
- [ ] Version packs and overhaul mods: the version differences topic covers every *changed*, *new* and *removed* row of `delta.md` (or `mods.md`), with spoilers hidden
- [ ] Every `verify` flag records the investigation and its limits, is listed in `research/to-confirm.md`, and follows the research gate rules; none is about time or readiness alone
- [ ] Media is within budget; every video has a text strategy alongside it
- [ ] No spoiler text outside `:spoiler[]` in unreached content
- [ ] No text recommends save states, load states or rewind; every retry says how to soft reset and which save to load; emulated games have the lockdown and clean-exit steps in `00-setup`
- [ ] Previewed at the `deck` and `deck-browser` presets in the app's preview mode; nothing scrolls horizontally

## Extending or correcting a guide later

- Packs written before the game-data rule (2026-12-14) are brought up to it only when the owner asks: write `data.md`, generate the databases, link them from existing steps, run the data audit. Step IDs don't change.
- Owner feedback from play ("step X was wrong") → fix the text, remove `verify` if now confirmed, keep the ID.
- Another agent settles items in `research/to-confirm.md` → check its sources, update the steps, remove `verify`, and move the items to Resolved.
- Owner confirms performance on the device → update `device.compat` and `device.verified`, then adjust `00-setup`.
- New DLC/patch/mod → append phases or add steps with new IDs. Never renumber existing IDs.
- New build → a new build file, with the Stage 3 build summary shown to the owner first. A patch that changes a build → update its `sources` patch and the affected brackets, gear and steps; keep their IDs, and add new IDs for new content.
