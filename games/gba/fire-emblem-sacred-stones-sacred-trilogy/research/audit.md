# Data audit (Sacred Trilogy 2.1.3 Full)

2026-12-17. Script: `source-notes/tools/audit-data.js` over every phase and handbook topic, against the decoded ROM (`data.md`). Re-run after edits.

## Databases

Units 46, classes 186, items 254, skills 231, chapters 57. Compiled `data/` 472 KB. Every unit links its recruit step; every chapter card links its boss or floor steps; 57 phase and handbook files gained one short data line (`link-data.js`).

## Counts (final run)

| Check | Checked | Findings |
|---|---|---|
| Bold names in text | 2,097 bold runs, 1,411 exact ROM names | 3 near-miss names, all ordinary words ("Store", "Light" ×2): no action |
| Unit class and level ("**Tana** (Pegasus Knight, level 10)") | 7 | 0 |
| Boss class and level | 4 | 0 |
| Boss HP ("about N HP") | 29 | 0 contradictions after the fixes below; 14 depend on the open cap question |
| Shop prices | 11 | 0 |
| Booster and held-item amounts | 11 | 1 (fixed) |
| Hard level bonus ("N levels above their listed level") | 5 | 0 (one says "several") |
| Scrolls named in a phase, obtainable by then | 10 | 0 contradictions; 4 are enemy-carried scrolls the unit data can't name (Discipline, Vantage, Shove ×2), 2 name the "Spur" set |

## Fixes made

The Stage 2 boss estimate (`foe.js`) applied personal growths over every level plus the Hard bonus; the decomp applies only the Hard bonus, with class growths, to bosses loaded without autolevel (validated on vanilla, `data.md`). The written boss numbers below came from the old estimate and are now the data values:

- e06-ch5x Zonta: 46 → 34 HP.
- e16-ch13a Aias: 51 → 47 HP.
- e17-ch14a Carlyle: 57 → 53 HP.
- e21-ch16 Orson: 72 HP, Speed 21, Res 20 → 68, 20, 19. p10-ch16 Orson: same.
- e19-ch15 Caellach: 71 HP, Def 16, Spd 22 → 66, 14, 19; Valter: 73 HP, Spd 24 → 68, 20. p09-ch15: same HP and Speed. p04-ch12b Caellach: 71 / Spd 22 / Def 16 → 66 / 19 / 14.
- e22-ch17 and p12-ch17 Lyon: 83 HP, Def 23, Res 27, Spd 25 → 75, 19, 22, 19.
- e24-ch19 and p14-ch19 Riev: "85+ HP", Def 20, Res 23, Spd 21 → 80 (60 if capped), 18, 20, 20.
- e28-ch20 and p18-ch20 Riev: 88 HP, Def 21, Res 25 → 80 (60 if capped), 18, 20; Morva: 95 → 87 HP (60 if capped).
- e29-final and p19-final Lyon: 89 HP, Spd 25, Res 26 → 85 (80 if capped), 22, 23; Fomortiis: 133 HP, Spd 23, Def/Res 33 → 125 (120 if capped), 21, 31.
- cc04 Uhai: 89 HP, Spd 37, Def/Res 24 → 75, 31, 22.
- cc06 Nergal: 121 HP, Mag 42, Res 32 → 113, 34, 29; Limstella 104 → 93 HP; Jaffar 95 → 85 HP; Zephiel 123 HP, Def 33 → 106, 30; Fire Dragon 142 HP, Def 23 → 127, 20.
- cc07 Jahn: 127 HP, Def 6 → 116, 13; Fomortiis: 147 HP, Def/Res 37 → 129, 33.
- cc20 Champion (step risk text): 142 HP, Str 51, Spd 39, Def 44, Res 39 → 125 (120 if capped), 42, 30, 41, 36.
- e19-ch15 buried-item table: Body Solution "+2 Defence" → "+2 Constitution" (item bonus struct).

- p14-ch19 marked drops: the Ephraim-route War Monk (Physic) and Dragoon (Flame Lance) carry no drop flag (Eirika-route copies do); removed from the list. Found after the event-arithmetic fix below.

`delta.md` TM-36 and TM-37 carry the old estimates; this file and the chapter cards supersede them.

## Event-arithmetic re-dump

`chread.js` now follows event value arithmetic (opcode 0x06, ported from the base pack's `events.cjs`) and reads opcode 0x37 sub 2 as a gold charge. Re-dumped all chapters; changes:

- Chapter 19 (both routes): the register-loaded main army was missed and a garbage load (pointer 0x8D) shown instead. The card now has Riev (boss, Magvelian Ore), 24 Remnant units, the 8 green Rausten allies, the real drops and steals. The phase text already matched.
- Chapter 20 (both routes): a garbage load (pointer 0x31) gave a false boss ("Warren"), false enemies and false recruits (Franz, Kyle); removed. Riev, the Fiends, Morva and Cassandra are unchanged.
- Chapter 14 (both routes): the "28 G (talk)" gift was Rennac's fee when a lord recruits him (the game takes 9,980 G); removed from loot.
- Classes 189 → 186 (garbage-only classes gone). Audit findings unchanged.

## For the owner

Not changed, because they can change a strategy. Also in `to-confirm.md`.

1. **Boss damage figures.** Per-hit numbers written beside the bosses above (e.g. Zonta "about 16 to Ephraim", Valter's Luna "about 25 a hit", Caellach's Tomahawk "about 28", Orson's Devil Lance "about 27", Lyon's Fenrir "41 minus your Resistance", the Ruins legends) came from the same overstated Strength/Magic. The data puts those bosses' attack lower, so the plans are on the safe side, but the "attack only from full HP" thresholds may be stricter than needed. Check the in-game forecast.
2. **Stat caps on late bosses.** Riev, Morva, Lyon (final), Fomortiis, the Champion and the Ruins 2–10 bosses have bases at or above their class caps. If 2.1.3 still clamps after the Hard bonus, their HP is the lower figure now written in brackets (e.g. Uhai 60, Nergal 60). Check one boss's HP on its status screen.
3. **Morva's Defence and Resistance** (Ch 20: text 33 / 32): the data gives 10 / 21 before any weapon bonus. Whether his weapon adds stats wasn't traced; the text is unchanged.
4. **Chapter 19 extra steal.** The officer Sniper in the north (tile 18,3) carries a **Defense Phial** on Eirika's route and a **Spirit Draught** on Ephraim's, as a non-weapon item a thief can steal. The route steals only the Smite scroll; adding this steal is a route change.

## Not checked by script

Route order, AI behaviour, damage forecasts, map positions and turn counts: written by hand from the dumps and the author's guide.
