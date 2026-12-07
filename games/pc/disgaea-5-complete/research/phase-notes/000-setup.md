# Phase research pass — 000-setup (2026-12-06)

Stub steps checked against the sources below. New sources are S31–S34 in `sources.md`.

## Runtime on the Thor (S31: GameNative compatibility list, Disgaea 5 Complete, read 2026-12-06)

- There are **direct AYN Thor reports** (Adreno 740, Android 13). They're mixed: several 5/5 at 57–60 FPS, and many 1–2/5 with "black screen after the logos" or "does not open".
- Three 5/5 Thor reports (app 0.7.2, 0.8.0, 1.2.0) had their configs read. They agree on:
  - Wine **proton-10.0-arm64ec-2**, emulator **FEXCore**.
  - Graphics driver **Wrapper** with a **Turnip** driver (T26 or v25.0.0).
  - DX wrapper DXVK (2.3.1 or 2.4.1). One config is labelled vkd3d but carries a DXVK version.
  - **Steam Input off**.
  - CPU list **all 8 cores**, with WoW64 on cores 4–7.
  - `WINEESYNC=1`; two of three also set `DXVK_FRAME_RATE=60`.
  - Two of three launch with `-windowed -noborder`.
- Two Thor reports say the **intro movie must be disabled to launch** (`SkipMovie=1` in `config.ini`). One also says the window title bar sticks at the top and fullscreen doesn't work; borderless (`-windowed -noborder`) was their fix.
- **Change from thor-compat.md**: the working configs don't limit cores to 2–4. That was a Proton-on-Linux tip for artifacts; it's now a fallback for artifacts only.
- GameNative applies community configs automatically ("known configs") [S31 README], so most of these may already be set.

## config.ini (S33, Steam thread; agrees with [S8])

- In `%APPDATA%\Nippon Ichi Software, Inc\Disgaea 5 Complete\<user-id>\config.ini`: `SkipMovie=1` skips the intro. `MovieType=1`/`2` is the other fix, but one poster said it didn't help.
- **Unresolved**: how to edit a file inside a GameNative container. GameNative has no documented file browser for the container's C: drive (a feature request, GitHub discussion #237). v1.1.1+ can import mod files per game [S34]. **verify on device**; the step says what to look for.

## Voice language (S32)

- The Steam store page lists **Japanese full audio**. A Steam thread answer (marked as the solution) says the voice option is **the first entry in the in-game settings**. One source for the menu position, so `verify`.

## Controls (S10 battle basics, Ludo basics)

- Base controls (PS names): Cross interact, Circle jump, Triangle main menu, L1/R1 rotate camera, Square + L1/R1 zoom. On the Thor's Xbox-style face buttons that is A / B / Y / LB-RB / X + LB-RB by position. **verify** the prompts with Steam Input off.
- Battle: pick a unit from the Base Panel, open its command menu (Move, Attack, Special, Lift/Throw, Defend, Item, Equip), queue attacks, then Execute. 10 units deployed at most.

## Mods

- Overlord V3: `dinput8.dll` proxy + runtime DLLs + `mods/` folder [S6]. Needs `dinput8=n,b` in the container's DLL overrides. The working configs disable the `directinput8` Wine component (`directinput8=0`), which may matter for the proxy. **verify**.
- CD5E: copy `disgaea5.exe` and `Data/Database/database_0.dat` over the game's; new save required [S18].
- Both are easiest to install on a Windows PC and test there; getting the files into the GameNative install is the `verify` part.

## Saves

- Saves are `SaveData\Save_001–099.sav` plus `SystemSave.sav`, Steam Cloud supported [S7]. GameNative syncs Steam Cloud [S31 README].
- The in-game save menu location isn't in any source read yet (`verify`). Nothing found about an autosave.

## Mod check against this phase

- Overlord: install + override step; its movie fix needs `MovieType=1`.
- CD5E: new save, export and reset guide progress first.

## Result

Written with `verify` on: container file editing, the voice menu position, the button mapping, the Overlord override in GameNative, the save menu. None changes the route.
