---
id: 00-setup
title: "Setup"
spoilerTitle: "Setup"
summary: "Get the game running well on the Odin 3 Portal and set options before starting."
est: 40m
---

Configure the game and device so nothing needs changing mid-run.

<!-- Stage 3 plan (from the Blaze and Thunder setup and research/device-compat.md LT-DC1 to DC6):
- Check the original ROM is the clean US release (`kind=prep`, `priority=required`)
- Patch the Lightning LEM-HMB file onto a copy and check CRC32 c5d69bf1 (`kind=prep`, `priority=required`)
- Install RetroArch and the mGBA core (`kind=prep`, `priority=required`)
- Start from an empty save: vanilla saves don't work, and every mode is already open (`kind=prep`, `priority=required`)
- Lock out save states, rewind and replays (`kind=prep`, `priority=required`)
- Bind Reset Content to R3 (`kind=prep`, `priority=required`)
- Learn the reset and the clean exit (`kind=prep`, `priority=required`)
- Keep RetroArch alive while you read the guide (`kind=prep`, `priority=recommended`)
- Plan which save file each run uses (`kind=prep`, `priority=required`)
-->

<!-- Steps go in play order. Story and map phases group them under ::area lines (content-schema.md → Areas); device setup has no in-game place, so it has none. -->

:::step{#00-setup-settings kind=prep priority=recommended est=5m}
### Set recommended game options
1. Open **Options**.
2. REPLACE with concrete settings and one-line reasons.

Done when: options match the list above.
:::

<!-- Emulated games only (delete for native games). See guide-authoring.md → Save discipline. -->
:::step{#00-setup-save-lockdown kind=prep priority=required est=10m}
### Lock out save states and rewind
1. REPLACE with the exact emulator settings: unbind every Save State / Load State / State Slot / Rewind hotkey.
2. REPLACE: turn off rewind and auto save/load state.
3. REPLACE: hide the save/load state entries from the emulator's menus, if it allows.
4. REPLACE: set the menu hotkey to a combo that doesn't use Start + Select or the game's reset combo.

Done when: no button combo or menu shortcut can save or load a state.
:::

<!-- Emulated games only. -->
:::step{#00-setup-reset-and-exit kind=prep priority=required est=2m}
### Learn how to reset and quit cleanly
1. REPLACE: the game's soft-reset combo, and the emulator's Restart path as a fallback.
2. Always quit through the emulator's **Close Content / Quit**, never by swiping it away from Recents, or the last in-game save may not be written.

Done when: you've soft reset once to the title screen and quit cleanly once.
:::
