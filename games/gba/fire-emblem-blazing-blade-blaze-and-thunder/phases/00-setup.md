---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Patch the game once on a PC, install the unlock save, run it in RetroArch with mGBA, lock out save states, reset on R3 and quit cleanly."
est: 45m
deathRisk: low
---

Do this once, before the first file. Afterwards you play a checked copy of Blaze and Thunder with every tale and Hard open, no button or menu can save or load a state, R3 resets the game, and you know how to quit without losing a save.

:::step{#00-setup-rom-check kind=prep priority=required est=3m}
### Check the original ROM is the clean US release
Blaze and Thunder only patches correctly onto the unmodified North American *Fire Emblem* ROM.

1. On your PC, open **PowerShell** in the folder that holds the ROM.
2. Run `Get-FileHash -Algorithm SHA1 "<rom file name>.gba"`.
3. Compare the result with `C735FDBB9E8ABE19E0C6A44708DF19ACC962E204`.
4. If it differs, the ROM is another region, a bad copy or already patched. Get the right one before going on: the patch fails or the game glitches on any other.

Done when: the SHA-1 matches.
:::

:::step{#00-setup-patch-rom kind=prep priority=required est=10m}
### Patch Blaze and Thunder onto a copy of the ROM
Patch once on the PC, so the device only ever sees a finished, checked file.

1. On the hack's download page (`anarch16sync.itch.io/fe-blaze-and-thunder`) download both files: **Fire Emblem 7 - Blaze and Thunder v2.3** and **Unlocked Modes Save**. If the first arrives as a zip, unzip it and take **`Fire Emblem 7 Blaze and Thunder.ups`**. Keep the save file (**`FE7_Blaze-Thunder_v2.sav`**) for the next step but one.
2. In a PC browser, open **ROM Patcher JS** (`www.marcrobledo.com/RomPatcher.js`). It works inside the browser; your files aren't uploaded.
3. **ROM file:** the checked clean ROM. **Patch file:** the `.ups`. Click **Apply patch** and save the result.
4. Rename the result to **`Fire Emblem 7 Blaze and Thunder.gba`**. Never rename it again once you've played: RetroArch names the save after the ROM, and a renamed ROM won't find its save.
5. Check it: in PowerShell, `Get-FileHash -Algorithm SHA1 "Fire Emblem 7 Blaze and Thunder.gba"` must give `BA30132B744A7410C1E4CBBAC27C419584E5BA4F`. ROM Patcher JS shows the same file's CRC32 as `2b59a944` if you load it in the ROM box. The file is 18,626,168 bytes, bigger than a normal cartridge; that's expected.
6. If the check fails, patch again from the clean ROM, not from a patched copy.

Done when: the patched ROM's SHA-1 (or CRC32) matches.
:::

:::step{#00-setup-install kind=prep priority=required est=6m}
### Install RetroArch and the mGBA core
1. In Gaming Mode, open the **Store**, find **RetroArch** (free) and install it. On its store page, also add the free DLC **RetroArch - mGBA**: that's the GBA core, and Steam installs it with RetroArch.
2. Copy **`Fire Emblem 7 Blaze and Thunder.gba`** to the Deck, for example into a `ROMs/GBA` folder in your home folder (`/home/deck/ROMs/GBA`). In Desktop Mode, a USB stick and the **Dolphin** file manager do it. Only this file and the save from the last step; the Deck never needs the clean ROM or the patch.
3. Launch RetroArch from your Library; it opens in its own menu. Set its menu button before loading anything: **Settings** → **Input** → **Hotkeys** → **Menu Toggle**, then press **L3** (click the left stick) when asked. GBA games never read the stick buttons, and Steam keeps the Steam and Quick Access buttons for itself. Then **Main Menu** → **Configuration File** → **Save Current Configuration**.
4. Don't load the game yet: the unlock save goes in first (next step).

Done when: RetroArch opens with Menu Toggle on L3, and the ROM is on the Deck.
:::

:::step{#00-setup-unlock-save kind=prep priority=required est=8m learn="hb:12-tales-and-modes#unlocking-modes"}
### Install the unlock save before the first boot
Without it, the first New Game is a forced Lyn's tale on Normal with no tale or difficulty choice. The hack author's save opens every tale and Hard from the start. It's an ordinary in-game save with no game in progress, not a save state.

1. Rename **`FE7_Blaze-Thunder_v2.sav`** to **`Fire Emblem 7 Blaze and Thunder.srm`**: the ROM's name with `.srm` at the end. On Windows, turn on **View** → **File name extensions** first, so the old `.sav` really goes.
2. In RetroArch: **Settings** → **Directory** → **Save Files** shows where game saves go. If it names a folder, copy the `.srm` there. If it shows **Default** or the content folder, copy it next to the ROM.
3. **Main Menu** → **Load Content**, open the ROM folder and pick the ROM. If asked, choose the **mGBA** core.
4. When it boots, note the message at the bottom of the screen naming the controller that was configured. It matters if a button ever stops working.
5. On the title screen choose **New Game** (and **file 1** if it asks for a file). A screen offering **Lyn**, **Eliwood** and **Hector**, with **Normal** and **Hard**, must appear. Don't start: press **B** until you're back on the title screen.
6. If the game goes straight into Lyn's tale instead, the save wasn't found. Press **L3** → **Close Content**. In Desktop Mode, search your home folder in **Dolphin** (press **Ctrl+H** first to show hidden folders) for `Fire Emblem 7 Blaze and Thunder.srm`, replace it with your renamed copy, and repeat 3 and 5.
7. **L3** → **Close Content**.

The save carries the author's own records: some Sound Room tracks already show as heard, and a few finished tales are listed. That's expected. Tick Sound Room tracks in this guide only when a step tells you to, never from the Sound Room screen ([Sound Room](hb:16-sound-room-and-extras#sound-room)).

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
4. Check that no hotkey sits on **L**, **R**, **Start** or **Select**. The game uses all four, and this hack gives **Select** a new job: on the map it shows every tile enemies can reach, and on a unit's status screen it shows growth rates.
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

:::step{#00-setup-save-files kind=prep priority=required est=2m learn="hb:03-playthrough-plan#the-two-runs,hb:04-permadeath-and-resets#suspend-and-saves"}
### Plan which save file each run uses
The game keeps three save files plus one suspend save. Each run lives on its own file:

1. **File 1:** Run 1, Lyn's tale on Hard, then Eliwood's tale on Hard straight on.
2. **File 2:** Run 2, Lyn's tale on Hard again, then Hector's tale on Hard, started as a new game later.
3. **File 3:** spare. Leave it empty.

Never start a new game on a file that holds a run in progress: it erases that run.

Done when: you know which file each run goes in.
:::
