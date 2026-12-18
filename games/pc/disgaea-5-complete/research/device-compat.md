# Device compatibility — Disgaea 5 Complete on the Steam Deck

Researched 2026-12-13, when the target device changed to the Steam Deck (LCD or OLED, SteamOS, Gaming Mode). The Odin 3 Portal and Ayn Thor research is kept in `odin-compat.md` and `thor-compat.md` as history only. `device.verified` stays `false` until the owner confirms on the Deck. Source IDs are in `sources.md`; private captures are in `source-notes/cap/steamdeck/` (git-ignored, summaries of the fetched pages).

## Runtime

- **SD-01 Steam Deck Verified.** Valve's Deck compatibility report for app 803600 passes all four checks: the default controller configuration works, on-screen glyphs match the Deck's buttons, interface text is legible at the Deck's resolution, and the default configuration performs well [S88]. The report's category value (3) is read as Verified; the store HTML fetched without the badge, so the label is inferred from the value, not seen.
- **SD-02 Proton.** ProtonDB summary: Gold overall, best reported Platinum, trending Platinum, 61 reports [S89]. A 2022 Steam Deck thread reports it running well on stock Proton with some frame dips; only the intro movie failed. A user there advised stock Proton over Proton-GE [S90]. **Recommendation:** Steam's default compatibility tool for a Verified game (no forced Proton version, no launch options) for vanilla. One ProtonDB snippet used an older Proton with `PROTON_NO_ESYNC=1`; treated as an outlier and not routed.
- **SD-03 Intro movie.** On Proton the intro movie can show a black screen with audio, so the game looks hung. `SkipMovie=1` in `config.ini` fixes it in several reports, and the movie is the game's only video, so nothing else is lost [S91][S90]. `MovieType` changes work for some users only [S91]. **00-setup keeps the movie off from the start**, as it already did on the older targets. Owner check on the Deck, 2026-12-17: with stock Proton and no `config.ini` change, the intro movie played normally. The skip-intro step was retired on 2026-12-17; the install step keeps the `SkipMovie=1` fix as a fallback note.
- **SD-04 Display.** Text legible per Valve [S88]. A 2019 report ties the black movie to changing the resolution [S91]. 00-setup tells the player to leave display settings as the game starts them on the Deck. Owner check on the Deck, 2026-12-17: changing the window mode made the screen blink repeatedly and the game had to be restarted. 00-setup now warns against it in bold.
- **SD-05 Performance.** The game runs at its 60 FPS target on the Deck with occasional dips [S90]. An aggregator claims some players cap CPU cores to avoid crashes [S94]; low confidence, mostly Windows 11 reports, not routed. Owner decision 2026-12-17: no frame-rate cap in 00-setup. A 30/45 cap is untested, and the first Disgaea PC port tied game speed to frame rate (PC Gamer and Destructoid on the 2016 port), so the guide says to leave the limit off.

## Controls

- **SD-06** Valve's glyph check passes [S88], and the Deck's face buttons are Xbox-layout: **A** bottom, **B** right, **X** left, **Y** top. The handbook's Xbox button names therefore match both the prompts and the printed letters. The Odin-specific "printed Y" notes are removed. Unchecked: the name of Valve's default template (not needed by any step).

## Saves, cloud and quitting

- **SD-07 Save location.** Windows: `%AppData%/Nippon Ichi Software, Inc/Disgaea 5 Complete/<Steam account number>/` with `SaveData` and `keysettings.bin` [S93]; `config.ini` sits in the same numbered folder [S91]. Under Proton that maps to `steamapps/compatdata/803600/pfx/drive_c/users/steamuser/AppData/Roaming/Nippon Ichi Software, Inc/Disgaea 5 Complete/<number>/` inside the Steam library that holds the game (internal: `~/.local/share/Steam/`; microSD: the card's `steamapps` folder). The Proton path follows Proton's standard prefix layout; not observed on a Deck listing.
- **SD-08 Steam Cloud** is supported [S93]. Data-safety backup only (owner rule, handbook 21).
- **SD-09 Quitting.** No report of lost saves after Steam's Exit Game or after sleep was found. The general rule applies anyway: Exit Game force-closes the process, so 00-setup and handbook 21 tell the player to quit from the game's own menu after saving.
- **SD-10 Sleep and the Steam menu.** No Disgaea 5 report on suspend/resume or on bringing up the Steam menu or a guide tab over it. Disgaea is turn-based and battles wait for input, so the game running behind the overlay costs nothing. Sleep with an unsaved base visit is the risk: 00-setup says save first. Owner check on the Deck, 2026-12-17: R4 through the Game Guides Switcher plugin shows the guide and returns to Disgaea; in Gaming Mode the plugin pauses the game while the guide is up, and it resumed correctly. Sleep is still a **device test** (to-confirm.md).

## Mods

- **SD-11 Overlord Edition V3** loads through `dinput8.dll`. Proton loads the game's own `dinput8.dll` only with the DLL override; the standard Steam launch option is `WINEDLLOVERRIDES="dinput8=n,b" %command%`. This exact method is documented for another `dinput8` mod of this game on the Deck/Linux (Lyall's Disgaea5Fix) [S92]. No report of Overlord itself on Proton was found. **Owner check on the Deck, 2026-12-17: the hook loads with this override**; Return to Stage Select appeared, on the Give Up screen rather than directly in the battle menu as the mod notes suggest. Files go next to `disgaea5.exe` in `steamapps/common/Disgaea 5 Complete/` [S92] (folder name confirmed there). **Device test.**
- **SD-12 Classic Disgaea 5 Enhanced** replaces `disgaea5.exe` and `Data/Database/database_0.dat` [S18]. Plain file replacement, so Proton should run the replaced exe like the original; no Linux report exists. **Device test.**
- File access on the Deck: Desktop Mode, Steam → the game → Manage → Browse local files opens the install folder in Dolphin. The Proton prefix sits under a hidden folder (`.local`); Dolphin shows hidden files with Ctrl+H. Edits use any text editor (KDE's Kate ships with SteamOS).

## Remaining gaps (to-confirm.md, device tests only)

- 000-setup-switching: the game survives sleep and wake with picture, sound and controller intact (R4 switching confirmed 2026-12-17).
- 000-setup-cd5e: CD5E's exe runs under Proton.
- Not checked (blocked fetches): ProtonDB report text, PCGamingWiki (403), SteamDB depot size (403). Install size uses the store's 20 GB requirement.
