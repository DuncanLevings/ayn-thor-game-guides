# Phase notes: eh-11-ch19x-kishuna

Research pass 2026-12-11. Sources: `../chapters.md`, `../source-notes/rom-enemies.md` (0x18), `../source-notes/rom-events.md` §1, `../source-notes/rom-code.md` §5; ROM event read (`rom-events.cjs ... 18 --text`) and `bt-groups.json` (EH); vanilla `phases/hh-12-ch19x.md` and `eh-06-ch18x-ch19.md`, Legacy `phases/hh-12-ch19x-kishuna.md`. Chapter 0x18.

## Step evidence

- Goal: seize (goalType 0) at (2,6), Aion's gate.
- Kishuna: turn-3 **enemy phase** (mode 0, flag 9) loads Kishuna (Magic Seal L1) and four guards (Knights L15 Silver Lance + Javelin ×2, Snipers L15 promoted Silver Bow ×2); `CHAI_POS` puts them at (6,3), (5,4), (7,4), (6,5) round Kishuna at (6,4). Which guard is a Knight and which a Sniper per side: vanilla's description (Knights N/S, Snipers E/W) kept.
- Leaving: misc entry code 1 afterFlag 0xB → script 0x08CB339C (Kishuna warps out). Timed leave entries exist only for Hector Normal (turn 15) and Hector Hard (turn 12): **no turn limit in Eliwood mode**.
- If Aion dies first, the flag-2 misc script loads Kishuna at once (`IFET 9` / `JUMP 0x08CB3314`); not used in the route.
- 19xx condition (rom-events §1): Nils (pid 0x26) level ≥ 4, flag 0xA (Kishuna's death quote), Yes; Eliwood mode allowed in the hack.
- Kishuna stats: vanilla Hector Hard (HMB +5) is 51–53 HP, Def 13–14, Spd 25, Luck 0 (vanilla hh-12); BT Eliwood Hard applies HMB +7, so "more than 50 HP, very fast, Luck 0". Silver Bow reach 2 (vanilla).
- Army (EH 0x08CCDE50): Aion Sage L4 promoted (2,6) Elfire, Bolting, Silver Card (AI stationary); Knights, Mages (Fire/Thunder), Shaman L10 Nosferatu (9,14); Peg Knights (3,1) Slim Lance + **Elysian Whip**, (2,2), (4,2) charge, (1,4), (3,4) hold; Brigand Swordreaver drop (8,15) raider AI. HMB +7.
- Ruin (18,14): `ITGV` Goddess Icon (location code 6, flag 8). Brigand turns 1–2 **enemy phase** (mode 5) at (1,16), raider AI. Mages turns 8–9 **enemy phase** (mode 5) at (18,3), (17,3).
- Bolting rank A in BT and Aion Anima B → A (rom-data), so Aion can cast it.
- Stealing: Silver Card and Elysian Whip are type-9 items (stealable even from a boss) (rom-code §5).

## Gaps

- Guard positions by class not decoded (vanilla assumed).
- Kishuna's exact BT stats not computed; the strike relies on the forecast.
- Seal radius not measured (vanilla "wide circle").
