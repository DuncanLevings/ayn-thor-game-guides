# Thor compatibility — Disgaea 5 Complete (Steam)

Status: **research only, unverified on device.** The settings below are a test plan and symptom-based fixes, not confirmed requirements [S30 A16]; record the runtime, its version, the driver and the core count with any result. **Update 2026-12-06**: GameNative's compatibility list has direct AYN Thor reports [S31], mixed: several 5/5 at about 60 FPS, many black-screen failures. The working configs and the `000-setup` steps built from them are in `phase-notes/000-setup.md`; they supersede the guesses below where they differ (notably: all 8 cores, not 2–4). Earlier, no Thor report had been found. Everything below is inferred from Wine/Proton reports (ProtonDB, Steam Deck) and general Android Windows-layer guidance. `thor.verified` stays `false`.

## Runtime

- The game is a Windows D3D11 title with Steam DRM [S7]. It needs a Windows layer with Steam access:
  - **GameNative** (built on Winlator, logs into Steam and downloads the game directly) or **GameHub** (Steam login built in) are the low-friction options [S14].
  - **Winlator** with the Steam client installed inside the container is the fallback [S14].
- Snapdragon 8 Gen 2 is described as the most stable generation for these layers, with Turnip drivers recommended [S14]. D3D11 goes through DXVK in all of them.
- Requirements are light (GTX 560 Ti minimum, 6 GB RAM, crashes under 4 GB) [S7]. The Thor's GPU and RAM should be well above this. *verify*
- Steam Deck Verified, ProtonDB Gold [S8]. Wine runs it well with a few tweaks.

## Known issues and tweaks (from Wine/Proton reports) [S8]

| Issue | Fix to try on the Thor |
|---|---|
| Artifacts on maps and 3D models (also reported on Windows) | Limit the game to 2–4 CPU cores (Proton: `WINE_CPU_TOPOLOGY=2:0,1`; Winlator/GameNative/GameHub: the container's CPU affinity or core setting). *verify the setting name per runtime* |
| Intro movie black, scrambled, or crashes the boot ("failed to initialize window") | Set `SkipMovie=1` in `config.ini` under `%APPDATA%\Nippon Ichi Software, Inc\Disgaea 5 Complete\<id>\`. With Overlord Edition, its movie fix only works with `MovieType=1` [S6]; if it still fails on the Thor, skip the movie. |
| Hang at the first loading screen | Some Proton users needed esync off (`PROTON_NO_ESYNC=1`). The Winlator equivalent is the container's sync option. *verify* |
| Switching windowed/fullscreen glitches or softlocks | Pick one display mode once (fullscreen or borderless) and never toggle it. |
| Controller misbehaves with Steam Input | Turn Steam Input off for the game; it has full native XInput controller support [S7][S8]. |
| Stutter | Reported to come from the videos; skipping the movie removed it for one user [S8]. |

## Overlord Edition V3 on the Thor

- It loads through a **`dinput8.dll` proxy** plus `d5_runtime_core.dll` and plugin DLLs, with loose files under `mods/` [S6].
- Wine loads its own builtin `dinput8` unless told otherwise, so the container needs a DLL override: **`WINEDLLOVERRIDES="dinput8=n,b"`** (native first). Winlator, GameNative and GameHub each expose environment variables or DLL overrides per container. *verify on device; without this the mod silently won't load*
- CD5E and Unleashed replace game files, so no loader is needed. The D5 Mod Kit patches the exe and adds DLLs that the exe imports directly [S2]; it should not need an override, but its installer needs Windows 10/11 64-bit [S2]. Installing mods is easier on a Windows PC, then copying the game folder to the Thor. *verify*

## Saves, cloud and clean exit

- Saves: `%APPDATA%\Nippon Ichi Software, Inc\Disgaea 5 Complete\<user-id>\SaveData\Save_NNN.sav` (slots 001–099) plus `SystemSave.sav`. Steam Cloud is supported [S7].
- This is a native PC game: no emulator save states exist. Save discipline (intake): in-game saves only, and no restoring backed-up files to undo outcomes. Backups are for data safety only.
- **Clean exit**: quit from the game's own menu (title screen → exit), then let the runtime close the container and finish the Steam Cloud sync. Never swipe the runtime away from Recents mid-session. Wine may not flush the last write, and Steam Cloud may not sync. *verify each runtime's exit path*
- Reset path (after a lost battle): the game's own title return or quit, then load the last in-game save. There is no console soft-reset combo. Which in-game return option to use is in `difficulty.md` → Save-discipline notes.

## Dual-screen

- The game is single-screen. Run it on the top screen; the guide stays on the bottom screen permanently.

## Planned `00-setup` steps

1. Install the runtime (GameNative or GameHub recommended; Winlator as fallback) and Disgaea 5 Complete through Steam.
2. Container: DXVK, Turnip driver, CPU limited to 2–4 cores, Steam Input off.
3. First boot: skip the intro movie in `config.ini` if it misbehaves; choose one display mode.
4. Options: **Japanese voices**, English text (the audio language option is in-game per PCGamingWiki's localisation table [S7]; exact menu path *verify*).
5. Mod setup (per the owner's active mods): install on a Windows PC or in the container, add the `dinput8` override for Overlord, then test that the mod is active (e.g. the Overlord facility hotkeys or the Skill Shop scroll option).
6. Learn the clean-exit routine and where saves live; set up a data-safety backup (not for undoing outcomes).
