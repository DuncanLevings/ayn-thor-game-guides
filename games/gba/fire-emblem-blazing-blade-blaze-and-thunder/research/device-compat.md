# Device compatibility — Blaze and Thunder v2.3 on the Steam Deck

> **Retargeted 2026-12-13 to the Steam Deck.** The emulator setup (RetroArch on Steam with the mGBA DLC core, menu on L3, reset on R3, save lockdown including keyboard keys, clean exit, bringing the guide up) is shared and lives in `../../fire-emblem-sacred-stones/research/device-compat.md` (SD-01 to SD-14). Base IDs DC-01 to DC-14 cited below now map to those SD findings; the Odin-era wording is in that pack's `odin-compat.md`. The hack-specific findings here (ROM, patch, saves, game buttons) do not depend on the device.

The vanilla pack owns the device setup (`../../fire-emblem-blazing-blade/research/device-compat.md`, DC-01 to DC-15). Those findings reuse the Sacred Stones research: RetroArch with the mGBA core, the save-state and rewind lockdown, Reset Content on R3, and clean exits. Everything there carries over. This file records only what Blaze and Thunder changes or adds. Evidence: `delta.md` BT-01 to BT-05, with private detail in `source-notes/rom-code.md`.

- **BT-DC1 Patching and ROM size.** The hack ships as one UPS patch (P01). Patch it once on PC rather than soft-patching, because a ready-patched ROM is easy to check.
  - Applying `Fire Emblem 7 Blaze and Thunder.ups` to your clean US ROM gives CRC32 `2b59a944`. That is the patch's own target checksum.
  - The patched ROM's SHA-1 is `ba30132b744a7410c1e4cbbac27c419584e5ba4f`.
  - The result is 18,626,168 bytes, larger than a standard 16 MiB cartridge. mGBA loads ROMs up to 32 MiB.
  - The header is unchanged (`FIREEMBLEME`, `AE7E`), so the core picks the same save type as vanilla.
- **BT-DC2 Soft reset unchanged.** Nothing in the ROM differs below 0x4364, so the soft-reset routine and its key literal match vanilla byte for byte. The combos are A + B + Start + Select, or L + R + A + B, as DC-04. Both stay reserved. The primary reset stays Reset Content on R3 (DC-05).
- **BT-DC3 Saves.** The save layout is vanilla: three game files, a suspend and a backup suspend (DC-15). The save code is unchanged.
- **BT-DC4 Unlocked Modes Save.** Without it, the first New Game is a forced Lyn Normal run with no mode select, and Hard modes unlock only after clears (BT-05).
  - The author's `FE7_Blaze-Thunder_v2.sav` (32 KiB) passes every checksum the game checks.
  - It records Eliwood and Hector Normal clears, so every lord and every Hard option can be picked from the first game.
  - It holds no game in progress.
  - It has no version marker, and v2.3's save code is vanilla, so v2.3 accepts it.
  - `00-setup` installs it before the first boot: copy it into RetroArch's saves folder and rename it to the ROM's file name with RetroArch's save extension (`.srm`). A battery save is in-game data, not a save state, so save discipline allows it.
  - Owner check: on first boot the title menu offers New Game with mode select.
- **BT-DC5 Select is a game button.** On the map, Select toggles every enemy's attack range. On a unit's stat screen, it shows growth rates. The DC layout already leaves Select free. No battle-animation toggle on L was found in the new code, so the vanilla Options menu setting is the only one.
- **BT-DC6 App switching.** Nothing in the hack changes this. DC carry-over applies: save before a long read of the guide, and pause on the map rather than mid-animation.

## Open (owner, on device)

- Boot, in-game save and clean-exit test, as in vanilla `00-setup`.
- The unlock save is recognised: mode select and the Hard options appear (BT-DC4).
