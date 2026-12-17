# Guide scope

Intake answers from the owner, 2026-12-17. Replaces the 2026 draft-skeleton notes.

## Edition and build

- Nintendo Switch, US release, title ID `0100300012F2A000`.
- Build: **1.0.0 (v0)**. No later update is known: the update tracker at Perfectly Nintendo lists only 1.0.0, the base version ([source](https://www.perfectly-nintendo.com/?p=571731), read 2026-12-17). Re-check before Stage 3 in case a patch appears.
- No DLC exists for this game.
- Owner-supplied file: one NSP for the base game, kept outside the repo. Game data is decoded from it in Stage 2 (`research/data.md`); decoding needs the owner's `prod.keys`.
- Starting point: fresh save.

## Device

- Untested. Research which Switch emulator runs it best on the Steam Deck and recommend one in `research/device-compat.md`.

## Mods

- **Performance fix: Optimized 360p Scenes & CO Powers** by theowest ([GameBanana 676577](https://gamebanana.com/mods/676577), added 2026-05-12, no updates). Owner request, 2026-12-17: include it in the `00-setup` phase.
  - It replaces the game's Bink 2 videos (intro, ending, mode backgrounds, CO Power and Super CO Power cut-ins) with 640×360 versions capped at 220 KB/s, to cut stutter and audio desync under emulation. It doesn't change gameplay.
  - Archive layout: `romfs/Data/StreamingAssets/Movies/` only, no `exefs`. That suggests a standard romfs mod for the emulator's per-game mod folder (`0100300012F2A000`). The author's install text is on the page's file info panel, which the agent couldn't read. Confirm in Stage 2 with the emulator's mod-folder documentation, and check that it loads on the chosen emulator and on build 1.0.0.
  - No game version, title ID or tested emulator is stated. License CC BY-NC-ND 4.0: the guide links to it and never re-hosts it.
  - Because it is visual only, it is a setup step rather than an app mod toggle, unless research shows it changes anything a route step depends on.

## Difficulty

- Max difficulty: the hardest campaign mode the game offers, for both campaigns. Stage 2 confirms what that mode is called and how it unlocks.

## 100% scope

- Every campaign mission in both games on the hardest mode, including branches and hidden missions.
- **S rank on every campaign mission** at the hardest mode.
- **S rank on every War Room map.**
- Every Hachi's Shop purchase and every unlockable: COs, maps, music, art and records.
- Online and local multiplayer are out of scope unless research finds an unlock that needs them.

## Saves and resets

- In-game saves only. Emulator save states, load states and rewind are locked out in `00-setup`.
- **Game-native restarts are allowed**: any turn or map restart or retry the game itself offers may be used.

## Exploit policy

Fixed by the owner: only actual exploits and bugs are excluded.

## Research gate decisions (2026-12-17)

- **War Room: both rule styles count**, so 60 S ranks (30 maps × 2 styles).
- **Online and map-sharing medals are excluded** (six medals): an emulator can't go online.
- **Easter eggs:** EGG-01 (the data-deleting tutorial) is excluded. The trivia eggs (EGG-05 to EGG-13) stay as optional, skippable checks.
- The gate itself is not approved yet: the owner wants more research on the open gaps first.
