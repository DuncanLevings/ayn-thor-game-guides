# Phase research pass — 00-setup and handbook 01–03 (2026-12-09)

Budget: named gaps only (DC-08 menu names, DC-13 patching, SYS-34 controls, title menu and options, suspend behaviour, ROM hash); about 25 targeted reads, no broad searching. Source IDs in `../source-manifest.md`; new reads are listed there under S010, S014 and S016.

## ROM

- US ROM SHA-1 `c25b145e37456171ada4b0d440bf88a19f4d509f`: the decompilation's README build target, checked by its `make compare` (S014). Official-grade (it is the retail image the decomp matches). Step `00-setup-rom-check`.

## RetroArch (S010, tag v1.22.2 unless noted)

- Labels read from `intl/msg_hash_us.h` at v1.22.2: hotkeys Load State, Save State, Next/Previous Save State Slot, Rewind, Play Replay, Record Replay, Halt Record/Replay, Save/Prev/Next Replay Checkpoint, Next/Previous Replay Slot, Reset Content, Hotkey Enable, Menu Toggle (Controller Combo), Quit (Controller Combo), Close Content; Rewind Support; Auto Save State / Auto Load State; SaveRAM Autosave Interval; Menu Item Visibility → Quick Menu: Show 'Save States' Submenu, Show 'Save/Load State', Show 'Undo Save/Load State', Show 'Replay Controls'; Online Updater → Core Downloader; Configuration File → Save Current Configuration; Quit. Master has moved these strings into `settings/settings_def_menu_quick_views.h` with the same labels.
- **New: replays.** v1.22.2 has replay hotkeys and a Replay Controls Quick Menu entry. A replay starts from a saved state, so it is another way around in-game saves: added to the lockdown (DC-06/DC-08 extended).
- **Clearing a bind:** pressing Start on a bind entry sets its joypad button and axis to none (`menu/menu_setting.c`, `setting_bind_action_start`). Used in the lockdown step.
- **Soft-patching (DC-13 settled):** RetroArch builds the patch name from the content path without its extension plus `.ups` (`runloop.c`, `runloop_path_init_savefile`) and applies it in memory (`tasks/task_patch.c`, `try_ups_patch`). It works for cores that load content into memory; the mGBA core info has no `need_fullpath` (defaults to false) (libretro-super `dist/info/mgba_libretro.info`). So a copy named `FE8 (MIX).gba` next to the zip's `FE8 (MIX).ups` loads patched, with its own `.srm`. The patch-notification setting's menu path wasn't checked, so the step doesn't send the player there.
- Not checked: whether the Play Store build has the same core downloader; the step uses retroarch.com's APK instead.

## Game controls and menus (S014, `fireemblem8u`)

- `src/playerphase.c` `PlayerPhase_MainIdle`: L switches to the next unit; R on a unit opens the stat screen; A on own unit selects it, on an enemy/other shows its range (A again swaps weapon/staff range for units with both); A on an empty tile opens the map menu; Start opens the minimap; holding B speeds the cursor.
- **SYS-34 settled:** the all-enemy "danger zone" display exists in code (`PlayerPhase_DisplayDangerZone`) but its only menu entry is `MapMenu_DangerZone_UnusedEffect` in `src/bmmenu.c`, not in the US map menu. Vanilla shows one enemy's range at a time.
- **Conflict X-11:** S016 (Almar's Guides controls page) says L shows enemy range; the code says L switches units. The code wins.
- Map menu (`src/menu_def.c`, `gMapMenuItems`): Unit, Status, Guide, Records, Options, Retreat, Suspend, End.
- Title menu (`src/savemenu.c`): Resume, Restart, Copy, Erase, New Game, Extras; Extras holds Sound Room, Support, Map (Creature Campaign) and others. The English labels "Resume Chapter"/"Restart Chapter" follow the owner's intake wording and the enum names; the exact on-screen text is seen on first boot.
- Options (`src/uiconfig.c`, `gGameOptions`): Animation (1, 2, OFF, Solo), Terrain, Unit (Panel, Burst, OFF), Combat (Strat, Detail, OFF), Subtitle Help, Autoend Turns, Unit Color, Autocursor, Text Speed (Slow, Norm, Fast, Max), Game Speed (Norm, Fast), Music, Sound Effects, Window Color. Options live in the map menu, so the options step moved from 00-setup to `e01-prologue-ch1-options` (not yet published).
- **Saves (new SYS-51):** three game slots and one Suspend for the cartridge (`include/bmsave.h`). Suspend is written at each player-phase idle point, before each non-Wait action, at phase changes and during the enemy phase (`playerphase.c`, `bm.c`, `cp_decide.c`), and stores the RNG state (`bmsave.c` `WriteSuspendSave` → `StoreRNStateToActionStruct`). Resuming reloads that exact point (`bmio.c`), so Resume repeats a death; Restart Chapter is the reset. This sharpens the intake's "Resume or Restart Chapter": after a death, always Restart Chapter.

## Plus (S008b readme)

- L toggles animations; Danger Radius; HP bars; heal amounts; default settings changed (not listed). Patch files: `FE8/FE8 (MIX).ups` (52,420 bytes). The Danger Radius button isn't stated: handbook variant tells the player to look for it; not a step, so no `verify`.

## Decisions

- `00-setup-settings` dropped (unpublished) in favour of `e01-prologue-ch1-options`.
- Hotkey Enable stays unset by default (DC-05).
- Handbook 03 says Resume can't undo a death (SYS-51) and lists the units whose death locks content, later names in `:spoiler[]`.

## Open (on device, owner)

- Controller profile name, app switching, Hotkey Enable with Back (DC-02, DC-05, DC-12) — the steps include the checks.
