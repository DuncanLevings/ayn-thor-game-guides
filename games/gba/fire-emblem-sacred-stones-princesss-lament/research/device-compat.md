# Device compatibility — The Princess's Lament v1.17 on the Steam Deck

> **Retargeted 2026-12-13 to the Steam Deck.** The emulator setup (RetroArch on Steam with the mGBA DLC core, menu on L3, reset on R3, save lockdown including keyboard keys, clean exit, bringing the guide up) is shared and lives in `../../fire-emblem-sacred-stones/research/device-compat.md` (SD-01 to SD-14). Base IDs DC-01 to DC-14 cited below now map to those SD findings; the Odin-era wording is in that pack's `odin-compat.md`. The hack-specific findings here (ROM, patch, saves, game buttons) do not depend on the device.

Batch 1, 2026-12-10. Lament runs on the same runtime as vanilla; everything in the base pack's `../../fire-emblem-sacred-stones/research/device-compat.md` (DC-01 to DC-11: RetroArch + mGBA, R3 Reset Content, save lockdown, clean exits) applies unless listed here. Unverified on device until the owner confirms.

- **LDC-01 Emulator.** The author tested on mGBA and warns that VBA caused issues (L-S01 #1). RetroArch + mGBA (base DC-01) fits.
- **LDC-02 ROM.** Patched ROM is 24,379,604 bytes (expanded past 16 MiB; mGBA loads it). Soft-patch or pre-patched file choice follows the Reforged 00-setup pattern; boot test in 00-setup.
- **LDC-03 Soft reset unchanged** (delta LM-04): A + B + Start + Select or L + R + A + B, so the base hotkey plan (R3 Reset Content, no Start/Select combos) needs no change.
- **LDC-04 Autoend Turns off** in the game's Options (owner rule, delta LM-B1).
- **LDC-05 Save code hooked, save type unchanged** (delta LM-36, batch 5). Save/load/suspend routines jump into new code; the ROM still declares SRAM. 00-setup adds one device test: save, Reset Content, then Resume and Restart Chapter.
- Steam Deck reports for this hack: none searched (a ROM hack runs in the same core; base SD-01 covers GBA on the Deck).
