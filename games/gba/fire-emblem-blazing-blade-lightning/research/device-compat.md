# Device compatibility: The Lightning Hack v1.0 (Apr 2026) on the Steam Deck

> **Retargeted 2026-12-13 to the Steam Deck.** The emulator setup (RetroArch on Steam with the mGBA DLC core, menu on L3, reset on R3, save lockdown including keyboard keys, clean exit, bringing the guide up) is shared and lives in `../../fire-emblem-sacred-stones/research/device-compat.md` (SD-01 to SD-14). Base IDs DC-01 to DC-14 cited below now map to those SD findings; the Odin-era wording is in that pack's `odin-compat.md`. The hack-specific findings here (ROM, patch, saves, game buttons) do not depend on the device.

The vanilla pack owns the device setup (`../../fire-emblem-blazing-blade/research/device-compat.md`, DC-01 to DC-15). It reuses the Sacred Stones research: RetroArch with the mGBA core, the save-state and rewind lockdown, Reset Content on R3, and clean exits. All of that carries over. This file records only what The Lightning Hack changes or adds. Evidence: `delta.md` LT-01 to LT-05, with private detail in `source-notes/rom-code.md`.

- **LT-DC1 Patching and ROM size.** The hack ships as four UPS patches in one 7z (P01). The guide uses **`Fire Emblem 7 - The Lightning Hack [LEM-HMB].ups`** (intake). Patch it once on PC, not as a soft patch, because a ready-patched ROM is easy to check.
  - Applied to the clean US ROM (CRC32 `2a524221`), the patch gives CRC32 **`c5d69bf1`**, which is the patch's own target checksum. SHA-1 `709b8f1e42cdeaafaaef39398ce44d2a03da4b94`.
  - The result is 22,278,900 bytes, bigger than a 16 MiB cartridge. mGBA loads ROMs up to 32 MiB.
  - The header is unchanged (`FIREEMBLEME`, `AE7E`), so the core picks the same 32 KiB save type as vanilla.
  - Wrong-file check: the plain patch gives CRC32 `54519749`, and the `[FG]` patches turn on fixed growths. Neither is the supported build.
- **LT-DC2 Soft reset unchanged.** `SoftResetIfKeyCombo` and its key literal are vanilla. The combos are A + B + Start + Select, or A + B + L + R (DC-04), and both stay reserved. The primary reset stays Reset Content on R3 (DC-05).
- **LT-DC3 Saves: Lightning-only.** The save is still 32 KiB SRAM with three game files plus suspend (DC-15). The saved-unit record is repacked to hold Magic, so **a save from vanilla or another hack must not be used with this ROM**, and the other way round. `00-setup` starts from an empty save. The author's "patch a new ROM and keep your save" advice applies only to earlier Lightning builds.
- **LT-DC4 No unlock save needed.** A fresh file already offers every mode and every Hard option, Hector Hard included. Tutorials are off, the opening movie is skipped, and the Sound Room is open with every song (LT-05). Text speed defaults to Fast.
- **LT-DC5 Game buttons.**
  - Select on the map toggles the enemy danger zone.
  - Holding L as a battle starts swaps the animation setting for that fight. It doesn't work with the "without backgrounds" setting (rom-code.md §13; an in-play check).
  - The DC layout already leaves Select and L free for the game. Neither touches a reset combo.
- **LT-DC6 App switching.** Nothing in the hack changes this. The DC carry-over applies: save before a long look at the guide, and pause on the map, not mid-animation.

## Open (owner, on device)

- Boot, in-game save and clean-exit test, as in vanilla `00-setup`.
- The title menu offers New Game with every mode on a blank save (LT-DC4).
