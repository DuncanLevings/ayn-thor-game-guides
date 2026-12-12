# Chapters: The Lightning Hack v1.0 (differences from vanilla)

Per map: what The Lightning Hack changes on the difficulties this guide plays (Lyn Hard, Eliwood Hard and Hector Hard, all with the LEM-HMB patch). Everything not listed follows the vanilla research (`../../fire-emblem-blazing-blade/research/stages.md` and its phase notes).

What the hack doesn't change (LT-06, LT-07):
- map layouts (except one tile in 31x);
- objectives and loss conditions;
- chapter flow;
- enemy counts, positions and reinforcement turns;
- chests and hidden items;
- the turn and trigger of every recruit except Fiora's and Karla's talks.

So vanilla map knowledge carries over. Two things change on every map: enemies carry the bonus levels below, and their classes and weapons follow this file.

Sources: all read from the v1.0 LEM-HMB ROM (P03). Private detail with addresses: `source-notes/rom-enemies.md`, `rom-events.md`, `rom-data.md`. Chapter names are vanilla's (Eliwood/Hector numbering).

HMB = Hard Mode Bonus: hidden extra auto-levels on every red unit. Levels shown in game don't include it.
- **+3** on every Lyn Hard map.
- **+5** on every Eliwood Hard and Hector Hard map from Ch 11 to the end.
- Vanilla gave Lyn and Eliwood Hard none.

## Chapter lists per mode (LT-07)

Same as vanilla, read from the flow commands:
- **Lyn:** Prologue to Ch 10, with 7x by the vanilla rule.
- **Eliwood:** 11E → 12 → 13 → [13x] → 14 → 16 → 17 → [17x] → 18 → 19 → [19x: clear Dread Isle by turn 15, Yes] → 20 → 21 → 22 → 23 → [23x] → Lloyd map (lords' total level under 50) or Linus map (50+) → 26 → Kenneth or Jerme map → 28 → [28x] → 29 → Valorous Roland → 31 → [31x] → 32 → Final.
- **Hector:** 11H → as Eliwood, plus **15H Talons Alight**, **[19xx: Nils Lv 5+, Kishuna defeated, Yes]**, **25H Crazed Beast**, **The Berserker** instead of Valorous Roland, and **[32x: Victory or Death in 20 turns or fewer, Yes]**.

## Generic class swaps (map by map)

Where a map uses one of these swaps, it is the same unit with a new class name and kit. Not every map swaps every class: Lyn's-tale Ch 3, 4, 6 and 7x still load Mercenaries, Archers, Soldiers and Cavaliers (rom-enemies, noted at Stage 4). Each phase uses the per-map list in rom-enemies.md.
- Brigand → **Barbarian**
- Mercenary → **Vandal** (sword and dark)
- Soldier → **Militia**
- Archer → **Hunter** (on foot; it promotes to the mounted Ranger)
- Mage → **Wizard**
- Cavalier → **Jouster** (lance cavalry)
- Peg Knight → **Pegasi**
- Monk → **Pilgrim**
- Nomad Trooper → **Wayfarer**

Many generic weapons go one tier up (iron to steel, Hand Axe to Hatchet, Fire to Thunder, Flux to Demon). Enemy Soldiers have −1 Skill (P02 post 36).

## Lyn's tale (Lyn Hard, HMB +3 everywhere)

| Map | Hack changes |
|---|---|
| Prologue | Batta a Barbarian |
| 1 Footsteps of Fate | Zugu a Barbarian |
| 2 Sword of Spirits | Some generic classes and items |
| 3 Band of Mercenaries | Migal a Barbarian. Shop lists rewritten |
| 4 In Occupation's Shadow | Carjiga a Barbarian; reinforcement kits changed |
| 5 Beyond the Borders | Bug a Barbarian. Shops rewritten |
| 6 Blood of Pride | Army as vanilla |
| 7 Siblings Abroad | Generic changes. Shops rewritten |
| 7x The Black Shadow | One generic now carries a droppable **Hunter Bow** |
| 8 Vortex of Strategy | Yogi adds a Lancereaver. Village gift **Swordreaver** (was Lancereaver). Shops rewritten |
| 9 A Grim Reunion | **Wallace joins as a General Lv 1** (Steel Lance, Steel Axe, Vulnerary, **Energy Ring**). Eagler: Levin Sword and Short Spear (drops the Short Spear) |
| 10 The Distant Plains | Lundgren: Silver Lance and Tomahawk. Village gift **Master Seal** (was Energy Ring). Demon tome sold |

Lyn's-tale kits: Matthew has an Iron Knife, Lucius Light, Rath a Steel Bow and Short Bow.

## Eliwood's tale (Eliwood Hard) and Hector's tale (Hector Hard)

HMB +5 on every map. "Deploy" is the Hard deployment count (Eliwood and Hector Hard share it), clean → hack, where it changed.

| Map | Deploy | Hack changes |
|---|---|---|
| 11E Taking Leave | | **Casual Mode prompt: answer No.** Groznyi a Barbarian. Isadora, Marcus and Lowen have new kits (Silver Sword and Silver Lance on Isadora) |
| 11H Another Journey | | **Casual Mode prompt: answer No.** No Pegasi on this map (vanilla Soldiers, Knight, Archers and Thief); the first enemy Pegasi are the seven in Ch 12 (hh-01 notes). Kits: Matthew Steel Knife, Dorcas Steel Axe, Oswin + Iron Blade |
| 12 Birds of a Feather | | Generic changes |
| 13 In Search of Truth | | A bandit archer drops a **Cleave Bow** (both tales). Boies adds a Steel Sword. Eliwood Hard: one generic Lv 4 → 1 |
| 13x The Peddler Merlinus | | Reinforcement kits changed |
| 14 False Friends | | Erik a **Jouster** with a Ridersbane (was Horseslayer). Priscilla joins with a Light Brand. A Laus generic drops a **Hunter Bow**. Iron Knife sold |
| 15H Talons Alight (Hector) | | Sealen's shield is the hack's Dracoshield (the vanilla Dragonshield, renamed) |
| 16 Noble Lady of Caelin | **8 → 9** | Sain joins as a **Jouster**; Kent with a Lancereaver and Light Brand; Wil with a Steel Bow and Longbow. Bauker adds a Steel Lance. Laus generic Ridersbane |
| 17 Whereabouts Unknown | | |
| 17x The Port of Badon | **6 → 7** | Damian adds a Killer Lance |
| 18 Pirate Ship | **8 → 10** | Steel Knife sold. Elixir and Pure Water at the vendor |
| 19 The Dread Isle | | Uhai a **Wayfarer**. **Fiora: Florina or Eliwood talks**; she joins as a **Falcoknight Lv 1** |
| 19x Imprisoner of Magic | **8 → 10** | A Black Fang **Pilgrim drops Holyspike**. Reinforcement levels changed. Kishuna's class: Spd 24 → 22, Def 13 → 11 |
| 19xx A Glimpse in Time (Hector) | **8 → 9** | Generic changes. Gate: **Nils Lv 5+** |
| 20 Dragon's Gate | | Darin: Wide Spear and Tomahawk (Hector: plus a Longbow). Cameron's Ridersbane is in a non-Eliwood-Hard group; on Eliwood Hard he keeps Steel Lance, Steel Sword and a droppable Elixir (eh-10 notes). Silver Knife in the secret shop. **Member Card** steal as vanilla |
| 21 New Resolve | | Reinforcement kits changed |
| 22 Kinship's Bond | **11 → 12** | Eubans: Wide Spear (was Spear), Knight Crest. Luna in the secret shop |
| 23 Living Legend | **8 → 9** | Pent (green) has Galecut and Elfire |
| 23x Genesis | **8 → 10** | |
| 24 Four-Fanged (Lloyd) | | **Wallace** joins as a General with a Silver Blade, Wide Spear, Hand Axe and Elixir. Lloyd carries the Light Brand (with Magic) on Hector Hard only; on Eliwood Hard he has a Silver Sword and a Red Gem (eh-15 notes). Secret shop: Ocean Seal, new bows and tomes |
| 24 Four-Fanged (Linus) | | Linus a **Champion** with Magic. Secret shop as the Lloyd map |
| 25H Crazed Beast (Hector) | | Pascal: Wide Spear, with sword and lance ranks fixed. Farina has a Short Spear |
| 26 Unfulfilled Heart | | Vaida a **Dracoknight** with a Wide Spear. Pent joins with Elfire, **Thoron** and Physic; Louise with a Silver Bow and **Radiant Bow** |
| 27 Pale Flower (both maps) | | Jerme has Magic for his Light Brand (rom-enemies 0x24; the Runeblade appears only in the final chapter) |
| 28 Battle Before Dawn | **10 → 12** | Ursula a **Battlemage** with a Levin Sword added. Promoted generics Lv 13 → 7 (two on Eliwood Hard, one on Hector Hard). Nino joins with Thunder; Jaffar with a Silver Knife |
| 28x Night of Farewells | **11 → 12** | Sonia drops an **Ocean Seal** (was Fell Contract) |
| 29 Cog of Destiny | **10 → 12** | Hector Hard: one promoted generic Lv 8 → 14 |
| 30 Valorous Roland / The Berserker | | Kaim a Champion (Berserker map) |
| 31 Sands of Time | **15 → 16** | Secret shop adds the Ocean Seal, Runeblade, Bolting, Purge and Eclipse |
| 31x Battle Preparations | | **New secret shop** in the top-left corner (fenced: a flier with the Member Card). Brave weapons, Delphi Shield, Iron Rune. **Karla (Hector):** Bartre as a Warrior Lv 5+ deployed, then Karel's talk (no duel) or, only without Karel, Bartre's duel (hh-29 fallback). Renault joins in 32 as a **Warmonk** |
| 32 Victory or Death | | Secret shop: Master Seal, Fimbulvetr, Aura, Fenrir, Physic, Unlock, Barrier, Warp, Rescue, Elixir. Renault a Warmonk (Bolt Axe, Fortify) |
| 32x The Value of Life (Hector) | | Morph Runeblade |
| Final: Light | | The dragon-slaying S weapons are replaced by FE8-style legendaries, all effective against the Fire Dragon (Gleipnir, Audhulma, Garm, Vidofnir, Nidhogg; Durandal, Armads, Forblaze, Aureola and Sol Katti stay) |

The enemy dumps list Eliwood-Hard groups for the Hector-only maps (Talons Alight, 19xx, Crazed Beast, 32x). Eliwood mode never plays them.

## Open

- The new 31x secret shop: settled 2026-12-12 from map, movement-cost and shop-command data (to-confirm.md → Resolved): a flier holding the Member Card opens it from the fenced top-left corner.
- A few same-count generic swaps (7x, 13, 14, 19x, 24) weren't traced one by one. The phase passes read them per map from `rom-enemies.md`.
