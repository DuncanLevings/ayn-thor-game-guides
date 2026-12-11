# Phase notes: hh-32-final-1

Research pass 2026-12-11. Sources: `../chapters.md` (Light part 1), `../delta.md` LG-B1, `doc-hector.md` §Light part 1, `rom-enemies.md` 0x2E, ROM events 0x2E Legacy and clean, Hector Hard unit groups with items (this pass), vanilla `phases/hh-31-final-1.md`.

## Step evidence

- Room layout and bosses (Hector Hard group 0x08CE0024, same positions as clean): top-left Theodor (Druid, Gespenst, **named in Legacy**; vanilla a generic Druid with Gespenst), Kenneth (Bishop, Luce), Aion (Sage, Fimbulvetr/Bolting/Physic, **named in Legacy**); top-right Lloyd (Regal Blade), Linus (Brave Sword, Tomahawk); middle-left Brendan (Basilikos) + Warrior (Silver Axe, Silver Bow); middle-right Darin (Rex Hasta) + General; bottom-left Ursula (Excalibur), Jerme (Runesword); bottom-right Uhai (Rienfleche) + two Snipers. Top room: Nergal (Ereshkigal), Sage (Fimbulvetr, Fortify), Druid (Nosferatu, Berserk, Eclipse). Droppables per rom-enemies.
- Door order: turn-1 script opens map change 6 (bottom-right); turns 2–6 open changes 1, 3, 4, 5, 2: identical to the clean ROM, so vanilla's order (Uhai, Kenneth, Brendan, Darin, Ursula+Jerme, Lloyd+Linus) holds.
- **New:** the all-side-rooms-cleared event (asm 0x08079AB5) now loads, on Hector Hard, a 12-unit group (Druid ×6 Fenrir, Sage Bolting/Elfire, Hero ×3 Tomahawk + Silver/Brave Sword, Paladin ×2 Spear + Silver Sword) before opening Nergal's room. The turn 7–99 follow-up (once, after that flag): Druid ×2 Nosferatu, Bishop ×2 Divine, Sage ×2 Fimbulvetr at (5,0)/(11,0), General ×3 Silver Lance at (7–9,26).
- LG-B1: kill the last lower-room enemy on player phase (delta.md, doc p.393).
- Chests (location list, both ROMs): (5,11) Elixir, (15,11) Fortify, (2,19) Barrier, (18,19) Boots. Room assignment inferred from boss positions and door tiles ((4,13), (12,13), (3,18), (13,18), (4,23), (12,23)).
- recruit-athos: Athos joins on turn 1 (rom-enemies; vanilla).

## Legacy changes applied

- Named Theodor and Aion; the 12-unit flood and bigger follow-up wave; no achievement/S-rank/Merlinus steps.

## Gaps

- Boss stats not read (HMB per doc not stated for this map).
- Chest reachability (see to-confirm).

## To-confirm entries

- **Final chapter part 1 room chests (hh-32-final-1-room-chests):** the map's location list has four chests ((5,11) Elixir, (15,11) Fortify, (2,19) Barrier, (18,19) Boots) in both the clean and Legacy ROMs; the vanilla guide never mentions them. Tried: location lists, boss and door positions. Not checked: map terrain (whether each chest tile is inside a room and reachable). Check each room's far corner while playing.

- **Superseded (Stage 5 review, 2026-12-11):** the four chest entries are unreachable leftovers (Elixir and Fortify on room walls, Barrier on a blank tile outside the middle-left door, Boots off the 17-wide map); identical in the clean ROM; no chest terrain anywhere on the map. The room-chests step is deprecated.
