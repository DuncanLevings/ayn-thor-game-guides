---
id: 000-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the game running on the Thor, set options and mods, and learn the save rules before starting."
est: 45m
---

Everything that has to be right before the first battle: the runtime, the intro-movie fix, the active mod, voices and the save routine. The game runs on the top screen; keep this guide on the bottom screen.

:::step{#000-setup-install-game kind=prep priority=required est=20m}
### Install GameNative and Disgaea 5 Complete
GameNative runs Steam games on Android and has the only direct Thor reports for this game.

1. Install **GameNative** on the Thor from its GitHub releases page (version 1.1.1 or newer, so mod import is available).
2. Open it and sign in to **Steam**.
3. Find **Disgaea 5 Complete** in your library and install it. It needs about **20 GB** of free storage.

Done when: Disgaea 5 Complete shows as installed in GameNative.
:::

:::step{#000-setup-container kind=prep priority=required est=10m verify="Setup guides confirm the Edit container tabs (General, Graphics, Environment, Advanced) and the Graphics driver label. The other labels come from the shared Thor configs, not the app's screens, so they may read differently. To be confirmed while playing"}
### Match the container to the working Thor setup
Three Thor players rated the game 5/5 at about 60 FPS with these settings. GameNative may already apply them as a known config.

1. In GameNative, open Disgaea 5 Complete's settings (**Edit container**).
2. Check or set:
   - **Wine / Proton version**: proton-10.0-arm64ec (the newest arm64ec build offered).
   - **Emulator**: FEXCore.
   - **Graphics driver**: Wrapper, with a **Turnip** driver selected.
   - **DirectX wrapper**: DXVK.
   - **Steam Input**: off. The game supports controllers natively.
   - **CPU cores**: leave all 8 selected.
   - **Launch arguments**: `-windowed -noborder`. Fullscreen got stuck for one Thor player; borderless avoids it.
3. Optional: on the **Environment** tab, add the variable `DXVK_FRAME_RATE=60`. The game is capped at 60 FPS anyway; this just steadies frame pacing.

Done when: the settings match the list and are saved.
:::

:::step{#000-setup-skip-intro kind=prep priority=required est=10m verify="Only one source, the GameNative pull request that added Import/Export Files (merged September 2026), describes these menus. To be confirmed while playing"}
### Turn off the intro movie
Two Thor players could only start the game with the intro movie off. Without it, the game can hang on a black screen after the logos.

1. Launch the game once so it creates its settings folder. If it hangs on a black screen, close it from GameNative.
2. In the game's menu in GameNative, choose **Export Files**. Use the **AppData / Roaming** shortcut, open `Nippon Ichi Software, Inc\Disgaea 5 Complete\<number>\`, tick `config.ini` and export it. It lands in `Download/GameNative/<game name>/` on the Thor.
3. Open that copy in any Android text editor, set `SkipMovie=1` and save.
4. Choose **Import Files**, pick the edited `config.ini`, go back to the same folder through **AppData / Roaming**, tick **Replace existing files** and import.
5. Launch again.

Done when: the game reaches the title screen.
:::

:::step{#000-setup-overlord kind=prep priority=required est=20m when="mod:overlord-v3" verify="No source documents a DLL override in GameNative. Import Files can't copy folders, so the plugins and mods folders depend on the per-game mod import. To be confirmed while playing"}
### Install Overlord Edition V3
The mod loads through its own `dinput8.dll`, and Wine ignores that file unless told to use it.

1. Use your own copy of the **Overlord Edition V3** zip (the old Steam guide link is gone).
2. In GameNative, import the mod files into Disgaea 5 Complete's game folder (the per-game **Mods** import in 1.1.1+): `dinput8.dll`, `d5_runtime_core.dll`, the `plugins` folder and the `mods` folder, keeping the folder layout from the zip.
3. In **Edit container → Environment**, add the variable `WINEDLLOVERRIDES=dinput8=n,b`.
4. Optional: to see the intro movie again, set `MovieType=1` in `config.ini`. The mod fixes the movie only in that mode. If the game hangs, put `SkipMovie=1` back.
5. Launch and load into the base.

Done when: an Overlord-only feature shows up, such as **Return to Stage Select** in the battle menu of the first map.
:::

:::step{#000-setup-cd5e kind=prep priority=required est=15m when="mod:classic-enhanced" verify="Import Files comes from one source (GameNative pull request 1992). To be confirmed while playing"}
### Install Classic Disgaea 5 Enhanced and start fresh
CD5E only works on a new save, and this guide keys progress per game, so clear the guide's progress too.

1. In this guide: **Settings → Backup → Export**, then **More → Game settings → Reset progress for this game**. Then set **Classic Disgaea 5 Enhanced** as the active mod in **More → Game settings**.
2. In GameNative, use **Import Files** with **Replace existing files** ticked: put the mod's `disgaea5.exe` in the **Game Directory**, and its `database_0.dat` in the game directory's `Data/Database` folder.
3. Start a **new game**. Never load a vanilla or Overlord save with CD5E installed.

To remove the mod later: delete the two files and verify the game files in Steam.

Done when: the new game starts with the mod's files in place.
:::

:::step{#000-setup-options kind=prep priority=required est=5m}
### Set Japanese voices and the display
1. On the title screen, open **Options**.
2. Scroll to **Voice Language** (just below Auto-Scroll Speed, above BGM Volume) and set it to **Japanese**. Text stays English.
3. Leave the display in the borderless window from the launch arguments. Don't switch between windowed and fullscreen in-game; switching can freeze the game under Wine.

Done when: a character speaks in Japanese with English text on screen.
:::

:::step{#000-setup-save-rules kind=info priority=required est=5m learn="hb:21-saves-and-retries"}
### Learn the save and retry rules
Read [Saves, retries and quitting](hb:21-saves-and-retries) once. In short:

1. Save at the base in **one main slot**; a step names any second slot.
2. Give Up or reload **only after a battle is lost**, never to reroll luck.
3. Quit from the game's menu and let GameNative finish syncing before leaving it.

Done when: you've read the topic.
:::

:::step{#000-setup-cloud kind=prep priority=recommended est=2m grants="A copy of your saves if the Thor loses data"}
### Keep Steam Cloud on
Steam Cloud is your data-safety backup, nothing more. It's never used to undo an outcome.

1. In GameNative, make sure cloud saves are enabled for Disgaea 5 Complete (on by default).
2. After your first save, quit cleanly and check that GameNative reports the sync.

Done when: the first save has synced.
:::
