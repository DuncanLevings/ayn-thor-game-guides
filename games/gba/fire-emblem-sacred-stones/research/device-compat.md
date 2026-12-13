# Device compatibility — Fire Emblem: The Sacred Stones (GBA) on the Steam Deck

Researched 2026-12-13, when the target changed to the Steam Deck (LCD or OLED, SteamOS, Gaming Mode). This is the **shared GBA emulator setup** for all eight Fire Emblem GBA packs; the others cite these SD IDs. The Odin 3 Portal research (DC-01 to DC-14) is kept in `odin-compat.md`; SD-n replaces DC-n where the numbers match. Source IDs are in `source-manifest.md` (S010 RetroArch source, S020–S024 new). Private captures: `source-notes/cap/steamdeck/` (raw `config.def.h`, `config.def.keybinds.h`, `platform_unix.c`, autoconfig profiles; summaries of the web pages). Everything stays `device.verified: false` until the owner confirms on the Deck.

## Runtime

- **SD-01 Emulator: RetroArch on Steam, with the free "RetroArch - mGBA" DLC core.** Steam's RetroArch (app 1118310) is free and runs natively on SteamOS in the Steam runtime; cores are free DLC, mGBA is DLC 1227448 [S020]. The Steam build has no Core Downloader (libretro's Steam launch post) [S020]. Chosen over EmuDeck's Flatpak RetroArch because EmuDeck pre-binds Select + Start to Quit (the game's soft-reset combo) and Select + R1 / L1 to save / load state [S021], which the lockdown would have to undo. GBA load is trivial for the Deck. Steam's news feed shows 1.21.0 as its newest announced build [S020]; menu names in `00-setup` come from 1.22.2 [S010], so `00-setup` warns that an item may sit slightly elsewhere and that replay hotkeys missing from the list can be skipped.
- **SD-02 Controller and menu button.** Under Steam Input RetroArch sees an X-Box 360 pad. The autoconfig profile for that pad puts Menu Toggle on the Guide button [S022], which Steam keeps for itself, and RetroArch's source has no gamepad menu combo by default on Linux (`DEFAULT_MENU_TOGGLE_GAMEPAD_COMBO` = none) [S022, `config.def.h`]. So a fresh install has no controller button for the menu once a game is loaded. **`00-setup` binds Menu Toggle to L3 before the first game loads** (RetroArch starts in its menu). No default joypad hotkey uses L3 or R3 (`config.def.keybinds.h`: all joypad hotkeys unbound) [S022]; GBA has no stick buttons. L3 + R3 combo reports for the Deck come from EmuDeck/RetroDECK configs, not Steam's build [S023].
- **SD-03 Menu combo.** Menu Toggle (Controller Combo) and Quit (Controller Combo) stay **None**; never Start + Select (SD-04).

## Reset

- **SD-04 The game's own soft reset: A + B + Start + Select, or L + R + A + B** (game fact, unchanged from DC-04; FE8 decompilation S014). Both combos are reserved: no hotkey may use them.
- **SD-05 Primary reset: Reset Content on R3**, as DC-05. Hotkey Enable stays empty; if the owner sets it to L2, the menu becomes L2 + L3 and the reset L2 + R3.

## Save lockdown

- **SD-06 to SD-08, SD-14 (lockdown in the menus):** unchanged from DC-06 to DC-08 and DC-14. RetroArch's menus are the same on Linux [S010]. Start on a bind clears its **joypad** button only (`setting_bind_action_start`).
- **SD-09 Keyboard hotkeys (new on the Deck).** RetroArch's desktop defaults bind keys to hotkeys: F2 save state, F4 load state, F6 / F7 state slot, R rewind, H reset, F1 menu, Esc quit, plus others (screenshot, fast-forward, pause) [S022, `config.def.keybinds.h`]. Steam Input or the on-screen keyboard can send keys, so the controller lockdown isn't complete on its own. `00-setup-keyboard-lockdown` sets `input_save_state`, `input_load_state`, `input_state_slot_increase`, `input_state_slot_decrease` and `input_rewind` to `"nul"` in `retroarch.cfg` with RetroArch closed (it rewrites the file when it quits; a libretro forum user saw edits revert on the Deck, consistent with editing while it ran [S023]). The Steam build's config folder isn't documented [S023, S024]; the step finds the file with Dolphin search instead of a fixed path. Esc (quit) is a clean quit and is left alone.

## Saving, quitting and sleep

- **SD-10 Game saves.** SaveRAM autosave defaults to **10 s** on x86_64 (`DEFAULT_AUTOSAVE_INTERVAL`, "every 10 seconds on modern platforms") [S022]. Same guidance as DC-10.
- **SD-11 Clean exit.** RetroArch's Unix frontend turns the first SIGTERM into a normal quit request (which writes SRAM); a second signal or SIGKILL exits at once [S022, `platform_unix.c`]. What Steam's Exit Game sends, and whether it waits, isn't documented; no report of lost `.srm` after Exit Game was found [S023]. **Rule unchanged: always Close Content, then Quit RetroArch; never Exit Game.** At worst the 10 s autosave limits the loss.
- **SD-12 Bringing the guide up.** `pause_nonactive` defaults to true on every platform [S022]. Whether the Steam menu or a Decky tab over a game in Gaming Mode removes focus from RetroArch is unreported (one Steam thread notes Decky can pause a game before a Steam menu opens) [S023]. `00-setup-app-switching` therefore says: bring the guide up only on your own turn (the map waits for input), never during the enemy phase. **Device test.** The Android battery setting is gone.
- **SD-14b Sleep.** No report on Deck sleep with RetroArch running. Save or Suspend and wait 10 s before sleep (SD-10).

## Files and patches

- **SD-13 ROM folder and soft-patching.** ROMs go in a home-folder path such as `/home/deck/ROMs/GBA`; the Steam runtime exposes the home folder. Where Steam RetroArch's file browser starts and whether it sees the microSD card are unchecked [S023]; `00-setup` uses the home folder, so the card doesn't matter. UPS soft-patching is frontend code shared with every build (DC-13, DC-14) [S010]. Save files: `Settings → Directory → Save Files` shows the folder (used by the unlock-save steps).
- Steam Cloud for RetroArch syncs the save folder for some users and fails for others [S023]; not relied on.

## Other Deck notes

- The XMB menu has frozen on the Deck when opened mid-game (Flatpak report) [S023]; Ozone is the desktop default. Not routed; note only.
- EmuDeck default hotkey list kept for reference in [S021] in case the owner ever switches.

## Open (owner, on device)

- Menu on L3 opens the menu with a game loaded (SD-02); Reset Content on R3 (SD-05).
- The keyboard-key lockdown finds one `retroarch.cfg` and the cleared keys stay cleared (SD-09).
- Bringing the guide up over RetroArch and back, and sleep (SD-12, SD-14b).
