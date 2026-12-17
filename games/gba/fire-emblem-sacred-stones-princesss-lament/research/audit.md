# Data audit — The Princess's Lament v1.17

2026-12-17. `source-notes/tools/audit-data.js` checks the written pack against the decoded ROM (`data.md`). Re-run after edits; full output in `source-notes/audit-output.txt`.

## Counts

| Check | Result |
|---|---|
| Recruits: roster entry exists and the unit loads in the recruit step's map (or the next) | 61/61 |
| Bold item, class and character names exist in Lament's tables | 2,093/2,093 (after the fixes below) |
| Items named in a phase appear in the data by that phase | 510/517 (7 explained below) |
| Stated boss HP within 3 of the data's average Hard HP | 7/25 (see For the owner) |
| Class named for a playable unit matches its class line | 28/28 |
| Support start points and per-turn gains (handbook 10) | 8/8 |
| Handbook number and rule claims, one by one (handbook 05–08, 13) | 28/28 (after the fixes below) |
| Database entries linked from the route (units and chapter cards) | 95/95 |

## Fixes made

- **Light Brand** (handbook 07, 05): Lament clears its magic flags (vanilla attribute 0x41 → 0x01), so it hits Def at both ranges. Removed "as magic" and dropped it from the magical-weapons list.
- **Corrupt Kight** (handbook 07, 05): the item table spells it "Corrupt Kight"; the text now uses the game's spelling.
- **Sacred Twins** (handbook 07): the nine weapons each give +5 to one stat **while equipped** (only the equipped weapon's bonus counts, decomp `bmunit.c`); Latona has no bonus. Was "each weapon … while held".
- **Reader fix (same day):** `chread.js` now follows event-script value arithmetic. Results that changed: the Ch 25 card gains its main army (Riev Lv 16 with **Aura**, which he drops, and 27 Remnants), a **Brave Bow** drop and a **Goddess Icon** to steal, and the note that the army was incomplete is gone. The Ch 20 Rennac talk now reads as 9,980 G (it read 28), which matches the phase. A bogus Ch 25 "Revenant boss" read from a garbage pointer is gone from the research notes. The Ch 28 dump no longer crashes on a garbage pointer; its card is unchanged. Audit counts unchanged.
- Links added: `Unit data` lines in 37 recruit steps (all 61 units), `Enemy data` lines in 38 map steps (all 34 battle maps), database links in handbook 06, 07, 08, 13, 14. No step text rewritten.

## Explained, no change

- Items seen "late" (section 3): **Rescue** in l02/l04/l07 is the Rescue command, not the staff. **Luna** and **Juna Fruit** in l08 come from the Ch 6x prisoners, an event the reader doesn't follow. **Aura** in l13 comes with Salvador, who loads later. **Member Card** in l21 is named as something you don't have yet.
- **Dark Pearl** (handbook 07 says "no stated use; keep it"): the item data gives it Metis's Tome's use routine and a stat-bonus list (+5 HP, +2 to the others, +1 Move). The text doesn't claim otherwise, so it stays; the item card shows the data.

## For the owner

- **Boss stats in the phases run high.** The phase notes' numbers come from `foe.js`, which grew bosses with personal growths over (level − 1 + Hard bonus). The decomp levels bosses only from their **base level** to the map level, then adds the Hard bonus at class growths for characters 0x3C and up. That model matches the wiki's vanilla Hard bosses (4/4); foe.js doesn't. 18 stated boss HPs are 5–16 above the average (Murray 44 vs 34, Tarvos 57 vs 41, Selena 51 vs 42, Vigarde 62 vs 54, Valter 57 vs 47…; list in `audit-output.txt`), and Jude in Ch 28 is the other way (44 vs 51). Str, Def and Res move the same way, so damage taken from bosses is mostly overstated (safe side) and damage dealt and "kills in one turn" plans are understated. Correcting them changes boss strategy text, so it's left for you: re-derive the boss numbers with `lament-data.js enemyStats` before the next review, or confirm in play.
- **Dark Pearl** looks like a growth booster (Metis's Tome routine) in the data. Whether to use it, and on whom, is a route choice. Listed in to-confirm.md.
- **Riev (Ch 25)** carries **Aura** and drops it (confirmed by the reader fix). l28 leaves him alone because killing him and Jude ends the map early; getting the Aura means killing Jude last, after the turn-13 checks. That is a route choice.
- **Ch 25 extra loot not in l28:** a top-right Remnant Warrior drops a **Brave Bow**, and a top-room Remnant Archer carries a **Goddess Icon** that can be stolen. Both are optional; add them to the step or leave them out.
- **Ch 25 green units (LM-32):** the reader now shows Mansel, the General and eight green Rausten Knights at the start, which matches l28's "ten green". A Frelian Cavalier also loads green in the opening scene (the messenger). LM-32 stays a play check.
