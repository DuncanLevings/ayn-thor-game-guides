---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Patch the game once on a PC, run it in RetroArch with mGBA from an empty save, lock out save states, reset on R3 and quit cleanly."
est: 40m
deathRisk: low
---

Do this once, before the first file. When you're done, you'll be playing a checked copy of The Lightning Hack with every tale and Hard open. No button or menu can save or load a state, R3 resets the game, and you know how to quit without losing a save.

:::step{#00-setup-rom-check kind=prep priority=required est=3m}
### Check the original ROM is the clean US release
The Lightning Hack only patches correctly onto the unmodified North American *Fire Emblem* ROM.

1. On your PC, open **PowerShell** in the folder that holds the ROM.
2. Run `Get-FileHash -Algorithm SHA1 "<rom file name>.gba"`.
3. Compare the result with `C735FDBB9E8ABE19E0C6A44708DF19ACC962E204`.
4. If it differs, the ROM is another region, a bad copy or already patched. Get the right one before going on: the patch fails or the game glitches on any other.

Done when: the SHA-1 matches.
:::

:::step{#00-setup-patch-rom kind=prep priority=required est=10m learn="hb:07-units-and-growth#hard-mode-bonus"}
### Patch The Lightning Hack onto a copy of the ROM
Patch once on the PC, so the device only ever gets a finished, checked file.

1. Open the hack's thread on Fire Emblem Universe (`feuniverse.us/t/36315`) and download **`Fire Emblem 7 - The Lightning Hack.7z`** from its download link (the guide is written for the build whose files are dated 27 April 2026, and its checksums below are for that build). Extract it with **7-Zip**.
2. The archive holds four patches. Take **`Fire Emblem 7 - The Lightning Hack [LEM-HMB].ups`**: it's the one with Hard Mode bonus levels on every tale and random growths. The other three aren't the build this guide is written for.
3. In a PC browser, open **ROM Patcher JS** (`www.marcrobledo.com/RomPatcher.js`). It runs in the browser, so your files aren't uploaded.
4. **ROM file:** the checked clean ROM. **Patch file:** the `[LEM-HMB].ups`. Click **Apply patch** and save the result.
5. Rename the result to **`Fire Emblem 7 Lightning.gba`**. Never rename it again once you've played: RetroArch names the save after the ROM, and a renamed ROM won't find its save.
6. Check it: in PowerShell, `Get-FileHash -Algorithm SHA1 "Fire Emblem 7 Lightning.gba"` must give `709B8F1E42CDEAAFAAEF39398CE44D2A03DA4B94`. If you load the file in ROM Patcher JS's ROM box, it shows CRC32 `c5d69bf1`. The file is 22,278,900 bytes, bigger than a normal cartridge, and that's expected.
7. If the check fails, patch again from the clean ROM, never from a patched copy. A CRC32 of `54519749` means you used the plain patch instead of `[LEM-HMB]`. Any other value with the right patch means the download is a newer build than this guide covers: most of the guide will still hold, but enemy and item details may differ.

Done when: the patched ROM's SHA-1 (or CRC32) matches.
:::

:::step{#00-setup-install kind=prep priority=required est=6m}
### Install RetroArch and the mGBA core
1. In Gaming Mode, open the **Store**, find **RetroArch** (free) and install it. On its store page, also add the free DLC **RetroArch - mGBA**: that's the GBA core, and Steam installs it with RetroArch.
2. Copy **`Fire Emblem 7 Lightning.gba`** to the Deck, for example into a `ROMs/GBA` folder in your home folder (`/home/deck/ROMs/GBA`). In Desktop Mode, a USB stick and the **Dolphin** file manager do it. The device never needs the clean ROM or the patch.
3. Launch RetroArch from your Library; it opens in its own menu. Set its menu button before loading anything: **Settings** → **Input** → **Hotkeys** → **Menu Toggle**, then press **L3** (click the left stick) when asked. GBA games never read the stick buttons, and Steam keeps the Steam and Quick Access buttons for itself. Then **Main Menu** → **Configuration File** → **Save Current Configuration**.

Done when: RetroArch opens with Menu Toggle on L3, and the ROM is on the Deck.
:::

:::step{#00-setup-empty-save kind=prep priority=required est=5m learn="hb:12-tales-and-modes#starting-a-tale"}
### Start from an empty save
The Lightning Hack stores units differently from the original game, so a save from the original or from another hack breaks this one. It needs no unlock save either: a fresh save already offers every tale and Hard.

1. Make sure no file called `Fire Emblem 7 Lightning.srm` is in RetroArch's save folder (**Settings** → **Directory** → **Save Files**; if it shows **Default**, look next to the ROM). Delete it only if it came from somewhere else.
2. **Main Menu** → **Load Content**, open the ROM folder and pick the ROM. If asked, choose the **mGBA** core.
3. When it boots, note the message at the bottom of the screen naming the controller that was configured. It matters if a button ever stops working.
4. On the title screen choose **New Game** (and **file 1** if it asks for a file). A screen offering **Lyn**, **Eliwood** and **Hector**, each with **Normal** and **Hard**, must appear. Don't start: press **B** until you're back on the title screen.
5. **L3** → **Close Content**.

The Sound Room is already full on a fresh save, because the hack opens every song from the start ([Sound Room](hb:16-sound-room-and-extras#sound-room)).

Done when: New Game offers every tale with a Hard option, and you've closed the game without starting one.
:::

:::step{#00-setup-save-lockdown kind=prep priority=required est=10m}
### Lock out save states, rewind and replays
Your progress lives only in the game's own saves. This step removes every shortcut around them.

1. RetroArch menu (**L3**) → **Settings** → **Input** → **Hotkeys**.
2. Clear each of these: highlight it and press **Start**, so it shows no button:
   - **Load State**, **Save State**, **Next Save State Slot**, **Previous Save State Slot**
   - **Rewind**
   - **Play Replay**, **Record Replay**, **Halt Record/Replay**, **Save Replay Checkpoint**, **Prev Replay Checkpoint**, **Next Replay Checkpoint**, **Next Replay Slot**, **Previous Replay Slot** (skip any your version doesn't list)
3. In the same list, **Menu Toggle (Controller Combo)** and **Quit (Controller Combo)** must be **None**. Never use Start + Select for either: it's part of the game's own reset.
4. **Settings** → **Frame Throttle** → **Rewind**: **Rewind Support** off.
5. **Settings** → **Saving**: **Auto Save State** off and **Auto Load State** off. Check that **SaveRAM Autosave Interval** shows **10 seconds**: that's how often the game's own save reaches storage.
6. **Settings** → **User Interface** → **Menu Item Visibility** → **Quick Menu**: turn off **Show 'Save States' Submenu**, **Show 'Save/Load State'**, **Show 'Undo Save/Load State'** and **Show 'Replay Controls'**.
7. **Main Menu** → **Configuration File** → **Save Current Configuration**.

Done when: with the game loaded, **L3** opens a Quick Menu with no save-state, undo or replay entries, and nothing in the step 2 list shows a button.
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

:::step{#00-setup-reset-button kind=prep priority=required est=3m learn="hb:01-basics#controls-ui"}
### Bind Reset Content to R3
This is your reset after a death: one press, back to the opening logos.

1. **Settings** → **Input** → **Hotkeys** → **Reset Content**.
2. When it asks for input, press **R3** (click the right stick). GBA games never read the stick buttons.
3. Leave **Hotkey Enable** empty. If you'd rather need two buttons, set it to **L2**; every hotkey then needs L2 held, so check that **L2 + L3** opens the menu.
4. Check that no hotkey sits on **L**, **R**, **Start** or **Select**. The game uses all four. In this hack, **Select** on the map shows every tile the enemies can reach, and holding **L** as a fight starts swaps the battle animations for that fight.
5. **Main Menu** → **Configuration File** → **Save Current Configuration**.

Done when: Reset Content shows R3 and no hotkey uses L, R, Start or Select.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=5m learn="hb:04-permadeath-and-resets#resetting"}
### Learn the reset and the clean exit
1. Load the game and wait for the title screen.
2. Press **R3**. The game restarts from the opening logos. That's the reset you'll use after a death.
3. The game's own soft reset is the fallback: hold exactly **A + B + Start + Select** together (or **L + R + A + B**). Try it once from the title screen.
4. To quit: **L3** → **Close Content**, then **Main Menu** → **Quit RetroArch**. Never close it with the **Steam button** → **Exit Game** while a game is loaded: that force-closes RetroArch, and the last in-game save can be lost.
5. After every in-game save, wait about 10 seconds before quitting, so RetroArch's 10-second autosave has written it to storage.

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

:::step{#00-setup-save-files kind=prep priority=required est=2m learn="hb:03-playthrough-plan#the-runs,hb:04-permadeath-and-resets#suspend-and-saves"}
### Plan which save file each run uses
The game keeps three save files plus one suspend save. Each run lives on its own file:

1. **File 1:** Run 1, Lyn's tale on Hard, then Eliwood's tale on Hard straight on.
2. **File 2:** Run 2, Lyn's tale on Hard again, then Hector's tale on Hard straight on, started as a new game later.
3. **File 3:** spare. Leave it empty.

Never start a new game on a file that holds a run in progress: it erases that run.

Done when: you know which file each run goes in.
:::
