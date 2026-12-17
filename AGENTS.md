# AGENTS.md — Game Guides

Read this first. It is the entry point for any AI agent (Codex, Claude Code, etc.) working in this repo.

## What this project is

A personal, offline-first **game guide web app** for the **Steam Deck** (LCD or OLED): a single-screen handheld with a 7" or 7.4" 1280×800 touchscreen, held in landscape.
The game and the guide share that one screen. The player **brings the guide up over the game** many times per session for a few seconds at a time. Keep a single guide window running and return immediately to the same step. Desktop and Gaming Mode both need the same offline progress. The [Deck trial kit](deck/README.md) uses one Chrome profile with a desktop toggle and a Steam shortcut. Hardware verification is pending, see `docs/research/steam-deck-delivery.md`. The CSS viewport is provisional until measured on the device (`ui-guidelines.md` → Target device). The AYN Odin 3 Portal and Ayn Thor are **deprecated** targets: don't design, research or write for them.

The guides are **not** generic wikis. Each game has:

- A **Handbook**: how to play this game well. Every mechanic and attribute worth understanding.
- A **Route**: ordered, checkable steps:
  1. Start by getting X
  2. Progress until Y
  3. Grind Z until <concrete done condition>

  Each step has enough detail to execute without looking anything else up, and links into the handbook for the "why".

## Fixed decisions (do not relitigate without the owner)

| Area | Decision |
|---|---|
| Delivery | Installable **PWA**, hosted on **GitHub Pages** (public repo), fully offline after first load |
| Architecture | **One shared app** + **per-game content packs** (data only, no per-game code) |
| Stack | **Preact + TypeScript + Vite**, `vite-plugin-pwa`, **Fuse.js**, Markdown compiled to JSON **at build time** |
| Persistence | **Desktop Mode and Gaming Mode must share guide progress automatically on the same Deck, including offline.** IndexedDB on device + **JSON export/import** for backup and recovery. Replayable build-driven games store progress **per character** (mods and revealed spoilers stay per game). No cloud sync, no accounts |
| Content source | Agent **researches**, writes **original** text, cites sources, flags uncertainty; owner verifies while playing |
| Guide shape | **Handbook + walkthrough first.** Where the game's data can be read, **reference databases generated from it** back them up (roster, moves or skills, enemy teams, items). Replayable build-driven games add **characters and builds**: one shared route per game, adjusted by build files (`content-schema.md` → Characters, passes and builds) |
| Evidence | **Game data first.** The game's own files, decoded, are the primary evidence for every fact they hold; written guides supply the route and cross-check the data |
| Default goal | **Full 100%**: every grind, collectible, boss, achievement, strongest possible state. Every *optional* grind is **skippable**, and skipping **adapts downstream** |
| Difficulty | **Max difficulty** always. All targets and strategies calibrated for it |
| Exploit policy | Only **actual exploits and bugs** are excluded. Every intended system is fair game, however extreme (formula quirks reached through normal settings, skill stacking, auto-battle loops). Route the fastest method that qualifies. See `guide-authoring.md` → Stage 1 |
| Permadeath | Supported. Default policy **zero-loss** (soft reset to the last in-game save on any death) |
| Saves & resets | **In-game saves only.** Never emulator save states or rewind; `00-setup` locks them out. Resets use the game's soft-reset combo or the emulator's core Restart. Hotkeys never collide with reset combos. See `guide-authoring.md` → Save discipline |
| Mods | Supported per game. The owner toggles active mods in the app; content uses `when` conditions |
| Spoilers | **Progressive reveal** |
| Media | Images sparingly (SVG preferred, strict size budget); YouTube links for real-time content text can't capture |
| Theming | Per-game theme from a **series theme family** built into the app; status colours stay global |
| Connectivity | Zero network dependency at runtime (except opening video links) |

## Repo layout

```
AGENTS.md                  ← you are here
CLAUDE.md                  ← pointer to this file for Claude Code
docs/agents/               ← rules for agents (read the one matching your task)
  guide-authoring.md       ← workflow for creating/extending a game guide
  content-schema.md        ← THE content format (manifest, mods, handbook, phases, steps, databases, media, characters and builds)
  writing-style.md         ← how to write steps, handbook topics, boss strategies
  research-and-sourcing.md ← research, device compatibility, transcripts, verification, copyright
  app-architecture.md      ← shared app spec (stack, storage, routing, caching, build)
  ui-guidelines.md         ← handheld UI, app switching, gestures, in-app help, themes
  code-standards.md        ← code quality rules for app/ and scripts/
docs/research/
  source-registry.md       ← useful research sites; read before researching, add to it after
templates/game-pack/       ← copy this to start a new game
app/                       ← the shared Preact app (src/lib = logic and state, src/components, src/views, src/help)
scripts/                   ← content compiler + validator (lib/pack.ts is the single compile path), raw-map for research
games/<platform>/<slug>/   ← one content pack per game
```

Platform folder slugs: `pc`, `switch`, `switch-2`, `3ds`, `nds`, `gba`, `gbc`, `ps1`, `ps2`, `ps3`, `ps4`, `psp`, `vita`, `xbox`, `xbox-360`, `gc`, `wii`, `wiiu`, `n64`, `snes`, `dreamcast`, `saturn`, `android`. Add new ones in lowercase kebab-case.

Game slug: lowercase kebab-case of the exact edition, e.g. `games/pc/disgaea-5-complete/`.

## Which doc to read

| Task | Read |
|---|---|
| Create a new game guide | `guide-authoring.md` → `content-schema.md` → `writing-style.md` → `research-and-sourcing.md` |
| Add/fix content in an existing guide | `content-schema.md`, `writing-style.md` |
| Add a theme family | `ui-guidelines.md` → Themes |
| Build or change the app or scripts | `code-standards.md`, `app-architecture.md`, `ui-guidelines.md`, `content-schema.md` |

## Resuming research

Read the pack's `research/state.md` and `research/source-manifest.md` first, then only the research files relevant to the current task. For existing packs without these files, create them from existing notes and source records without repeating research. Search local evidence before browsing. Update affected files incrementally; keep the chat report to changes, gaps and next steps.

## Hard rules

1. **Step IDs are permanent.** Progress is keyed on them. Never rename or reuse a published ID; deprecate instead.
2. **Content packs contain data only.** No JS/TS/HTML in `games/`. If a game needs a feature, add it to the app generically.
3. **Never copy text or images** from FAQs, wikis, transcripts or guides. Research, then write original instructions. Record sources.
4. **Never invent facts.** If you're uncertain, investigate relevant sources within a stated research budget: existing evidence, more sources, the game's own files, mod files. If it remains unresolved, mark the step `verify`, say what is uncertain, what you tried and what remains unchecked, end with "To be confirmed while playing", and list it in `research/to-confirm.md`. **Time estimates and readiness are never `verify`**: times are budgets, and whether the player's party or build is strong enough for a fight under their settings is what the step's fallback is for. See `research-and-sourcing.md` → Settle it before flagging it.
5. **Every optional grind needs** what it grants, a concrete done condition, and what happens if it's skipped.
6. **100% coverage is checked, not assumed**: every achievement/collectible maps to a step or is excluded with a reason, for each supported mod setup.
7. **Handheld screen first**: no horizontal scrolling, ever. The screen is wide and short (landscape 16:9), so vertical space is what's scarce. Baseline and floor presets are in `ui-guidelines.md` → Target device; everything must work at the floor preset with the largest font.
8. **Ask the owner** at the checkpoints in `guide-authoring.md` (intake, research gate, route skeleton).
9. **Any change to app interactions or badges updates the in-app help** (`app/src/help/`) in the same change.
10. Run the validator (`npm run validate`) before declaring content done.
11. **Code is professional-grade but simple**: maintainable, reusable, readable, fast on the device. No over-engineering for unlikely edge cases. See `code-standards.md`.
12. **Never recommend emulator save states, load states or rewind**, not even as an option or fallback. Retries are a soft reset plus loading an in-game save. See `guide-authoring.md` → Save discipline.
13. **Research before design, and before every phase.** No route design until the research gate in `guide-authoring.md` passes; each phase gets its own research pass before it's written. Nothing in the 100% scope may be left to inference. Preserve core sources **once** in the pack's private source library, record coverage and evidence locations in a committed source manifest, and work from existing evidence; don't re-fetch or re-check settled facts (`research-and-sourcing.md` → The source library).
14. **Blocked sources are flagged, never worked around.** Write a relay request (a ready-made ChatGPT prompt, `docs/research/relay-request-template.md`) and flag it to the owner. See `research-and-sourcing.md` → Blocked sources.
15. **Never name a mod where it shows without that mod.** Mod-specific text goes in a `:::variant{when="mod:x"}`, a mod-only step/phase/topic, or `verifyWhen`. The validator enforces mod names and `aliases`. See `content-schema.md` → Rules.
16. **Game data first.** In Stage 2, find out whether the game's own data can be read (owner-supplied ROM or install, a decomp, mod and patch files, the author's data sheets). If it can, decode it, use it as primary evidence for the facts it holds, and generate the reference databases and data-derived facts by script instead of typing them. Never download a ROM or commercial game files, and never commit ROMs, patches, decoded dumps or in-game text. See `research-and-sourcing.md` → Game data first.
17. **Commits don't deploy by default.** Every push to `main` triggers the GitHub Pages deploy, so end every commit message's subject line with `[skip ci]`. Leave it off only when the owner asks for that commit to be published.
