# Device compatibility — Sacred Trilogy 2.1.3 (Full) on the AYN Odin 3 Portal

Batch 4, 2026-12-10. Sacred Trilogy runs on the same runtime as vanilla; everything in the base pack's `../../fire-emblem-sacred-stones/research/device-compat.md` (DC-01 to DC-14: RetroArch + mGBA, R3 Reset Content, save lockdown, clean exits) applies unless listed here. Unverified on device until the owner confirms.

- **TDC-01 Emulator.** The author recommends mGBA (T-S01 #478, #878). RetroArch + mGBA (base DC-01) fits.
- **TDC-02 ROM size.** The patched ROM is 33,291,636 bytes (delta TM-02): expanded past vanilla's 16 MiB but under the GBA's 32 MiB (33,554,432-byte) address space, so mGBA maps all of it. Soft-patch or pre-patched file follows the Reforged 00-setup pattern. 00-setup adds a boot test: title screen, then the Prologue's fixed-growth question.
- **TDC-03 Soft reset unchanged** (TM-04): A + B + Start + Select or L + R + A + B, so the base hotkey plan (R3 Reset Content, no Start/Select combos) needs no change.
- **TDC-04 Save type unchanged, save code partly changed** (TM-05): the ROM still declares SRAM; 20 of 80 save-code blocks differ, and saving inside the Tower and Ruins was added (#846). 00-setup adds one device test: save, Reset Content, then Resume and Restart Chapter.
- **TDC-05 Saves from older versions don't carry over** to 2.x (TM-02, #1219). A fresh file is the intake's starting point anyway.
- Odin 3 Portal reports for this hack: none found (expected for a ROM hack; base DC-01 covers GBA on this chip).
