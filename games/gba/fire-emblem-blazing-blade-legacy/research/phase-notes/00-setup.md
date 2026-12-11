# Phase notes: 00-setup

Research pass 2026-12-11. Local sources only: `../device-compat.md` (LG-DC1 to LG-DC5), vanilla `../../../fire-emblem-blazing-blade/research/device-compat.md` (DC-01 to DC-15) and its `phases/00-setup.md` plan, P01 README (vanilla `cap/owner-downloads/fe7-legacy-v1.1-README.txt`), `../source-manifest.md` P01.

## Step evidence

- rom-check: clean US SHA-1 `C735FDBB…E204` (P01 README; vanilla V26).
- patch-rom: patch file name `FE7 Legacy V1.1.bps` (P01). Tool: ROM Patcher JS, the team's recommended patcher (P01 README). Output SHA-1 `5d5c79f6…9755`, 19,477,044 bytes, CRC32 `63f7b4d6` (LG-01, LG-DC1). Rename advice from the README; the "never rename after playing" rule is LG-DC3 (save name must match ROM name).
- install, save-lockdown, reset-and-exit, app-switching: vanilla DC findings carry over unchanged (device-compat.md intro). Menu paths reworded from the vanilla plan, not copied.
- reset-button: R3 Reset Content (DC-05); soft reset combos unchanged (LG-02, LG-DC2). L (animation toggle) and Select (danger zone, growths) are game buttons in Legacy (LG-DC4, LG-DC5).
- save-files: run/file plan from handbook 03 (Run 1 file 1, Run 2 file 2).

## Changes from the stub

- Stub's `00-setup-settings` (in-game options) moved to l1-01 (`l1-01-prologue-ch1-ch2-options`): the options menu exists only on a map. No published IDs, so nothing deprecated.
- Added `00-setup-rom-check`, `-patch-rom`, `-install`, `-reset-button`, `-app-switching`, `-save-files`.
- Device checks that need a running file (three save files offered, a save surviving a restart; LG-DC3) are in l1-01 (`new-file`, `save-check`).

## Gaps

- Device behaviour unverified on the Odin (device-compat.md "Open"); no `verify` needed, the steps test it.
- est raised from 15m to 40m (PC patching added; vanilla setup was 35m).
