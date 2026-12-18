# To confirm — Fire Emblem: Blaze and Thunder

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

"Open" holds questions from the research gate. Each names the step that carries it, or says no step depends on it.

## Open

### 00-setup-app-switching (device test only)
- **Question**: Does the game survive the Deck sleeping and waking with RetroArch running, and does RetroArch resume cleanly after the Game Guides Switcher freezes it while the guide is up?
- **Settled 2026-12-17**: R4 brings the guide up and returns, with the game frozen and resumed by the plugin in Gaming Mode (owner check on the Deck with Disgaea 5 Complete; not yet with RetroArch).
- **Tried**: RetroArch source (`pause_nonactive` defaults to true on every platform); Steam and libretro forum threads. See the Sacred Stones pack's research/device-compat.md SD-12. No report covers the Steam overlay or a Decky tab over RetroArch.
- **Blocked**: none. Only a run on the device can answer this.

### Lyn's-tale gem bands and asset values
- **Step**: `l1-07-ch10-end-of-lyns-tale`, also shown in `l2-07-ch10-end-of-lyns-tale` (info only; no step depends on it, because the plan uses the Robe, Ring and Earth Seal anyway).
- **Question**: the White/Blue/Red gem thresholds, and how item worth counts, now that prices changed.
- **Tried**: not traced in the code. The quick pass (2026-12-11) found the routine isn't in the decomp sources at hand.
- **Unchecked**: the asset routine (Legacy LR-02 method).

### Chapter-card numbers in Eliwood's tale
- **Step**: none (handbook `12-tales-and-modes#the-three-tales` tells the player to go by the chapter name).
- **Question**: with 15H and 25H added, do Eliwood's tale's title cards show Hector-style numbers (16 for Noble Lady) or the original Eliwood numbers?
- **Tried**: nothing (chapter-title graphics not read).

### Wallace's Hard bonus in Lyn's Chapter 9
- **Step**: none depends on it (info on his card, `unit-44` in data/units.json; audit.md → For the owner).
- **Question**: the event walker reads Wallace's turn-1 load in Lyn Hard Chapter 9 as a red unit that an event then moves to your side. If so, he joins with the chapter's +5 Hard bonus level-ups on top of his listed bases.
- **Tried**: rom-enemies walker (faction bits of his unit-group entry), 2026-12-16.
- **Unchecked**: the turn-1 script that switches his side. Compare his stats with the card when he joins. To be confirmed while playing.

## Resolved

### Tactician Emblem gifts
- **Answer**: not in v2.3. The author's description (P02 post 27) predates the V2 rebuild. No event gives the items (whole-ROM give scan, Ch 11–12 join groups); no changed or new code calls MakeNewItem, UnitAddItem, StartGiveItem, AddItemToConvoy or EventGiveItem (literal-pool and BL scan of every byte that differs from the clean ROM); the tactician functions are byte-identical; the item getters for might, crit and bonuses differ only by the item-table repoint, and the Emblem items' table entries are unchanged apart from the Emblem Bow's flier effectiveness. The `verify` on `eh-01-ch11-ch12-check-eliwood` is removed; handbook 02, 11 and 13 and delta.md updated. Settled 2026-12-11 (P03).

### Dragon Axe availability
- **Answer**: Hawkeye joins in Living Legend carrying a Killer Axe **and a Dragon Axe** in BT (clean ROM: only the Killer Axe). Step `eh-17-ch23-recruit-hawkeye` says to keep it. Source: ROM army groups, Eliwood Hard chapter 0x1D (eh-17 phase notes). Settled 2026-12-11.

### Stealing staves
- **Answer**: yes. The steal hook (`IsItemStealable` → 0x08B80930) returns true for consumables first, then refuses anything from a boss-flagged character or an unsellable item, then returns true for staves (type 4) and other non-weapon types above 11 with no Skill check. Weapons need the thief's Skill ≥ weight. rom-data.md's "no staves" summary was wrong and is corrected. Handbook `10-map-commands#steal` updated. Settled 2026-12-11 (disassembly, P03).

### Fog in Dread Isle and 19xx
- **Answer**: vision **3** in Dread Isle and **2** in 19xx, as the steps assumed. The chapter table says 5 and 4, but each opening script sets vision after the table is read (`VCWF 3` at 0x08CB2B04 just before the units load; `VCWF 2` at 0x08CB3864 at the end of the 19xx opening), and no turn event changes it later. The `verify` flags on `eh-10-ch19-prepare-dread-isle`, `eh-13-ch19xx-prepare-a-glimpse-in-time`, `hh-11-ch19-prepare-the-dread-isle` and `hh-14-ch19xx-prepare-a-glimpse-in-time` are removed. Settled 2026-12-11 (event scripts, P03).

### Farina's Eliwood-mode fix
- **Answer**: she behaves as in the original, in both tales. Farina's first offer is to Hector; Hector's second talk (`sub_0807D424`: flag 7 set, flag 0xD clear) stays open after a first refusal; a second refusal or too little gold sends her away. The routine and her scripts are byte-identical to the clean ROM, and no Eliwood talker exists. The `verify` on `eh-20-ch25-recruit-farina` is removed; handbook 02 and 15 updated. Settled 2026-12-11 (P03 + decomp).

### Arena in New Resolve
- **Answer**: yes, the original arena stays (vanilla SYS-30 lists 21H; the hack keeps map layouts, and a village there still gives the arena hint). No step uses it. Handbook 11 and delta.md updated. Settled 2026-12-11.

### Eliwood's starting sword rank
- **Answer**: **E**. The character and class tables both say E (the game reads ranks from them); the author's D was an older build. `eh-01-ch11-ch12-check-eliwood` keeps only the Emblem-gift check; handbook 02 states E. Settled 2026-12-11 (P03).
