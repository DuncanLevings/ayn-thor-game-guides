# Phase notes: hh-12-ch19x-kishuna

Research pass 2026-12-11. Sources: `../chapters.md` (19xH), `../delta.md`, `../source-notes/rom-events.md` §2 (Kishuna rules, LG-07), `../source-notes/doc-hector.md` (pp.287–291), ROM events, unit groups, item and class tables (chapter 0x18, this pass); vanilla `phases/hh-12-ch19x.md`.

## Step evidence

- prepare: Hector Hard player group 0x9019044 (10 tiles, east (15–19, 4–8)); init 0x900A0C4: Aion Sage L4 Elfire/Bolting/Silver Card at (2,6) = seize tile (ROM location list code 5 flag 3 at (2,6)). Pegasus Knights Axereaver (3,1), (2,2), (4,2), (10,3), (11,1); Mages, a Sage F Thunder (13,13), Shamans F Nosferatu (9,14) and Flux (2,10); Knights (6,11), (6,12), (1,9), (1,11), (3,10). Ruin/village (3,15) → `ITGV BOOSTER_LCK` (Goddess Icon).
- Bolting range 3–10 (ROM item table, rng 0x3A). Kishuna arrival: turn-3 enemy phase or on Aion's death (rom-events §2).
- Guards (ROM group 0x8CCE200): F!Knights L15 **Spear** (Mt 12, range 1–2) at (6,3) and (6,5); F!Archers L20 **Short Bow** (Mt 5, range 1–2 in Legacy) at (5,4) and (7,4); Kishuna (6,4). All AI "stay, attack in range" (ai1 3). Changes vs vanilla: Short Bow reaches 1 tile in Legacy, so vanilla's "stand next to the Sniper" trick is gone; plan rewritten to one-guard-reach tiles.
- Kishuna class (Magic Seal, 0x43) bases in Legacy: HP 50, Str 0, Skl 0, Spd 24, **Def 0** (vanilla 13), Res 0 (class table 0x08BE015C, both ROMs compared this pass). Char bases all 0, no items. The guide gives "almost no Def"; HP/Spd hedged with "about". This makes the one-turn kill far easier than vanilla's 1-in-4.
- Leave rules: script 0x08CB339C warps him if alive; triggers = flag 0xB (his first combat; checked as a turn-list entry so it fires at the next phase start) and turn 12 enemy phase (modeSel 4, flag-2-gated: stops once Aion dies). After the warp check the script runs `CHAI_POS` on the four guard tiles (AI 0): surviving guards start moving whether he died or left.
- Reinforcements (Hector Hard): Brigand (7,0) turns 1–2 (modeSel 5), Fire + Thunder Mages (17,13), (16,14) turns 8–9 (modeSel 5) and 10–12 (modeSel 4). Mode-gated, so they stop once Aion dies (engine rule, rom-events §1 side note).
- Silver Card: Aion's item; steal needs Spd ≥ Aion's (game rule). Matthew added vs vanilla (vanilla had no thief because of slot pressure; Legacy has 10 slots).

## Gaps

- Kishuna's exact HP/Spd after Hard auto-levelling not computed (class growths not read). Hedged in text.
- Whether the turn-1–2 Brigand targets the ruin (AI2 value 4 not decoded); the step tells the player to kill him regardless. Vanilla behaviour for Brigands.
- Terrain (vanilla mentions a ridge only fliers cross): no map image read; the guide doesn't rely on it.
