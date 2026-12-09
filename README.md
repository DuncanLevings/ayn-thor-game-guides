# Thor Game Guides

Offline, step-by-step game guides built for the **AYN Odin 3 Portal** (7" 1080p landscape screen, shared with the game; switch between them with recent apps). Installable PWA, hosted on GitHub Pages, progress saved on the device.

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

Desktop preview of the device screen: open the app with `?preview=odin` (deprecated Thor presets are still listed).

## On the Odin 3 Portal

1. Open the GitHub Pages URL in Chrome.
2. **⋮ → Install app / Add to Home screen**, so it runs full screen and offline.
3. While playing, switch between the game and the guide with recent apps.
