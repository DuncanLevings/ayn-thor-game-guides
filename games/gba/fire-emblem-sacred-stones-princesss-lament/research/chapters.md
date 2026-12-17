# Chapters — The Princess's Lament v1.17

Batches 1–2 (2026-12-10): order, numbers and recruit conditions. Flow read from each chapter's ending scripts in the patched ROM (delta LM-07, `source-notes/tools/flow.js`). Chapter numbers are the game's own (chapter data +0x80, delta LM-17, batch 2). Per-chapter reader dumps: private `source-notes/rom/ch-<id>.txt`. Per-chapter loot, objectives and reinforcements are written up in batch 3 (second source for Prologue–Ch 9: Serenes LP, L-S03).

| No. | ID | Title | Notes |
|---|---|---|---|
| Prologue | 0x00 | The Fall of Renais | Leads to Ch 1 directly |
| 1 | 0x01 | Escape! | Then the Castle Frelia interlude (0x38) |
| 2 | 0x02 | The Protected | |
| 3 | 0x03 | The Bandits of Borgo | |
| 4 | 0x04 | Ancient Horrors | |
| 5 | 0x06 | The Empire's Reach | Harold (PDF) |
| 5x | 0x05 | Unbroken Heart | Harriett, Elaine (PDF) |
| 6 | 0x07 | Victims of War | Unlock 6x (PDF) |
| 6x | 0x3B | Night Break | **New, optional.** Novala, Melville |
| 7 | 0x08 | Waterside Renvall | D'Erica escape (PDF) |
| 8 | 0x09 | Sacrifice | Renamed "It's a Trap!"; story changes begin |
| 9 | 0x0A | Distant Blade | Ephraim's side |
| 10 | 0x17 | Fort Rigwald | Seven Frelian recruits, Mia, Ramón (PDF) |
| 11 | 0x0B | Revolt at Carcino | Salvador or Klimt choice |
| 12 | 0x18 | Turning Traitor | L'Arachel, Dozla, Cormag |
| 13 | 0x3D | Creeping Darkness | Ewan |
| 14 | 0x3E | Phantom Ship | Afrira, Na'amah, Qastimon (all three must live) |
| 15 | 0x0C | Village of Silence | |
| 16 | 0x19 | Landing at Taizel | |
| 17 | 0x0D | Hamill Canyon | Saleh must survive (Dara, Ch 21) |
| 18 | 0x1A | Fluorspar's Oath | Myrrh; summoned dog must live (LM-B2) |
| 19 | 0x0E | Queen of White Dunes | |
| 20 | 0x1B | Father and Son | Rennac, Fado |
| 21 | 0x0F | Scorched Sand | Ismaire, Dara, Glen; unlock 21x |
| 21x | 0x3C | The Price of Betrayal | **New, optional.** Lorell or Avery |
| 22 | 0x10 | Ruled by Madness | |
| 23 | 0x11 | River of Regrets | Drau **or** the secret character (LM-18) |
| 24 | 0x12 | Two Faces of Evil | Secret character at start |
| 25 | 0x13 | Last Hope | |
| 26 | 0x39 | The Ghosts of Grado | **New, mandatory** (Melkaen Coast slot) |
| 27 | 0x4D | A Knight's Pride | **New, mandatory**; early-rout workaround (LM-B8) |
| 28 | 0x14 | Darkling Woods | |
| 29 | 0x15, 0x16 | Sacred Stone (parts 1 and 2) | Ends the game (0x16 → ending) |

Ephraim-route chapter IDs not in the flow (0x1C–0x23 Scorched Sand … Sacred Stone) remain in the ROM "mostly unmodified" but unused (author, L-S01 #161). Valni 0x24–0x2B and Lagdou 0x2E–0x37 remain in the table, but the post-game recruit table is wiped (LM-19); no post-game content is known.

## Per-chapter data (batch 3, ROM)

Read with `source-notes/tools/chsum.js` (goal text from chapter data +0x88/+0x8A, end turn +0x8D; bosses are red units whose character has the boss ability bit; loot from chapter location events and village/house scripts; "drops" are enemies flagged to drop their last item). Level-0/1 copies of story characters in the boss lists are cutscene actors, dropped here. "start" means loaded once at the first opportunity, usually Hard-only extras; "T4–13" means the wave repeats on each of those turns. Coordinates stay private (owner rule: landmarks in guide text). Shops: armory, vendor, **secret shop** (needs a Member Card).

### Prologue — The Fall of Renais (0x0)
- Objective: Seize the fort
- Bosses: Valter (Wyvern Kn. L5, Silver Lance); O'Neill (Fighter L4, Hand Axe)
- Villages/houses: Iron Sword
- Scripted rewards: Rapier to Eirika

### Ch 1 — Escape! (0x1)
- Objective: Seize the castle gate
- Bosses: Breguet (Knight L5, Short Spear)
- Reinforcements (turn: red/green count): start 4r

### Ch 2 — The Protected (0x2)
- Objective: Defeat all bandits
- Bosses: Bone (Brigand L4, Iron Axe); Bazba (Brigand L6, Steel Axe)
- Chests and shops: Armory: Slim Sword, Iron Sword, Slim Lance, Iron Lance, Iron Axe, Compact Axe
- Villages/houses: Red Gem, Elixir, Pure Water
- Enemy drops: Vulnerary
- Reinforcements (turn: red/green count): T3 2r; T5 3r

### Ch 3 — The Bandits of Borgo (0x3)
- Objective: Seize the throne
- Bosses: Bazba (Brigand L9, Hatchet)
- Chests and shops: chest Shadowkiller; chest Bright Lance; chest Fiendcleaver; chest Beacon Bow
- Enemy drops: Door Key, Chest Key, Iron Blade, Heal
- Reinforcements (turn: red/green count): T1 (enemy/other phase) 0r+1g

### Ch 4 — Ancient Horrors (0x4)
- Objective: Defeat all monsters
- Bosses: -
- Villages/houses: Devil Axe
- Reinforcements (turn: red/green count): start 4r; T2 3r; T2 (enemy/other phase) 0r+3g

### Ch 5 — The Empire's Reach (0x6)
- Objective: Defeat Saar
- Bosses: Saar (Knight L8, Javelin/Vulnerary)
- Chests and shops: Armory: Slim Sword, Iron Sword, Steel Sword, Slim Lance, Iron Lance, Steel Lance, Iron Axe, Compact Axe, Steel Axe, Iron Bow, Short Bow, Steel Bow; Vendor: Fire, Lightning, Flux, Heal, Bloom Festal, Restore, Vulnerary
- Villages/houses: Armorslayer, Dragonshield, Secret Book, Metis's Tome
- Reinforcements (turn: red/green count): T2 2r; T6 2r; T8 2r
- Scripted rewards: Master Seal if all four villages are visited

### Ch 5x — Unbroken Heart (0x5)
- Objective: Seize the throne
- Bosses: Zonta (Mercenary L8, Steel Blade)
- Chests and shops: chest Elixir; chest Killer Lance
- Enemy drops: Door Key, Elixir, Chest Key

### Ch 6 — Victims of War (0x7)
- Objective: Defeat Novala
- Bosses: Novala (Shaman L5, Flux)
- Villages/houses: Antitoxin
- Enemy drops: Iron Blade, Elixir, Halberd
- Reinforcements (turn: red/green count): T4 2r (2 Hard-only)
- Scripted rewards: Master Seal if the Renais citizen survives

### Ch 6x — Night Break (0x3b)
- Objective: Defeat boss
- Bosses: Einar (Halberdier L12, Short Spear/Master Seal)
- Enemy drops: Master Seal, Vulnerary, Door Key
- Reinforcements (turn: red/green count): T4–13 6r; T14–255 6r; T17–255 1r
- Scripted rewards: Red Gem if all four prisoners are rescued

### Ch 7 — Waterside Renvall (0x8)
- Objective: Defeat all enemy units
- Bosses: Murray (Cavalier L12, Steel Sword/Javelin/Master Seal)
- Enemy drops: Pure Water, Master Seal

### Ch 8 — Sacrifice (0x9)
- Objective: Seize the throne
- Bosses: Tirado (General L10)
- Chests and shops: chest Silver Sword; chest Master Seal; chest Angelic Robe
- Enemy drops: Door Key, Lancereaver
- Reinforcements (turn: red/green count): start 3r; T5 3r

### Ch 9 — Distant Blade (0xa)
- Objective: Defeat Binks
- Bosses: Binks (Warrior L5, Steel Axe/Steel Bow)
- Chests and shops: Vendor: Fire, Thunder, Lightning, Shine, Flux, Heal, Mend, Unlock, Vulnerary, Antitoxin; Armory: Iron Sword, Steel Sword, Iron Blade, Light Brand, Iron Lance, Steel Lance, Javelin, Iron Axe, Steel Axe, Hand Axe, Iron Bow, Steel Bow
- Villages/houses: Dragonshield, Rapier
- Enemy drops: Axereaver, Killing Edge, Master Seal, Silver Bow, Swordreaver, Elfire
- Reinforcements (turn: red/green count): T2 1r; T3 4r; T4 8r; T5 4r (2 Hard-only)
- Scripted rewards: Angelic Robe if both villages are saved

### Ch 10 — Fort Rigwald (0x17)
- Objective: Seize the throne
- Bosses: Gheb (Warrior L5, Iron Axe/Killer Axe)
- Chests and shops: chest Restore; chest 2500 G; chest Master Seal
- Enemy drops: Killer Axe, Longbow, Dragon Axe, Door Key, Chest Key, Heavy Spear, Lockpick, Axereaver
- Reinforcements (turn: red/green count): start 9r (4 Hard-only); T2 2r; T7 1r

### Ch 11 — Revolt at Carcino (0xb)
- Objective: Seize the castle gate
- Bosses: Pablo (Sage L7, Divine/Master Seal)
- Enemy drops: Master Seal, Longbow, Door Key, Lancereaver, Killer Axe, Swordslayer
- Reinforcements (turn: red/green count): start 12r (3 Hard-only); T2–5 2r

### Ch 12 — Turning Traitor (0x18)
- Objective: Guard Duessel for 10 turns/Defeat Beran (end turn 11)
- Bosses: Selena (Mage Knight L8, Bolting/Elfire); Valter (Wyvern Kn. L8); Selena (Fleet L11); Valter (Wyvern Kn. L4); Beran (Ranger L7, Lancereaver/Killer Bow)
- Chests and shops: Armory: Iron Sword, Steel Sword, Iron Blade, Iron Lance, Steel Lance, Javelin, Iron Axe, Steel Axe, Hand Axe, Iron Bow, Steel Bow; Vendor: Fire, Thunder, Lightning, Shine, Heal, Mend, Restore, Unlock, Vulnerary, Antitoxin, Torch
- Villages/houses: Speedwing, Master Seal
- Enemy drops: Secret Book, Horseslayer, Killing Edge, Lancereaver, Master Seal
- Reinforcements (turn: red/green count): T1 (enemy/other phase) 4r; T3–8 2r; T4 0r+2g; T7 8r (2 Hard-only)
- Scripted rewards: Master Seal (Duessel), Flame Spear (Cormag)

### Ch 13 — Creeping Darkness (0x3d)
- Objective: Defeat all monsters
- Bosses: ??? (Gwyllgi L18, Hellfang)
- Chests and shops: chest Restore; chest Dragonspear; chest Secret Book
- Enemy drops: Chest Key
- Reinforcements (turn: red/green count): T4–5 3r (3 Hard-only); T8 3r (3 Hard-only); T9 1r; T12 3r (3 Hard-only)

### Ch 14 — Phantom Ship (0x3e)
- Objective: Defeat all monsters
- Bosses: -
- Enemy drops: Bright Lance, Spear, Beacon Bow, Wyrmslayer, Shadowkiller, Fiendcleaver
- Reinforcements (turn: red/green count): T2 12r; T3 2r; T4 4r; T4–6 2r; T5 3r; T6 7r (4 Hard-only)

### Ch 15 — Village of Silence (0xc)
- Objective: Seize gate
- Bosses: Monster (Tarvos L20, Bolt Axe/Dark Bow)
- Chests and shops: Vendor: Fire, Thunder, Lightning, Shine, Heal, Mend, Restore, Vulnerary, Elixir, Pure Water, Antitoxin
- Villages/houses: Barrier, Nosferatu
- Enemy drops: Dark Bow, Flesh Render, Energy Ring, Horseslayer
- Reinforcements (turn: red/green count): start 9r (2 Hard-only)
- Scripted rewards: Moonlight Waltz to Tethys

### Ch 16 — Landing at Taizel (0x19)
- Objective: Defeat the 2 bosses
- Bosses: Bartholomew (Paladin L7, Brave Sword/Flame Spear/Master Seal); Caellach (Hero L12, Tomahawk/Silver Axe/Hoplon Guard); Monster (Cyclops L9, Bolt Axe); Bartholomew (Paladin L7, Spear)
- Chests and shops: Vendor: Fire, Thunder, Lightning, Shine, Heal, Mend, Restore, Vulnerary, Elixir, Pure Water, Antitoxin; Armory: Iron Sword, Steel Sword, Light Brand, Iron Axe, Steel Axe, Hatchet, Iron Lance, Steel Lance, Javelin, Iron Bow, Steel Bow
- Villages/houses: Body Ring
- Enemy drops: Master Seal, Elfire, Fenrir, Bolt Axe
- Reinforcements (turn: red/green count): T2 14r; T3–4 2r (2 Hard-only); T4–6 1r (1 Hard-only); T5–7 1r (1 Hard-only); T8–10 2r (2 Hard-only)

### Ch 17 — Hamill Canyon (0xd)
- Objective: Survive for 11 turns or defeat bosses (end turn 12)
- Bosses: Caellach (Hero L9); Aias (Great Knight L10, Short Spear/Swordslayer/Silver Blade); Caellach (Hero L12, Silver Axe); Aias (Great Knight L9); Pablo (Sage L10, Elfire/Purge/Mend/Sleep)
- Enemy drops: Silver Blade, Sleep, Tomahawk, Zanbato, Master Seal
- Reinforcements (turn: red/green count): T1 12r (2 Hard-only); T2 14r (2 Hard-only); T3 12r (2 Hard-only); T3–6 2r; T4 12r (2 Hard-only); T4–9 5r; T5 15r (2 Hard-only); T6 12r (2 Hard-only); T7 12r (2 Hard-only); T8 12r (2 Hard-only); T10–11 6r; T12 14r+14g

### Ch 18 — Fluorspar's Oath (0x1a)
- Objective: Defeat Selena
- Bosses: Selena (Mage Knight L11, Bolting/Elfire/Dragonstone)
- Villages/houses: Unlock, Master Seal
- Enemy drops: Halberd, Speedwing, Dragonstone, Zanbato
- Reinforcements (turn: red/green count): T4–5 1r; T4–6 2r; T8–9 1r

### Ch 19 — Queen of White Dunes (0xe)
- Objective: Seize the throne
- Bosses: Carlyle (Swordmaster L11, Wind Sword); Caellach (Hero L12); Lyon (Necromancer L12)
- Chests and shops: chest Hammerne; chest Set's Litany; chest Thor's Ire; **Secret shop:** Steel Blade, Silver Blade, Killing Edge, Killer Lance, Battle Axe, Killer Axe, Killer Bow, Barrier, Physic, Lockpick, Master Seal; chest Ninis's Grace; chest Master Seal; chest Filla's Might
- Enemy drops: Mend, Chest Key, Door Key, Master Seal, Wind Sword, Heavy Spear
- Reinforcements (turn: red/green count): start 5r; T1 (enemy/other phase) 8r; T5–8 1r; T6–8 3r
- Scripted rewards: Audhulma and Excalibur (Joshua, or Eirika if he is gone)

### Ch 20 — Father and Son (0x1b)
- Objective: Seize the throne
- Bosses: Vigarde (General L10, Spear/Master Seal); Lyon (Necromancer L13); Jude (Sniper L10, Silver Bow)
- Chests and shops: chest Brave Lance; chest Brave Sword; **Secret shop:** Steel Blade, Silver Blade, Killing Edge, Killer Lance, Battle Axe, Killer Axe, Killer Bow, Barrier, Physic, Lockpick, Master Seal; chest Angelic Robe; chest Brave Axe; chest 10000 G
- Enemy drops: Master Seal, Divine, Red Gem, Door Key, Restore, Swordreaver, Armorslayer, Longbow, Arbalest, Aircalibur, Member Card, Hammer
- Reinforcements (turn: red/green count): start 8r (6 Hard-only); T2 4r; T3 5r; T4 4r; T5 0r+1g; T7–9 4r
- Scripted rewards: Gleipnir, Garm

### Ch 21 — Scorched Sand (0xf)
- Objective: Defeat the 2 bosses
- Bosses: Valter (Wyvern Kn. L13, Spear/Killer Lance/Fili Shield); Caellach (Hero L12, Tomahawk/Silver Axe/Hoplon Guard)
- Chests and shops: Vendor: Thunder, Elfire, Shine, Divine, Flux, Heal, Mend, Restore, Bloom Festal, Vulnerary, Elixir, Pure Water, Antitoxin
- Villages/houses: Master Seal
- Enemy drops: Fili Shield, Mend, Devil Axe, Hoplon Guard, Hand Axe, Shamshir, Recover
- Reinforcements (turn: red/green count): T3 0r+2g; T3–6 2r; T4–6 4r; T7–9 3r; T8 9r

### Ch 21x — The Price of Betrayal (0x3c)
- Objective: Seize the throne
- Bosses: Pratau (Wyvern K. (D) L8, Swordslayer/Halberd)
- Chests and shops: chest Reginleif; chest 1 Gold; chest 1 Gold; chest Shadowshot; chest 1 Gold; chest Dragonshield
- Enemy drops: Door Key, Physic, Chest Key
- Scripted rewards: Dark Pearl to Na'amah if Aristobulus is alive

### Ch 22 — Ruled by Madness (0x10)
- Objective: Seize the throne
- Bosses: Orson (Paladin L13, Runesword)
- Chests and shops: chest 5000 G; chest Master Seal; chest Warp; chest Fortify
- Enemy drops: Runesword, Silver Blade, Chest Key
- Reinforcements (turn: red/green count): start 14r (3 Hard-only); T10 1r
- Scripted rewards: Siegmund, Sieglinde

### Ch 23 — River of Regrets (0x11)
- Objective: Defeat Lyon
- Bosses: Jude (Sniper L3, Hammer); Lyon (Necromancer L14, Fenrir/Nosferatu); Jude (Sniper L10, Silver Bow); Lyon (Necromancer L14, Luna)
- Chests and shops: Vendor: Thunder, Elfire, Shine, Divine, Flux, Luna, Heal, Mend, Restore, Elixir, Pure Water, Antitoxin; Armory: Iron Sword, Steel Sword, Lancereaver, Killing Edge, Iron Lance, Steel Lance, Axereaver, Killer Lance, Short Spear, Iron Axe, Steel Axe, Swordreaver, Killer Axe, Hand Axe, Iron Bow, Steel Bow, Killer Bow
- Enemy drops: Fimbulvetr, Nosferatu
- Reinforcements (turn: red/green count): start 2r; T3 2r; T4 5r; T5 2r; T6 5r; T7 2r; T8 5r; T9 2r; T10 2r; T11 2r; T12 2r
- Scripted rewards: Nidhogg, Vidofnir, Rescue staff

### Ch 24 — Two Faces of Evil (0x12)
- Objective: Defeat all monsters
- Bosses: Monster (Gorgon L15, Demon Surge/Stone); Lyon (Necromancer L14, Naglfar)
- Enemy drops: Stone, Sharp Claw
- Reinforcements (turn: red/green count): start 12r+1g (11 Hard-only)

### Ch 25 — Last Hope (0x13)
- Objective: Guard Mansel for 13 turns/Defeat bosses (end turn 14)
- Bosses: Riev (Bishop L16, Aura, drops it); Jude (Sniper L10, Silver Bow). (2026-12-17 reader fix: the earlier Riev L5 copy is a scene actor, and the Revenant was a garbage read.)
- Chests and shops: chest Tomahawk; chest Fenrir; chest Energy Ring; chest 5000 G; **Secret shop:** Barrier, Physic, Master Seal; chest Speedwing; chest Spear
- Enemy drops: Arbalest, Aura (Riev), Brave Bow; steal Goddess Icon (Archer)
- Reinforcements (turn: red/green count): T2–8 3r; T3–7 2r; T3–9 4r; T4–8 2r; T6 1r; T6–7 1r; T8 3r; T8–12 2r; T9–13 2r
- Scripted rewards: Ivaldi, Latona; Swiftsole if at least six allied (green) units survive

### Ch 26 — The Ghosts of Grado (0x39)
- Objective: Defeat the 3 bosses before 16 turns pass (end turn 17)
- Bosses: Selena (Mage Knight L11, Elfire/Bolting); Valter (Wyvern Kn. L13, Spear/Killer Lance); Caellach (Hero L12, Silver Axe/Tomahawk)
- Villages/houses: Goddess Icon
- Reinforcements (turn: red/green count): start 6r (2 Hard-only); T17 20r

### Ch 27 — A Knight's Pride (0x4d)
- Objective: Defeat the 2 bosses (end turn 15)
- Bosses: -
- Enemy drops: Door Key
- Reinforcements (turn: red/green count): start 4r (2 Hard-only); T3–255 3r (1 Hard-only)
- Scripted rewards: 5,000 G

### Ch 28 — Darkling Woods (0x14)
- Objective: Seize the lair gate
- Bosses: Morva (Manakete L18, Wretched Air); Jude (Sniper L18, Demon's Arrow)
- Chests and shops: **Secret shop:** Angelic Robe, Energy Ring, Secret Book, Speedwing, Goddess Icon, Dragonshield, Talisman, Body Ring, Swiftsole
- Enemy drops: Killing Edge, Vulnerary, Antitoxin, Steel Sword, Lancereaver, Axereaver, Swordslayer, Elixir, Steel Blade, Spear, Longbow
- Reinforcements (turn: red/green count): start 11r; T5–6 3r (3 Hard-only); T15–21 3r (1 Hard-only); T16–22 3r (1 Hard-only); T19–29 7r (4 Hard-only)

### Ch 29 — Sacred Stone (0x15)
- Objective: Defeat Lyon
- Bosses: Lyon (Necromancer L18, Naglfar); Jude (Sniper L18, Demon's Arrow)
- Chests and shops: chest Angelic Robe; chest Master Seal
- Enemy drops: Door Key
- Reinforcements (turn: red/green count): start 12r; T4 1r

### Ch 29 part 2 — Sacred Stone (0x16)
- Objective: Defeat Fomortiis, the Demon King
- Bosses: Fomortiis (Demon King L20, Ravager); Fomortiis (Demon King L20, Demon Light/Nightmare); Jude (Sniper L18, Demon's Arrow)
- Reinforcements (turn: red/green count): T3 1r; T4–255 2r
