# Phase notes: l1-04-ch7-ch7x

Stage 4 pass, 2026-12-11. Chapters 7 and 7x of Run 1's Lyn Hard. Vanilla map knowledge: `../../../fire-emblem-blazing-blade/phases/l3-03-ch6-ch7-ch7x.md` and its phase notes (peaks and mountains, the north-east Pure Water village and its southern raider, the shop, Heintz never moving, the 15-turn rule and the Yes prompt; 7x's three corridors, the cracked-wall treasure room with the Hammer, the enemy thief's path and turn-3 loot, the turn-3 and turn-4 arrivals, Beyard never moving). Lightning facts below override them.

## Sources used

- `chapters.md` (Ch 7, 7x), `delta.md`, `rom-enemies.md` 0x07–0x08 and `lightning-groups.json` vs `clean-groups.json` (same tiles and AI), `rom-data.md` §3 (Light, Hunter Bow, Hammer), §5a (Lucius, Nils), §4 (Bard counts as promoted; Hunter is a foot archer), §7 Ch 7 vendor, `rom-code.md` §2 (magic triangle, effectiveness ×3), §5 (steal rule), §6 (Play EXP 15).
- Vanilla `missables.md` and `stages.md`: 7x needs Heintz defeated by turn 15 (LT-07: flow unchanged).

## Per step

- **Nils and Lucius** join on turn 1. Nils: Bard, Vulnerary; each Play is 15 EXP (LT-05). Lucius: Pilgrim, **Light** (Mt 4, Hit 95, 40 uses), Magic 7. Nils's level gates nothing in Run 1 (19xx is Hector only); Ninian copying his Lyn's-tale stats is the owner's brief. So: Play whenever it's safe, no grind.
- **Ch 7 army** (11 with the boss): Heintz (Shaman L5, Flux; about 28 HP, Magic 7–8, Def 7, Res 5), three Shamans (Flux, about 26 HP), one Wizard (Fire), three Barbarians (the Lv 2 one drops a **Steel Lance**, was Iron Lance; the Lv 1 with the village-raiding AI is the raider), two Vandals, one **Hunter** (Iron Bow; a foot archer). No fog (fog commands unchanged; vanilla Lyn Hard Ch 7 has none). Light beats dark in the hack's magic triangle (+10 hit, +1 damage; rom-code §2): Shamans do about 4–5 to Lucius.
- **Ch 7 vendor:** Fire, Light, Flux, Heal, Vulnerary (rom-data §7).
- **Pure Water**: village gift unchanged (LT-07).
- **7x army**: Beyard (Mercenary L7, Steel Sword; about 31 HP, was 24), Thief (Iron Sword, Lockpick), Archer L2 with a droppable **Hunter Bow** and nothing else (vanilla: Iron Bow and Vulnerary), three Soldiers (the Lv 2 by the treasure room carries a droppable Vulnerary), Cavalier (now Iron Sword and Vulnerary), Wizard (Thunder, Door Key), two Mercenaries (the upper-right one with a Vulnerary), two Barbarians; turn 3 one Soldier, turn 4 a Wizard and a Shaman. Ursula appears only in the opening scene.
- **Hunter Bow**: Mt 7, range 2 only, ×3 against mounted units and fliers (Cavalier, Jouster, Pegasi, Nomad and more). From that Archer (Str about 5): about 21 to Kent or Sain, about 22 to Florina (one shot), about 19 to Rath. It can't hit an adjacent unit. Lucius or Erk adjacent: about 11 a hit, striking twice (Spd lead over the Archer's 4), about 22 against its 21 HP.
- **Steals** (rom-code §5: thief's Speed at least the target's, item type only): Lockpick (Thief, Spd about 9), Vulnerary (Cavalier, upper-right Mercenary), Door Key (Wizard). The Archer has nothing to steal now. Matthew joined with Spd 10.
- **Hammer**: Axe D, Mt 10, ×3 against armour; Dorcas can use it.

## Decisions

- 7x is a coverage item: `chapter-lyn-7x` on the 7x clear step. The Ch 7 clear carries `missable` for the 15-turn rule and `recruit-lucius`; `recruit-nils` on the Nils step.
- 7x deployment: vanilla's ten, but the order of turn 1 changes: kill the Hunter Bow Archer before it can shoot a mounted unit.
- Vanilla's Nils grind while Beyard waits is dropped (Run 1 needs no Nils level). Lyn's tale ten-slot list kept as vanilla (Lyn deploy lists untouched, rom-code §10).

## Gaps

- None that change an instruction. The cracked wall's HP isn't known (vanilla gap); the step says to keep attacking until it breaks, with Nils's Play for an extra hit.
