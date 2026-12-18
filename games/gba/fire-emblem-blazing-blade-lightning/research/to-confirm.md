# To confirm: Fire Emblem: The Lightning Hack

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

"Open" holds questions from the research gate. No step exists yet (Stage 2), so each says which planned step would carry it.

## Open

### 00-setup-app-switching (device test only)
- **Question**: Does the game survive the Deck sleeping and waking with RetroArch running, and does RetroArch resume cleanly after the Game Guides Switcher freezes it while the guide is up?
- **Settled 2026-12-17**: R4 brings the guide up and returns, with the game frozen and resumed by the plugin in Gaming Mode (owner check on the Deck with Disgaea 5 Complete; not yet with RetroArch).
- **Tried**: RetroArch source (`pause_nonactive` defaults to true on every platform); Steam and libretro forum threads. See the Sacred Stones pack's research/device-compat.md SD-12. No report covers the Steam overlay or a Decky tab over RetroArch.
- **Blocked**: none. Only a run on the device can answer this.

None. The three items below were settled from the game's own data on 2026-12-12; a play report that disagrees reopens them.

## Resolved

- **Effective weapon multiplier** (2026-12-11): every weapon in the hook's list is ×3, including the Hunter Bow, Cleave Bow, Galecut, Holyspike and the dragon weapons. The code reader's "still ×2" list misread the table. Source: disassembly of 0xB814B0 and the 38-pair table at 0x093E3AA8 (rom-code.md corrections).
- **Magic booster** (2026-12-11): item 0x98 has Magic +2 data but no source in any chest, village, shop, event or unit inventory. It isn't in the 100% scope.
- **Sound Room** (2026-12-11): the table is identical to vanilla, and every track (99–100 included) is open from the start.
- **Kishuna's Magic Seal class** (2026-12-11): base Spd 24 → 22 and Def 13 → 11 in the class table (clean 0x08BE015C vs hack 0x09010D04, entry 0x43), matching the author.
- **Lyn's-tale gem bands and asset values** (2026-12-12): the gem routine at 0x0807EF90 is byte-identical to vanilla (thresholds 20,000 / 30,000 / 33,000). Its total (0x08017120) adds gold, every living unit's items and the convoy, each at price per use × uses left (unbreakable items at their price); the hack only repoints the item table. Prices that matter: Master Seal 20,000, Energy Ring and Angelic Robe 8,000 each, as in vanilla. l1-07 text updated, verify removed.
- **29x/31x flier secret shop** (2026-12-12): one chapter (0x2B) serves both tales. Map, movement-cost and shop-command reads (rom-events.md follow-up) show a flier carrying the Member Card can stand on the corner tile and open the six-item shop; no further check is possible without playing. Verify removed from eh-23 and hh-29.
- **Hold L animation swap** (2026-12-12): settled from the disassembly of the battle-animation hook (rom-code.md §13); the handbook table stands without the play caveat.
