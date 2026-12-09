# Code standards

Applies to everything in `app/` and `scripts/`. Goal: a codebase a human can pick up after months away and extend safely. **Professional quality, simple solutions.**

## Principles

1. **Simple over clever.** Choose the most direct solution that meets the requirement. Don't build for hypothetical futures or unlikely edge cases. Handle the realistic ones well and fail loudly on the rest.
2. **One source of truth.** Shared types live in `app/src/content-types.ts`; shared logic (e.g. `when` evaluation) lives in one module used by both the app and the build scripts. Never duplicate a rule in two places.
3. **Data-driven, not game-specific.** No `if (game === 'x')`. A new game must never need code changes; a new *kind of content* gets a generic schema feature.
4. **Small, focused units.** A file does one thing. Components render; `lib/` modules hold logic and state. If a component passes ~250 lines or mixes concerns, split it.
5. **Reuse before writing.** Check `lib/` and `components/` first. Extract a helper or hook the *second* time a pattern appears, not the first.
6. **Readable by default.** Descriptive names, early returns, no deep nesting. Comments explain *why*, not *what*. Each module starts with a one-line comment stating its purpose.

## TypeScript

- `strict` mode. No `any` in app code. In build scripts, `any` is tolerated only at the raw-JSON boundary, and gets narrowed immediately.
- Model states with union types (`'done' | 'skipped'`), not booleans plus strings.
- Prefer `interface` for object shapes and `type` for unions.
- `npm run typecheck` must pass.

## App (Preact)

- **State**: global/persistent state lives in `lib/store.ts` (signals plus IndexedDB). UI-only state lives in `lib/ui.ts`. Component-local state uses `useState`. Never mutate signal values; replace them.
- **Data loading** goes through `lib/content.ts` (cached `load*` functions plus `useAsync`). Components never call `fetch` directly.
- **Derived game logic** (progress %, gating, next step, skip impacts) lives in `lib/content.ts` as pure functions, not inside components.
- **Styling**: one stylesheet using CSS custom properties. Themable values come only from theme tokens. No inline styles except dynamic values (e.g. a swipe offset).
- **Accessibility**: real `<button>`s for actions, `aria-label` on icon-only buttons, visible focus.

## Performance (the Odin 3 Portal is a battery-powered handheld)

- Do work at **build time** where possible (Markdown → HTML, search index).
- Lazy-load per game and per phase; never load all content at once.
- No background timers, polling or animation loops. Debounce writes.
- Keep runtime dependencies few and small. Justify any new dependency in its PR/commit message.
- Long lists render incrementally (or are virtualised once that's actually needed).

## Build scripts

- The validator and the builder share one compile path (`scripts/lib/pack.ts`), so whatever validates is what ships.
- Error messages name the file and the exact problem, and say how to fix it if that's not obvious.
- New schema rules: add the check to `pack.ts`, document it in `content-schema.md`, and exercise it in the demo pack.

## Change hygiene

- Keep changes focused. Don't refactor unrelated code in the same change.
- Update the relevant doc in `docs/agents/` in the same change as the code (schema, UI behaviour, architecture).
- Any interaction or badge change updates the in-app help (`app/src/help/`).
- Before committing: `npm run validate`, `npm run typecheck`, `npm run build`.
- The demo pack (`games/demo/thor-guides-demo`) must keep exercising every schema feature. It's the app's living test fixture.
