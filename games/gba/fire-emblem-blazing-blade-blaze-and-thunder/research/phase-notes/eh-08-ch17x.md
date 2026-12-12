# Phase notes: eh-08-ch17x

Research pass 2026-12-11. Sources: `../chapters.md`, `../delta.md`, `../gate.md`, `../to-confirm.md`, `../source-notes/rom-enemies.md`, `../source-notes/rom-events.md`, `../source-notes/rom-data.md`; ROM event reads this pass (`tools/rom-events.cjs <rom> legacy-work/decomp <ch> --text`) and unit groups with positions from the private dump `bt-work/bt-groups.json` (Eliwood Hard key `EH`); vanilla `phases/eh-0*` and phase notes, Legacy `phases/eh-01`/`hh-0*` for structure and landmarks. Chapter 0x15.

## Step evidence

- Goal "Speak to Fargus" (talk entry: any unit → Fargus). Deploy 6 (vanilla eh-04).
- Villages: (17,6) Canas (Flux, Secret Book, Vulnerary); (15,9) Devil Axe; (12,4) Short Bow; (8,5) Sleep; (3,1) Lancereaver. Vendor (4,4) Heal, Mend, Fire, Thunder, Lightning, Shine, Flux.
- Crew (group 0x08CCBC60, 21): Fargus Berserker L18 promoted and Dart Pirate L8 (both AI 6: never act); Pirates L12 Killer Axe, L10 Silver Axe, L13 Hammer, L12 Silver Axe ×2 (south-middle (11,13)/(12,14), AI attack-in-range), L7 Iron/Hand Axe ×9; Archer L17 Killer Bow; Mage L15 Elfire; Shaman L14 Flux. HMB +6.
- Provoke: misc area (0,5)–(14,14), flag 0xD → script 0x08CB1DB8 (crew engages).
- Damian squad: turn 2 **enemy phase** (mode 0) at (2,14): Damian Paladin L5 promoted, Killing Edge + **Steel Lance** (BT adds the lance); Cavaliers L10 (Steel Lance; Steel Sword); Troubadour L7 (Heal).
- **Canas is now on the caster side of the Pale Flower check** (rom-events §1): vanilla's "Canas takes kills freely" reversed.
- Crit formula (Atk − Def) + Atk (BT-05).

## Gaps

- Whether Damian's squad waits for the provoke flag or advances at once (AI 0/3): not traced; the step tells the player what they do on arrival and to keep out of reach.
- No arena check (events only).
