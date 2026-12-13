# Steam Deck delivery (target device; wrapper not started)

Status: **target chosen, wrapper not built** (owner, 2026-12-13: the Steam Deck is the primary target; the Odin and Thor are deprecated). Nothing below is built yet, and the owner picks the approach. Two approaches, both loading the same GitHub Pages URL. The app and content packs stay unchanged; these are wrappers around the existing build.

The `deck` and `deck-browser` preview presets and the provisional Steam Deck section of `docs/agents/ui-guidelines.md` already exist (commit `15d2e70`).

## A: Decky plugin (Gaming Mode)

A personal [Decky Loader](https://github.com/SteamDeckHomebrew/decky-loader) plugin that opens the guide over a running game.

- **Model to copy:** [Deckcord](https://github.com/marios8543/deckcord) runs a website (Discord) as a separate Steam client tab in the background, opened and closed in-game from the Steam menu, and binds a rear button (R5) for push-to-talk. A guide plugin needs the same shape: a background tab on the Pages URL, opened from the Steam menu or Quick Access.
- **Loading:** the Pages URL directly. **Optional bundle** if that is too slow or buggy: ship the built `dist/` inside the plugin and have its Python backend serve it from `127.0.0.1`, which works with no network.
- **Back paddle:** Steam's controller events stop reaching plugins while a game has focus, because Valve removed `RegisterForControllerStateChanges`. Plugins that need buttons in-game read `/dev/hidraw` directly instead: [BetterInstantReplay](https://github.com/TheAntVenom/BetterInstantReplay), [Decktation](https://github.com/nukeador/decktation) (rear grips), [decky-plex-audiobooks](https://github.com/indyjamesb/decky-plex-audiobooks). **Unproven:** using a paddle to bring a Steam tab in front of a game (Deckcord's R5 only drives push-to-talk). Prototype it first.
- **Install:** personal use needs no review. In Decky settings, turn on Developer mode, then use *Install Plugin from URL* with a GitHub release zip. Deckcord installs this way. The zip-file picker reportedly doesn't work in Gaming Mode. The public store is a pull request to the [Decky Plugin Database](https://github.com/SteamDeckHomebrew/decky-plugin-database), with a code review that scrutinises remote URLs ([review process](https://wiki.deckbrew.xyz/en/plugin-dev/review-and-testing)). Not needed.
- **Tooling:** the [decky-plugin-template](https://github.com/SteamDeckHomebrew/decky-plugin-template) (TypeScript/React with `@decky/ui`, plus an optional Python `main.py`), built with pnpm.
- **Upkeep:** Steam client updates break plugins now and then. DeckWebBrowser needed a fix in Dec 2025, and its Steam-menu entry was still missing on the newest client in 2026.

### Progress storage in approach A (risk)

- The app keeps progress in IndexedDB (`idb-keyval`), saved on `visibilitychange`, and asks for persistent storage.
- In a Steam client tab, that storage lives in Steam's CEF browser profile. There is evidence it **does not reliably survive a reboot or power cut**. A Steam Deck theme manager found CEF `localStorage` in Steam's UI unreliable across reboots and moved its data to a file on disk ([panel-de-control PR #1096](https://github.com/Hooandee/panel-de-control/pull/1096)). Whether IndexedDB in a separate tab behaves the same is unchecked.
- Deckcord keeping a Discord login suggests site storage can persist in a Steam tab. That is inference, not documented.
- **Mitigation if storage is lost:** let the plugin backend hold a durable copy of the progress, using the same JSON shape as export/import. The easiest version is the bundled mode, where the backend serves the app and a save endpoint from the same origin, so the app can write the backup there. With the Pages URL directly, calling `http://127.0.0.1` from an `https` page may be blocked by Chromium's private-network rules. Check this before choosing.
- **Test on the device:** mark a step, reboot, and reopen. Then mark a step, cut power (hold the power button), and reopen.

## B: Desktop Mode window toggle

The guide runs as an installed PWA (Chrome or Edge flatpak) next to the game, with a back paddle that shows or hides it.

- SteamOS 3.8 (stable 17 Jun 2026) runs Desktop Mode on Plasma 6.4 with Wayland by default. X11 can still be selected.
- Toggle: the KWin 6 script [KToggle](https://codeberg.org/tubbadu/kwin-ktoggle) (any app, custom hotkey, works under Wayland), or [Toggle Window Visibility](https://store.kde.org/p/1523384) (matches by title prefix, default Meta+F1). Give the guide window a fixed title. `xdotool`/`wmctrl` can minimise but often can't restore, so avoid them.
- Steam Input: map a paddle to the toggle's key combo. **Unchecked:** whether the combo reaches KWin while a full-screen game has focus.
- Progress lives in the browser profile, which is ordinary persistent PWA storage.
- Trade-off: Desktop Mode has no Quick Access performance controls (frame limit, power limit, FSR) and less reliable sleep. That's fine for GBA and other older systems.

## Shared notes

- **A and B do not share progress.** Steam's CEF profile and the Chrome flatpak profile are separate. Use JSON export/import to move progress, or have both read the plugin backend's copy if A gets one.
- Viewport: assumed 1280 × 800 at a device pixel ratio of 1. Measure with Settings → Device info in both modes.
- Research for this idea was done 2026-12-12. Source dates range from 2022 to Dec 2026. Recheck the Decky and SteamOS facts before building.
