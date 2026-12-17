# Phase notes: 00-setup

Research pass 2026-12-17, from the library only (no web fetches).

- Sources: `device-compat.md` (Eden v0.2.1 `steamdeck-clang-pgo` AppImage, Ryubing fallback, mod folder layout from a mirror of Eden's mods doc, keys and firmware matching from relay R01 F1.9/F3.10, Vulkan from the 2023 desktop report, CPU fallback for CO Power backgrounds from the 2024 reply), `intake.md` (360p mod, GameBanana 676577, link only), `deck/README.md` (Steam shortcut switching, Cancel on the quit prompt), S052 m05/m06 (Reset Turn, Exit Map, Yield, Save), S071 (Day 1 Extra Funds bug, mentioned only as a reason not to use Exit Map as a retry), S010 easter eggs (the data-wipe combo, warned against).
- Decisions: the game has no known soft-reset combo, so the reset is Eden's Restart plus the game's own tools. Eden's menus are reached through an Exit Fullscreen hotkey mapped to L4 in Steam Input; the step reads the key from Eden's own Hotkeys list instead of guessing it. Handheld mode (Docked off) chosen for the 1280×800 screen.
- Verify flags: install and menu names, Tools menu and keys path, video mod loading, graphics option names and the CPU fallback, save-state/rewind presence, Restart naming and what it returns to, guide switching and suspend, new-campaign menu wording. All are device items in `to-confirm.md`.
