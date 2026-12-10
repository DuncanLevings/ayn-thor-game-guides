---
id: 000-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the game running on the Odin 3 Portal, set options and mods, and learn the save rules before starting."
est: 45m
---

Everything that has to be right before the first battle: the runtime, the intro-movie fix, switching between the game and this guide, voices and the save routine.

:::step{#000-setup-install-game kind=prep priority=required est=20m}
### Install GameNative and Disgaea 5 Complete
GameNative runs Steam games on Android. It has the only Odin 3 reports for this game, and its current version picks the right graphics driver for this chip by itself.

1. Install **GameNative** from its GitHub releases page: **version 1.4.1 or newer**. The menu names in this guide come from 1.4.1; older builds can differ.
2. Open it and sign in to **Steam**.
3. Find **Disgaea 5 Complete** in your library and install it. It needs about **20 GB** of free storage.

Done when: Disgaea 5 Complete shows as installed in GameNative.
:::

:::step{#000-setup-container kind=prep priority=required est=10m verify="These settings come from Odin 3 players' reports (5/5 at about 62 FPS); no one has reported on the Portal itself or on GameNative 1.3 or newer. If the graphics driver on a fresh container isn't Turnip Gen8 V30, GameNative didn't recognise the chip as 8 Elite class, so select it by hand. To be confirmed while playing"}
### Match the container to the working Odin 3 setup
Odin 3 players (same chip family) rated the game 5/5 at about 62 FPS with these settings. Older GameNative versions failed to open it on this chip; the Gen8 graphics driver is what changed that.

1. In GameNative, open Disgaea 5 Complete's settings (**Edit container**).
2. Check or set, tab by tab:
   - **General → Wine Version**: **proton-9.0-x86_64**. Every working Odin 3 report used it. If the game won't start with it, try the default arm64ec build instead.
   - **General → Exec Arguments**: `-windowed -noborder`. Fullscreen got stuck for some players; borderless avoids it.
   - **Emulation**: nothing to set. The 64-bit emulator row follows the Wine build by itself: an x86_64 build uses Box64.
   - **Graphics → Graphics driver**: Wrapper, with **Turnip Gen8 V30** selected. GameNative picks it by default on this chip.
   - **Graphics → DX Wrapper**: DXVK (2.4.1-gplasync, the default here).
   - **Controller → Use Steam Input**: off. The game supports controllers natively.
   - **Advanced → Processor Affinity**: leave all 8 cores ticked.
3. Optional: on the **Environment** tab, add the variable `DXVK_FRAME_RATE=60`. The game is capped at 60 FPS anyway; this just steadies frame pacing.

Done when: the settings match the list and are saved.
:::

:::step{#000-setup-switching kind=prep priority=required est=3m verify="GameNative's code pauses and resumes the game this way, but no one has reported switching apps mid-game with Disgaea 5. If the picture, sound or controller doesn't come back, switch to Suspend until Resume button and tap Resume. To be confirmed while playing"}
### Set up switching to this guide
You'll switch between the game and this guide through **recent apps**. GameNative pauses a game whenever you leave it. By default it then waits for you to tap **Resume**; set it to resume by itself instead.

1. In **Edit container → General**, set **Suspend Behavior** to **Suspend and auto-resume**. Don't use **Never suspend**: the game would keep running and draining battery while you read.
2. Save the container.
3. Later, in the game: switch to this guide, then back. Disgaea is turn-based, so pausing mid-battle loses nothing.

Done when: the setting is saved. After your first switch in the game, the game picks up where it was.
:::

:::step{#000-setup-skip-intro kind=prep priority=required est=10m}
### Turn off the intro movie
Players on older Snapdragon 8 Gen 2 handhelds could only start the game with the intro movie off; without it, the game can hang on a black screen after the logos. The Odin 3 reports don't say whether the movie plays, so turn it off first.

1. Launch the game once so it creates its settings folder. If it hangs on a black screen, close it from GameNative.
2. In the game's menu in GameNative, choose **Export Files**. Use the **AppData / Roaming** shortcut, open `Nippon Ichi Software, Inc\Disgaea 5 Complete\<number>\`, tick `config.ini` and export it. It lands in `Download/GameNative/<game name>/` on the device.
3. Keep a copy of the original. Open the exported file in any Android text editor, change `SkipMovie=0` to `SkipMovie=1`, and save it under the same name.
4. Choose **Import Files**, pick the edited `config.ini`, go back to the **same numbered folder** through **AppData / Roaming**, tick **Replace existing files** and import.
5. Launch again.

Done when: the game reaches the title screen.
:::

:::step{#000-setup-options kind=prep priority=required est=5m}
### Set Japanese voices and the display
1. On the title screen, open **Options**.
2. Scroll to **Voice Language** (just below Auto-Scroll Speed, above BGM Volume) and set it to **Japanese**. Text stays English.
3. **Autosave** (further down the list) can stay on: it saves when you return to the base, which fits the save rules.
4. Leave the display in the borderless window from the launch arguments. Don't switch between windowed and fullscreen in-game; switching can freeze the game under Wine.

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

:::step{#000-setup-cloud kind=prep priority=recommended est=2m grants="A copy of your saves if the device loses data"}
### Keep Steam Cloud on
Steam Cloud is your data-safety backup, nothing more. It's never used to undo an outcome.

1. In GameNative, make sure cloud saves are enabled for Disgaea 5 Complete (on by default).
2. After your first save, quit cleanly and check that GameNative reports the sync.

Done when: the first save has synced.
:::

:::step{#000-setup-overlord kind=prep priority=required est=20m when="mod:overlord-v3" verify="The install steps are confirmed from GameNative's source, but no one has reported the mod's DLL hook running under GameNative on any handheld. To be confirmed while playing"}
### Install Overlord Edition V3
The mod loads through its own `dinput8.dll`, and Wine ignores that file unless told to use it.

1. Copy your **Overlord Edition V3** zip to the device (the old Steam guide link is gone).
2. In GameNative, open the game's menu: **Manage Nexus Mods → Import → Import mod from device → Choose archive**, and pick the zip. Despite the name, this takes local zips and folders.
3. Set the target to **Game Directory** and check the placement preview. It must put `dinput8.dll` and `d5_runtime_core.dll` right next to `disgaea5.exe`, with the `plugins` and `mods` folders beside them and no extra wrapper folder. If it doesn't, use **Advanced placement → Custom**.
4. Choose **Apply mod**. Enabling it without applying copies nothing.
5. In **Edit container → Environment**, tap the **+** icon (**New Environment Variable**): Name `WINEDLLOVERRIDES`, Value `dinput8=n,b`, without quotes. If the variable already exists, add `dinput8=n,b` to its value, separated by a semicolon. Save the container.
6. Optional: to see the intro movie again, set `MovieType=1` in `config.ini`. The mod fixes the movie only in that mode. If the game hangs, put `SkipMovie=1` back.
7. Launch and load into the base.

Done when: an Overlord-only feature shows up, such as **Return to Stage Select** in the battle menu of the first map.
:::

:::step{#000-setup-cd5e kind=prep priority=required est=15m when="mod:classic-enhanced" verify="The file replacement is confirmed from GameNative's source, but no one has reported CD5E's executable running under GameNative on any handheld. To be confirmed while playing"}
### Install Classic Disgaea 5 Enhanced and start fresh
CD5E only works on a new save, and this guide keys progress per game, so clear the guide's progress too.

1. In this guide: **Settings → Backup → Export**, then **More → Game settings → Reset progress for this game**. Then set **Classic Disgaea 5 Enhanced** as the active mod in **More → Game settings**.
2. With the game closed, back up the two original files with **Export Files**. Then use **Import Files** twice, ticking **Replace existing files** each time:
   - the mod's `disgaea5.exe` → **Game Directory**;
   - the mod's `database_0.dat` → **Game Directory → Data → Database**.

   Import them separately: one import puts every picked file in one folder.
3. Start a **new game**. Never load a save from another setup with this mod installed.

To remove the mod later: delete the two files and verify the game files in Steam.

Done when: the new game starts with the mod's files in place.
:::
