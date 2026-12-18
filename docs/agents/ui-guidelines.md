# UI guidelines — Steam Deck (one screen shared with the game)

## Target device

**Steam Deck (LCD or OLED): 7" LCD or 7.4" OLED, 1280 × 800 physical px (16:10, landscape), touch. One screen shared with the game.**

### Viewport (provisional until measured)

No source reports what a Chromium browser reports on the Deck. The presets assume a device pixel ratio of 1 and 100% Desktop Mode scale.

| Preset | CSS viewport | When |
|---|---|---|
| `deck` (default, **design baseline**) | 1280 × 800 | Installed PWA or browser running full screen (Gaming Mode non-Steam shortcut, a Steam client tab, or a full-screen app window) |
| `deck-browser` (**floor**) | 1280 × ~712 | Chrome tab with tab strip and address bar visible |

- **Measured 2026-12-17, Desktop Mode at 100% scale:** the installed app window reports **1280 × 722** CSS px, display mode `standalone` (taskbar and title bar take 78 px). Gaming Mode measured **1050 × 780** in a non-full-screen Chrome window, which Steam scales up; the launcher now starts Chrome full screen there. Remeasure.
- Everything must work at **1280 × 712 with the largest in-app font setting**. It is a wide screen, so check that text stays at the capped reading width and nothing stretches awkwardly.
- **On arrival, open Settings → Device info** in both Gaming Mode and Desktop Mode, record the live viewport, DPR and display mode here, replace the provisional rows, and update the presets in `app/src/Preview.tsx`.
- Browser zoom and Desktop Mode scaling also enlarge text. Layouts must reflow, never clip.

### How it's used: switching between game and guide

The game runs full screen. The owner's rule: the guide stays running in the background and **R4 shows or hides it instantly** in both modes (the Decky switcher reads R4 in both modes: Desktop Mode runs the KWin script over D-Bus, Gaming Mode reorders Steam's gamescope app list; see `deck/README.md`). The player brings it up, reads, maybe marks a step, then goes back. Both modes must use the same progress offline. The wrapper is still open; see [Steam Deck delivery](../research/steam-deck-delivery.md). Design for **many short visits**:

- **Reopen exactly where it was**: same route, scroll position and expanded step. Never reload or reset state when the app becomes visible again. If the app was closed, cold start shows the library, whose **Continue** card is one tap from the game's last route (`lastRoute`).
- **The current step is visible without scrolling or tapping** on reopen whenever possible. Next must always be one tap away from any page other than the current step's phase.
- Start saving on each edit. Verify that the last edit survives a mode change and that **Continue** opens the same game and route from either mode.
- Aim for a single action each way in every game. Keep one guide window running. Hide it and return control immediately without relaunching, reloading or waiting for a network request. Test both directions with the actual game in focus, including after sleep.
- After a cold start, Continue restores the last reading position for a matching route list, phase or handbook topic. Preserve expanded steps and area overrides in phases. New links to another step must still focus that step.
- Settings → Offline files verifies the installed cache. Device info → Switch diagnostics shows the last eight lifecycle events and up to 20 return-to-frame measurements in memory. These exclude Steam menu navigation and game input latency. Measure those on hardware.
- No "are you still there" state, timers or animations on resume. Showing the app must be instant.

### Deprecated targets: AYN Odin 3 Portal and Ayn Thor

On 2026-12-13 the owner made the Steam Deck the only target. The Odin and Thor presets were removed from the preview, the app no longer shows Odin or Thor compatibility, and their layouts are no longer checked. Packs keep earlier research in the deprecated `odin` / `odinCompat` and `thor` / `thorCompat` fields as a record only (`content-schema.md`); don't add to them.

### Input and holding

- **Settings → Device info** shows the live `innerWidth`, `innerHeight`, `devicePixelRatio` and display mode. Firmware updates can change the density; if it differs from the table, update this file.
- Operated **by thumb, by touch**, holding the handheld in landscape. Thumbs rest near the bottom corners, so the **bottom edge and the right side** are the easiest reach and the top-centre is the hardest. Put the primary action of a row on the right, secondary/rare actions on the left. The controller belongs to the game while the game is in front. While the guide is in front it must be fully usable from the Deck controls (owner rule): D-pad or left stick selects steps and reads through an open step, A ticks, X opens or closes, L1/R1 page, B closes a sheet (`app/src/lib/controller.ts`). The Deck setup maps those buttons to keys (arrows, Enter, Space, Page Up/Down, Escape) in Steam Input, because Chrome did not see the controller on the first Deck test; the Gamepad API path stays for when it does. Touch stays first-class. Never require a keyboard except for search/notes.
- The screen is **wide and short**. Spend height carefully: fixed chrome goes on the sides where possible (left rail), the top bar stays thin, and don't stack banners. Long prose lines are hard to read at 1280 px wide, so text content is capped at a comfortable reading width (about 75 characters) and centred.
- Secondary targets: phone and desktop browser (for preview/editing). They must work but don't drive design.

## Hard requirements

1. **No horizontal scrolling. Ever.** Long words and URLs wrap. Tables become card lists.
2. **Adjustable font size** (14–28 px, default 17). Content scales with it (`rem`). The **top bar, bottom nav and tap-target minimums are fixed px**, so larger text gives content more room instead of growing the chrome.
   The shared font-size picker is available in global Settings → Display and in More → Game settings (after mod setup). It offers smaller/larger buttons, a live reading sample and Reset to 17px. Changes apply immediately to every guide and persist on the device; this is a global preference, not a per-game override.
3. **Touch targets ≥ 48 × 48 CSS px**, at least 8 px apart.
4. **AMOLED-first**: true black `#000` background, off-white text, a dim variant for night.
5. **No unnecessary animation.** Instant state changes, at most 100 ms opacity transitions. Respect `prefers-reduced-motion`.
6. **Low resource use**: no background timers or polling, no blur filters, virtualised long lists.
7. **Fast cold start, instant resume**: library interactive in under 1 s on device; switching back to the app shows the previous screen immediately, unchanged.
8. **Installed PWA in `fullscreen`/`standalone` display mode**, so no browser bars eat the small screen.

## Interaction patterns (handheld UX)

Show little at once and reveal on demand. Every gesture has a **visible alternative** (a ⋯ button or menu item) so nothing is hidden behind a gesture you've forgotten.

| Gesture | Where | Action |
|---|---|---|
| Tap | Step header | Expand/collapse the step |
| Tap | Step's check circle (big, left side) | Mark done / undo |
| Long-press (~450 ms, with haptic tick) | Step header | Action sheet: Done · Skip · Reset · Add note · Copy link |
| Swipe left (past threshold) | Step header | Mark done (with undo toast). A natural right-thumb flick |
| Swipe right (past threshold) | Step header | Skip (with undo toast) |
| Long-press | Database card | Pin to the game's quick list · Copy link |
| Tap | Spoiler span | Reveal (remembered) |
| Tap | "Show threats" / "Show full plan" in a boss step | Open that help tier (remembered). Plan's button only appears once threats is open |
| Tap | Image | Full-screen viewer, pinch to zoom |
| Tap | `learn` chip / `hb:` link | Handbook topic in a **bottom sheet** (no page change), with "Open full topic" |
| Tap | `db:` link | Entry card in a bottom sheet |
| Swipe down | Bottom sheet | Dismiss |
| Edge-swipe / back | Anywhere | System back = app back (history is real) |

Rules:
- **Every destructive or bulk action has an undo toast**: a compact pill at the bottom left (clear of the Next button) that lasts about 4 s, lets taps pass through it except on its button, and is dismissed by any tap elsewhere. It must never make the user wait. No confirmation dialogs for single-step actions.
- **Bottom sheets over modals.** They keep context and are thumb-reachable. The owner tried a side panel for linked help in the wide layout (2026-12-09) and preferred the bottom sheet over the content; keep it.
- **Progressive disclosure.** Collapsed by default: completed steps, skipped steps, long handbook sections, card details.
- **Haptics** (`navigator.vibrate`, short) on long-press and swipe thresholds, with a setting to turn them off.
- Swipe thresholds must not fight vertical scrolling: only trigger on clearly horizontal drags.

## In-app help ("How to use")

The app explains itself, so that after months away the owner can relearn it without reading the code.

- **`#/help`** is reachable from Settings and from a `?` in the library header. It covers navigation, every gesture in the table above (with the visible alternative), badges and their meanings, skip and save-for-later behaviour, spoilers, mods, export/import, and installing/updating.
- **First run**: 3–4 short cards (swipeable, skippable) covering the essentials. "Show again" lives in Settings.
- Help content lives in `app/src/help/` (`Help.tsx` manual, `Intro.tsx` first-run cards). **Any change to interactions or badges MUST update the help in the same change.** This is generic. Game-specific "how to play" lives in each pack's handbook.

## Layout

**Wide layout** = `(orientation: landscape) and (min-width: 640px)`, the target device. It's one CSS media query in `styles.css`; no JS depends on it. Narrower or portrait screens (phones) get the bottom-bar layout.

- Single column by default. Page content and bottom sheets are capped at a reading width (about 75 characters at the current font size) and centred.
- Library platform tiles use original hardware illustrations in a shared SVG frame. The platform name and guide count remain visible as text. The illustrations ship with the app for offline use. Add a matching illustration in `app/src/components/PlatformArt.tsx` when adding a platform label in `app/src/lib/platforms.ts`.
- Game cards show the pack's cover art (`game.json` → `cover`) beside the title. **Settings → Library cards** (Small, Medium, Large, Extra large; default Large) scales the cover, title and grid columns together through `--cover-h`, `--card-title`, `--card-col` and `--card-col-cover` in `styles.css`. Columns are fixed width and centered, so short rows sit in the middle of the screen. Platform tiles scale with it too (`--plat-col`, `--plat-art`).
- A platform displays one series tile when at least two distinct games share a `series` slug. Show the series name and game count on that tile. Keep single games directly on the platform list. A game with several versions counts once and opens the existing version picker.
- **Top bar (52 px)**: back · game/phase title (truncated) · phase status (wide layout) · mods chip (if any active) · search.
- **Game nav**: `Route` · `Handbook` · `Data` · `Progress` · `More` (Notes, game settings and mods, help). Five items max, icon plus a short label. Wide layout: a **left rail** (76 px) down the left edge, chosen by the owner for the left thumb. Otherwise: a bottom bar.
- **"Next"** jumps to the first incomplete step from anywhere in the game. Wide layout: a large button at the foot of the left rail. Otherwise: floating bottom-right. On a completed phase it is hidden, because the phase's own "Continue to …" button does that job. It is also hidden on the phase page that holds the step it jumps to (the player is already there); it is not tied to scroll position, which made it flicker. Every forward navigation starts the new page at its top; a phase entered at its first step with nothing in it settled also stays at the top so the intro is read first.
- Phase status (progress `7/12`, time, level, open-missable count as warning icon + number, death risk as skull icon + level in permadeath games; no "missable"/"risk" words, the icons are explained in help): wide layout puts it in the top bar beside the title, saving a row; otherwise a sticky row under the top bar.
- **Handbook topics and Data entries open full page** in every layout. The owner tried two-pane list/detail views and found them too cramped (2026-12-09); don't reintroduce them without asking.
- Step cards: header row = check circle · title · badges. Body expands on tap. Marking a step done, skipped or saved for later collapses it and expands the next unfinished step in the phase (scrolling to it if it's off screen). The expanded body ends with a wide **Done** button on the right; **Skip** and **Later** (or **Reset**/**Resume**) are quiet text buttons to its left (still a full-height tap target), because Done is the action almost every time.
- **Areas** (`::area` in a phase): a band per map/town/dungeon. **The theme accent marks only the current step**; areas use neutral and status colours so the layers don't blend. An open band has a neutral 3 px rail down its left side that fills from the top down to the first unfinished step, so it always ends on a step boundary. Its header is one full-width button (title · "N of M done", plus a warning icon while a missable step is open) that folds or opens the band. The open band lists its unfinished missable/optional/recommended steps under a "Before <ends>" label as a vertical list of tap rows (missable = warning colour + warning icon + "missable", recommended = normal text, optional = muted), leaving out the current step; tapping a row opens that step and scrolls to it. An area's last visible step carries an uppercase "Last step in <area>" flag (pin icon) under its title (a leading "Last" in that step's `at` is dropped as redundant), and the open band ends with a dashed "End of <area> · <ends>" divider. Folded bands are one row: finished = filled `--surface-alt` row with a done-green check; coming up = dashed outline with a lock icon, and the "Before" list as one line of muted text. The band holding the current step, or a step opened from a link or search, is open; a band the player folds or opens by hand stays that way until the route moves into another area. Phases with 2+ areas get a non-interactive strip above the summary: "Area N of M", one segment per area (width = the area's time estimate; finished = solid muted, current = outlined and filling with its done share, ahead = empty) and the area names under the segments.
- **Steps in a phase**: the current step is the only card with an accent outline and accent check ring ("you are here"). A step opened from a link, search or Next that isn't the current one gets a grey outline until it is settled. Other closed steps are plain rows divided by hairlines; settled ones hide their badges and `at` line. A step's `at` shows under its title with a clock icon. "Read first" handbook links are underlined text with a book icon, not chips.
- **The current step has no spoilers.** When a step becomes the one you're on (auto-opened after finishing the previous one, or opened via Next/resume), all `:spoiler[]` text in its title and body is revealed and remembered. A future step opened from a link or search stays hidden. Skipped steps collapse with a "skipped" label.

## Visual language

These status treatments are **global and not themable**, so meaning stays consistent across every game.

| Thing | Treatment |
|---|---|
| Required step | Default card |
| Optional / recommended | Muted `OPTIONAL` / `RECOMMENDED` label |
| Grind | Shows `est`; `Done when:` highlighted |
| Missable | Warning-colour badge, warning icon only; the deadline is in the step body |
| Danger / permadeath risk | Red badge, skull icon only |
| Unverified | Dashed outlined badge, `?` circle icon only; the `verify` text sits in the step body in a collapsed dashed box, opened by tapping it (owner preference, 2026-12-09) |
| Skip-impact banner | Amber left-border note at the top of the affected step |
| Mod-specific content | Small mod tag on the step/variant (`OVERLORD`) |
| Video | Play icon plus "needs internet" label when offline |
| Spoiler span | Obscured block; tap to reveal |
| Progress bar | Theme accent while in progress; the global done green once complete (`ProgressBar` component) |
| Help tier (closed) | Full-width dashed button "Show threats" / "Show full plan"; when open, content with an accent left border and a small uppercase label |

Use colour **plus** an icon or label for every status, never colour alone. Status badges with an icon show **only the icon** (plus an `aria-label`); their meaning is explained in the help legend. Badges that carry data (kind, priority, time, mod name) keep their text.

## Themes

Every game has a theme. Games in the same series share a **theme family**, so all Disgaea guides feel alike and all Pokémon guides feel alike, while the app stays consistent.

- Families live in the app: `app/src/themes/families/<family>.json`. Games pick one with `game.json` `theme.family`, plus an optional `accent` tweak.
- A family may set **only** these tokens:
  - `accent`, `accentAlt`: buttons, links, active nav, check circles
  - `surface`, `surfaceAlt`: card backgrounds (near-black tints; the page background stays `#000`)
  - `headingFont`: a system stack, or **one** self-hosted woff2 under 40 KB for headings only
  - `radius`: corner style (sharp/soft)
  - `ornament`: an optional tiny inline SVG used in the phase header / library tile (under 4 KB)
  - `libraryTile`: tile gradient for the library screen
- Families may **not** change status colours, font sizes, spacing or layout.
- The validator checks text-on-surface and accent contrast meets WCAG AA (4.5:1) in both the normal and dim variants.
- A `default` family covers games without their own.

## Typography

- System font stack for body text. Headings can use the family font.
- Line height 1.45–1.55. Generous paragraph spacing, tight lists.

## Search

- One field. Results are grouped: Steps · Handbook · Database. Respects spoiler gating and active mods.
- Tapping a step result opens its phase scrolled to that step and expanded.

## Accessibility & robustness

- Semantic HTML. Visible focus styles.
- Test every screen at the largest font setting on `deck-browser` (1280 × 712), and check the baseline `deck` (1280 × 800).


## Characters and builds

Rolled out in parts (`app-architecture.md` → Characters and builds rollout); all of it is built (2026-12-18). Only games with `characters` show any of this. Everything must fit the floor preset at the largest font (hard rule 7), so each element is one row or less until opened.

- **Pass headings** (built): in the route list, copies of repeated phases sit under one section heading per pass, and each copy's title ends in ` · <pass label>`.
- **Character chip** (built) in the top bar: the active character's name (build and pass join it in later parts), truncated to fit. Tapping it opens the character list. It sits before the mods chip.
- **Character list** (built; `#/g/:game/characters`, also under More): the active character first with its name field, Retire and Remove; then every character as a tap row (name, Retired badge, % and done count). Tapping another character switches to it and resumes where it left off. Add character creates "Character N" and selects it, so no typing is needed. Remove asks for confirmation and keeps a recovery snapshot; the last character can't be removed.
- **Current bracket** (built): one collapsed row above the route ("Levels 30–40 · 3 skill changes · 1 devotion"), opening in place. Its check circle ticks the bracket.
- **Goals** (built): a chip in the top bar after the character chip with the number of open goals and a trophy icon; when one is overdue it turns the warning colour and shows the warning icon. It opens the build view. Hidden when no goal is open.
- **Build and options** (built): in the character list's Playing as section, a radio list (No build, then each build with its summary) and option checkboxes. Changing the build has an undo toast and keeps every checkmark. Each character row shows its build.
- **Build badge** (built) on steps a build inserted, so build detours are distinguishable from the shared route. Suggested skips from the build show a "Build: skip" note with its reason and the usual Skip button.
- **Choice steps** (built) show one full-width button per option in the body; the build's pick is marked and comes first. Picking needs no confirmation; the undo toast reverts it.
- **Build view** (built; `#/g/:game/build`, also under More): stages as sections, the current stage open; brackets as checkable rows; the gear plan as one card per slot with tiers stacked vertically (never a wide table); goals as checkable rows with their "by" point; a **Catch-up** section listing the build's steps behind the furthest settled step, shown only when there are any; then sources.
- The in-app help covers characters, builds, brackets, goals, choices, account-wide goals and the Build badge (hard rule 9).

## Progress dashboard

Keep the phase list on Route. Progress leads with completed vs handled counts, then touch-sized attention filters for missables, later and skipped. A labelled native select switches the task review; collection groups are collapsed by default and offer unfinished/deferred/completed/all filters. Lists reveal ten more rows per Show more tap. Never equate skipping with earning a collection goal. Hide future names and inactive-mod tasks. Review links retain the player's route context; single-task Unskip/Resume uses the existing undo action. In games with characters and account-scope coverage, one muted line under the goal count splits it into account-wide and this-character totals, and account-wide items say so in their status line; an account-wide goal another character earned stays listed even when its steps aren't on this character's route.
