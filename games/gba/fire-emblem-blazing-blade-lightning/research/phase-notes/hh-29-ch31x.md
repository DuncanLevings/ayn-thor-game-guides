# Phase notes: hh-29-ch31x

Research pass 2026-12-12 (Stage 4), Run 2 Hector Hard, Chapter 31x Battle Preparations (hack chapter 0x2B). Base: vanilla `hh-28-ch31x` and its notes (no enemies, 5 turns, 30,000 G, deploy 10, Nils barred, Karla above the arena), and this pack's `eh-23-ch29x` (shops, flier shop). Lightning facts: chapters.md row "31x", rom-events §4 (Karla), §5 (deploy 10), the Karla join group, rom-data §5a (Karla), §7 0x2B, to-confirm "31x secret shop access".

## Checked per step

- **deploy**: Karla's appearance test unchanged: Bartre deployed, class 0x13 Warrior, level 5+ (rom-events §4). Karel must exist (Pale Flower, Kenneth map). Fliers on this run: Florina, Fiora, Farina, Heath, Vaida.
- **recruit-karla** (collects `recruit-karla`)
  - New talk list 0x0953BAB4: Karel → Karla (flag 0xD) turns her blue with no duel if Bartre hasn't talked; Bartre's talk is the vanilla duel and, if it ran first, Karel's talk only recruits when Bartre is no longer usable. So the step forbids Bartre's talk.
  - Bartre talking with no usable weapon still makes her leave (missable).
  - Join kit: Wo Dao, Wind Edge, Elixir; Swordmaster L5, Sword A (§5a; rom-events join table).
- **shop**: armouries, vendors and prices as eh-23 (§7 0x2B). Axereaver in the lance armoury. Hector-run buys aimed at 32x (all-axe Berserkers, no staves) and Ch 32 wyverns (Wyrmslayer ×3 vs Wyvernier/Dracoknight).
- **flier-shop**: secret (0,0) Brave ×4, Delphi Shield, Iron Rune (§7; prices as eh-23). `verify` points at the existing to-confirm entry; not duplicated.
- **end** (collects `chapter-hector-31x`): boosters from hh-28 used here.

## Decisions

- Karel's talk instead of Bartre's duel (no risk, same result).
- Second Iron Rune ahead of a Brave weapon: 32x Berserkers have +30 crit (critBonus class, §2).

## Gaps

- The flier shop's reach (existing to-confirm entry).
