# Game Guides

Offline, step-by-step game guides built for the **Steam Deck** (7" 1280×800 landscape screen, shared with the game). Installable PWA, hosted on GitHub Pages, progress saved on the device.

- **Agents / contributors:** start with [AGENTS.md](AGENTS.md).
- **Content** lives in `games/<platform>/<game>/` (Markdown + JSON). The app lives in `app/`.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Build content, start dev server (http://localhost:5173) |
| `npm run validate` | Check every content pack against the schema |
| `npm run typecheck` | TypeScript check for app and scripts |
| `npm run build` | Validate → compile content → production build into `dist/` |
| `npm run preview` | Serve the production build (http://localhost:4173) |
| `npm run test:offline` | After building, run an isolated Chrome test of the installed PWA, offline content, state restoration and storage failures. Requires local Google Chrome. |
| `npm run build:deck` | Create `deck/dist/GameGuides-Deck.zip` with launch instructions and the KWin toggle. The Gaming Mode R4 plugin is released from [decky-game-guides-switcher](https://github.com/DuncanLevings/decky-game-guides-switcher) |
| `npm run test:deck` | Simulate focus transitions and window selection. Run `bash tests/launcher.sh` to check launcher arguments. |

Desktop preview of the device screen: open the app with `?preview=deck`.

## On the Steam Deck

1. Install the [Pages app](https://duncanlevings.github.io/steam-deck-game-guides/) in Desktop Chrome. Check **Settings → Offline files** for **Ready offline** and test a cold launch without networking.
2. Use the [Deck trial kit](deck/README.md) to launch the same Chrome profile in Desktop Mode and Gaming Mode. Keep one window running and switch focus during play.
3. The hardware trial is still pending. Follow the [switching and recovery checklist](docs/research/steam-deck-delivery.md) before trusting a new setup with live progress.
