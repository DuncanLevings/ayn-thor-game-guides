# Device compatibility (deprecated target) — Fire Emblem: The Blazing Blade (GBA) on the AYN Odin 3 Portal

> Deprecated 2026-12-13: the Steam Deck is the only target. Kept as evidence; the current file is `device-compat.md`.

Stage 2 batch 1, 2026-12-10. Original summary; source IDs are in `source-manifest.md`. Everything here stays unverified on the device (`game.json` `device.verified: false`) until the owner confirms it.

FE7 runs on the same emulator setup as the Sacred Stones packs. That setup's research is settled in `../../fire-emblem-sacred-stones/research/device-compat.md` (DC-01 to DC-14, built from RetroArch's own source). This file reuses those findings and records only what's specific to FE7. Reopen a reused finding only for a RetroArch release change or an owner correction.

## Runtime

- **DC-01 Emulator: RetroArch (Android) with the mGBA core**, as in FE8 DC-01. FE7 is a standard 16 MiB GBA ROM (header `FIREEMBLEME`, game code `AE7E01`, V26) with no special hardware. Performance on this chip is a non-issue. No FE7-specific Odin 3 Portal report was searched for, since GBA load is trivial (FE8 DC-01 found no GBA reports for the device at all).
- **DC-02 Controller profile, default menu combo:** as FE8 DC-02 and DC-03.

## Reset

- **DC-04 The game's own soft reset: A + B + Start + Select, or L + R + A + B.** From the US FE7 decompilation (S014, `7ucina/fireemblem7u`, `src/hardware.c` lines 876–891, capture `cap/decomp/fe7u-src-hardware.c`): while the reset-allowed flag is set, holding exactly L + R + A + B, or exactly A + B + Select + Start, calls `SoftReset`. That's the same two combos and the same structure as FE8's `SoftResetIfKeyComboPressed`, and the key-read code also treats A + B + Start + Select specially (line 445). **Both combos are reserved**: no hotkey may use them.
- **DC-05 Primary reset: RetroArch Reset Content on R3**, as in FE8 DC-05 (owner's reset method, intake). It boots to the title screen; battery saves and FE7's suspend data survive.

## Save lockdown, saving and clean exits

- **DC-06 to DC-12, DC-14:** identical to FE8 (clear the save-state, rewind and replay hotkeys; turn off rewind and auto save/load state; hide the Quick Menu entries; no RetroAchievements login; SaveRAM autosave every 10 s on Android; always quit with Close Content, never by swiping RetroArch away; Unrestricted battery use; save before long guide reads).
- **DC-15 FE7 save layout (settled 2026-12-10):** three game save files plus a suspend save. The decompiled save code defines `SAVE_GAME0`–`SAVE_GAME2`, then `SAVE_SUSPEND` and a backup suspend block (S014 `include/gbafe/save.h`, capture `cap/decomp/include_gbafe_save.h`). One file per run: runs 1–3 each take a file. Run 4 (Eliwood Hard) reuses run 1's file after run 1 is finished. All runs share the one `.srm`, so the tale unlocks carry across files (DF-02).

## Patches

- **DC-13 FE7 Plus JP** (mod, owner's choice): a UPS patch on the same ROM. Its source CRC32 matches the owner's ROM (V25, V26). Applied like Sacred Stones Plus (soft-patch with a same-name `.ups` next to the ROM, or patch once); 00-setup settles which.

## Open

- The on-device checks carried over from FE8 (controller name, app-switch behaviour).
