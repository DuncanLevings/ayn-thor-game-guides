---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "RetroArch and mGBA on the Odin 3 Portal, save states locked out, reset on R3, and a clean way to quit."
est: 35m
deathRisk: low
---

Do this once before the first file. Afterwards no button or menu can save or load a state, R3 resets the game, and you know how to quit without losing a save. Menu names are from RetroArch 1.22.2; a newer version may move an item slightly.

:::step{#00-setup-rom-check kind=prep priority=required est=3m}
### Check the ROM is the unpatched US release
The whole guide (and the optional patch) is built on the North American ROM.

1. On your PC, open **PowerShell** in the folder that holds the ROM.
2. Run `Get-FileHash -Algorithm SHA1 "<rom file name>.gba"`.
3. Compare the result with `C735FDBB9E8ABE19E0C6A44708DF19ACC962E204`.
4. If it differs, you have another release or an already patched file. Find the right one before going on; nothing else in this guide fits another version.

Done when: the SHA-1 matches.
:::

::::step{#00-setup-install kind=prep priority=required est=5m}
### Install RetroArch and the mGBA core
1. On the Odin 3 Portal, open **retroarch.com** → **Download** → **Android**, and install the stable 64-bit (aarch64) build, 1.22.2 or newer.
2. Copy the ROM to the device, for example into a `ROMs/GBA` folder in internal storage.
3. Open RetroArch → **Main Menu** → **Online Updater** → **Core Downloader** → **Nintendo - Game Boy Advance (mGBA)**.
4. Go back to **Main Menu** → **Load Content**, open your ROM folder and pick the ROM. If asked, choose the **mGBA** core.
5. When the game boots, note the message at the bottom of the screen saying which controller was configured (for example "Odin Controller"). Write it down; it matters if a button ever stops working.
6. Open the RetroArch menu with the Android **Back** button and choose **Close Content**.

:::variant{when="mod:fe7-plus"}
Loading the plain ROM here is only a test. The next step makes the patched copy you'll actually play, with its own save file.
:::

Done when: the game reaches its title screen in the mGBA core, and you've closed it again.
::::

:::step{#00-setup-patch-rom kind=prep priority=required est=5m when="mod:fe7-plus"}
### Set up the FE7 Plus JP patch
RetroArch applies a UPS patch automatically when it sits next to the ROM with the same name. The plain ROM stays untouched.

1. From the FE7 Plus download, take **`FE7 (JP).ups`** from the FE7 folder. Not the one in the `Fixed` folder, and not the plain `FE7.ups`.
2. In your ROM folder on the device, make a **copy** of the checked US ROM and rename the copy to **`FE7 (JP).gba`**.
3. Put `FE7 (JP).ups` in the same folder.
4. **Load Content** → `FE7 (JP).gba`. A short on-screen message may confirm that the patch was applied.
5. Play every run on this copy. Its save file is separate from the plain ROM's, so don't switch setups mid-guide.

Done when: the patched copy boots to the title screen.
:::

:::step{#00-setup-save-lockdown kind=prep priority=required est=10m}
### Lock out save states, rewind and replays
Progress lives only in the game's own saves. This step removes every shortcut around them.

1. Open the RetroArch menu (**Back**) → **Settings** → **Input** → **Hotkeys**.
2. For each of these, highlight it and press **Start**. Start clears the controller button, so the entry shows no button afterwards:
   - **Load State**, **Save State**, **Next Save State Slot**, **Previous Save State Slot**
   - **Rewind**
   - **Play Replay**, **Record Replay**, **Halt Record/Replay**, **Save Replay Checkpoint**, **Prev Replay Checkpoint**, **Next Replay Checkpoint**, **Next Replay Slot**, **Previous Replay Slot**
3. In the same list, check that **Menu Toggle (Controller Combo)** and **Quit (Controller Combo)** are **None**. Never set either to Start + Select: that is part of the game's own reset combo.
4. **Settings** → **Frame Throttle** → **Rewind**: **Rewind Support** off.
5. **Settings** → **Saving**: **Auto Save State** off and **Auto Load State** off.
6. **Settings** → **User Interface** → **Menu Item Visibility** → **Quick Menu**: turn off **Show 'Save States' Submenu**, **Show 'Save/Load State'**, **Show 'Undo Save/Load State'** and **Show 'Replay Controls'**.
7. **Main Menu** → **Configuration File** → **Save Current Configuration**.

Done when: Load Content → the game → Back opens a Quick Menu with no save-state, undo or replay entries, and no hotkey in the list from step 2 shows a button.
:::

:::step{#00-setup-reset-button kind=prep priority=required est=3m}
### Bind Reset Content to R3
This is your reset after a death: one press, straight back to the title screen.

1. **Settings** → **Input** → **Hotkeys** → **Reset Content**.
2. When it asks for input, press **R3** (click the right stick). GBA games never read the stick buttons.
3. Leave **Hotkey Enable** empty. If you'd rather need two buttons for a reset, set Hotkey Enable to **L2**, but then every hotkey needs L2 held, and you must check that **Back** still opens the menu.
4. **Main Menu** → **Configuration File** → **Save Current Configuration**.

Done when: Reset Content shows R3.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=5m}
### Learn the reset and the clean exit
1. Load the game and wait for the title screen.
2. Press **R3**. The game restarts from the boot logos. That's the reset you'll use.
3. The game's own reset is the fallback: hold exactly **A + B + Start + Select** (or **L + R + A + B**) together, nothing else. Try it once from the title screen.
4. To quit: **Back** → **Close Content**, then leave RetroArch from its **Main Menu** → **Quit**. Never swipe RetroArch away from Android's recent apps while a game is loaded; the last in-game save can be lost.
5. After every in-game save, wait about 10 seconds before leaving RetroArch. RetroArch writes the game's save to storage every 10 seconds.

Done when: you've reset once with R3, once with the button combo, and quit once through Close Content.
:::

:::step{#00-setup-app-switching kind=prep priority=recommended est=4m}
### Keep RetroArch alive while you read the guide
You'll switch between the game and this guide many times per session.

1. Android **Settings** → **Apps** → **RetroArch** → **Battery** (on some versions **App battery usage**) → **Unrestricted**.
2. Load the game, wait for the title screen, then switch to this guide through recent apps and back again.
3. The game should be paused while you're away and continue from the same screen.
4. If RetroArch reloads or the game restarts instead, from then on make an in-game save (or a Suspend in a chapter) before long reads, and tell the guide's maintainer what happened.

Done when: you've switched away and back once and the game continued where it was.
:::

::::step{#00-setup-save-slots kind=prep priority=required est=2m}
### Plan which save file each run uses
The game has three save files plus one suspend save, and every run in this guide is a separate file.

:::variant{when="!mod:fe7-plus"}
1. **File 1:** Run 1 (Lyn's tale into Eliwood's tale, Normal).
2. **File 2:** Run 2 (Lyn's tale on Hard into Hector's tale).
3. **File 3:** Run 3 (Lyn's tale on Hard into Hector Hard Mode).
4. Run 4 (Eliwood Hard), if you play it, goes into file 1 once Run 1 is finished.
:::

:::variant{when="mod:fe7-plus"}
1. **File 1:** Run A (Lyn's tale on Hard, then stop).
2. **File 2:** Run B (Lyn's tale on Hard into Hector Hard Mode).
3. **File 3:** Run C (Eliwood's tale on Hard).
:::

Never start a new game on a file that holds a run still in progress: starting over a file erases it.

Done when: you know which file each run goes in.
::::

:::step{#00-setup-sound-room-unlocked kind=collect priority=optional est=1m collects="sound-room-unlocked" when="mod:fe7-plus"}
### Tick the Sound Room as complete
FE7 Plus unlocks every Sound Room track from the start, so there's nothing to collect track by track.

1. From the title screen, open **Extras** → **Sound Room** once, to see it's unlocked.

Done when: the Sound Room opens with its tracks listed.
:::
