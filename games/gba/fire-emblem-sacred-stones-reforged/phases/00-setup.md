---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "RetroArch and mGBA on the Odin 3 Portal, the Reforged patch, save states locked out, reset on R3, and Reforged's two save rules."
est: 40m
deathRisk: low
---

Do this once before the first file. Afterwards the patched game boots, no button or menu can save or load a state, R3 resets the game, and you know how to quit without losing a save. Menu names are from RetroArch 1.22.2; a newer version may move an item slightly.

::area[Emulator and patch setup]{ends="you start the game"}

:::step{#00-setup-rom-check kind=prep priority=required est=3m}
### Check the ROM is the unpatched US release
The Reforged patch only fits the North American ROM.

1. On your PC, open **PowerShell** in the folder that holds the ROM.
2. Run `Get-FileHash -Algorithm SHA1 "<rom file name>.gba"`.
3. Compare the result with `C25B145E37456171ADA4B0D440BF88A19F4D509F`.
4. If it differs, you have another release or an already patched file. Find the right one before going on; the patch won't work on anything else.

Done when: the SHA-1 matches.
:::

:::step{#00-setup-install kind=prep priority=required est=5m}
### Install RetroArch and the mGBA core
1. On the Odin 3 Portal, open **retroarch.com** → **Download** → **Android**, and install the stable 64-bit (aarch64) build, 1.22.2 or newer.
2. Copy the checked ROM to the device, for example into a `ROMs/GBA` folder in internal storage.
3. Open RetroArch → **Main Menu** → **Online Updater** → **Core Downloader** → **Nintendo - Game Boy Advance (mGBA)**.
4. Go back to **Main Menu** → **Load Content**, open your ROM folder and pick the ROM. If asked, choose the **mGBA** core.
5. When the game boots, note the message at the bottom of the screen saying which controller was configured (for example "Odin Controller"). Write it down; it matters if a button ever stops working.
6. Open the RetroArch menu with the Android **Back** button and choose **Close Content**.

This plain ROM is only a test. The next step makes the patched copy you'll actually play.

Done when: the game reaches its title screen in the mGBA core, and you've closed it again.
:::

:::step{#00-setup-patch-rom kind=prep priority=required est=5m}
### Set up the Reforged 1.0.4 patch
RetroArch applies a UPS patch automatically when it sits next to the ROM with the same name. The plain ROM stays untouched.

1. Take the patch file **`Sacred Stones Reforged (1.0.4).ups`** (about 17.5 MB).
2. In your ROM folder on the device, make a **copy** of the checked US ROM and rename the copy to **`FE8 Reforged.gba`**.
3. Put the patch in the same folder and rename it to **`FE8 Reforged.ups`**.
4. **Load Content** → `FE8 Reforged.gba` (mGBA core). The patch roughly doubles the game's size, so the first boot can take a few seconds longer.
5. Wait for the title screen, then **Back** → **Close Content**. You'll start the real file in the first story phase; Reforged's difficulty menu (**Normal**, **Hard**, **Lunatic**) there is the proof the patch is working.
6. Play every run (Eirika, Ephraim, Creature Campaign) on this copy. Its save file (`FE8 Reforged.srm`) is separate from the plain ROM's.

If the patched copy doesn't boot (black screen or an error), patch the ROM once on your PC with a UPS patcher instead, check that the result's SHA-1 is `D39C61E2B197DF109218D0868E096303D2DCCEFB` (33,409,172 bytes), copy it to the device as `FE8 Reforged.gba`, and remove the `.ups` from that folder.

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
3. In the same list, check that **Menu Toggle (Controller Combo)** and **Quit (Controller Combo)** are **None**. Never set either to Start + Select: that's part of the game's own reset combo.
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

:::step{#00-setup-reset-and-exit kind=prep priority=required est=5m learn="hb:04-permadeath-and-resets#resetting-after-a-death"}
### Learn the reset and the clean exit
1. Load `FE8 Reforged.gba` and wait for the title screen.
2. Press **R3**. The game restarts from the boot logos. That's the reset you'll use.
3. The game's own reset is the fallback: hold exactly **A + B + Start + Select** (or **L + R + A + B**) together, nothing else. Reforged keeps the original combo. Try it once from the title screen.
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
4. If RetroArch reloads or the game restarts instead, from then on make an in-game save (or a Suspend in a chapter) before long reads.

Done when: you've switched away and back once and the game continued where it was.
:::

:::step{#00-setup-reforged-save-rules kind=info priority=required est=3m learn="hb:04-permadeath-and-resets#chapter-end-saves-and-resume,hb:04-permadeath-and-resets#dungeon-black-screens"}
### Learn Reforged's two save rules
Reforged rewrote the game's save code. Two habits keep a zero-loss run safe:

1. **Choose Resume or Restart on purpose.** A chapter-end slot save clears the old Suspend. Before the new chapter's first phase checkpoint, use **Restart Chapter** to load that chapter's start; afterwards **Resume Chapter** continues the new map. After a death, always **Restart Chapter**.
2. **Copy before every dungeon.** Players report black screens when leaving the Tower of Valni or the Lagdou Ruins. Before each visit, save on the world map, then **Copy** your slot to slot 3 from the title screen. The guide reminds you at each visit; both dungeons open only late in the story on Lunatic.

Done when: you know both rules. The first story phase checks the first one on your own file.
:::
