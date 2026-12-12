---
id: 02-lightning-changes
title: "What The Lightning Hack changes"
summary: "Everything The Lightning Hack adds, changes or removes compared with the original game: Magic, combat rules, classes, weapons, recruits, shops and quality of life."
---

The Lightning Hack (version 1.0, April 2026) is a fan rebalance of the original Fire Emblem for the Game Boy Advance, the game also known as *The Blazing Blade*. This guide uses its **LEM-HMB** build: the Hard Mode bonus on every Hard tale, with random level-ups.

You don't need to know the original. Each change below says what it means in play and links to the topic that teaches the system in full. "Original" means the unpatched US game.

**What doesn't change.** The story, the chapter list of each tale, every map layout (bar one fence tile), every objective and way to lose, fog and weather, chests and hidden items, and the enemy armies' size, positions and reinforcement turns. If you know a map from the original, that knowledge still holds. What changes is who the enemies are, what they carry and how hard they hit.

The hack has no design document. The author's forum posts describe intentions, and every claim here was read from the v1.0 game itself; where the two disagree, the game wins. Four of the author's claims turned out different in the game, and this page gives the game's version.

## Difficulty and modes

**Everything is open from the start.** A brand-new save offers every tale on Normal and Hard, Hector Hard included. The original locked Hard and Hector's tale behind earlier clears, and other versions needed an unlock save; this one needs none. Tutorials are off, the opening movie is skipped and text runs fast by default ([Tales and modes](hb:12-tales-and-modes#starting-a-tale)).

**Casual Mode is new.** At the start of Chapter 11 in Eliwood's and Hector's tales the game asks once whether to play it. Yes means fallen units retreat instead of dying. Lyn's tale never asks. This guide always answers **No** ([Casual Mode](hb:04-permadeath-and-resets#casual-mode)).

**Hard Mode bonus (HMB).** On Hard, every enemy gets hidden extra levels on top of the level it shows ([Units and growth](hb:07-units-and-growth#hard-mode-bonus)).

| Tale on Hard | Original | Lightning |
|---|---|---|
| Lyn's tale | none | +3 every map |
| Eliwood's tale | none | +5 every map |
| Hector's tale | +5 every map | +5 every map |

- It covers every red unit, including reinforcements and enemies loaded by story events. Green units never get it.
- Bonus levels now also raise **Magic**, so enemy casters hit harder. They still never raise Luck.
- EXP uses the shown level, so the extra strength earns you nothing extra.
- The author's posts suggest a new set of values; the game uses the original's +3 and +5.

**Same armies.** Enemy counts, positions, reinforcement waves and their turns match the original's Hard armies in all three tales. The changes are classes, weapons, a few levels and drops ([Units and classes](hb:02-lightning-changes#units-and-classes)).

**More deployment slots on Hard.** Eliwood and Hector Hard share one list. Twelve maps from Noble Lady of Caelin on allow one or two more units:

| Map | Units on Hard |
|---|---|
| Noble Lady of Caelin | 8 → 9 |
| :spoiler[The Port of Badon] | 6 → 7 |
| Pirate Ship | 8 → 10 |
| :spoiler[Imprisoner of Magic] | 8 → 10 |
| :spoiler[A Glimpse in Time] | 8 → 9 |
| Kinship's Bond | 11 → 12 |
| Living Legend | 8 → 9 |
| :spoiler[Genesis] | 8 → 10 |
| Battle before Dawn | 10 → 12 |
| :spoiler[Night of Farewells] | 11 → 12 |
| Cog of Destiny | 10 → 12 |
| Sands of Time | 15 → 16 |

**One quirk with no effect here:** the hack plays Hard-only story content on Normal too. A Hard run doesn't notice.

## Strength and Magic

The biggest change. In the original, one stat (Str) powered both weapons and magic. Now every unit has a separate **Magic** stat with its own base and growth ([Units and growth](hb:07-units-and-growth#stats)).

- Every caster's old Str moved to Magic. Casters now have almost no Str; fighters have almost no Magic.
- A weapon with the **magic** flag adds Magic and hits **Resistance**, at any range, even point-blank. Every other weapon adds Str and hits Defence.
- Magic weapons: every tome, and the **Light Brand**, **Runeblade**, **Levin Sword**, **Wind Edge**, **Flame Lance**, **Bolt Axe**, **Radiant Bow** and **Flametongue** ([Magic weapons](hb:06-weapons#magic-weapons)).
- **Staves** use Magic for the amount healed, their accuracy and their reach.
- What it means: a magic sword is a tool for a unit with real Magic, or for hitting a heavily armoured foe with low Res. On a pure fighter it's weak.
- Magic swords now earn weapon EXP.
- Three bosses who carry magic swords (:spoiler[Lloyd, Linus and Jerme]) were given Magic so their weapons work.

**Magic boosts are rare.** There's no Magic booster in the game. The **Energy Ring** now gives Str +2 **and** Mag +2, and it's the only item that raises Magic ([Stat boosters](hb:11-items-and-shops#stat-boosters)). The game holds data for a Magic +2 item, but nothing ever gives it out.

## Combat rules

Full explanations in [Combat](hb:05-combat).

| Rule | Original | Lightning |
|---|---|---|
| Hit roll | Two numbers averaged | Same |
| Doubling | Speed lead of 4 | Same |
| Crit damage | × 3 | Same |
| Physical triangle | ±15 hit, ±1 damage | Same |
| Class crit bonus | +15, few classes | **+30**, more classes |
| S rank bonus | +5 hit, +5 crit | **+10 hit, +10 crit** |
| Effective weapons | Might × 2 | **× 3** for 38 weapons |

**The magic triangle** is the hack's own ([The magic triangle](hb:05-combat#the-magic-triangle)):
- **±10 hit and ±1 damage**, like a weaker copy of the weapon triangle.
- Anima beats light, light beats dark, dark beats anima.
- It applies when both fighters hold a weapon from the hack's magic groups. Those groups include the magic swords, lances, axes and bow, not just tomes.
- There is no fire/thunder/wind triangle inside anima.

**Critical bonus +30** for **Swordmasters, Berserkers, Halberdiers, Snipers, and Lyn once she promotes to Blade Lord** ([Critical hits](hb:05-combat#critical-hits)). Enemy Swordmasters and Berserkers crit far more often than in the original. Keep Luck-poor units away from them.

**Effectiveness ×3** ([Effective weapons](hb:05-combat#effective-weapons)):
- Covers 38 weapons: every bow, the anti-armour and anti-rider weapons, the Wyrmslayer, the lords' and legendary weapons, **Wind Edge**, **Galecut** and **Holyspike**.
- Any other weapon with an effectiveness list stays at ×2.
- It works both ways. An enemy bow nearly always kills a flier in one or two hits, and enemy anti-cavalry weapons are deadly to your mounted units.

**Unchanged:** the two-number hit roll (high shown chances land more often than shown, low ones less often), doubling at a lead of 4, crits at three times normal damage, and the ±15 physical triangle.

## Weapons and items

Full explanations in [Weapons](hb:06-weapons) and [Items and shops](hb:11-items-and-shops).

**New weapons:**
- **Knives**: thief-only, reach 1–2.
- **Magic swords, lances, axes and a bow** (above).
- **Hunter Bow** (effective against mounted units) and **Cleave Bow** (against armour).
- **Galecut**, **Holyspike**, **Thoron** (a strong B-rank anima tome), **Nebula** (reach 1–3), **Demon** and **Carreau** (a poison weapon).

**Changed and renamed:**
- The **Short Bow** reaches 1 tile only.
- Renames include Zanbato, Ridersbane, Poleaxe, Wide Spear, Hatchet and Armorspear for older slayer-type and throwing weapons.
- :spoiler[The final map's weapons are replaced by new legendaries, all effective against the dragon: Gleipnir, Audhulma, Garm, Vidofnir and Nidhogg join Durandal, Armads, Forblaze, Aureola and Sol Katti.]

**Removed:** the poison lance, axe and bow, the Dragon Axe, the Swordslayer, the Emblem weapons and the Fell Contract. Their slots now hold the new items.

**Items:**
- **Vulnerary** heals **15** (original 10).
- **Secret Book** gives Skl **+4** and **Divine Icon** Lck **+4** (original +2 each).
- **Energy Ring**: Str +2 and Mag +2 (above).
- The **Master Seal** is the original's Earth Seal under a new name.

**Weapon ranks** keep the original thresholds and the one-S-rank rule. They just fill twice as fast ([Supports and weapon ranks](hb:02-lightning-changes#supports-and-weapon-ranks)).

## Units and classes

**Playable units** keep most of their base stats, growths, affinities and support partners. Every unit has new Magic numbers. Changes ([Units and growth](hb:07-units-and-growth)):
- Several weapon ranks were rewritten, for Kent, Lowen, Oswin, :spoiler[Priscilla], :spoiler[Bartre], Marcus, :spoiler[Isadora] and others.
- **Sain** is a **Jouster**, the new lance cavalry.
- :spoiler[**Wallace** is a **General** at level 1 when he joins, in Lyn's tale and in the main story.]
- :spoiler[**Fiora** joins as a **Falcoknight** at level 1.]
- :spoiler[**Renault** is a **Warmonk** (axe and staff, both rank A).]
- Many starting kits changed: :spoiler[Isadora] carries a Silver Sword and Silver Lance, Lucius starts with Light, Rath with a Steel Bow and Short Bow, and so on. Each phase lists them where a unit joins.

**Classes** ([Promotion](hb:08-promotion)):
- The game has 45 new class slots and renames old ones.
- **Cavaliers use swords only.** The new **Jouster** carries lances.
- Lord classes gain movement.
- **Mounted women** (pegasus riders, Troubadours) carry as much as mounted men: Aid **25 − Con** (original 20 − Con; [Rescue and drop](hb:10-map-commands#rescue-and-drop)).
- The **Dancer** and **Bard** count as promoted units.
- New mixed classes such as the **Battlemage** (a mounted mage with a sword) and **Warmonk** (axe and staff).

**Many enemies change class.** Where a map uses a new class, it is the same enemy with a new name and kit. Not every map swaps every class: some Lyn's-tale maps still field Soldiers, Archers, Mercenaries and Cavaliers, so each chapter step names what that map actually fields.

| Original | Lightning |
|---|---|
| Brigand | Barbarian |
| Mercenary | Vandal (sword and dark) |
| Soldier | Militia |
| Archer | Hunter (foot archer; promotes to the mounted Ranger) |
| Mage | Wizard |
| Cavalier | Jouster |
| Peg Knight | Pegasi |
| Monk | Pilgrim |
| Nomad Trooper | Wayfarer |

- Many ordinary weapons go one tier up: iron to steel, Hand Axe to Hatchet, Fire to Thunder, Flux to Demon.
- **Hunters** are the renamed Archers (on foot, Move 5). Check their reach with Select, and keep fliers out of it: their bows are ×3 against fliers.
- **Bosses** with new classes: :spoiler[Erik a Jouster, Uhai a Wayfarer, Linus and Kaim Champions, Vaida a Dracoknight, Ursula a Battlemage with a Levin Sword, Nergal an Arch Druid.] Several bosses carry better weapons.

## Thieves and stealing

Full rules in [Map commands](hb:10-map-commands#steal).

- **Steal gives 15 EXP** (original 10).
- **Assassins can steal**, so a thief keeps the command after promoting.
- Thieves promote with the **Ocean Seal** or the **Master Seal**. The Fell Contract no longer exists ([Promotion items](hb:08-promotion#promotion-items)).
- **Knives** give thieves a weapon that reaches 1–2 tiles.

## Supports and weapon ranks

**Supports** build about twice as fast ([Supports](hb:09-supports#how-supports-build)):
- Points come when partners end their turn within **3 tiles** of each other. The original needed them side by side.
- Each pair's gain per turn is doubled, but capped at 8. The author's "twice as fast" isn't quite true: a pair that gained 5 a turn now gains 8, not 10.
- Partner lists, the points needed for each level and the limit of five supports per unit are unchanged. Lyn's tale still has no supports.

**Weapon ranks** come about twice as fast ([Weapon ranks](hb:06-weapons#weapon-ranks)):
- Most weapons give **2** weapon EXP a use (original 1). Slim and short weapons give 3, Bolting and Purge 4.
- The thresholds are unchanged: D 31, C 71, B 121, A 181, S 251.
- A unit can still hold only **one S rank**. S rank now gives **+10 hit and +10 crit**.

**Other EXP:**
- Each **staff** use gives 15 EXP plus the staff's cost divided by 20 (original base 10).
- Each **dance** gives 15 (original 10), so dancers level faster.

## Chapters, recruits and story

The chapter list of every tale, the branch rules and every side-chapter rule but one match the original ([Side chapters and branches](hb:15-side-chapters-and-branches)).

**Side chapter change:**
- :spoiler[**A Glimpse in Time** (Hector's tale only) needs **Nils at level 5** or higher by the end of Imprisoner of Magic (original: level 7), plus Kishuna defeated there and **Yes** at the prompt.]
- :spoiler[Kishuna's class has 2 less Spd and 2 less Def than in the original.]

**Recruits** join in the same chapters, on the same turns and by the same conditions as the original, with two changes ([Tale-only recruits](hb:15-side-chapters-and-branches#tale-only-recruits)):
- :spoiler[**Fiora** (The Dread Isle, either tale): **Florina or Eliwood** can talk to her, and the first talk recruits her. She joins as a Falcoknight.]
- :spoiler[**Karla** (Hector's tale, Battle Preparations): she still appears only if **Bartre** is deployed as a **Warrior of level 5 or higher**. New: if **Karel** joined in Pale Flower of Darkness, his talk recruits her with **no duel**. Bartre's duel still works, and if he loses it, Karel's talk opens again.] The author's posts give a different Bartre condition; the game checks the original one.

**Lyn's tale gifts** ([Shops and treasure](hb:02-lightning-changes#shops-and-treasure)):
- Chapter 8's village gives a **Swordreaver** (original Lancereaver).
- Chapter 10's village gives a **Master Seal** (original Energy Ring).
- :spoiler[Wallace joins in Chapter 9 carrying the **Energy Ring** instead.]

**Unchanged:** the Four-Fanged Offense and Pale Flower of Darkness branch tests, every other side-chapter condition, the tactician's events, the endings and the arenas.

## Shops and treasure

Full lists in [Items and shops](hb:11-items-and-shops).

**New secret shop** ([Secret shops](hb:11-items-and-shops#secret-shops)):
- In :spoiler[**Battle Preparations**], in the map's top-left corner.
- It sells the four **Brave** weapons, the **Delphi Shield** and the **Iron Rune**.
- The corner is fenced in, so only a **flier** holding the **Member Card** can reach it. The card is the one you steal in :spoiler[Dragon's Gate], as in the original.

**Changed secret shops:**
- :spoiler[**Victory or Death**: no longer sells the Fell Contract or Ocean Seal. It sells the Master Seal, Fimbulvetr, Aura, Fenrir, Physic, Unlock, Barrier, Warp, Rescue and an Elixir.]
- :spoiler[**Sands of Time** adds the Ocean Seal, Runeblade, Bolting, Purge and Eclipse.]
- :spoiler[**Four-Fanged Offense** sells the Ocean Seal and new bows and tomes.]
- :spoiler[Dragon's Gate adds a Silver Knife; Kinship's Bond adds Luna.]

**Ordinary shops** are mostly rewritten for the new weapons. Each phase lists what's worth buying.

**Treasure:** chests and hidden items are the original's, some renamed, apart from the two Lyn's-tale gifts above.

**New and changed drops:**
- A Lyn's-tale :spoiler[Black Shadow] enemy and one in False Friends drop a **Hunter Bow**.
- An enemy archer in In Search of Truth drops a **Cleave Bow**.
- :spoiler[A Black Fang Pilgrim in Imprisoner of Magic drops **Holyspike**.]
- :spoiler[Sonia drops an **Ocean Seal** (original Fell Contract).]

**Stat boosters** come from the same places as in the original, except the Lyn's-tale Energy Ring above ([Stat boosters](hb:11-items-and-shops#stat-boosters)).

## Quality of life

- **Select** on the map shows or hides the enemy **danger zone**. Enemies that never leave their tile show only what they can hit from it ([Map commands](hb:10-map-commands#danger-zone-and-hp-bars)).
- **HP bars** on the map.
- A **heal preview** before you use a staff.
- **Battle stats** still show with animations off.
- Holding **L** as a battle starts swaps the animation setting for that fight ([Swapping battle animations](hb:10-map-commands#danger-zone-and-hp-bars)).
- **Fast text** by default.
- **Sound Room**: all 100 tracks are open from the first boot, and it always sits in the Extras menu. The original's **Bonus Claim** option is gone ([Sound Room](hb:16-sound-room-and-extras#sound-room)).
- **Saves don't mix**: the hack stores units differently, so a save from the original game or another hack won't work. Still three files plus a suspend ([Suspend and saves](hb:04-permadeath-and-resets#suspend-and-saves)).
- **Unchanged:** the soft-reset buttons, the rankings and fog and weather.
