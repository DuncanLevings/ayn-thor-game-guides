# Game Guides on Steam Deck

Hardware trial kit for Steam Deck LCD and OLED. Chrome on Windows passed the offline tests. The launcher, Plasma shortcut and Steam focus calls still need a SteamOS trial. Use the demo guide and a game title screen first. Never assume the game pauses behind the guide.

## One installation, two launchers

1. In Desktop Mode open System Settings → Display & Monitor and set **Scale** to 100%, then log out and back in. At other scales the Steam on-screen keyboard (Steam + X) is oversized and cut off, and the guide sees a smaller viewport than the 1280×800 it is designed for. Enlarge text with font settings or the guide's own text size instead.
2. In Desktop Mode install Google Chrome from Discover. In a regular profile visit [Game Guides](https://duncanlevings.github.io/steam-deck-game-guides/). Install the app from Chrome's Cast, save, and share menu. Keep just one guide window. Check Settings → Offline files for **Ready offline** after the updated app has deployed. Save a distinctive note in Demo Quest. Export any important progress before changing profiles.
3. In Chrome open `chrome://version`. Find **Profile Path**. The launcher supports the Chrome Flatpak with a profile under `~/.var/app/com.google.Chrome/config/google-chrome/`. Use the final folder name, for example `Default` or `Profile 1`. If your path differs, use the installed Chrome shortcut itself in both modes and compare the profile paths.
4. Extract the kit to a permanent folder such as `/home/deck/GameGuides`. In Konsole from that folder, run the commands below. Substitute the profile you found. If the installed guide's launcher properties show `--app-id=`, append just its 32-letter value after the quoted profile on the configure line. Without that ID, the launcher opens the Pages URL as a Chrome app window.

```bash
chmod +x game-guides.sh
./game-guides.sh --configure 'Default'
./game-guides.sh
```

5. Confirm the demo note. Use this launcher once per play session. Repeated launches may open extra windows. Configuration is stored in `~/.config/game-guides/launcher` under a normal SteamOS user setup. Run configure again to change it. No guide data lives there.
6. In Desktop Steam choose Games → Add a Non-Steam Game → Browse. Select the executable script (show all files). Name the shortcut exactly **Game Guides** and set Start In to its folder. Keep compatibility tools off. If Steam needs an explicit interpreter, use `/usr/bin/bash` as Target and the quoted absolute path of the script as Launch Options. Both shortcuts must use the same SteamOS user, Flatpak, profile and Pages origin. In Gaming Mode the launcher adds `--start-fullscreen` (it detects Gaming Mode by `SteamGamepadUI`); without it Chrome measured 1050 × 780 there.
7. Controls in the guide. Give the **Game Guides** shortcut a controller layout that sends keys, in Gaming Mode: Library → Non-Steam → Game Guides → controller icon → Edit Layout. Set D-pad up and down to **Up Arrow** and **Down Arrow**, **A** to **Enter**, **X** to **Space**, **L1** to **Page Up**, **R1** to **Page Down**, **B** to **Escape**. Leave **R4** unbound: the Decky plugin reads it directly in both modes. Then D-pad selects steps (a ring marks the selection), A ticks, X opens or closes, L1/R1 page and B closes a panel, in both modes. Do the same in the Desktop Layout if you open the guide outside Steam. Reading the controller directly through the Gamepad API (`Gamepad with Mouse Trackpad` layout plus `flatpak override --user --filesystem=/run/udev:ro com.google.Chrome`) also works when Chrome sees the pad; Settings → Device info → Controller shows whether it does. On the first Deck test it did not.

## Desktop Mode

In System Settings → Window Management → KWin Scripts, install **GameGuides.kwinscript** from file, enable **Game Guides Toggle** and apply. Alternatively run `kpackagetool6 --type=KWin/Script --install GameGuides.kwinscript` from the kit folder, then enable it in Settings.

With the Decky plugin installed, **R4** runs this script in Desktop Mode over D-Bus, once per press, whatever has focus. Leave R4 unbound in every Steam Input layout, or each press toggles twice. Optionally bind **Game Guides: Show or hide** to **Ctrl+Alt+G** under Keyboard → Shortcuts → KWin for keyboard use. The script ignores repeats within 400 ms, because a held key combo repeats. If nothing happens, check whether exactly one window has the title Game Guides, optionally followed by the Chrome or Chromium suffix. Close extra guide tabs.

## Gaming Mode

Launch **Game Guides** through Steam, then start the game while keeping Chrome running. If Steam asks to quit an app, cancel. **R4** then shows the guide and returns to the game through the Decky plugin below. The Steam button still works as a fallback. If the pairing fails at the title screen try reversing launch order. Never use Exit Game as a toggle.

**Game Guides Switcher (Decky).** Install Decky Loader first (decky.xyz; it needs a `deck` password set with `passwd`). In Decky settings turn on Developer mode, then choose **Install plugin from URL** and enter `https://github.com/DuncanLevings/decky-game-guides-switcher/releases/latest/download/game-guides-switcher.zip`. Install from the same URL again to update. Source and releases: [github.com/DuncanLevings/decky-game-guides-switcher](https://github.com/DuncanLevings/decky-game-guides-switcher). Its backend reads R4 from the built-in controller read-only, as the deck user, because Steam no longer passes buttons to plugins while a game is in front. In Desktop Mode it runs the KWin script above. In Gaming Mode the frontend finds the guide in Steam's running apps by the name Game Guides, and the backend moves it to the front of Steam's app order (`GAMESCOPECTRL_BASELAYER_APPID`), the list the Steam menu writes, so the controller follows; the next press moves it behind the game. Games keep reading the controller in the background, so the plugin also freezes the game while the guide is up and resumes it on the next press or any other switch (switch **Pause the game while the guide is up** off in its panel if a game misbehaves). Quick Access → Game Guides Switcher lists what Steam reports and what the last R4 press did. If the guide is not running it says so: start the shortcut first. Quick Access → Game Guides Switcher offers the same switch by hand. It uses undocumented Steam client functions, and a client update can break it. It has no progress store of its own.

## Acceptance and rollback

- Turn networking off. From Gaming Mode change the demo note, mark a step and switch back to play. Repeat 20 times with a long step midway down the screen. Record time to readable guide and time to responsive game. Check touch, keyboard, audio, accidental inputs and focus after sleep. Settings → Device info → Switch diagnostics measures only the browser's time to the next animation frame.
- Quit cleanly and return to Desktop Mode. Check **Continue**, the note and step. Clear the mark, edit the note and return to Gaming Mode offline after a normal restart. Check both changes. No imports between modes. If data differs, stop and compare profiles and URLs before editing.
- Disable or remove the KWin script in System Settings and the optional plugin in Decky. Remove the non-Steam shortcut and keep your Chrome profile and site data. Export a backup before clearing any browser storage.

## Build from the repo

Run `npm run build:deck` and `npm run test:deck` at the repository root. The kit is `deck/dist/GameGuides-Deck.zip`. This build is independent of GitHub Pages. The kit contains the launcher and the KWin toggle. The Decky plugin is built and released from its own repo. The guide itself downloads from Pages once online.
