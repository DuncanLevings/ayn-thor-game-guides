# Phase notes: l1-01-prologue-ch1-ch2

Stage 4 pass, 2026-12-11. Run 1 opening: Lyn Hard on file 1, feeding Eliwood Hard. Map knowledge (layouts, objectives, who never moves, houses, the cracked wall, Glass's drop, the Mani Katti) is vanilla: `../../../fire-emblem-blazing-blade/phases/l3-01-prologue-ch1-ch2.md`, `l2-01-prologue-ch1-ch2.md` and their phase notes (`l1-01` notes for layouts). Lightning facts below override them.

## Sources used

- `chapters.md` (Lyn rows, HMB +3), `delta.md` (LT-05 to LT-08), `rom-code.md` §3 (HMB), §8 (modes, tutorials, default options), §12 (danger zone, HP bars, heal preview).
- `rom-enemies.md` 0x00–0x02 and the JSON dump (`lightning-groups.json`, Lyn Hard groups): classes, levels, items and tiles. Tiles match clean for every unit (compared with `clean-groups.json`).
- `rom-data.md` §5a (Lyn, Kent, Sain bases and ranks), §3 (Iron weapons, Lancereaver, Axereaver, Mani Katti), §4 (Barbarian class).
- Enemy stats: averages from class bases plus personal bases plus (level − 1 + 3) auto-levels at class growths (scratch calculation, `rom-data.cjs` helpers). Real units vary a little either way, so the step text says "about" and leans on the forecast.

## Per step

- **New file.** Mode select offers every tale and Hard from a fresh save (rom-code §8; 00-setup checked it). File 1 = Run 1 (00-setup save-files step). Tactician: still made in Lyn's tale (LT-07 tactician events unchanged). March → Wind, as the vanilla Eliwood-feeding Lyn Hard run (vanilla l1-01 notes month chart). Tutorials are off and the opening is skipped (rom-code §8), so there's less to skip.
- **Run goals.** Lloyd/Linus test unchanged (LT-07): lords' total level under 50 at the end of Genesis gives the Lloyd map, the Eliwood route's branch (skeleton Branch sets). Lyn ≤ level 10 is the same guideline the other version packs use. Pale Flower test counts only main-tale EXP (vanilla stages.md), so the Dorcas tie-break only buys him safety. Gem rule unchanged in events (LR-02); gem bands under the new prices are open (to-confirm, already listed). Ninian copying Nils's Lyn's-tale stats: owner brief (vanilla behaviour; not changed in events, LT-07).
- **Options.** Text Speed defaults to Fast (rom-code §8); Game Speed default probably Fast (top bit not traced), so the step says to set both. Animation values: with/without backgrounds, Off, Solo (rom-code §13). Danger zone on Select, stationary enemies show only attack reach, HP bars, heal preview (rom-code §12; P01). Hold-L swap left out of the step (still open in to-confirm).
- **Prologue.** Batta Barbarian L2 and one Barbarian L1, both Iron Axe. Averages with +3: Batta about 24 HP, Str 8; the Barbarian about 22 HP, Str 7–8. Each hits Lyn (16 HP, Def 2) for about 12–13 after the triangle: two hits kill. Lyn's Iron Sword does about 7–8 a hit and she doubles both. Vulnerary heals 15 (LT-05). Batta never moves (AI as clean).
- **Chapter 1.** Four Barbarians L1–2 (about 22–23 HP, Str 5–6) and Zugu L4 (about 28 HP, Str 10). Joins from the ROM group: **Sain, Jouster, Iron Lance, Axereaver, Vulnerary; Kent, Cavalier, Iron Sword, Lancereaver, Vulnerary**. Sain has Lance C only and Kent Sword C only (rom-data §5a), so vanilla's sword trade is impossible and dropped. Reavers invert the triangle (rom-code §2). Zugu never moves (AI as clean). Zugu hits Lyn for about 15.
- **Chapter 2.** Five Barbarians L1–2 and Glass (Mercenary L3, Iron Sword, droppable Vulnerary), about 24 HP. Tiles and AI as clean. Mani Katti: 40 uses, ×3 effective against mounted and armoured classes (rom-data §3; rom-code corrections).

## Decisions

- Vanilla's Normal-only freeze warning and the power-on Prologue sequence are left out: the sequence was worked out on vanilla RNG and this hack's enemies have different stats.
- No save-check step (BT had one); Lightning's 00-setup already covers resets and quitting.

## Gaps

- None that change an instruction. Enemy numbers are averages, stated as "about".
