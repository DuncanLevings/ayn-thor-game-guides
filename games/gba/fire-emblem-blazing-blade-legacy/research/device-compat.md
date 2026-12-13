# Device compatibility — FE7 Legacy v1.1 on the Steam Deck

> **Retargeted 2026-12-13 to the Steam Deck.** The emulator setup (RetroArch on Steam with the mGBA DLC core, menu on L3, reset on R3, save lockdown including keyboard keys, clean exit, bringing the guide up) is shared and lives in `../../fire-emblem-sacred-stones/research/device-compat.md` (SD-01 to SD-14). Base IDs DC-01 to DC-14 cited below now map to those SD findings; the Odin-era wording is in that pack's `odin-compat.md`. The hack-specific findings here (ROM, patch, saves, game buttons) do not depend on the device.

The vanilla pack owns the device setup (`../../fire-emblem-blazing-blade/research/device-compat.md`, DC-01 to DC-15, which reuse the Sacred Stones findings: RetroArch + mGBA, the save-state and rewind lockdown, Reset Content on R3, clean exits). Everything there carries over. This file records only what Legacy changes or adds. Evidence is in `delta.md` (LG-01 to LG-05).

- **LG-DC1 Patching and ROM size.** Legacy ships one BPS patch (P01). Patched once on PC (not soft-patched): RetroArch's soft-patching handles `.bps` as well as `.ups`, but a ready-patched ROM is simpler to check. Applying `FE7 Legacy V1.1.bps` to the owner's clean US ROM gives CRC32 `63f7b4d6`, which is the patch's own target checksum, and SHA-1 `5d5c79f61460b4cd00f00505c518d6df2fc09755` (LG-01). The result is 19,477,044 bytes, past the 16 MiB of a standard cartridge; mGBA loads ROMs up to 32 MiB. The header is unchanged (`FIREEMBLEME`, `AE7E01`), so the core picks the same save type as vanilla. `00-setup` checks that the patched ROM boots and that an in-game save survives closing and reopening the content.
- **LG-DC2 Soft reset unchanged.** The soft-reset routine (decomp `SoftResetIfKeyCombo`) is byte-identical to vanilla in the patched ROM (LG-02): A + B + Start + Select or L + R + A + B, as DC-04. Both stay reserved. Primary reset stays Reset Content on R3 (DC-05).
- **LG-DC3 Saves.** Legacy's patch list (P02 credits) has no save-expansion patch, so the vanilla layout (three game files plus suspend, DC-15) is assumed. One owner check in `00-setup`: three files are offered on a new game. The release notes say a `.sav` carries over between Legacy versions only when its name matches the ROM's name, so keep the ROM and save names identical (P03 v1.1 notes).
- **LG-DC4 Hold L toggles battle animations.** Holding L when starting a fight flips animations for that fight (P02 QoL list). L is a game button here; no RetroArch hotkey may sit on L. The DC layout already keeps hotkeys off L and R.
- **LG-DC5 Select shows enemy range on the map, and growths on a unit's stats page** (P02). Select is a game button; the DC layout already leaves it free.

## Open (owner, on device)

- Boot, in-game save and clean-exit test, as the vanilla `00-setup`.
- Three save files offered (LG-DC3).
