---
id: "00-setup"
title: "Setup"
spoilerTitle: "Setup"
summary: "Install Eden, add the game and the 360p video mod, lock out save states, and learn the reset and exit routine."
est: 1h
---

Gets the game running on the Steam Deck with in-game saves only. Everything after this assumes this setup.

:::step{#00-setup-install-eden kind=prep priority=required est=10m verify="Menu and file names are from Eden's release page and its yuzu-family layout; nobody has reported on Eden v0.2.1 on a Steam Deck with this game. To be confirmed while playing."}
### Install Eden and add it to Steam
Eden is the actively developed Switch emulator with an official Steam Deck build. Ryubing is the fallback if Eden mishandles the game's videos.

1. Switch to **Desktop Mode** (**Steam button** → **Power** → **Switch to Desktop**).
2. In a browser, open Eden's release page at `git.eden-emu.dev/eden-emu/eden/releases` and download **`Eden-Linux-v0.2.1-steamdeck-clang-pgo.AppImage`** (the build made for the Steam Deck). A newer stable `steamdeck` build is fine too; write down which version you install.
3. In the **Dolphin** file manager, make a folder `/home/deck/Applications` and move the AppImage into it.
4. Right-click the AppImage → **Properties** → **Permissions** → tick **Is executable** → **OK**.
5. Double-click it once. Eden opens its main window with an empty game list. Close it again.
6. Open **Steam** on the desktop → **Games** → **Add a Non-Steam Game to My Library** → **Browse**, set the file filter to **All files**, pick the AppImage, then **Add Selected Programs**. In the shortcut's **Properties**, rename it to **Eden**.

Done when: Eden starts from its Steam shortcut and shows its game list.
:::

:::step{#00-setup-keys-firmware kind=prep priority=required est=15m verify="The Tools menu items and the keys folder path are the yuzu-family defaults; Eden v0.2.1 may name them differently. To be confirmed while playing."}
### Add your own keys and firmware
Eden can't read the game without the decryption keys and firmware from your own Switch. Use only files you dumped yourself: never download keys or firmware.

1. On your own Switch, dump **`prod.keys`** with **Lockpick_RCM** and dump the console's **firmware**, in the same session, so both come from the same system version. Note that version number.
2. Copy `prod.keys` and the firmware folder to the Deck (a USB stick works).
3. In Eden: **Tools** → **Install Decryption Keys** and pick `prod.keys`. If your build has no such item, copy `prod.keys` into `/home/deck/.local/share/eden/keys/` (press **Ctrl+H** in Dolphin to see hidden folders).
4. **Tools** → **Install Firmware** and pick the firmware folder.
5. Restart Eden. If it warns about missing or mismatched keys, the keys and firmware come from different system versions: dump both again together.

Done when: Eden starts with no keys or firmware warning.
:::

:::step{#00-setup-add-game kind=prep priority=required est=5m}
### Add the game and check it boots
1. Copy your game file (the NSP of **Advance Wars 1+2: Re-Boot Camp**) into a folder such as `/home/deck/Games/Switch`.
2. In Eden, double-click the empty game list (or use the **+** in it) and add that folder.
3. Check the list entry shows **Advance Wars 1+2: Re-Boot Camp**, title ID **0100300012F2A000**, version **1.0.0**. No update exists for this game, so 1.0.0 is correct.
4. Double-click it and let it reach the title screen. Watch the opening video: note whether it stutters or the sound drifts out of step. That's the baseline for the next step.
5. Leave the title screen without touching anything else and stop emulation (**Emulation** → **Stop**).

If the game doesn't appear in the list at all, the keys and firmware don't match: redo [the keys step](step:00-setup-keys-firmware).

::callout[Never hold **L**, **−** and **right** on the D-pad while the logo shows at start-up. That combination opens a tutorial that deletes the save data.]{type=danger}

Done when: the game reaches its title screen in Eden.
:::

:::step{#00-setup-video-mod kind=prep priority=recommended est=10m verify="Nobody has tested this mod on Eden or on build 1.0.0, and its author's install notes could not be read. The folder layout follows Eden's mod documentation. To be confirmed while playing." grants="Smooth CO Power cut-ins and story videos, with the sound in step" ifSkipped="The videos may stutter and the sound can lag behind; the game itself plays the same."}
### Install the 360p video mod
**Optimized 360p Scenes & CO Powers** (theowest) swaps the game's videos (intro, endings, menu backgrounds, CO Power cut-ins) for small 640×360 versions, so the emulator stops stuttering on them. It changes nothing in play. Download it from its page; the guide never hosts it.

1. In Desktop Mode, download the mod from [GameBanana, mod 676577](https://gamebanana.com/mods/676577) and extract the archive. Inside is a `romfs` folder holding `Data/StreamingAssets/Movies/`.
2. In Eden, right-click the game → **Open Mod Data Location**. Dolphin opens the game's mod folder, `…/eden/load/0100300012F2A000/`.
3. Make a folder there named `360p Videos`, and move the extracted `romfs` folder into it. The result is `load/0100300012F2A000/360p Videos/romfs/Data/StreamingAssets/Movies/`.
4. Right-click the game → **Properties** → **Add-Ons**: tick **360p Videos** if it isn't already.
5. Boot the game and watch the opening video again. Compare with the baseline from [the last step](step:00-setup-add-game).
6. If the video is now worse, or the game won't boot, untick the mod in **Add-Ons** and play without it.

Done when: the game boots with the mod listed under Add-Ons, and the opening video plays smoothly.
:::

:::step{#00-setup-graphics kind=prep priority=required est=5m verify="Setting names are the yuzu-family ones; whether Eden needs the CPU fallback for CO Power backgrounds, and which option fixes it, is unconfirmed. To be confirmed while playing."}
### Set Vulkan and handheld mode
1. Eden → **Emulation** → **Configure** → **Graphics**: set **API** to **Vulkan**. Leave resolution at the default (1×); the game is a 2D strategy game and needs nothing more.
2. **Configure** → **System** (or **Controls**, depending on the build): turn **Docked Mode** off, so the game runs as a handheld at 720p, close to the Deck's 1280×800 screen.
3. **Configure** → **Controls**: check that Player 1 is the Steam Deck's controller as a **Pro Controller**, with **A** on the right face button and **B** on the bottom one, as on a Switch.
4. Save with **OK**.
5. Later, if a CO Power cut-in shows a broken or striped background, come back here and switch the options that can run on the GPU or the CPU to **CPU**, one at a time (start with **ASTC decoding**, then **video decoding**). Keep the first one that fixes it.

Done when: the game boots in Vulkan, in handheld mode, and the A button confirms in the title menu.
:::

:::step{#00-setup-lockdown kind=prep priority=required est=10m verify="No source says whether Eden v0.2.1 has save states, rewind or their hotkeys. Check every menu below. To be confirmed while playing."}
### Lock out save states, load states and rewind
Progress lives only in the game's own saves. Remove every emulator shortcut around them.

1. Look through every Eden menu (**File**, **Emulation**, **View**, **Tools**, **Help**). If any item saves, loads or rewinds the emulator's state, never use it, and turn it off in its settings if Eden allows.
2. **Emulation** → **Configure** → **General** → **Hotkeys**. For any entry about a save state, a load state, a state slot or rewind, clear both its keyboard key and its controller combo.
3. In the same list, clear every **controller** combo except **Exit Fullscreen** (or the entry that shows Eden's menus). Note that combo's button: it must not use **+**, the game's battle menu button. If it does, set it to two buttons the game ignores, such as **L3 + R3**.
4. **OK** to save.
5. In Gaming Mode, open the Eden shortcut's **Controller Settings** in Steam and map a spare back grip (**L4**) to the same button combo, so you can reach Eden's menu bar without a keyboard.

Done when: no Eden menu or hotkey can save, load or rewind a state, and L4 brings up Eden's menu bar mid-game.
:::

:::step{#00-setup-reset-routine kind=info priority=required est=5m verify="Whether Emulation → Restart exists under that name in Eden, and what the game shows after a restart (title screen, or straight back into a battle from Exit Map's autosave), is unconfirmed. To be confirmed while playing." learn="hb:01-basics#reset-turn-exit-map-and-saving"}
### Learn the reset, Reset Turn and clean-exit routine
The game has no soft-reset button combo. Its own tools, and the emulator's restart, are the only undo:

1. **Reset Turn** (**+** → **Options** → **Reset Turn**): puts the board back to the start of the turn you're playing. Unlimited, and allowed by this guide. It exists on Casual and Classic only; the Challenge campaigns switch it off.
2. **Exit Map** (**+** → **Options** → **Exit Map**): leaves the battle without a results screen and autosaves the battle so you can carry on later. Use it only to stop playing. It is never a retry: on day 1 it even returns money you already spent, a bug this guide never uses.
3. **Yield** (**+** → **Options** → **Yield**): surrenders and counts as a loss. On Challenge it's how you abandon a run that can no longer reach its target.
4. **Emulator restart** (**L4** → **Emulation** → **Restart**): reboots the game to the title screen, like switching a Switch off and on.
5. **Clean exit:** finish or Exit Map out of the battle, return to the game's main menu, then **L4** → **Emulation** → **Stop**, then **File** → **Exit**. Never quit with Steam's **Exit Game** while the emulator is running; the last save may not be written.

Done when: you've opened the **+** menu in a battle once and found Reset Turn, Exit Map and Yield (do it in [Field Training](step:01-field-training-troop-orders) if you like).
:::

:::step{#00-setup-guide-switch kind=prep priority=required est=5m verify="R4 switching and pausing were checked on the Deck with Disgaea 5 Complete on 2026-12-17, not yet with Eden, and sleep and wake with it running has not been checked. To be confirmed while playing"}
### Bring this guide up with R4
**R4** (the upper right back button) shows this guide over the game, and **R4** again goes back to it. This needs the Deck setup in this app's **Help → Using it alongside a game**: the Game Guides shortcut running and the Game Guides Switcher plugin installed.

1. Start the **Game Guides** shortcut first, then **Eden**, and start the game. If Steam asks to quit an app, choose **Cancel**.
2. At the title screen, press **R4**. The guide comes up, and in Gaming Mode Eden is paused, so your buttons only reach the guide. Press **R4** again: the game carries on from the same moment.
3. Do the same once in the middle of a battle (Field Training is fine). The battle must carry on from the same moment, with sound.
4. Never use the Steam menu's **Exit Game** to switch: it closes Eden without saving.
5. Press the **power button** to suspend the Deck mid-battle, wake it, and check the battle again.
6. If the game freezes or goes black after any of these, restart it (**L4** → **Emulation** → **Restart**) and avoid that kind of switch: use Exit Map before suspending, for example.

Done when: you've pressed R4 to bring the guide up and go back twice, once in a battle, and the game resumed each time.
:::

:::step{#00-setup-new-campaign kind=prep priority=required est=5m verify="The exact menu wording for starting the campaign and choosing a save slot is unconfirmed. To be confirmed while playing." learn="hb:06-campaigns#the-challenge-campaigns"}
### Start the Advance Wars campaign on Classic
Classic is the original difficulty. Casual and Classic share one save and can be swapped between missions; the Challenge campaign, bought later, gets its own save.

1. From the title screen go to **Campaign** → **Advance Wars**.
2. Choose **Classic** and start a new campaign. If it asks for a save slot, use the first empty one, and check you're not writing over another save.
3. Stop at the first prompt about **Field Training**; [the next phase](step:01-field-training-troop-orders) starts there.

Done when: a new Advance Wars campaign on Classic has started.
:::
