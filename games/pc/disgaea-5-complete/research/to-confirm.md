# To confirm — Disgaea 5 Complete

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

### 000-setup-container
- **Question**: The exact labels in GameNative's **Edit container** for the Wine/Proton version, emulator (FEXCore), DirectX wrapper (DXVK), Steam Input, CPU cores and launch arguments.
- **Tried**: GameNative compatibility list (shared Thor configs), GameNative README, Joey's Retro Handhelds and RetroHandheldHQ setup guides. These confirm the General, Graphics, Environment and Advanced tabs and the Graphics driver label, but nothing else.
- **Blocked**: none.

### 000-setup-skip-intro
- **Question**: Do **Export Files** and **Import Files** (with the AppData / Roaming shortcut and Replace existing files) appear in the game's menu as described? Is `config.ini` in `AppData\Roaming\Nippon Ichi Software, Inc\Disgaea 5 Complete\<number>\` inside the container?
- **Tried**: GameNative pull request 1992 (merged September 2026; the only source for these menus), GameNative discussion 237, Digital Trends on GameNative 1.1.1, setup guides (no mention). The config path comes from a Steam thread for Windows.
- **Blocked**: none.

### 000-setup-overlord
- **Question**: How do you install a mod that needs folders (`plugins`, `mods`) plus `dinput8.dll` in GameNative, and set the Wine DLL override `dinput8=n,b`? Does `WINEDLLOVERRIDES` on the Environment tab work?
- **Tried**: Overlord V3 zip and changelog, GameNative pull request 1992 (Import Files can't copy folders; a comment prefers the older mod method), Digital Trends (per-game mod profiles), setup guides (no DLL override covered).
- **Blocked**: none.

### 000-setup-cd5e
- **Question**: Can **Import Files** with Replace existing files overwrite `disgaea5.exe` in the Game Directory and `Data/Database/database_0.dat`?
- **Tried**: GameNative pull request 1992 (the only source).
- **Blocked**: none.

## Resolved

### 000-setup-options — 2026-12-06
Voice Language is in the Options list after Auto-Scroll Speed and before BGM Volume, with Japanese and English values. The game's string table (StringListDataBase.dat, decoded from the CD5E `database_0.dat`) and the executable's `VoiceLanguage` config key confirm it.

### 001-episode-1-dlc-units — 2026-12-06
The Special Content Shop's **Receive** list is free (each entry shows Received or Not Received). It holds Girl Laharl, Nisa, Metallia, Magical Prinny, eight Helper Prinnys, the eight scenarios, Gift of Hell (1,000,000 HL) and Pleinair (after her three bills). Sources: DLC_ShopDataBase.dat and StringListDataBase.dat decoded from the CD5E `database_0.dat`, plus TV Tropes (the Complete edition's 1 million HL bag).

### 001-episode-1-dlc-classes — 2026-12-06
Kunoichi, Sorcerer and Celestial Hostess are claimed in the Special Content Shop ("can now be recruited"), then created at the Recruiter. Sources: DLC_ShopDataBase.dat, plus Gamer Guides class pages ("head to the DLC NPC").

### 001-episode-1-cd5e-shop — 2026-12-06
The six CD5E characters are free and take the Prinny slots. Slot 1 is labelled Pure Flonne; the other slots keep their Helper Prinny labels, so claim every character entry. Sources: CD5E changelog ("replaced Prinnys") and the CD5E DLC_ShopDataBase.dat.
