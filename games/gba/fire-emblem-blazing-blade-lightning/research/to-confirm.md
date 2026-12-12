# To confirm: Fire Emblem: The Lightning Hack

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

"Open" holds questions from the research gate. No step exists yet (Stage 2), so each says which planned step would carry it.

## Open

### 31x secret shop access
- **Planned step**: Hector's and Eliwood's 31x Battle Preparations shopping step.
- **Question**: can a flier holding the Member Card reach the fenced top-left corner of 31x and open the new secret shop there?
- **Tried**: map data (LZ77 decode: forest at the corner, plain next to it, fences around both, fence passable only to pegasus and wyvern classes), the shop-command code (vanilla Member Card check, item 0x71), and the location entry (secret shop, six items). rom-events.md follow-up.
- **Unchecked**: in-game test.

### Hold L to swap battle animations
- **Planned step**: `00-setup` (options) and the handbook's controls section.
- **Question**: is holding L at the moment a battle starts what swaps the animation setting (full ↔ map), and does it do nothing useful with the "without backgrounds" setting?
- **Tried**: disassembly of the hook and the option texts (rom-code.md §13).
- **Unchecked**: in-game test.

### Lyn's-tale gem bands and asset values
- **Planned step**: the end-of-Lyn's-tale step (info only, because the plan keeps the Robe and the seal anyway).
- **Question**: the White/Blue/Red gem thresholds, and how item worth counts, now that prices changed.
- **Tried**: the event rule is unchanged (LT-07). Prices are read (rom-data §3).
- **Unchecked**: the asset routine itself.

## Resolved

- **Effective weapon multiplier** (2026-12-11): every weapon in the hook's list is ×3, including the Hunter Bow, Cleave Bow, Galecut, Holyspike and the dragon weapons. The code reader's "still ×2" list misread the table. Source: disassembly of 0xB814B0 and the 38-pair table at 0x093E3AA8 (rom-code.md corrections).
- **Magic booster** (2026-12-11): item 0x98 has Magic +2 data but no source in any chest, village, shop, event or unit inventory. It isn't in the 100% scope.
- **Sound Room** (2026-12-11): the table is identical to vanilla, and every track (99–100 included) is open from the start.
- **Kishuna's Magic Seal class** (2026-12-11): base Spd 24 → 22 and Def 13 → 11 in the class table (clean 0x08BE015C vs hack 0x09010D04, entry 0x43), matching the author.
