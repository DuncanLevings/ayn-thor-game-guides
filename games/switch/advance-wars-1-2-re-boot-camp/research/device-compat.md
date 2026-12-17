# Device compatibility: Steam Deck

Researched 2026-12-17. Nothing here is confirmed on the device yet: `game.json` keeps `device.verified: false`.

## Game-specific reports

From relay [R01](relay/R01-emulator-reports.prompt.md) (Reddit and YouTube, read 2026-12-17). Every report is anecdotal, none names an emulator build that's still current, and none gives Steam Deck frame rates or settings.

**It runs, including on the Steam Deck.**
- yuzu on Steam Deck, 2023-04: "near perfect" for the first hour. Two more Deck users said it ran fine, and one cleared the training and first two missions.
- Ryujinx on Steam Deck: a YouTube video from 2023-04-28 shows it, but its description gives no verdict.
- Eden on Android (Snapdragon 8 Gen 3), 2025-06: runs perfectly.
- Desktop yuzu and Ryujinx, 2023: 60 fps in battle animations, even upscaled.
- 2026-08: one player beat both campaigns in an emulator (emulator not named).
- Eden builds descend from yuzu, so the yuzu reports are a reasonable guide to Eden. That's an inference.

**Known problems:**
- **CO Power cut-ins and the intro video:** frame drops and audio desync (yuzu, 2023). The 360p mod's author posted it in that thread on 2026-05-11 as the fix. Still no independent test of the mod.
- **CO Power background corrupted** (yuzu on Deck, 2023, no effect on play). On desktop, switching the graphics API from OpenGL to Vulkan fixed glitches. A 2024 reply fixed CO Power and screen glitches by moving settings that can run on either GPU or CPU to the CPU. The exact setting isn't named; Eden's ASTC decoding and video (NVDEC) decoding options are the likely candidates (inference).
- **A freeze loop** on the second non-tutorial mission, and a black screen fixed by restarting the game. Both on 2023 yuzu builds with no build or fix stated.
- **Game missing from Eden's library** (Android, 2025-10). Fixed by using keys that match the installed firmware version. Dump keys and firmware from the same console at the same time.

Other sources:
- Eden's issue tracker has no issue for this game (searched "advance wars", 2026-12-17).
- The Ryubing tracker link returned 404 for the relay too, so its compatibility rating is unknown.
- ROM and key download sites carry compatibility claims. They weren't opened and are not evidence.
- Nobody reports on suspending the Deck or switching windows mid-game.

## Emulators (state on 2026-12-17)

Nintendo's DMCA notices of 2026-02-14 named about 13 Switch emulator projects. The details come from secondary sources only.

| Emulator | Maintained | Steam Deck build | Notes |
|---|---|---|---|
| **Eden** | Yes, commits on 2026-12-17 | Official: `Eden-Linux-v0.2.1-steamdeck-clang-pgo.AppImage` (v0.2.1, 2026-06-01), plus nightlies | Per-game "Open Mod Data Location"; mod import from a folder or zip (secondary source) |
| Ryubing (Ryujinx fork) | Maintenance mode since about 2026-02, latest 1.3.3 (secondary sources) | Linux x64 builds on its Forgejo (blocked for the agent); unofficial Flathub package | Separate codebase, so it's the fallback if Eden mishandles the videos. EmuDeck documents Ryujinx paths |
| Citron / Citron NEO | Original looks frozen since 2026-03; NEO had releases in 2026-04 and nightlies in 2026-07 | Community AppImages only | Unclear provenance; third choice |
| Sudachi, Suyu, Torzu, yuzu | Dormant or discontinued | — | Not recommended |

**Recommendation: Eden, the official `steamdeck-clang-pgo` AppImage, with Ryubing as the fallback.** It's the only one with confirmed active development, dated official releases and a Deck-targeted build, and it descends from yuzu, the emulator with the most Deck reports for this game. Pin the exact version used in `00-setup`.

Planned `00-setup` settings, from the reports: Vulkan graphics API; keys and firmware of matching versions; the 360p video mod. If CO Power backgrounds glitch, set the CPU-or-GPU options to CPU one at a time. To be confirmed while playing.

## Video mod (owner choice)

[Performance fix: Optimized 360p Scenes & CO Powers](https://gamebanana.com/mods/676577) (theowest, 2026-05-12). Its archive holds `romfs/Data/StreamingAssets/Movies/...` only.

- **Eden:** `load/0100300012F2A000/<mod name>/romfs/...` inside Eden's data folder (`~/.local/share/eden/` on Linux, from a mirror of Eden's mods doc). Open the right folder with right-click on the game → **Open Mod Data Location**.
- **Ryubing:** `~/.config/Ryujinx/mods/contents/0100300012f2a000/<mod name>/romfs/...`. The `mods` root is confirmed by EmuDeck's page; the subpath isn't.
- Suggested test: boot without the mod and watch the intro and one CO Power cut-in for stutter or desync. Then add the mod and compare.

## Save discipline

- Neither Eden nor Ryujinx/Ryubing is known to have save states or rewind. Neither is confirmed either way for the current builds, so `00-setup` checks the menus and hotkeys and disables anything found.
- Resets use the game's own restart options (allowed at intake) or the emulator's Stop/Restart menu item. Exact names to be confirmed.
- Clean exit: save in game, stop emulation from the emulator's menu, then quit. Never end it with Steam's Exit Game.

## Keys and firmware

The emulator needs `prod.keys` and firmware dumped from the owner's own Switch (Lockpick_RCM for keys). `00-setup` covers where each emulator stores them. Guide text never links key or firmware downloads.

## Open questions

- Performance at handheld resolution: map phases, CO Power cut-ins and the battle animations.
- Whether the Deck's suspend, and switching to the guide and back, survive mid-battle.
- Exact menu names for Stop/Restart, and whether any save-state or rewind option exists.
- Whether the game has a soft-reset button combo of its own.

## Sources

- https://git.eden-emu.dev/eden-emu/eden and its `/releases` and `/issues?q=advance+wars` pages
- https://github.com/Ryubing
- https://emudeck.github.io/emulators/steamos/ryujinx/
- https://gamebanana.com/mods/676577 (read through `apiv11/Mod/676577/ProfilePage` and `apiv11/File/1699520`)
- https://git.minecraftlegacy.com/null/eden/src/branch/dmnt2/docs/user/Mods.md (mirror of Eden's mods doc)
- https://codeberg.org/pkgforge-dev/Citron-AppImage and https://github.com/citron-neo/CI
- Secondary, low reliability: https://tech-insider.org/eden-vs-ryubing-best-switch-emulator-2026/ and https://www.androidauthority.com/citron-pathfinder-update-3637142/
