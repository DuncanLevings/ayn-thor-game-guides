# Device compatibility — The Princess's Lament v1.17 on the AYN Odin 3 Portal

Batch 1, 2026-12-10. Lament runs on the same runtime as vanilla; everything in the base pack's `../../fire-emblem-sacred-stones/research/device-compat.md` (DC-01 to DC-11: RetroArch + mGBA, R3 Reset Content, save lockdown, clean exits) applies unless listed here. Unverified on device until the owner confirms.

- **LDC-01 Emulator.** The author tested on mGBA and warns that VBA caused issues (L-S01 #1). RetroArch + mGBA (base DC-01) fits.
- **LDC-02 ROM.** Patched ROM is 24,379,604 bytes (expanded past 16 MiB; mGBA loads it). Soft-patch or pre-patched file choice follows the Reforged 00-setup pattern; boot test in 00-setup.
- **LDC-03 Soft reset unchanged** (delta LM-04): A + B + Start + Select or L + R + A + B, so the base hotkey plan (R3 Reset Content, no Start/Select combos) needs no change.
- **LDC-04 Autoend Turns off** in the game's Options (owner rule, delta LM-B1).
- **LDC-05 Save code hooked, save type unchanged** (delta LM-36, batch 5). Save/load/suspend routines jump into new code; the ROM still declares SRAM. 00-setup adds one device test: save, Reset Content, then Resume and Restart Chapter.
- Odin 3 Portal reports for this hack: none found (expected for a ROM hack; base DC-01 covers GBA on this chip).
