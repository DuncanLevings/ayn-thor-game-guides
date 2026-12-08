# UI guidelines — Thor bottom screen

## Target device

**Ayn Thor Max bottom screen: 3.92" AMOLED, 1240 × 1080 physical px (landscape), 60 Hz, touch.**

### Measured values (community, via adb on device)

| | Stock firmware (Android 13, `Thor_V1.0.0.377`) | LineageOS 24 (Android 17) |
|---|---|---|
| Display | `displayId 4`, name `Screen-2`, `FLAG_PRESENTATION` | `displayId 1` |
| Real size | 1240 × 1080 (portrait-native 1080×1240 panel, rotation 1) | not reported (same panel) |
| densityDpi | **369** (physical xdpi/ydpi ≈ 319 × 321) | **320** |
| devicePixelRatio | **2.30625** | **2.0** |
| CSS viewport | **≈ 538 × 468** | **620 × 540** |
| System bars | none (status bar only on top screen) | — |

Sources: [foldcade #43 hardware checklist](https://github.com/predmore/foldcade/issues/43) (adb `dumpsys display` / `wm density` output, Oct & Dec 2026), corroborated by [better-dual-screen-assistant AGENTS.md](https://github.com/stormpanda/better-dual-screen-assistant/blob/main/AGENTS.md) (`displayId = 4`, 1240×1080, 369 dpi). For reference, the top screen on stock is 1920×1080 at the same 369 dpi ≈ 833 × 468 CSS px.

### Design targets

| Preset | CSS viewport | When |
|---|---|---|
| `thor` (default, **design baseline**) | 538 × 468 | Installed PWA, stock firmware |
| `thor-browser` | 538 × ~412 | Opened in a Chrome tab (address bar visible), the worst case |
| `thor-lineage` | 620 × 540 | Custom ROM at 320 dpi |

- Everything must work at **538 × 412 with the largest in-app font setting**.
- Android/Chrome text-scaling settings also enlarge text. Layouts must reflow, never clip.
- Firmware updates or custom ROMs can change the density. **Settings → Device info** shows the live `innerWidth`, `innerHeight`, `devicePixelRatio` and display mode. If it differs from the table, update this file.
- Getting the guide onto the bottom screen is done with a display-switcher/launcher app (stock Android launches apps on the top screen). The app itself can't control this.

- Operated **by thumb, by touch**, mostly the **right thumb**: put the primary action of a row on the right, secondary/rare actions on the left. The controller belongs to the game. Never require a keyboard except for search/notes.
- Secondary targets: phone and desktop browser (for preview/editing). They must work but don't drive design.

## Hard requirements

1. **No horizontal scrolling. Ever.** Long words and URLs wrap. Tables become card lists.
2. **Adjustable font size** (14–22 px, default 17). Content scales with it (`rem`). The **top bar, bottom nav and tap-target minimums are fixed px**, so larger text gives content more room instead of growing the chrome.
   The shared font-size picker is available in global Settings → Display and in More → Game settings (after mod setup). It offers smaller/larger buttons, a live reading sample and Reset to 17px. Changes apply immediately to every guide and persist on the device; this is a global preference, not a per-game override.
3. **Touch targets ≥ 48 × 48 CSS px**, at least 8 px apart.
4. **AMOLED-first**: true black `#000` background, off-white text, a dim variant for night.
5. **No unnecessary animation.** Instant state changes, at most 100 ms opacity transitions. Respect `prefers-reduced-motion`.
6. **Low resource use**: no background timers or polling, no blur filters, virtualised long lists.
7. **Fast cold start**: library interactive in under 1 s on device.
8. **Installed PWA in `fullscreen`/`standalone` display mode**, so no browser bars eat the small screen.

## Interaction patterns (small-screen UX)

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
- **Bottom sheets over modals.** They keep context and are thumb-reachable.
- **Progressive disclosure.** Collapsed by default: completed steps, skipped steps, long handbook sections, card details.
- **Haptics** (`navigator.vibrate`, short) on long-press and swipe thresholds, with a setting to turn them off.
- Swipe thresholds must not fight vertical scrolling: only trigger on clearly horizontal drags.

## In-app help ("How to use")

The app explains itself, so that after months away the owner can relearn it without reading the code.

- **`#/help`** is reachable from Settings and from a `?` in the library header. It covers navigation, every gesture in the table above (with the visible alternative), badges and their meanings, skip and save-for-later behaviour, spoilers, mods, export/import, and installing/updating.
- **First run**: 3–4 short cards (swipeable, skippable) covering the essentials. "Show again" lives in Settings.
- Help content lives in `app/src/help/` (`Help.tsx` manual, `Intro.tsx` first-run cards). **Any change to interactions or badges MUST update the help in the same change.** This is generic. Game-specific "how to play" lives in each pack's handbook.

## Layout

- Single column, content width = viewport.
- **Top bar (~44 px)**: back · game/phase title (truncated) · mods chip (if any active, e.g. `Mods: 1`) · search.
- **Bottom bar (thumb zone)**: `Route` · `Handbook` · `Data` · `Progress` · `More` (Notes, game settings and mods, help). Five items max, icon plus a short label.
- A floating **"Next"** button jumps to the first incomplete step from anywhere in the game. On a completed phase it is hidden, because the phase's own "Continue to …" button does that job.
- Phase view: sticky phase header with progress (`7/12`), open-missable count and (in permadeath games) the death-risk level.
- Step cards: header row = check circle · title · badges. Body expands on tap. Marking a step done, skipped or saved for later collapses it and expands the next unfinished step in the phase (scrolling to it if it's off screen). The expanded body ends with a wide **Done** button on the right; **Skip** and **Later** (or **Reset**/**Resume**) are quiet text buttons to its left (still a full-height tap target), because Done is the action almost every time.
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
| Unverified | Dashed outlined badge, `?` circle icon only; the `verify` text is in the step body |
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
- Test every screen at the largest font setting on `thor-browser` (538 × 412).


## Progress dashboard

Keep the phase list on Route. Progress leads with completed vs handled counts, then touch-sized attention filters for missables, later and skipped. A labelled native select switches the task review; collection groups are collapsed by default and offer unfinished/deferred/completed/all filters. Lists reveal ten more rows per Show more tap. Never equate skipping with earning a collection goal. Hide future names and inactive-mod tasks. Review links retain the player's route context; single-task Unskip/Resume uses the existing undo action.
