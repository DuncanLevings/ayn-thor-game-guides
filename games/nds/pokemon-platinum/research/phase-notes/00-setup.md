# Phase notes — 00-setup

Research pass 2026-12-13. Built from `device-compat.md` (PD-01 to PD-20), `difficulty.md` (DF-01 to DF-04), `systems.md` SY-31 and the Sacred Stones Steam Deck setup (GBA SD-02 to SD-14). No new web research.

- **Install, layout, pointer, language, BIOS, resolution:** PD-01, PD-03, PD-06, PD-08, PD-09, PD-20.
- **L3 menu / R3 reset and the core remap of L3/R3 to empty:** PD-12, PD-13. The remap is unconfirmed on device; the step's done condition tests it (R3 resets without flipping the screens).
- **Face buttons:** RetroArch's RetroPad uses Nintendo (SNES) positions and the Deck's Xbox-style pad maps positionally, so game A = Deck right face button. Standard RetroArch behaviour, not in a captured source; written as something the player learns and sees immediately, not a hidden assumption.
- **Lockdown and keyboard lockdown:** PD-15 (= GBA SD-06 to SD-09). Split into two steps like the GBA packs (`00-setup-keyboard-lockdown` added; the pack is unpublished).
- **Clock:** PD-05. The 24-hour penalty on a moved clock is from S001 (`GameTime_StartPenalty`, achievements.md AC-100 note). The SteamOS Desktop Mode path is given as a System Settings search, not a fixed menu path (Plasma versions differ).
- **Options:** the Options entry is never hidden in the start menu (S001 `src/start_menu.c` `StartMenu_GetNormalHiddenOptions`), so options are set in the bedroom at the very start. Starting the file moved into `00-setup-settings` (names and gender are permanent, MS-02), and `s01-twinleaf-to-jubilife-new-game` was dropped before publishing.
- **Save file:** PD-16, PD-18 (`.dsv`, 512 KB flash plus a footer).
- **Touch test:** moved to the first battle, whose lower screen always shows the FIGHT/BAG/POKéMON/RUN buttons; no title-screen touch behaviour was sourced.
- **Verify:** `00-setup-app-switching` (PD-19), listed in `to-confirm.md`. All other device facts are checked by each step's done condition.
