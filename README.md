# Thor Game Guides

Offline, step-by-step game guides built for the **Ayn Thor** bottom screen (538×468 CSS px). Installable PWA, hosted on GitHub Pages, progress saved on the device.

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

Desktop preview of the Thor screen: open the app with `?preview=thor`.

## On the Thor

1. Open the GitHub Pages URL in Chrome.
2. **⋮ → Install app / Add to Home screen**, so it runs full screen and offline.
3. Move it to the bottom screen with your display-switcher app.
