# UI guidelines — Odin 3 Portal (single screen, app switching)

## Target device

**AYN Odin 3 Portal (Max, 16 GB / 1 TB): 7" OLED, 1920 × 1080 physical px (landscape), 120 Hz, touch, ≈ 314 ppi. One screen shared with the game.**

Panel facts from launch coverage ([Notebookcheck](https://notebookcheck.net/Ayn-launches-7-inch-gaming-handheld-with-a-120Hz-OLED-display-and-9000mAh-battery-for-399.1430125.0.html), [Droix](https://droix.net/blogs/?p=416996), [RetroCatalog](https://retrocatalog.com/retro-handhelds/ayn-odin-3-portal); one outlier lists 6"). Chip: Qualcomm Dragonwing Q8 (Snapdragon 8 Elite class).

### Viewport (provisional until measured)

No source reports the Android density (`wm density`) the stock firmware uses, so the CSS viewport isn't known. The presets bracket the likely values:

| Preset | CSS viewport | Basis |
|---|---|---|
| `odin` (default, **design baseline**) | 833 × 468 | Assumes AYN's 369 dpi, which the Thor's 1920×1080 top screen uses (DPR 2.30625). Installed PWA, fullscreen |
| `odin-dense` | 731 × 411 | 420 dpi (DPR 2.625), a common Android default for 1080p |
| `odin-browser` (**floor**) | 731 × 355 | 420 dpi in a Chrome tab with the address bar, the worst case |

- Everything must work at **731 × 355 with the largest in-app font setting**.
- **On arrival, open Settings → Device info on the device**, record the live viewport, DPR and display mode here, replace the provisional rows, and update the presets in `app/src/Preview.tsx`.
- Android/Chrome text-scaling settings also enlarge text. Layouts must reflow, never clip.

### How it's used: switching between game and guide

The game runs full screen. The player switches to the guide with Android's recent-apps switch (or a quick-switch gesture/button), reads, maybe marks a step, then switches back. Design for **many short visits**:

- **Reopen exactly where it was**: same route, scroll position and expanded step. Never reload or reset state when the app becomes visible again. If Android killed the app, cold start shows the library, whose **Continue** card is one tap from the game's last route (`lastRoute`).
- **The current step is visible without scrolling or tapping** on reopen whenever possible. Next must always be one tap away from any page other than the current step's phase.
- Save on hide (`visibilitychange`), as the store already does, so nothing is lost if the app is killed in the background.
- No "are you still there" state, timers or animations on resume. Showing the app must be instant.

### Alternate target: Ayn Thor bottom screen

The Odin 3 Portal is the design target, but the owner may switch to an Ayn Thor (any model). Keep layouts working at the `thor*` presets too: no horizontal scrolling or clipped controls at 538 px wide. The values below were measured on the Thor Max.

**Ayn Thor Max bottom screen: 3.92" AMOLED, 1240 × 1080 physical px (landscape), 60 Hz, touch.**

#### Measured values (community, via adb on device)

| | Stock firmware (Android 13, `Thor_V1.0.0.377`) | LineageOS 24 (Android 17) |
|---|---|---|
| Display | `displayId 4`, name `Screen-2`, `FLAG_PRESENTATION` | `displayId 1` |
| Real size | 1240 × 1080 (portrait-native 1080×1240 panel, rotation 1) | not reported (same panel) |
| densityDpi | **369** (physical xdpi/ydpi ≈ 319 × 321) | **320** |
| devicePixelRatio | **2.30625** | **2.0** |
| CSS viewport | **≈ 538 × 468** | **620 × 540** |
| System bars | none (status bar only on top screen) | — |

Sources: [foldcade #43 hardware checklist](https://github.com/predmore/foldcade/issues/43) (adb `dumpsys display` / `wm density` output, Oct & Dec 2026), corroborated by [better-dual-screen-assistant AGENTS.md](https://github.com/stormpanda/better-dual-screen-assistant/blob/main/AGENTS.md) (`displayId = 4`, 1240×1080, 369 dpi). For reference, the top screen on stock is 1920×1080 at the same 369 dpi ≈ 833 × 468 CSS px.

#### Thor presets

| Preset | CSS viewport | When |
|---|---|---|
| `thor` | 538 × 468 | Installed PWA, stock firmware |
| `thor-browser` | 538 × ~412 | Chrome tab (address bar visible) |
| `thor-lineage` | 620 × 540 | Custom ROM at 320 dpi |

### Possible target: Steam Deck

The owner is considering a Steam Deck (LCD or OLED). Keep layouts working at the `deck*` presets too. It is the widest and tallest target, so check that text stays at the capped reading width and nothing stretches awkwardly.

**Steam Deck: 7" LCD or 7.4" OLED, 1280 × 800 physical px (16:10, landscape), touch.**

The CSS viewport is **provisional**: no source reports what a Chromium browser reports on the Deck. The presets assume a device pixel ratio of 1 and 100% Desktop Mode scale.

| Preset | CSS viewport | When |
|---|---|---|
| `deck` | 1280 × 800 | Installed PWA or browser running full screen (Gaming Mode non-Steam shortcut, or a full-screen app window) |
| `deck-browser` | 1280 × ~712 | Chrome tab with tab strip and address bar visible |

- On arrival, open **Settings → Device info** in both Gaming Mode and Desktop Mode, record the live values here, and update the presets in `app/src/Preview.tsx`.
- On the Deck the guide is switched to with the Steam button (Gaming Mode) or with a window toggle mapped to a back paddle (Desktop Mode), not Android recents. The "many short visits" rules above apply unchanged.

### Input and holding

- **Settings → Device info** shows the live `innerWidth`, `innerHeight`, `devicePixelRatio` and display mode. Firmware updates can change the density; if it differs from the table, update this file.
- Operated **by thumb, by touch**, holding the handheld in landscape. Thumbs rest near the bottom corners, so the **bottom edge and the right side** are the easiest reach and the top-centre is the hardest. Put the primary action of a row on the right, secondary/rare actions on the left. The controller belongs to the game. Never require a keyboard except for search/notes.
- The screen is **wide and short**. Spend height carefully: fixed chrome goes on the sides where possible (left rail), the top bar stays thin, and don't stack banners. Long prose lines are hard to read at 833 px wide, so text content is capped at a comfortable reading width (about 75 characters) and centred.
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
- Test every screen at the largest font setting on `odin-browser` (731 × 355), and check the baseline `odin` (833 × 468).


## Progress dashboard

Keep the phase list on Route. Progress leads with completed vs handled counts, then touch-sized attention filters for missables, later and skipped. A labelled native select switches the task review; collection groups are collapsed by default and offer unfinished/deferred/completed/all filters. Lists reveal ten more rows per Show more tap. Never equate skipping with earning a collection goal. Hide future names and inactive-mod tasks. Review links retain the player's route context; single-task Unskip/Resume uses the existing undo action.
