# Phase notes: hh-19-ch23x

Research pass 2026-12-11. Sources: `../chapters.md` (23xH), `doc-hector.md` (pp.317–320), `rom-enemies.md` 0x1E Hector Hard, `rom-events.md` §4 and §6, ROM events 0x1E (this pass, both ROMs), vanilla `phases/hh-18-ch23x.md` and `hh-19-ch24.md` (level-check step).

## Step evidence

- clear-genesis: chests from the ROM location list: (2,18) Physic, (10,14) Speedwings, (18,18) Berserk staff (vanilla: Silver Blade, Secret Book, Berserk). Matches doc p.319. Initial army (ROM): General (Spear), Hero (Silver Axe), Swordmaster (Light Brand), Sniper (Silver Bow), Bishop×5, Sage×5, Druid×6; items Bolting×2, Sleep×2, Silence, Berserk, Purge×2, Luna×2, Eclipse×2, Nosferatu×4, Door Key×4 (two Bishops and a Druid drop them), Restore.
  - Turn 5 (Hector Hard only, flag 9): if Kishuna is alive he warps out and a list of map changes opens doors and walls (ROM script 0x8CB6470, same as vanilla). The doc's list of walls that stay shut (p.319) is used for the "few stay shut" line.
  - Flag 8 → map opens and four casters (Mage, Shaman, Monk, Troubadour) load; they drop Elfire, Nosferatu, Divine, Recover (ROM). Flag 0xA (centre door) → four physical morphs. Same scripts as vanilla, so vanilla's "hit Kishuna once and he leaves" plan holds.
  - Turns 6–10 Mage + Shaman, Hector Hard (ROM).
  - Pent green; his Genesis death isn't a loss (LG-07); doc gives him a Restore.
- lords-level-50: the ending (misc script 0x91D1574) calls the Athos scene (Heaven Seal, Afa's Drops), then `IFAF 0x807D369` (lord level sum, LG-07); under 50 → Lloyd with no prompt.
- answer-yes: `IFYN` → Yes = chapter 0x20 (Linus), No = 0x1F (Lloyd) (ROM). Heaven Seal via `ITGM` to the lord or convoy (LG-07).

## Legacy changes applied

- New chests, Pent not a loss here, the Heaven Seal gift, and the Yes/No prompt. Vanilla's Afa's Drops achievement step merged into the end-of-map step.
- The level check moved here from vanilla's hh-19 (Chapter 24) phase, because it's played and settled on this map.

## Gaps

- Deploy slot count not read; picks are listed in priority.
- Whether Hector can use the Heaven Seal in Hector mode: not read; vanilla rule (he can't, he promotes by story) kept.

## To-confirm entries

None.
