# App architecture

The shared app that renders every content pack. It lives in `app/`. This doc is the spec; keep it in sync with the code.

## Stack

- **Preact + TypeScript + Vite** (use `preact/compat` only if a dependency needs it)
- **vite-plugin-pwa** (Workbox): the app works with zero network after first load
- **Fuse.js**: client-side fuzzy search
- **unified / remark-parse / remark-directive / remark-gfm**: used **at build time only**
- **idb-keyval** (or a thin IndexedDB wrapper): persistence
- Hand-written CSS with custom properties (theme tokens). No CSS framework, no runtime CSS-in-JS.
- Hosting: **GitHub Pages** via a GitHub Actions workflow on push to `main`. Vite `base` is set to the repo path.

Keep runtime dependencies minimal. Each one must justify its cost in battery and RAM on the handheld.

## Build pipeline

```
games/**  ──(scripts/build-content.ts)──▶  app/public/content/<game-id>/
                                            ├─ manifest.json
                                            ├─ phases/<phase-id>.json     (pre-rendered HTML + step metadata + when-conditions)
                                            ├─ handbook/<topic-id>.json
                                            ├─ data/<db-id>.json
                                            ├─ media/*                    (copied, size-checked)
                                            └─ search-index.json          (pre-built Fuse index)
                                          app/public/content/library.json (all games: id, title, series, platform, status, theme, variant, cover)
```

- Markdown → HTML happens at build time. The device never parses Markdown.
- Repeated phases (`repeat:`) are expanded into one compiled phase per pass, with pass-suffixed IDs. Build files compile to `builds/<build-id>.json` (structured frontmatter plus pre-rendered brackets and inserted steps).
- `when` expressions are compiled to a small AST, evaluated at runtime against the active mods and, in games with `characters`, the active character (pass, build, options, picks).
- `scripts/validate-content.ts` (`npm run validate`) enforces every **MUST** in `content-schema.md`:
  - IDs are unique and permanent (compared against the previous build's ID list to catch renames)
  - required attributes are present
  - all link targets exist (`db:` / `step:` / `hb:` / `affects` / `requires` / `skipnote of=` / `learn`)
  - `when` expressions parse and reference declared mods
  - games with `characters`: build IDs and `<build-id>-` prefixes, `after`/`before` anchors and goal `by` points exist, build `order` is legal under `opensAfter`, `picks` and `pick:` name real choices and options, `pass:` and `opt:` name real passes and options, `db:` links in builds resolve, and `ids.lock.json` covers pass-suffixed IDs, build steps, brackets and goals
  - coverage is complete for vanilla and each declared mod
  - the `phases`/`handbook` lists match the files
  - media budgets hold
  - the theme family exists and passes the contrast checks
- It runs in CI, and a failing validation blocks deploy. `research/` folders are never copied to the build.

## Offline & caching

- **Precached** (available offline immediately): the app shell, library, help, and every game's text content (manifest, phases, handbook, data, search index).
- **Media**: the production Workbox worker (`app/sw.js`, `injectManifest`) precaches the full compiled content tree including all maps. The worker compares expected revision keys with Cache Storage on activation, startup and manual check. Settings reports readiness separately from IndexedDB. A successful fetch or a flag in an imported backup cannot establish readiness.
- **Videos**: never cached. They open in the YouTube app/browser. When offline, the link shows "needs internet".

## Routing (hash-based for GitHub Pages)

| Route | View |
|---|---|
| `#/` | Library: "continue" on last played, then a grid of platform tiles (icon, label, guide count; demo last) |
| `#/platform/:platform` | One tile per series with multiple distinct games on this platform. Lone games appear directly. |
| `#/platform/:platform/series/:series` | Games in the selected platform and series. Versions of one game (`variant.of`) share a tile. |
| `#/platform/:platform/v/:group` | Version picker with a tile per version. Its Back destination is the series list when present, otherwise the platform. |
| `#/g/:game` | Resume: last position, or the first incomplete step |
| `#/g/:game/p/:phase` | Phase view (step list) |
| `#/g/:game/p/:phase/s/:step` | Phase view scrolled to a step |
| `#/g/:game/hb` | Handbook index |
| `#/g/:game/hb/:topic` | Handbook topic (with `#anchor` support) |
| `#/g/:game/db` | Database index |
| `#/g/:game/db/:db` | Database list (cards, filter, search) |
| `#/g/:game/db/:db/:entry` | Entry card |
| `#/g/:game/search?q=` | Search (steps, handbook, databases; spoiler- and mod-aware) |
| `#/g/:game/progress` | Completion dashboard: done vs handled totals, attention/task filters and grouped collection goals |
| `#/g/:game/notes` | Personal notes |
| `#/g/:game/characters` | Games with `characters`: character list (create, switch, rename, retire; shows build and furthest pass) |
| `#/g/:game/build` | Games with `characters`: the active build (stages, current bracket, gear plan, goals, catch-up list) |
| `#/g/:game/settings` | Game settings: **active mods**, boss help override, offline media, reset progress |
| `#/settings` | Global: font size, theme variant (normal/dim), haptics, **boss help level** (per-game override in game settings), export/import, storage status, **Device info**, preview presets |
| `#/help` | How to use the app |

Navigation history persists across restarts (the last route per game is stored). In games with `characters`, existing routes act on the active character, and the last route is stored per character.

## Persistence

Desktop Mode and Gaming Mode on the same Steam Deck must read and update the same guide progress offline. Changing modes must carry over edits and deletions automatically, including the last game and resumable route. JSON export/import is for backup and recovery. Prefer a single browser profile and origin for both entry points. Verify the [offline round trip](../research/steam-deck-delivery.md#required-offline-round-trip) before accepting a wrapper.

IndexedDB, one record per game plus a global settings record:

```ts
interface GameProgress {
  progressSchemaVersion: 1;
  gameId: string;
  activeMods: string[];              // mod ids from game.json
  steps: Record<string, { status: 'done' | 'skipped' | 'later'; at: string }>;
  revealedSpoilers: string[];
  reachedPhases: string[];           // drives progressive reveal
  pinned: string[];                  // db entries / handbook topics pinned for quick access
  lastRoute: string;
  notes: string;
}
```

- Call `navigator.storage.persist()` on first run, and show the result in Settings.
- **Export** includes settings and all games' progress (`game-guides-backup-YYYY-MM-DD.json`). The internal `app` id stays `thor-game-guides` so older backups still import. **Import** validates the schema version, shows a summary, then merges after confirmation. Newest status per step wins, different notes are appended and current global settings stay in place.
- If IndexedDB cannot be read, block startup and offer a retry. Failed writes keep changes in memory, warn the player and allow retry or export. Retry the latest value for each failed key. Reset removes both the local reading position and progress.
- A separate `reading:<gameId>` record stores the most recent reading path, vertical offset and optional step and area state. Debounce scroll recording by 150 ms and flush on hide or page exit. Only apply a matching path after content loads. Do not export device layout.
- Batch synchronous changes by key in a microtask and start one IndexedDB transaction before the next input event. Never depend on a timer or a visibility event for the last edit. Transaction completion is asynchronous. Test immediate closure separately from hiding a live window.
- The GitHub Pages tab and the installed offline PWA must use the same origin and browser profile. Progress lives in IndexedDB independently of cached app files. Never clear progress during a worker update.

### Characters (progress schema v2)

Games with `characters` (`content-schema.md` → Characters, passes and builds) store progress per character. Owner decisions 2026-12-17: mods and revealed spoilers stay per game; the player ticks brackets instead of entering a level.

```ts
interface GameProgress {                     // v2
  progressSchemaVersion: 2;
  gameId: string;
  activeMods: string[];                      // per game
  revealedSpoilers: string[];                // per game
  account: { steps: Record<string, StepStatus> };   // completions behind account-scope coverage
  characters: Record<string, CharacterProgress>;
  activeCharacter: string;
  pinned: string[];
  notes: string;
}

interface CharacterProgress {
  id: string;                                // generated, permanent
  name: string;
  build?: string;
  options: string[];
  picks: Record<string, string>;             // "witch-gods@elite" → "kymon"; per-character choices have no suffix
  steps: Record<string, StepStatus>;         // shared steps, build steps and brackets
  goals: Record<string, StepStatus>;
  reachedPhases: string[];
  lastRoute: string;
  state: 'active' | 'retired';
  createdAt: string;
}
```

- **Migration:** every v1 record becomes v2 with one character, `id: "main"`. Games without `characters` never show any character UI.
- **Progressive reveal** uses the union of all characters' `reachedPhases`, so a new character never re-hides what was already seen.
- **Export, import and cloud sync** merge per character with the existing rules (newest status per step wins). Deleting a character leaves a tombstone so another device can't bring it back.
- **Changing build** keeps every status. Steps of the old build are hidden, not deleted. The build view lists a **catch-up** set: the new build's steps, brackets and goals that sit before the current position and aren't done.

## Behaviour that matters

- **Resume**: after any required mod setup, opening a game restores the last meaningful route. Without one, use the first visible unfinished step or the route index. Never navigate or reload on a warm return.
- **Save for later**: `later` parks a step the player can't or won't do yet. Resume, Next and auto-advance pass over it, like done and skipped. It still counts as unfinished: the phase isn't complete, a missable one stays in open missables, and steps that `requires` it stay blocked. Progress lists every later step as a link to its place in the route; Resume (clears the status) lives on the step itself.
- **Progressive reveal**: a phase is *reached* when any of its steps is done/skipped, or the user taps "Start this phase". Phases beyond the next unreached one show only `spoilerTitle`. Database entries and handbook topics whose `firstSeen` is unreached are hidden from lists and search.
- **Mods**: changing active mods re-evaluates every `when`. Progress is never deleted. Steps hidden by the new mod set keep their status and reappear if the mod set changes back. A game with mods asks for the mod setup on first open, defaulting to vanilla.
- **Skip propagation**: when a step with `affects` is skipped, each affected step shows a banner ("You skipped *<title>* — <ifSkipped>") plus any matching `::skipnote`. Un-skipping removes them.
- **Missables / risk**: steps with `missable` or `risk` show badges. The phase header counts open missables.
- **Themes**: entering a game applies its family tokens (plus the accent override) via CSS custom properties on the root. The library uses each game's tile style.
- **Updates**: hash routing never reloads the page, so the app calls `registration.update()` when the guide becomes visible or focused online (throttled to 10 minutes, plus a 10-minute interval). **Settings → Check for updates** runs the same check immediately and reports the result (offline, up to date, downloading, downloaded or failed). A manual check that finds a downloaded update shows the bar again, even after Later. When a new service worker is waiting, show a small "Update available — reload" bar. Never auto-reload mid-session.
- **Content updates must not break progress**: unknown step IDs in saved progress are kept, just not shown.

## Characters and builds rollout

Each part is usable on its own and leaves packs without `characters` unchanged. Content may use a feature once its part has landed; update this list as parts land.

1. **Characters and progress v2** (built 2026-12-18): migration, character list (`#/g/:game/characters`), top-bar chip, per-character progress, sync, export and import. `game.json` takes `"characters": {}` only. Older app versions refuse v2 cloud saves ("Update the app") instead of overwriting them.
2. **Passes** (built 2026-12-18): `characters.passes`, `repeat`, pass-suffixed IDs, `opensAfter`, `pass:` terms (resolved at build time, so the app never evaluates them), pass headings in the route list. The demo pack's `03-trial-caves` exercises all of it.
3. **Builds, part 1** (built 2026-12-18): `characters.options`, `choices` and `builds`; build files with `order`, `picks`, `skip` and inserted steps (compiled to `builds/<id>.json`); choice steps; `build:`/`opt:`/`pick:` terms; Build badge, build and option pickers in the character list. `lib/route.ts` turns the shared manifest into the active character's route (the build's order and steps, the build's picks under the player's) and `App` hands that to every view, so route logic needs no build awareness. `lib/build-route.ts` holds the order and insert rules, shared with the validator. The demo pack's `slime-slayer` build exercises it.
4. **Builds, part 2** (built 2026-12-18): stages, brackets, goals and gear plan in build files; build view (`#/g/:game/build`, also under More), current bracket row on the route, goals chip in the top bar, catch-up list. Brackets are ticked in the character's `steps`, goals in its `goals`. `lib/build-plan.ts` holds the plan rules: the current bracket is the first unticked one of a started stage; a goal is overdue once a later step than its `by` point is settled; catch-up lists the build's unsettled steps behind the furthest settled step.
5. **Account coverage** (built 2026-12-18): coverage `scope`; an account-scope item is done once any character's done steps (or `account.steps`) include one of its steps. Removing a character folds its done steps into `account.steps`, so earned achievements stay earned. The progress dashboard shows account-wide and this-character totals.

## Desktop preview mode

`?preview=deck` (or a Settings link on desktop) renders the app inside a frame sized to the target screen, with the presets from `ui-guidelines.md`: `deck` 1280×800 (default, provisional) and `deck-browser` 1280×712 (floor). All UI testing happens here before the device arrives; replace the provisional sizes once measured.

## Non-goals

- Local play requires no account. Optional Google sign-in and Firestore sync are documented in [Cloud sync](../cloud-sync.md). No analytics or telemetry.
- No per-game code paths. If a game needs something special, generalise it into the schema.
- No runtime fetches outside the app's own origin (video links open externally, so they don't count).


## Progress dashboard

Route owns the phase list. Progress shows a compact completed-step total (done only), route-handled count (done plus skipped), collection outcome totals, attention counts and a filtered task review. Review filters: attention, open missables, saved for later, skipped, unfinished, completed. Skipped missables stay visible here so they can be reconsidered for100%; this does not change Next or phase settlement.

Task lists respect phaseOpen and stepVisible. Achievements and each collectible group have expandable categories, local unfinished/deferred/completed/all filters and ten-row incremental rendering. Deferred means at least one relevant task is skipped or later. Coverage completion requires all current-mod, non-deprecated linked tasks done and at least one applicable task; inactive tasks do not block a goal. Unmapped goals never count as earned. Locked goal names stay hidden; unmapped names are replaced by an aggregate count. No new persistence schema or game-specific logic.
