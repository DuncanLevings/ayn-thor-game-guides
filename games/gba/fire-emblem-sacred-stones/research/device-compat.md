# Device compatibility — Fire Emblem: The Sacred Stones (GBA) on the AYN Odin 3 Portal

Stage 2 batch 1, 2026-12-08. Original summary; source IDs are in `source-manifest.md`. Everything here stays unverified on the device (`game.json` `device.verified: false`) until the owner confirms it.

## Runtime

- **DC-01 Emulator: RetroArch (Android) with the mGBA core.** Chosen because the owner wants RetroAchievements in Hardcore mode, which RetroArch supports natively (S010, S011). Latest RetroArch release found: v1.22.2 (2025-11-20, GitHub releases, S010). GBA emulation needs a small fraction of what a Snapdragon 8 Elite-class chip offers, so performance isn't expected to be an issue. No Odin 3 Portal report specific to GBA or to this game was found (searches 2026-12-08: Odin 3 Portal + RetroArch / GBA / mGBA; reviews cover PS2, GameCube and Switch, not GBA). One old (2016) libretro forum report names Sacred Stones as a game that stutters on weak ARM hardware with mGBA; it's not relevant on this chip, but if stutter shows up, turning on Threaded Video is the usual fix (S013, anecdotal).
- **DC-02 Controller profile.** RetroArch's autoconfig repo has Android profiles for AYN Odin devices ("Odin Controller", "Odin Handheld"). The "Odin Controller" profile binds **Menu Toggle to the Android Back button** and doesn't bind L3/R3 to anything except the RetroPad thumb buttons (S012; last changed 2026-10-20, verified there on an Ayn Thor). Whether the Odin 3 Portal reports itself as "Odin Controller" is unknown: check the on-screen "configured" message when the first game starts.
- **DC-03 Default menu combo.** RetroArch's source sets no gamepad menu-toggle combo by default on Android (`DEFAULT_MENU_TOGGLE_GAMEPAD_COMBO` is `INPUT_COMBO_NONE` outside a few consoles, S010 `config.def.h`). So by default nothing in RetroArch uses Start + Select or L3 + R3. 00-setup must check Settings → Input → Hotkeys → Menu Toggle (Controller Combo) stays **None** (or another combo that isn't Start + Select).

## Reset

- **DC-04 The game's own soft reset: A + B + Start + Select, or L + R + A + B.** From the US decompilation of FE8 (S014, `src/hardware.c`, `SoftResetIfKeyComboPressed`): the game resets when exactly A + B + Select + Start, or exactly L + R + A + B, is held, and only while the game allows the combo (`CheckCanKeyComboReset`). Held means exactly those buttons, no extra ones. Two independent supports: Bulbapedia's general GBA combo (A, B, Start, Select) and a TCRF note on the FE8 prototype's debug combo (S015). Settled enough for 00-setup; the owner sees it work on day one. **Both combos are reserved**: no hotkey may use A + B + Start + Select or L + R + A + B.
- **DC-05 Primary reset (Fire Emblem rule, guide-authoring.md): RetroArch "Reset Content" on one button.** The hotkey is called **Reset Content** (S010 `intl/msg_hash_us.h`, `MENU_ENUM_LABEL_VALUE_INPUT_META_RESET`), under Settings → Input → Hotkeys. Bind it to **R3** (the right-stick click; GBA has no stick buttons, so the game never reads it, see DC-02). Pressing it runs RetroArch's core reset, the same as Quick Menu → Restart: the game boots from scratch to the title screen, and the game's own save files and suspend data survive.
  - **Under Hardcore it's allowed.** In RetroArch's source the reset command calls `rcheevos_reset_game` and doesn't turn Hardcore off. By contrast, Load State is refused with "prevented by hardcore mode", and so is loading a different save file (S010 `retroarch.c`, `CMD_EVENT_RESET`, `CMD_EVENT_LOAD_STATE`, `CMD_EVENT_LOAD_FILES`). Hardcore also blocks rewind, slow motion and cheats (S011, libretro docs).
  - **Hotkey Enable (optional guard).** If the owner wants a two-button reset against misclicks, set Hotkey Enable to **L2** (unused by GBA). But Hotkey Enable then also gates every other hotkey, including Menu Toggle on a gamepad. Recommended default: **no Hotkey Enable**, Reset Content on R3 alone. R3 is a firm click, and a mistaken reset costs at most the current turn (the game keeps a suspend). To be confirmed on device that the Back button still opens the menu when Hotkey Enable is set, if the owner wants the guard.
  - Don't bind Reset Content to L3 + R3 or to any Start/Select combo (DC-03, DC-04).

## Save lockdown (RetroArch)

All names below come from RetroArch's US menu strings (S010). Menu paths are the standard RetroArch layout; the exact paths get checked on the owner's installed version during 00-setup writing.

- **DC-06 Hotkeys to clear** (Settings → Input → Hotkeys; select each, then clear the bind with the controller): Save State, Load State, Next Save State Slot, Previous Save State Slot, Rewind, and any Undo Save State / Undo Load State binds if shown. Leave Reset Content (DC-05), Menu Toggle and Close Content.
- **DC-07 Settings to turn off:** Settings → Frame Throttle → Rewind → Rewind Support off (default off, S010 `DEFAULT_REWIND_ENABLE false`); Settings → Saving → Auto Save State off and Auto Load State off (both default off, `DEFAULT_SAVESTATE_AUTO_SAVE/LOAD false`), and Save State Auto Index off.
- **DC-08 Hide the menu entries:** Settings → User Interface → Menu Item Visibility → Quick Menu: turn off Save State / Load State, Undo Save/Load State and Rewind entries (names to read from the installed version). Hardcore mode already refuses load-state and rewind (DC-05); hiding them removes the temptation too.
- **DC-09 RetroAchievements:** Settings → Achievements: Enable on, Hardcore Mode on, logged in to the owner's own account. RetroArch pauses Hardcore if certain video settings are changed mid-game (manual frame delay, swap interval, black frame insertion; S010 `cheevos/cheevos.c`), so leave those at defaults.

## Saving and clean exits

- **DC-10 Game saves.** The game saves to battery memory (SRAM), which RetroArch writes to a `.srm` file. On Android RetroArch's default **SaveRAM Autosave Interval is 10 seconds** (S010 `config.def.h`, `DEFAULT_AUTOSAVE_INTERVAL 10` for Android), so an in-game save reaches the file within about 10 s.
- **DC-11 Swiping RetroArch away can lose the last save.** In v1.22.2 (the latest release) nothing flushes the save when the app goes to the background (S010, `input/drivers/android_input.c` at tag v1.22.2). RetroArch's development branch added a flush on pause, because swiping from Recents kills the process without warning (same file on master, Nov 2026). Until that ships in a release, **always quit with Quick Menu → Close Content** (then exit RetroArch from its menu), never by swiping it away. After an in-game save, wait a few seconds before switching away.
- **DC-12 Switching to the guide and back.** RetroArch pauses content when it loses focus (default "pause when not active" is on, S010 `DEFAULT_PAUSE_NONACTIVE true`), so switching to the guide with Recents should pause the game. Forum reports on other Android phones mention RetroArch being killed in the background by aggressive battery management (S013). 00-setup: set RetroArch's battery use to Unrestricted in Android settings, and save in-game before long guide reads. On-device check: switch to the guide mid-map and back; the game should resume where it was.

## Sacred Stones Plus

- **DC-13** Plus is a patch applied to the US ROM; the patched ROM runs in the same core. Whether the RetroAchievements set accepts a Plus-patched ROM (Hardcore needs a recognised ROM hash) is open: relay R02. If it doesn't, Plus and RA Hardcore can't be combined, and the owner picks.

## Open

- Odin 3 Portal controller name in RetroArch (DC-02), Hotkey Enable behaviour with Back (DC-05), app-switch behaviour (DC-12): checked by the owner on device.
- Exact Quick Menu visibility entry names (DC-08): read from the installed RetroArch version when writing 00-setup.
