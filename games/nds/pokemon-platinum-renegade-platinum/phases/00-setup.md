---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Make the Renegade Platinum ROM, run it on the Steam Deck and lock saves to the game's own save."
est: 1h
---

Patch the game, install the emulator, lock out save states and rewind, and check the clock and touch screen before you start your file. The emulator steps are the same as for Platinum and still unconfirmed on the Deck, so each one ends with a check.

::::step{#00-setup-patch kind=prep priority=required est=15m}
### Make the Renegade Platinum ROM
Renegade Platinum is a patch for the US Platinum ROM. Do this once, on a Windows PC.

1. You need your own US Platinum ROM as an `.nds` file of exactly 131,072 KB (128 MB). Unpack it first if it came in a `.zip` or `.7z`.
2. Download `RenegadePlatinumV130.zip` from the author's Google Drive folder (https://drive.google.com/drive/folders/1gM7nse4qGKJMkcvlQwf5wPVbXwPcC4XV) and unzip it. Version 1.3.0 is the final release.
3. Download **Delta Patcher** from romhacking.net (https://www.romhacking.net/utilities/704/), the patcher the author recommends; it no longer ships in the zip.
4. Open Delta Patcher. Top box: your Platinum ROM. Bottom box: from the folder `Base Patches - USE ONE OF THESE FIRST`, pick `RenegadePlatinum4997.xdelta` for a ROM numbered 4997 or 4998 or a later cartridge, or `RenegadePlatinum3541.xdelta` for a 3541 ROM or an early cartridge. Both give the same game.
5. Click the cog, tick **Backup original file**, and leave **Checksum validation** on. Click **Apply patch**.
6. An `XD3_INVALID_INPUT` error means the patch doesn't match the ROM: try the other patch. If both fail, the ROM isn't a US Platinum ROM.

:::variant{when="mod:speed-up"}
7. Apply the Speed-up patch on top: select the patched ROM as the original file, and `Additional Patches - USE THESE SECOND/SpeedUpPatch.xdelta` as the patch. One extra patch goes through with checksum validation on; turn it off only if you stack more than one.
8. Open PowerShell and run `Get-FileHash "<path to the ROM>" -Algorithm SHA1`. The hash must be `B26F7412BBD3309A1638C571864EA0B6CB71D20E`.
:::

:::variant{when="!mod:speed-up"}
7. Open PowerShell and run `Get-FileHash "<path to the ROM>" -Algorithm SHA1`. The hash must be `D4EE068B7E0A19A848436369F145E3154AFE13CA`.
:::

Rename the patched ROM `Renegade Platinum.nds` and keep your Platinum ROM apart from it. Saves made in one version of Renegade Platinum load in later ones; save states never do, and this guide doesn't use them anyway.

Done when: the SHA-1 hash matches.
::::

:::step{#00-setup-install kind=prep priority=required est=8m}
### Install RetroArch and the DeSmuME core
1. In Gaming Mode, open the **Store**, find **RetroArch** (free) and install it. On its store page, also add the free DLC **RetroArch - DesmuME**: that is the DS core, and Steam installs it with RetroArch.
2. Copy `Renegade Platinum.nds` from the last step to the Deck, for example into `/home/deck/ROMs/NDS`. In Desktop Mode, a USB stick and the **Dolphin** file manager do it. You need no BIOS or firmware files.
3. Launch RetroArch from your Library. Set its menu button before loading anything: **Settings** → **Input** → **Hotkeys** → **Menu Toggle**, then press **L3** (click the left stick) when asked. Then **Main Menu** → **Configuration File** → **Save Current Configuration**.
4. **Main Menu** → **Load Content**, open your ROM folder and pick the ROM. If asked, choose the **DeSmuME** core.
5. When the game boots, note the message at the bottom of the screen saying which controller was configured. Write it down; it matters if a button ever stops working.
6. Press **L3** to open the RetroArch menu. The **Quick Menu** that opens is where the next two steps start.

Done when: Renegade Platinum reaches its title screen in the DeSmuME core and L3 opens the Quick Menu.
:::

:::step{#00-setup-core-options kind=prep priority=required est=5m}
### Set the DeSmuME core options
These put both DS screens side by side, as large as the Deck's screen allows, and make the touchscreen act as the stylus.

1. With the game loaded, **L3** → **Quick Menu** → **Core Options**.
2. Set these (left and right on the D-pad change a value):
   - **Screen Layout**: **left/right**. Each DS screen is drawn about 2.5 times its size, the largest any layout with both screens gives.
   - **Screen Gap**: **0**.
   - **Pointer Type**: **touch**, and **Mouse/Pointer**: **enabled**.
   - **Firmware Language**: **English**.
3. Check these are at their defaults, and leave them there:
   - **Use External BIOS/Firmware**: **disabled**. External firmware is linked to hangs in other Pokémon games.
   - **Internal Resolution**: **256x192**. Higher values slow the game down for little gain on a 7-inch screen.
   - **Frameskip**: **0**.
   - **Enable Advanced Bus-Level Timing**: **enabled**. The Underground stops working without it.
4. Back out to the Quick Menu. RetroArch keeps core options for every DS game from now on.

Done when: both screens show side by side.
:::

:::step{#00-setup-controls kind=prep priority=required est=6m}
### Put the menu on L3 and reset on R3
RetroArch lets the game read L3 and R3 too: the DS core uses them for the microphone and for swapping the two screens. Taking them away from the game first means L3 only opens the menu and R3 only resets.

1. With the game loaded, **L3** → **Quick Menu** → **Controls** → **Port 1 Controls**.
2. Highlight **L3** and press left or right until it shows no function (a blank entry or **---**). Do the same for **R3**.
3. Back in **Controls**, choose **Manage Remap Files** → **Save Core Remap File**.
4. Go back to the **Main Menu** → **Settings** → **Input** → **Hotkeys** → **Reset Content**, and press **R3** when asked.
5. In the same list, check that **Menu Toggle** shows **L3**, **Hotkey Enable** is empty, and **Menu Toggle (Controller Combo)** and **Quit (Controller Combo)** are **None**. Never set either combo to anything with Start and Select: the game's own reset is **L + R + Start + Select**.
6. **Main Menu** → **Configuration File** → **Save Current Configuration**.
7. Learn the face buttons. RetroArch uses Nintendo button positions, so the game's **A** is the Deck's **right** face button (labelled B), the game's **B** is the **bottom** one (labelled A), and the game's **X** and **Y** are the **top** and **left** ones. This guide always names the game's buttons.

Done when: in the game, R3 restarts it from the boot screens and the two screens stay on the same sides.
:::

:::step{#00-setup-save-lockdown kind=prep priority=required est=10m}
### Lock out save states, rewind and replays
Progress lives only in the game's own save. This step removes every shortcut around it.

1. **L3** → **Main Menu** → **Settings** → **Input** → **Hotkeys**.
2. For each of these, highlight it and press **Start**. Start clears the controller button, so the entry shows no button afterwards:
   - **Load State**, **Save State**, **Next Save State Slot**, **Previous Save State Slot**
   - **Rewind**
   - **Play Replay**, **Record Replay**, **Halt Record/Replay**, **Save Replay Checkpoint**, **Prev Replay Checkpoint**, **Next Replay Checkpoint**, **Next Replay Slot**, **Previous Replay Slot** (skip any your version doesn't list)
3. **Settings** → **Frame Throttle** → **Rewind**: **Rewind Support** off.
4. **Settings** → **Saving**: **Auto Save State** off and **Auto Load State** off.
5. **Settings** → **User Interface** → **Menu Item Visibility** → **Quick Menu**: turn off **Show 'Save States' Submenu**, **Show 'Save/Load State'**, **Show 'Undo Save/Load State'** and **Show 'Replay Controls'**.
6. **Main Menu** → **Configuration File** → **Save Current Configuration**.

Done when: with the game loaded, **L3** opens a Quick Menu with no save-state, undo or replay entries, and no hotkey from point 2 shows a button.
:::

:::step{#00-setup-keyboard-lockdown kind=prep priority=required est=8m}
### Clear the keyboard keys for save states
RetroArch also answers keyboard keys (F2 saves a state, F4 loads one, R rewinds), and the Deck can send keys through Steam Input or its on-screen keyboard. Clearing the buttons didn't touch these, so clear them in RetroArch's settings file.

1. Quit cleanly: **L3** → **Close Content**, then **Main Menu** → **Quit RetroArch**. RetroArch rewrites its settings file when it quits, so edit only while it's closed.
2. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**) and open **Dolphin**. Press **Ctrl+H** to show hidden folders.
3. Search your home folder for `retroarch.cfg`. If more than one turns up, use the one changed most recently: RetroArch just saved it.
4. Open it in **Kate** (right-click → **Open With**). Find these five lines and change each value to `"nul"`, so they read like `input_save_state = "nul"`:
   - `input_save_state`, `input_load_state`
   - `input_state_slot_increase`, `input_state_slot_decrease`
   - `input_rewind`
5. Save the file. Stay in Desktop Mode for the next step.
6. In Steam's controller settings for RetroArch, never map a button or back paddle to **F2**, **F4**, **F6**, **F7** or **R**.

Done when: back in RetroArch, **Settings** → **Input** → **Hotkeys** shows neither a key nor a button for Save State, Load State, the two slot entries and Rewind.
:::

:::step{#00-setup-clock kind=prep priority=required est=3m learn="hb:01-basics#saving-soft-reset-and-the-clock"}
### Check the Deck's date, time and time zone
The game reads the Deck's clock for day and night, weekday events and daily checklists. This guide never changes the clock to skip ahead, so set it right once and leave it.

1. In Desktop Mode, open **System Settings** and type `date` in its search box. Open **Date & Time**.
2. Turn on setting the date and time automatically, and pick your own time zone.
3. Close System Settings and return to Gaming Mode (the **Return to Gaming Mode** icon on the desktop).
4. From now on, don't change the Deck's time zone or clock. If the game notices its clock moved, it blocks the time-based events for 24 hours.

Done when: the clock at the top right of Gaming Mode shows your local time.
:::

:::step{#00-setup-settings kind=prep priority=required est=8m missable="Your name, your rival's name and your appearance can never be changed"}
### Start your file and set the options
1. On the title screen choose **New Game** and listen to Professor Rowan's introduction.
2. Choose boy or girl, then your name, then your rival's name. None of these can be changed later and none affects play. The guide calls your rival Barry, his official name, whatever you name him.
3. The game starts in your bedroom. Press **X** to open the menu, then **Options**, and set:
   - **Text Speed**: **Fast**.
   - **Battle Scene**: **Off**. It skips move animations and changes nothing else.
   - **Battle Style**: **Set**. This is the hardest setting the game has (see [Difficulty](hb:01-basics#difficulty-battle-style-set)).
   - Leave **Sound**, **Button Mode** and **Frame** as they are.
4. Press **B** and confirm the changes.

Done when: X → Options shows Fast, Off and Set.
:::

:::step{#00-setup-save-file kind=prep priority=required est=5m}
### Make the first save and find the save file
The DS core keeps the game's save in a `.dsv` file, not RetroArch's usual `.srm`. The file is named after the ROM, so `Renegade Platinum.nds` gets its own save, apart from any Platinum file: never copy a Platinum save over it. Check that it's written before you play for real.

1. In your bedroom, press **X** → **Save** → **Yes**. Wait until the message says the game was saved.
2. **L3** → **Close Content**, then **Main Menu** → **Quit RetroArch**.
3. In Desktop Mode, use Dolphin to search your home folder for `.dsv`. A file named `Renegade Platinum.dsv` should appear, a little over 512 KB in size.
4. Copy it to a backup folder (a USB stick or another folder). Repeat that backup now and then: it's the only copy of your progress.
5. Back in Gaming Mode, load the game and choose **Continue**. You should be in your bedroom.

Done when: the `.dsv` file exists and Continue puts you back in your bedroom.
:::

:::step{#00-setup-reset-and-exit kind=prep priority=required est=4m learn="hb:01-basics#saving-soft-reset-and-the-clock"}
### Learn how to reset and quit cleanly
1. In your bedroom, press **R3**. The game restarts from the boot screens. That's the reset you'll use.
2. The game's own reset is the fallback: hold exactly **L + R + Start + Select** together. Try it once from the title screen.
3. Either reset takes you back to your last in-game save. Nothing between that save and the reset is kept.
4. To quit: save in game first, then **L3** → **Close Content**, then **Main Menu** → **Quit RetroArch**. Never close it with the **Steam button** → **Exit Game** while a game is loaded: that force-closes RetroArch, and the last save can be lost.
5. After every in-game save, wait about 10 seconds before quitting or putting the Deck to sleep.

Done when: you've reset once with R3, once with the button combo, and quit once through Close Content.
:::

:::step{#00-setup-app-switching kind=prep priority=recommended est=4m verify="R4 switching and pausing were checked on the Deck with Disgaea 5 Complete on 2026-12-17, not yet with RetroArch, and sleep and wake with it running has not been checked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back to it. This needs the Deck setup in this app's **Help → Using it alongside a game**: the Game Guides shortcut running and the Game Guides Switcher plugin installed.

1. Start the **Game Guides** shortcut first, then the game. If Steam asks to quit an app, choose **Cancel**.
2. Continue your file and stand still. Press **R4**. The guide comes up, and in Gaming Mode the game is paused, so your buttons only reach the guide. Press **R4** again: the game carries on from the same screen, with sound and buttons working.
3. Bring the guide up while standing still or at the battle menu, never while the game is saving. In Desktop Mode the game isn't paused, so pick those moments there too.
4. Never use the Steam menu's **Exit Game** to switch: it closes RetroArch and can lose unsaved progress.
5. If the game ever comes back frozen or silent, press **R3** and continue from your last save.

Done when: you've pressed R4 to bring the guide up in the game and again to go back, and the game carried on where it was.
:::

:::step{#00-setup-touch kind=prep priority=required est=3m}
### Test the touch screen and the stylus fallbacks
The game uses the lower DS screen as a touch screen: in battle it holds the command buttons, and later the Pokétch watch and the Underground need it. Your first battle comes a few minutes into the story, so the test happens there.

1. In your first battle (Barry on Route 201), find the screen with the big **FIGHT** button: that's the touch screen. Tap **FIGHT** with a finger. Your four moves should appear.
2. If taps do nothing: **L3** → **Quick Menu** → **Core Options** → **Pointer Type**: **mouse**, and try again. Pressing **A** on FIGHT always works, so the battle never waits on this.
3. Still nothing: in Steam's controller settings for RetroArch, look for **Touchscreen Native Support** and turn it on. If touch broke after an earlier change, **Quick Menu** → **Controls** → **Manage Remap Files** → **Reset Input Mapping** clears a stale remap; redo points 1 to 3 of the controls step afterwards.
4. If the touchscreen never works, use Pointer Type **mouse** with the right trackpad set up as a mouse in Steam's controller settings, and **R2** to tap.
5. **L2** closes the DS lid and blanks the screens. If that happens by accident, press **L2** again.

Done when: in your first battle, a tap on FIGHT opens your moves, by finger or by a fallback.
:::
