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

Desktop preview of the device screen: open the app with `?preview=deck`.

## On the Steam Deck

1. Open the GitHub Pages URL once while online, so it is cached for offline use.
2. How the guide is brought up over a running game (a Decky plugin tab or a Desktop Mode window toggle) is not decided yet; see [docs/research/steam-deck-delivery.md](docs/research/steam-deck-delivery.md).
