# Phase notes: eh-23-ch29x

Research pass 2026-12-12 (Stage 4), Run 1 Eliwood Hard, Chapter 29x Battle Preparations (hack chapter 0x2B). Base: vanilla `eh-13-ch29-ch29x` (Ch 29x) and its notes (30,000 G, 5 turns, deploy 10, Nils barred, arena). Lightning facts: chapters.md row "31x", rom-data §7 0x2B (all seven shops), the ROM item table (prices), rom-events §4 and "Follow-up: is the 31x secret shop at (0,0) usable?", to-confirm "31x secret shop access".

## Checked per step

- **deploy-and-shop**
  - No enemies (dump: 0 initial). Deploy 10 (rom-events §5). Gold give and 5-turn end unchanged (events unchanged apart from the shop entry and the Hector-only Karla talks).
  - Shops (§7): sword armoury (Steel Sword, Silver Sword 1,500, Killing Edge 1,300, Lancereaver, Zanbato, Armorslayer, **Wyrmslayer 3,500**, Light Brand, Levin Sword, Wind Edge, knives); lance armoury (… Silver Lance 1,400, Javelin 400, Wide Spear 7,200); axe armoury (… Silver Axe 1,600, Hammer 1,100, Hand Axe 500, Tomahawk 3,600); bow armoury (… Silver Bow 1,600, Longbow 2,000); tome vendor (west; Thoron 4,600, Luna 4,200, Nosferatu 5,400 …); staff vendor (east; Restore 2,000, Elixir 3,000, Door Key 50). Prices = cost per use × uses from the hack's item table (read 2026-12-12).
  - Wyrmslayer: effective vs Wyvernier, Dracoknight, Fire Dragon, ×3 (§3a; rom-code list), rank C.
- **flier-shop**
  - Secret shop at the top-left corner tile, fenced pocket with the plain below; fence passable only to pegasus and wyvern classes; Member Card check unchanged (rom-events follow-up). Settled from ROM data 2026-12-12 (to-confirm.md → Resolved); verify removed. Stage 5 review dropped the step's "if the shop won't open" fallback.
  - Prices: Brave Sword 7,500, Brave Lance 7,200, Brave Axe 7,800, Brave Bow 7,500 (rank B each), Delphi Shield 10,000 and Iron Rune 10,000 (both unbreakable, so the price is the flat cost).
  - Fliers on this run: Vaida (Dracoknight), Fiora (Falcoknight), Heath (Wyvernier), Florina (Pegasi): all in the fence-passable class range.
- **end-of-29x** (collects `chapter-eliwood-29x`): boosters from eh-22 used here.

## Decisions

- Arena skipped (capped plan: no money-farming detours; no rank goal).
- Buy order: Door Keys, Wyrmslayer, restock, then the flier shop, keeping about 5,000 G for Ch 30's secret shop.

## Gaps

- None that change what the player does (the flier shop was settled 2026-12-12).
