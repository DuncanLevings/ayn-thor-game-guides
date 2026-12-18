---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "RetroArch and mGBA on the Steam Deck, save states locked out, reset on R3, and a clean way to quit."
est: 35m
deathRisk: low
---

Do this once before the first file. Afterwards no button or menu can save or load a state, R3 resets the game, and you know how to quit without losing a save. Menu names are from RetroArch 1.22.2; Steam's build may put an item slightly elsewhere.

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
1. In Gaming Mode, open the **Store**, find **RetroArch** (free) and install it. On its store page, also add the free DLC **RetroArch - mGBA**: that's the GBA core, and Steam installs it with RetroArch.
2. Copy the ROM to the Deck, for example into a `ROMs/GBA` folder in your home folder (`/home/deck/ROMs/GBA`). In Desktop Mode, a USB stick and the **Dolphin** file manager do it.
3. Launch RetroArch from your Library; it opens in its own menu. Set its menu button before loading anything: **Settings** → **Input** → **Hotkeys** → **Menu Toggle**, then press **L3** (click the left stick) when asked. GBA games never read the stick buttons, and Steam keeps the Steam and Quick Access buttons for itself. Then **Main Menu** → **Configuration File** → **Save Current Configuration**.
4. Go back to **Main Menu** → **Load Content**, open your ROM folder and pick the ROM. If asked, choose the **mGBA** core.
5. When the game boots, note the message at the bottom of the screen saying which controller was configured. Write it down; it matters if a button ever stops working.
6. Press **L3** to open the RetroArch menu and choose **Close Content**.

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

1. Open the RetroArch menu (**L3**) → **Settings** → **Input** → **Hotkeys**.
2. For each of these, highlight it and press **Start**. Start clears the controller button, so the entry shows no button afterwards:
   - **Load State**, **Save State**, **Next Save State Slot**, **Previous Save State Slot**
   - **Rewind**
   - **Play Replay**, **Record Replay**, **Halt Record/Replay**, **Save Replay Checkpoint**, **Prev Replay Checkpoint**, **Next Replay Checkpoint**, **Next Replay Slot**, **Previous Replay Slot** (skip any your version doesn't list)
3. In the same list, check that **Menu Toggle (Controller Combo)** and **Quit (Controller Combo)** are **None**. Never set either to Start + Select: that is part of the game's own reset combo.
4. **Settings** → **Frame Throttle** → **Rewind**: **Rewind Support** off.
5. **Settings** → **Saving**: **Auto Save State** off and **Auto Load State** off.
6. **Settings** → **User Interface** → **Menu Item Visibility** → **Quick Menu**: turn off **Show 'Save States' Submenu**, **Show 'Save/Load State'**, **Show 'Undo Save/Load State'** and **Show 'Replay Controls'**.
7. **Main Menu** → **Configuration File** → **Save Current Configuration**.

Done when: Load Content → the game → **L3** opens a Quick Menu with no save-state, undo or replay entries, and no hotkey in the list from step 2 shows a button.
:::

:::step{#00-setup-keyboard-lockdown kind=prep priority=required est=8m}
### Clear the keyboard keys for save states
RetroArch also answers keyboard keys (F2 saves a state, F4 loads one, R rewinds), and the Steam Deck can send keys through Steam Input or its on-screen keyboard. Clearing the buttons didn't touch these, so clear them in RetroArch's settings file.

1. Quit cleanly: **L3** → **Close Content** (if a game is loaded), then **Main Menu** → **Quit RetroArch**. RetroArch rewrites its settings file when it quits, so edit only while it's closed.
2. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**) and open the **Dolphin** file manager. Press **Ctrl+H** to show hidden folders.
3. Search your home folder for `retroarch.cfg`. If more than one turns up, use the one changed most recently: RetroArch just saved it.
4. Open it in **Kate** (right-click → **Open With**). Find these five lines and change each value to `"nul"`, so they read like `input_save_state = "nul"`:
   - `input_save_state`, `input_load_state`
   - `input_state_slot_increase`, `input_state_slot_decrease`
   - `input_rewind`
5. Save the file and go back to Gaming Mode (the **Return to Gaming Mode** icon on the desktop).
6. In Steam's controller settings for RetroArch, never map a button or back paddle to **F2**, **F4**, **F6**, **F7** or **R**.

Done when: in RetroArch, **Settings** → **Input** → **Hotkeys** shows neither a key nor a button for Save State, Load State, the two slot entries and Rewind.
:::

:::step{#00-setup-reset-button kind=prep priority=required est=3m}
### Bind Reset Content to R3
This is your reset after a death: one press, straight back to the title screen.

1. **Settings** → **Input** → **Hotkeys** → **Reset Content**.
2. When it asks for input, press **R3** (click the right stick). GBA games never read the stick buttons.
3. Leave **Hotkey Enable** empty. If you'd rather need two buttons for a reset, set Hotkey Enable to **L2**, but then every hotkey needs L2 held, so the menu becomes **L2 + L3**.
4. **Main Menu** → **Configuration File** → **Save Current Configuration**.

Done when: Reset Content shows R3.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=5m}
### Learn the reset and the clean exit
1. Load the game and wait for the title screen.
2. Press **R3**. The game restarts from the boot logos. That's the reset you'll use.
3. The game's own reset is the fallback: hold exactly **A + B + Start + Select** (or **L + R + A + B**) together, nothing else. Try it once from the title screen.
4. To quit: **L3** → **Close Content**, then **Main Menu** → **Quit RetroArch**. Never close it with the **Steam button** → **Exit Game** while a game is loaded: that force-closes RetroArch, and the last in-game save can be lost.
5. After every in-game save, wait about 10 seconds before leaving RetroArch. RetroArch writes the game's save to storage every 10 seconds.

Done when: you've reset once with R3, once with the button combo, and quit once through Close Content.
:::

:::step{#00-setup-app-switching kind=prep priority=recommended est=4m verify="R4 switching and pausing were checked on the Deck with Disgaea 5 Complete on 2026-12-17, not yet with RetroArch, and sleep and wake with it running has not been checked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back to it. This needs the Deck setup in this app's **Help → Using it alongside a game**: the Game Guides shortcut running and the Game Guides Switcher plugin installed.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. At the title screen, press **R4**. The guide comes up, and in Gaming Mode the game is paused, so your buttons only reach the guide. Press **R4** again: the game carries on from the same screen, with sound and buttons working.
3. In a chapter, bring the guide up during your own turn, never during the enemy phase or a battle animation. In Desktop Mode the game isn't paused, so the enemy phase would play out unseen.
4. Never use the Steam menu's **Exit Game** to switch: it closes RetroArch and can lose unsaved progress.
5. Before putting the Deck to sleep, save or choose **Suspend** on the map menu, then wait about 10 seconds so RetroArch writes it to storage.
6. If the game ever comes back frozen or silent, press **R3** and continue from the suspend or your last save.

Done when: you've pressed R4 to bring the guide up in the game and again to go back, and the game carried on where it was.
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
