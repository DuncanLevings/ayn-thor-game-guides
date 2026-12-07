# To confirm — Disgaea 5 Complete

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

### 000-setup-overlord (device test only)
- **Question**: Does Overlord V3's `dinput8.dll` hook load under GameNative on the Thor (proton arm64ec + FEXCore)?
- **Tried**: the install route and DLL override are confirmed from GameNative 1.4.1's source [S38]. No report of this mod running under GameNative or Winlator was found.
- **Blocked**: none. Only a run on the device can answer this.

### 000-setup-cd5e (device test only)
- **Question**: Does CD5E's modified `disgaea5.exe` run under GameNative on the Thor?
- **Tried**: the file replacement is confirmed from GameNative's source [S38]. No report of CD5E under GameNative was found.
- **Blocked**: none. Only a run on the device can answer this.

## Resolved

### 000-setup-container — 2026-12-06
GameNative 1.4.1 labels, by tab: General → Wine Version and Exec Arguments; Emulation → FEXCore Version (the 64-bit emulator row follows the Wine build); Graphics → DX Wrapper; Controller → Use Steam Input; Advanced → Processor Affinity. Source: Codex check of GameNative's source code [S38].

### 000-setup-skip-intro — 2026-12-06
Export Files and Import Files are in the game's GameNative menu, with an AppData / Roaming shortcut and Replace existing files (off by default). Sources: GameNative 1.4.1 source [S38]. The config path and the SkipMovie fix are also given in another Thor owner's GameNative report and NIS America's 2019 Steam announcement (both via [S38]).

### 000-setup-overlord (install route) — 2026-12-06
Manage Nexus Mods → Import → Import mod from device takes local zips and folders, with a placement preview, Custom placement and Apply mod. WINEDLLOVERRIDES goes on the Environment tab; GameNative's own docs describe this. Source: [S38]. Whether the hook runs is still open (above).

### 000-setup-cd5e (install route) — 2026-12-06
Import Files replaces files of any type when Replace existing files is ticked; each import goes to one folder. Source: [S38]. Whether the executable runs is still open (above).

### 000-setup-options — 2026-12-06
Voice Language is in the Options list after Auto-Scroll Speed and before BGM Volume, with Japanese and English values. The game's string table (StringListDataBase.dat, decoded from the CD5E `database_0.dat`) and the executable's `VoiceLanguage` config key confirm it.

### 001-episode-1-dlc-units — 2026-12-06
The Special Content Shop's **Receive** list is free (each entry shows Received or Not Received). It holds Girl Laharl, Nisa, Metallia, Magical Prinny, eight Helper Prinnys, the eight scenarios, Gift of Hell (1,000,000 HL) and Pleinair (after her three bills). Sources: DLC_ShopDataBase.dat and StringListDataBase.dat decoded from the CD5E `database_0.dat`, plus TV Tropes (the Complete edition's 1 million HL bag).

### 001-episode-1-dlc-classes — 2026-12-06
Kunoichi, Sorcerer and Celestial Hostess are claimed in the Special Content Shop ("can now be recruited"), then created at the Recruiter. Sources: DLC_ShopDataBase.dat, plus Gamer Guides class pages ("head to the DLC NPC").

### 001-episode-1-cd5e-shop — 2026-12-06
The six CD5E characters are free and take the Prinny slots. Slot 1 is labelled Pure Flonne; the other slots keep their Helper Prinny labels, so claim every character entry. Sources: CD5E changelog ("replaced Prinnys") and the CD5E DLC_ShopDataBase.dat.
