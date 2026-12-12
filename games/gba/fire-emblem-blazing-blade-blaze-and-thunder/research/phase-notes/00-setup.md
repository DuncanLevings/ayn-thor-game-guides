# Phase notes: 00-setup

Research pass 2026-12-11. Local sources only: `../device-compat.md` (BT-DC1 to BT-DC6), `../delta.md` BT-01/BT-02, `../source-manifest.md` P01, vanilla `../../../fire-emblem-blazing-blade/research/device-compat.md` (DC-01 to DC-15), and the Legacy pack's `00-setup` (structure and RetroArch menu paths, which reuse the vanilla DC findings).

## Step evidence

- rom-check: clean US SHA-1 `C735FDBB…E204` (vanilla V26; P01 source CRC32 `2a524221` is the same ROM).
- patch-rom: download page and file names from P01 (`Fire Emblem 7 - Blaze and Thunder v2.3`, `Unlocked Modes Save`; patch `Fire Emblem 7 Blaze and Thunder.ups`; save `FE7_Blaze-Thunder_v2.sav`). Patched ROM SHA-1 `ba30132b…4ba4f`, CRC32 `2b59a944`, 18,626,168 bytes (BT-DC1, BT-01). Patch once on PC (BT-DC1). ROM Patcher JS handles UPS; tool choice carried from the Legacy pack.
- install: vanilla DC carry-over (BT-DC6 intro). The first boot moved to the unlock-save step so the save is in place before the game ever runs (BT-DC4).
- unlock-save: BT-DC4 (32 KiB save, every checksum valid, Eliwood and Hector Normal clears recorded, no game in progress; install as the ROM's `.srm` before first boot; owner check = New Game offers the tales and Hard). Battery save, so save discipline allows it (P01 note). The Save Files directory path is a standard RetroArch menu item; the step falls back to a file-manager search if the save isn't picked up, because the default save folder depends on RetroArch's settings.
- save-lockdown, reset-and-exit, app-switching: vanilla DC findings, unchanged by the hack (BT-DC6).
- reset-button: R3 Reset Content (DC-05). Soft-reset combos unchanged (BT-DC2). Select is a game button (danger zone, growths; BT-DC5); no battle-animation toggle on L (BT-DC5), but L, R, Start and Select stay reserved as game buttons.
- save-files: three files plus suspend (BT-DC3); run/file plan from handbook 03 (Run 1 file 1, Run 2 file 2).

## Changes from the stub

- Stub's `00-setup-settings` (in-game options) moved to l1-01 (`l1-01-prologue-ch1-ch2-options`): the Options menu only exists on a map. No published IDs, so nothing deprecated.
- Added `00-setup-rom-check`, `-patch-rom`, `-install`, `-unlock-save`, `-reset-button`, `-app-switching`, `-save-files`.
- The save-survives-a-restart check is in l1-01 (`save-check`), where a file exists.

## Gaps

- Device behaviour is unverified on the Odin (device-compat.md "Open"): boot, in-game save, clean exit, unlock save recognised. No `verify`: the steps themselves test each one and say what to do if it fails.
