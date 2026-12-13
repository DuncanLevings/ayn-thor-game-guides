# Device compatibility — Fire Emblem: The Blazing Blade (GBA) on the Steam Deck

Retargeted 2026-12-13 from the AYN Odin 3 Portal (old file: `odin-compat.md`). Original summary; source IDs are in `source-manifest.md`. Everything here stays unverified on the device (`game.json` `device.verified: false`) until the owner confirms it.

FE7 uses the shared GBA setup in `../../fire-emblem-sacred-stones/research/device-compat.md` (SD-01 to SD-14: RetroArch on Steam with the mGBA DLC core, menu on L3, reset on R3, save lockdown in the menus and in `retroarch.cfg` for keyboard keys, clean exit, bringing the guide up). This file records only what's specific to FE7. The game facts below don't depend on the device and keep their IDs.

## Runtime

- **SD-01 / SD-02** as the shared setup. FE7 is a standard 16 MiB GBA ROM (header `FIREEMBLEME`, game code `AE7E01`, V26) with no special hardware; GBA load is trivial for the Deck. No FE7-specific Steam Deck report was searched for.

## Reset

- **DC-04 The game's own soft reset: A + B + Start + Select, or L + R + A + B.** From the US FE7 decompilation (S014, `7ucina/fireemblem7u`, `src/hardware.c` lines 876–891, capture `cap/decomp/fe7u-src-hardware.c`): while the reset-allowed flag is set, holding exactly L + R + A + B, or exactly A + B + Select + Start, calls `SoftReset`. Same two combos and structure as FE8. **Both combos are reserved**: no hotkey may use them.
- **DC-05 Primary reset: RetroArch Reset Content on R3** (shared SD-05). It boots to the title screen; battery saves and FE7's suspend data survive.

## Save lockdown, saving and clean exits

- Shared SD-06 to SD-14: clear the save-state, rewind and replay hotkeys; clear the keyboard keys in `retroarch.cfg`; turn off rewind and auto save/load state; hide the Quick Menu entries; no RetroAchievements login; SaveRAM autosave every 10 s; always quit with Close Content then Quit RetroArch, never Steam's Exit Game; bring the guide up only on the player's turn; save before sleep.
- **DC-15 FE7 save layout (settled 2026-12-10):** three game save files plus a suspend save. The decompiled save code defines `SAVE_GAME0`–`SAVE_GAME2`, then `SAVE_SUSPEND` and a backup suspend block (S014 `include/gbafe/save.h`, capture `cap/decomp/include_gbafe_save.h`). One file per run: runs 1–3 each take a file. Run 4 (Eliwood Hard) reuses run 1's file after run 1 is finished. All runs share the one `.srm`, so the tale unlocks carry across files (DF-02).

## Patches

- **DC-13 FE7 Plus JP** (mod, owner's choice): a UPS patch on the same ROM. Its source CRC32 matches the owner's ROM (V25, V26). Soft-patched with a same-name `.ups` next to the ROM (00-setup); soft-patching is frontend code shared by every RetroArch build.

## Open

- The on-device checks of the shared setup (menu on L3, keyboard-key lockdown, bringing the guide up, sleep).
