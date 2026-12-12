# Phase notes: hh-29-ch31x

Research pass 2026-12-11. Sources: `../chapters.md` (31x unchanged; Karla Hector), `../source-notes/rom-events.md` §2 (Karla: three chances, one duel, resolution script), ROM reads this pass (`tools/rom-events.cjs` 0x2B on the hack and clean ROM, `--script 0x905BB14 0x905C1C4`), `rom-enemies.md` 0x2B (Karla green Swordmaster L5, Wo Dao), `rom-data.md` (Wo Dao crit 40; Swordmaster +30 crit); BT `eh-28-ch31x` (shops, prices, gold plan); Legacy `hh-29-ch31x` (talk, arena and shop structure, Lyn–Hector talk addendum); vanilla `hh-28-ch31x` (Karla stands above the arena; Iron Bow + Iron Rune duel prep).

## Step evidence

- deploy / recruit-karla: turn-1 script 0x0905D370: 30,000 G (`MONE`); Bartre's arena line if deployed; then `IFEM` skip, flag 0xA4 skip, `IFAF sub_0807D9E4` (Bartre deployed, Warrior, level 5+), load Karla green at (5,7) and run the clean move script 0x08CBDF20 (vanilla: she ends above the arena). Talk list: only Bartre → Karla (field 2, flag 9), new script 0x0905BB14: if Bartre has no usable weapon she leaves (`DISA`); else `FIGHT` Bartre vs Karla (one scripted round, as vanilla). Resolution 0x0905C1C4: Bartre at 0 HP → hidden, she stays; Karla at 0 HP → fades; else `CHANGE_FACTION` to blue; always sets 0xA4. **No Karel → Karla talk exists in BT (or in clean)**: Legacy's Karel route doesn't apply. Duel prep follows vanilla: a bow can't strike at one tile, Iron Rune stops her crits (Wo Dao crit 40 plus Swordmaster +30 in BT).
- lyn-and-hector-talk: talk entries Hector ↔ Lyn, code 4, flag 6, condition 0x0807A1F9 (both ROMs) = A support check (Legacy addendum); script plays song 0x6A → track 81.
- arena-bout: location code 5 at (13,8), east of the bow shop (10,8); arena text unchanged (rom-events §2). Tracks 86–88 as Legacy/handbook 16.
- shop-and-bank-gold: shops (7,3) swords, (10,2) lances, (13,2) axes, (10,8) bows (Iron Bow included), (1,4) tomes, (12,5) items; prices as eh-28. Booster 8,000 G.

## Changes from the stub

- Karla via Bartre's duel (BT has no Karel talk), with vanilla's bow + Iron Rune prep. Track 81 talk and arena bout added as Legacy. Gold banked for Chapter 32's boosters (gate decision 5).

## Gaps

- Karla's exact stop tile after the move script not decoded (vanilla: above the arena). The step tells the player to find her near the arena.
- Duel damage not modelled for BT stats; the plan relies on full HP + Iron Rune and a reset on failure.

## To-confirm entries

None.
