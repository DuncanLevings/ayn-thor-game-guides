---
id: 000-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the game running on the Steam Deck, set options and mods, and learn the save rules before starting."
est: 40m
---

Everything that has to be right before the first battle: the install, the frame rate, bringing this guide up with R4, voices, the display warning and the save routine.

:::step{#000-setup-install-game kind=prep priority=required est=15m}
### Install Disgaea 5 Complete
The game is **Steam Deck Verified**: Valve checked that it runs, reads the Deck's controls and shows its button prompts with no changes. Use the settings Steam picks.

1. In Gaming Mode, open **Library**, find **Disgaea 5 Complete** and install it. Steam asks for about **20 GB** of free space.
2. Leave **Properties → Compatibility** as it is: don't force a Proton version. Players report stock Proton works and that Proton-GE breaks the intro movie.
3. Leave **Properties → General → Launch Options** empty, unless the Overlord step below adds one.
4. Launch it once. The intro movie plays normally with stock Proton, so nothing needs changing.
5. In **Quick Access (…) → Performance**, leave **Framerate Limit** off. The game is built for 60 FPS and holds it on the Deck with only occasional dips. Don't cap it at 30 or 45: a lower cap hasn't been checked with this game, and the first Disgaea PC port tied its game speed to the frame rate, so a cap could slow everything down.

If the intro movie ever shows a black screen with sound instead: close the game, then in Desktop Mode edit `config.ini` in `~/.local/share/Steam/steamapps/compatdata/803600/pfx/drive_c/users/steamuser/AppData/Roaming/Nippon Ichi Software, Inc/Disgaea 5 Complete/<number>/` (show hidden folders in Dolphin with **☰ → Show Hidden Files**) and change `SkipMovie=0` to `SkipMovie=1`.

Done when: the game reaches the title screen with the frame rate uncapped.
:::

:::step{#000-setup-container kind=prep priority=required est=10m deprecated="Android-only (GameNative container settings for the Odin 3 Portal); the Steam Deck uses Steam's default Proton, see 000-setup-install-game"}
### Match the container to the working Odin 3 setup
Retired: this step set up GameNative on Android. On the Steam Deck there is nothing to configure here.
:::

:::step{#000-setup-switching kind=prep priority=required est=3m verify="R4 with the guide and Disgaea was checked on the Deck (2026-12-17), but sleep and wake with Disgaea running has not been. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back to the game. This needs the Deck setup from this app's **Help → Using it alongside a game**: the Game Guides shortcut running and the Game Guides Switcher plugin installed.

1. Start the **Game Guides** shortcut first, then Disgaea. If Steam asks to quit an app, choose **Cancel**.
2. Press **R4**. The guide comes up, and in Gaming Mode Disgaea is paused (its music stops), so your button presses only reach the guide.
3. Press **R4** again. Disgaea carries on from the same moment.
4. Never use the Steam menu's **Exit Game** to switch: it closes the game.
5. Before putting the Deck to sleep, save at the base first. If the game ever comes back frozen or silent after sleep, that save means you lose nothing.

Done when: you've pressed R4 to bring the guide up in the game and again to go back, and the game carried on where it was.
:::

:::step{#000-setup-skip-intro kind=prep priority=required est=10m deprecated="The intro movie plays normally on the Deck with stock Proton (owner check, 2026-12-17); the black-screen fallback is in 000-setup-install-game"}
### Turn off the intro movie
On the Deck the intro movie can play as a black screen with sound, so the game looks stuck after the logos. Turning the movie off fixes it, and it's the game's only video.

1. Launch the game once so it creates its settings file. If it sits on a black screen, close it with the **Steam button → Exit Game**. Nothing is saved yet, so that's safe this one time.
2. Switch to **Desktop Mode** (**Steam button → Power → Switch to Desktop**) and open the **Dolphin** file manager. Press **Ctrl+H** to show hidden folders.
3. Open `~/.local/share/Steam/steamapps/compatdata/803600/pfx/drive_c/users/steamuser/AppData/Roaming/Nippon Ichi Software, Inc/Disgaea 5 Complete/` and the one numbered folder inside it. If the game is on a microSD card, start from that card's `steamapps` folder instead of `~/.local/share/Steam/steamapps`.
4. Copy `config.ini` as a backup. Open the original in **Kate** (right-click → **Open With**), change `SkipMovie=0` to `SkipMovie=1`, and save.
5. Go back to Gaming Mode (the **Return to Gaming Mode** icon on the desktop) and launch the game again.

Done when: the game reaches the title screen.
:::

:::step{#000-setup-options kind=prep priority=required est=5m}
### Set Japanese voices and the display
1. On the title screen, open **Options**.
2. Scroll to **Voice Language** (just below Auto-Scroll Speed, above BGM Volume) and set it to **Japanese**. Text stays English.
3. **Autosave** (further down the list) can stay on: it saves when you return to the base, which fits the save rules.
4. **Don't change the display mode (windowed or fullscreen) or the resolution.** On the Deck, switching the window mode makes the screen blink on and off and the game has to be restarted. Leave both exactly as the game starts them. If it happens anyway, quit from the game's own menu if you can, then start the game again.

Done when: a character speaks in Japanese with English text on screen, and the display settings are untouched.
:::

:::step{#000-setup-save-rules kind=info priority=required est=5m learn="hb:21-saves-and-retries"}
### Learn the save and retry rules
Read [Saves, retries and quitting](hb:21-saves-and-retries) once. In short:

1. Save at the base in **one main slot**; a step names any second slot.
2. Give Up or reload **only after a battle is lost**, never to reroll luck.
3. Quit from the game's own menu after saving, never with Steam's **Exit Game**, and let Steam finish syncing before you power off.

Done when: you've read the topic.
:::

:::step{#000-setup-cloud kind=prep priority=recommended est=2m grants="A copy of your saves if the device loses data"}
### Keep Steam Cloud on
Steam Cloud is your data-safety backup, nothing more. It's never used to undo an outcome.

1. In the game's **Properties → General**, make sure **Keep game saves in the Steam Cloud** is on (on by default).
2. After your first save, quit cleanly and check that the game's page shows its cloud status as up to date.

Done when: the first save has synced.
:::

:::step{#000-setup-overlord kind=prep priority=required est=20m when="mod:overlord-v3" verify="Proton loads a game's own dinput8.dll with this launch option, and another dinput8 mod for Disgaea 5 uses the same method on the Deck, but no one has reported Overlord Edition's hook running under Proton. To be confirmed while playing"}
### Install Overlord Edition V3
The mod loads through its own `dinput8.dll`, and Proton ignores that file unless a launch option tells it to use it.

1. Copy your **Overlord Edition V3** zip to the Deck (the old Steam guide link is gone), for example with a USB stick in Desktop Mode.
2. In **Desktop Mode**, open Steam → **Disgaea 5 Complete** → **Manage** → **Browse local files**. That opens the game folder, where `disgaea5.exe` is.
3. Unzip the mod so that `dinput8.dll` and `d5_runtime_core.dll` sit right next to `disgaea5.exe`, with the `plugins` and `mods` folders beside them and no extra wrapper folder.
4. In the game's **Properties → General → Launch Options**, enter exactly: `WINEDLLOVERRIDES="dinput8=n,b" %command%`
5. Optional: the mod fixes the intro movie only with `MovieType=1` in `config.ini` (its folder is in the install step's black-screen note). Set that only if the movie misbehaves with the mod. If the game hangs, set `SkipMovie=1` instead.
6. Launch and load into the base.

Done when: an Overlord-only feature shows up, such as **Return to Stage Select** in the battle menu of the first map.
:::

:::step{#000-setup-cd5e kind=prep priority=required est=15m when="mod:classic-enhanced" verify="CD5E is a plain file replacement, so Proton should run its executable like the original, but no one has reported CD5E on Linux or the Steam Deck. To be confirmed while playing"}
### Install Classic Disgaea 5 Enhanced and start fresh
CD5E only works on a new save, and this guide keys progress per game, so clear the guide's progress too.

1. In this guide: **Settings → Backup → Export**, then **More → Game settings → Reset progress for this game**. Then set **Classic Disgaea 5 Enhanced** as the active mod in **More → Game settings**.
2. With the game closed, switch to **Desktop Mode** and open Steam → **Disgaea 5 Complete** → **Manage** → **Browse local files**.
3. Back up the two original files, then copy the mod's files over them:
   - the mod's `disgaea5.exe` → the game folder itself;
   - the mod's `database_0.dat` → `Data/Database/` inside it.
4. Start a **new game**. Never load a save from another setup with this mod installed.

To remove the mod later: delete the two files and use **Properties → Installed Files → Verify integrity of game files** in Steam.

Done when: the new game starts with the mod's files in place.
:::
