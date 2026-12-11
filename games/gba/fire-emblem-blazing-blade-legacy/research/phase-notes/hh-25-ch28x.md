# Phase notes: hh-25-ch28x

Research pass 2026-12-11. Sources: `../chapters.md` (28xH), `doc-hector.md` §28x, `rom-enemies.md` 0x26, ROM events 0x26 Legacy and clean, Hector Hard unit group with items (this pass), vanilla `phases/hh-24-ch28x.md`.

## Step evidence

- island-chests: ROM chests (23,0) Fenrir, (24,1) Thor's Ire, (25,2) **Talisman** (vanilla note and doc said Recover; the ROM item is the Talisman), (16,14) Speedwings. Hero L7 carries Light Brand + **Blue Gem**; a Bishop carries Divine + **Angelic Robe** (ROM group items). No Antitoxin carrier in the Hector Hard group, so vanilla's Antitoxin steal is dropped.
- bridges: Legacy Hector mode runs the map-change scripts on turns 4, 8, 13 (vanilla 5, 10, 15), and the all-mode ones on turns 15 and 17 (vanilla 30 and 22). The vanilla turn-10 script's tile-removal entries (0x8000-flagged) are gone, and the vanilla turn-20 removal script has no entries. So no bridge vanishes in Legacy; they only appear. Exact bridge tiles not decoded.
- clear: Sonia (Sage L10, Bolting, Fimbulvetr, Emblem seal, drops the Emblem seal). Emblem seal item data (rom-events §): unbreakable, no use effect, 10,000 G. Hector Hard waves (ROM mode 4): Nomad + Cavalier 2–4; Wyvern Rider ×2 3–6; Wyvern Rider 4–8; Falcoknight L6 (Light Brand) 9–12; Pirate ×3 11–14; Thief + Pirate 13–16; Pirate + Nomad 13–16; a 10–16 entry loads an empty group. Turn 8 enemy-phase AI change (as vanilla). Staff carriers from the ROM group: Bishop Sleep, Druid Berserk, Druid Luna, Sage Silence; three Bolting + Elfire casters on the middle island.
- collects chapter-hector-28x on the clear; requires the Jaffar step in hh-24.

## Legacy changes applied

- Boss drop Fell Contract → Emblem seal (not usable). Light Brand on a Falcon Knight reinforcement (as well as the Hero). Generic levels much higher. Bridges no longer vanish.

## Gaps

- The +10 hit/avoid claim for the Emblem seal comes from the doc; the existing to-confirm entry covers it.
- Bridge positions per turn not decoded; the step gives only the turns.

## To-confirm entries

None (Emblem seal effect already listed).
