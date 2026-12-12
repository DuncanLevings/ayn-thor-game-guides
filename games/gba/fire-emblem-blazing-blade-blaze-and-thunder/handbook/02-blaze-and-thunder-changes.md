---
id: 02-blaze-and-thunder-changes
title: "What Blaze and Thunder changes"
summary: "Everything Blaze and Thunder adds, changes or removes compared with the original game."
---

Blaze and Thunder (version 2.3) is a fan rebalance of the original Fire Emblem for the Game Boy Advance, the game also known as *The Blazing Blade*. It keeps the story, characters and map layouts, and changes the numbers underneath: combat formulas, weapons, classes, enemy armies, shops and treasure. It's built to be harder, closer to how the older Japanese game in the series (*The Binding Blade*, "FE6") played.

You don't need to know the original. Each change below says what it means in play and links to the topic that teaches the system in full. "Original" means the unpatched US game.

The hack has no design document, and the author's forum posts describe several older builds. Everything here was read from the v2.3 game itself; where the author's posts and the game disagree, the game wins. A few things couldn't be settled that way and are listed as open at the end.

## Difficulty and modes

**Unlocks.** On a fresh save the game starts Lyn's tale on Normal with no menu. Clearing Eliwood's tale opens the other tales and Hard for Lyn and Eliwood; Hector Hard needs a Hector Normal clear. The hack's author ships an **unlock save** that opens everything at once; the setup phase installs it ([Tales and modes](hb:12-tales-and-modes#unlocking-modes)). There's no Casual mode: fallen units stay fallen, as in the original.

**Hard Mode bonus (HMB).** Every enemy on Hard gets hidden extra levels on top of the level it shows ([Units and growth](hb:07-units-and-growth#hard-mode-bonus)).

| | Original | Blaze and Thunder |
|---|---|---|
| Lyn's tale Hard | none | +2 to +5 by map |
| Eliwood's tale Hard | none | +5 rising to +12 |
| Hector's tale Hard | +5 on every map | +5 rising to +12 |
| The final map's dragon | +5 (Hector Hard) | +5 |

- It now covers every red unit, including reinforcements and enemies you can recruit. Green units never get it.
- Each bonus level also rolls **Luck** now, so Hard enemies are harder to crit.
- EXP still uses the shown level, so you don't earn more for the extra strength. But ordinary enemies' shown levels are also 3 to 8 higher than the original's from Noble Lady of Caelin on, so your units level faster than in the original.

**Lyn's tale on Hard** is now a real Hard mode. Besides the HMB it has Hard-only enemy positions and behaviour, extra enemies (Chapter 6 has 10 at the start instead of 8), extra reinforcement waves that attack at once (Chapters 4, 7x, 9 and 10), **fog** in Chapter 7 and **rain** in Chapter 8 ([Fog, weather and terrain](hb:14-fog-weather-terrain)).

**Reinforcements.** In **Hector's tale** almost every reinforcement wave now arrives at the start of the enemy phase and acts at once: an **ambush**. In the original you always got a player phase to react. Eliwood's tale keeps most arrivals on your phase, with a handful of ambush waves on Hard. Hector Hard gets no extra waves, but its existing waves carry higher-level enemies. How to play around ambushes: [Tales and modes](hb:12-tales-and-modes#reinforcements-and-ambushes).

**Promoted enemies.** On Normal they're now built as if they had 14 levels before promoting (original 9). Hard is unchanged at 19.

**Bosses.** Most bosses have a little more Str and Res and 2 to 3 more Skl and Spd. According to the author, bosses on maps you don't win by seizing may now leave their tile, and :spoiler[Vaida] approaches at random.

## Combat rules

Full explanations in [Combat](hb:05-combat).

| Rule | Original | This version |
|---|---|---|
| Hit roll | Two random numbers averaged: high chances land more often than shown, low ones less | One number: **the hit shown is the true chance** |
| Hit range | 0 to 100% | **1 to 99%**: nothing is ever certain, nothing ever impossible |
| Weapon triangle | ±15 hit, ±1 damage | **±10 hit**, ±1 damage |
| Doubling | Attack speed lead of 4 | Lead of **5** |
| Crit damage | 3 × (Atk − Def) | **(Atk − Def) + Atk** |
| Crit bonus by class | +15 | **+30**, and one more class gets it |
| Effective weapons | Might × 2 | Might **× 3** |

- **Crit bonus classes:** Swordmaster and Berserker, now joined by **Blade Lord**.
- **Crits** now hurt armoured targets much more and lightly armoured ones a little less. With 20 Attack against 15 Def, a crit did 15 and now does 25; against 5 Def it did 45 and now does 35.
- **Effectiveness ×3** works both ways: an enemy bow nearly always kills a flier in one or two hits. These stay at **×2**: :spoiler[Durandal, Armads, Sol Katti, Aureola, Forblaze], the **Wyrmslayer** and the **Dragon Axe** ([Combat](hb:05-combat#effective-weapons)).
- **One Dragon Axe per run:** :spoiler[Hawkeye] brings it when he joins in Living Legend.
- The low-hit side of the old two-number roll is gone: a 20% shown hit now lands 20% of the time (it used to land about 8%). Enemy long shots are more dangerous than in the original.

## Weapons and items

Full explanations in [Weapons](hb:06-weapons).

**Weapon ranks** use the older game's thresholds, so ranks come later:

| Rank | Blaze and Thunder | Original |
|---|---|---|
| E | 1 | 1 |
| D | 51 | 31 |
| C | 101 | 71 |
| B | 151 | 121 |
| A | 201 | 181 |
| S | 251 | 251 |

A unit can now hold **several S ranks**; the original allowed one.

**Weapon stats** mostly follow the older game: lower hit on most physical weapons (Iron Lance 80 → 70, Steel Axe 65 → 50, Silver Lance 75 → 65), and much lighter tomes with fewer uses (Elfire weight 10 → 4). The Brave Lance, Brave Bow and Spear cost far less. Details and a fuller list are in [Weapons](hb:06-weapons#weapon-stats-in-this-version).

Notable changes:
- **Torm Hast** replaces Eliwood's Rapier. It's a **lance** only Eliwood can use: Mt 9, hit 75, Wt 7, crit 10, 40 uses, effective against armoured and mounted units. He also starts with a **Slim Sword**.
- **Fenrir** reaches 1 to 3 tiles (was 1 to 2).
- **Bolting** and **Purge** need rank **A** (was B).
- :spoiler[**Sol Katti**] is Mt 16, hit 80, Wt 9, crit 0, 20 uses, still +5 Res for its user (was Mt 12, hit 95, crit 25, 30 uses).
- **Wyrmslayer** Mt 10 (was 7). **Wind Sword** adds +5 Spd while held. :spoiler[**Durandal**] weighs 12 (was 16), :spoiler[**Armads**] 13 (was 18).
- :spoiler[Pent's Excalibur is renamed **Gigascalibur**.] The Emblem Bow is now effective against fliers.
- Poison weapons can no longer be sold.
- The game holds 18 new weapons, but only one is ever seen: an enemy carries the **Honorslayer** (a lance effective against mounted units) in False Friends.

**Promotion items.** The **Hero Crest** and **Earth Seal** now also promote **Brigands** and **Pirates** ([Promotion](hb:08-promotion#promotion-items)).

## Units and classes

**Playable characters** keep their original starting stats, growths and affinities. Changes:
- **Eliwood** uses **lances** (rank C) as well as swords (rank E) from the start. His class gains lances at D; his sword rank is E, so he uses only E-rank swords (the Slim Sword and Iron Sword) until it rises.
- **Oswin** gains Axe E, and Knights in general gain axes. Generals gain Sword E, and their axes start at D.
- :spoiler[**Wallace**] gains Axe C in the main story.
- :spoiler[**Leila**] is a new recruit in Lyn's tale only, replacing :spoiler[Matthew] there ([Side chapters and branches](hb:15-side-chapters-and-branches#tale-only-recruits)). Her class is a new female Thief: Mov 6, Sword A, Spd growth 0, and she **can't promote**.

**Lords:**
- **Knight Lord** (Eliwood promoted) Mov 8 (was 7).
- **Great Lord** (Hector promoted) Mov 6 (was 5) and starts swords at C.
- **Blade Lord** (Lyn promoted) starts bows at C and gets the **+30 crit** bonus.

**Promotion gains** are bigger for most classes, in the style of the older game. A Warrior now gains HP +8, Str +3, Skl +3, Spd +2, Def +3, Res 0 (was +3, +1, +2, 0, +3, +3). The full table is in [Promotion](hb:08-promotion#class-changes-on-promotion).

**Other class changes:**
- :spoiler[Merlinus's] wagon (his promoted class) has Mov 6 (was 5).
- Assassins keep the **Steal** command for :spoiler[Matthew and Legault].
- :spoiler[Athos] loses his dark magic rank.
- :spoiler[The final dragon's class is renamed Arch Dragon.]

## Stealing

Full rules in [Map commands](hb:10-map-commands#steal).

| | Original | Blaze and Thunder |
|---|---|---|
| Speed check | Thief's Spd ≥ target's | Same, counting bonuses |
| Weapons and tomes | Never | Yes, if the thief's **Skl ≥ the weapon's weight**, even the one the enemy is holding |
| Staves | Never | Yes, with **no Skill check** |
| Bosses | Like anyone else | Keep everything except items (Vulneraries, keys, boosters and so on) |

Unsellable items (personal and legendary weapons and the like) can never be stolen. Some late enemies count as bosses for this rule even though they aren't the map's boss: :spoiler[Maxime and the special Black Fang units in Pale Flower of Darkness].

## Supports

- Support points build when partners end their turn within **3 tiles** of each other. The original needed them side by side ([Supports](hb:09-supports#how-supports-build)).
- Points per turn, the partner lists and the five-support limit are unchanged, and there are still no supports in Lyn's tale. The author mentions doubled support speed, but v2.3 doesn't have it.

## Chapters, recruits and story

The map layouts, objectives and ways to lose are the same as the original's. What changes is the chapter list in each tale and who joins.

**Eliwood's tale gains Hector's chapters:**
- It now plays :spoiler[**Talons Alight**] after False Friends and :spoiler[**Crazed Beast**] after Four-Fanged Offense. In the original only Hector's tale had them.
- It can now reach the side chapters :spoiler[**A Glimpse in Time** (19xx)] and :spoiler[**The Value of Life** (32x)].
- It keeps its own first chapter (Taking Leave) and :spoiler[Valorous Roland]; Hector's tale keeps Another Journey and :spoiler[The Berserker].
- So both tales now play the same number of maps, and the guide numbers chapters the same way in both ([Tales and modes](hb:12-tales-and-modes#the-three-tales)).

**Side chapter conditions:**
- :spoiler[A Glimpse in Time] needs :spoiler[Nils] at **level 4** by the end of :spoiler[Imprisoner of Magic] (original: level 7, Hector's tale only), :spoiler[Kishuna] defeated there, and **Yes** at the prompt.
- :spoiler[The Value of Life] needs :spoiler[Victory or Death] cleared in **20 turns or fewer**, in either tale.
- :spoiler[Its Hector-only reinforcement waves now appear in both tales.]

Full list: [Side chapters and branches](hb:15-side-chapters-and-branches#side-chapters).

**Recruits that now depend on the tale** ([Side chapters and branches](hb:15-side-chapters-and-branches#tale-only-recruits)):
- :spoiler[**Wallace**] joins in Eliwood's tale only, on **both** versions of Four-Fanged Offense (original: one version, either tale).
- :spoiler[**Geitz**] joins in Hector's tale only, on both versions (original: the other version only).
- Pale Flower of Darkness: :spoiler[**Harken**] joins in Eliwood's tale, :spoiler[**Karel**] in Hector's, on either map, by a talk on turn 10. The original decided which one came by doors opened or enemies defeated; that test now only decides whether he arrives as an enemy or an ally.
- :spoiler[**Karla**] (Hector's tale only) can now first appear in **New Resolve**, then in either Four-Fanged map, then in Battle Preparations. Each time she needs :spoiler[Bartre] deployed as a **Warrior of level 5 or higher**. Only the first meeting counts, and :spoiler[Bartre's] duel is the only way she joins: no other character's talk recruits her.
- :spoiler[**Farina**] can now join in Eliwood's tale too, because Crazed Beast is part of it. Her events are the original's: only Hector can hire her, for 20,000 G, in either tale.
- :spoiler[**Vaida**] still joins in Cog of Destiny if she survived Unfulfilled Heart. The tale's own lord talks to her: Eliwood in Eliwood's tale, Hector in Hector's.
- :spoiler[In Lyn's tale on Hard, **Wallace** brings an **Earth Seal** instead of the original's Knight Crest.]
- :spoiler[**Leila**] joins in Lyn's tale instead of :spoiler[Matthew], who still joins the main story as usual.

**Branch rules:**
- Four-Fanged Offense: unchanged. The living lords' levels total under 50 gives one version, 50 or more the other.
- Pale Flower of Darkness: still an EXP race between two groups, but :spoiler[Dart] joins the fighters' side and :spoiler[Canas] replaces :spoiler[Renault] on the magic users' side ([Side chapters and branches](hb:15-side-chapters-and-branches#pale-flower-of-darkness)).

**Story and enemies:**
- :spoiler[Battle Before Dawn has a new boss, **Maxime**, a Paladin with a Silver Lance. Nino and Jaffar start as enemies there, as part of the script; the talks work as before.]
- :spoiler[Talons Alight is rebuilt with 16 enemies.]
- :spoiler[Sonia and Limstella use their own Sage-type class, named "Sorcerer".]
- Every loss condition is unchanged: protect-the-ally maps still end if that ally falls.

## Shops and treasure

Full lists in [Items and shops](hb:11-items-and-shops).

**Shops:**
- **Door Keys** are sold in ordinary shops from False Friends on, **Chest Keys** from Noble Lady of Caelin.
- **Blades** (heavy swords) appear in normal armories: Iron Blade from Noble Lady of Caelin, Steel Blade from :spoiler[Pirate Ship].
- :spoiler[Four-Fanged Offense's armory sells silver weapons, and its secret shop the **Earth Seal**.]
- **Physic** (long-range healing) is first sold in :spoiler[Dragon's Gate's] secret shop. **Sleep** and **Berserk** staves are sold in :spoiler[Kinship's Bond's] secret shop.
- :spoiler[**The last secret shop, in Victory or Death, sells all nine stat boosters** plus the Earth Seal. It no longer sells the Fell Contract, the Ocean Seal or staves.]
- **Never sold:** Warp, Rescue, Silence, Hammerne and Fortify staves; Nosferatu, Luna, Eclipse and Fenrir; the Ocean Seal, Fell Contract and Heaven Seal.
- Most dark tomes are gone from shops, but **Flux** is still sold at :spoiler[the Port of Badon and in Battle Preparations].

**Treasure that moved** (original → now):
- :spoiler[Talons Alight chest: Mend → **Restore**.]
- :spoiler[Whereabouts Unknown chest: Hero Crest → **Orion's Bolt**.]
- :spoiler[The Dread Isle's boss now drops a **Hero Crest** (was Orion's Bolt).]
- :spoiler[Dragon's Gate chest: Blue Gem → **Wind Sword**.]
- :spoiler[New Resolve village: Restore → **Warp**.]
- :spoiler[Kinship's Bond chest: 10,000 G → **Rescue**.]
- :spoiler[Living Legend's buried desert item: Ocean Seal → **Earth Seal**.]
- :spoiler[Battle Before Dawn chest: Rescue → **10,000 G**.]
- :spoiler[Cog of Destiny village: Warp → **Fortify**.]

**New drops:**
- :spoiler[The boss of False Friends drops a **Body Ring**.]
- :spoiler[Talons Alight's boss drops a **Dragonshield**.]
- :spoiler[One special Black Fang unit in Pale Flower of Darkness (Kenneth's map) drops **Speedwings**.]
- :spoiler[Pascal carries a Knight Crest on Hector Hard. It doesn't drop: steal it.]
- :spoiler[Lloyd carries a Fell Contract in Four-Fanged Offense; Sonia drops one as before.]
- The two **Heaven Seals** come as in the original ([Promotion](hb:08-promotion#lords-and-heaven-seals)).

## Fog and weather

Fog maps keep their list, but many now let you see further ([Fog, weather and terrain](hb:14-fog-weather-terrain#fog-of-war)). Vision, original → now:

| Map | Vision |
|---|---|
| Lyn's tale Chapter 7, Hard only | no fog → **4**, from turn 2 |
| :spoiler[The Peddler Merlinus (13x)] | 3 → 4 |
| :spoiler[New Resolve] | 3 → 4 |
| :spoiler[Four-Fanged Offense, Lloyd's map] | 3 → 5 |
| :spoiler[Battle Before Dawn] | 3 → 4, set on turn 1 |
| :spoiler[The Dread Isle and A Glimpse in Time] | unchanged in play: 3 and 2. The chapter data now says 5 and 4, but each opening sets 3 and 2 again, as in the original |

- :spoiler[Living Legend's fog and sandstorm, Hector Hard only in the original, now also hit Eliwood Hard.]
- Lyn's tale Chapter 8 has **rain** on turns 3–4 and 8–11, on Hard only.

## Quality of life

- **Select** on the map shows or hides every enemy's attack range (the **danger zone**). **Select** on a unit's status screen shows its growth rates ([Map commands](hb:10-map-commands#danger-zone-and-growths)).
- **HP bars** on the map, and warning marks for enemies with effective weapons or high crit (described by the author; their exact look isn't confirmed).
- No button toggles battle animations; use the Options menu.
- **Rankings** now have separate score tables for Normal, Hard, Hector Normal and Hector Hard, and rank the new Eliwood chapters. The guide doesn't chase ranks ([Tactician and rankings](hb:13-tactician-and-rankings#rankings)).
- Unchanged: the save system (three files plus a suspend), the soft-reset buttons and the Sound Room.

## Fixed bugs and open questions

**Fixed in v2.3**, nothing to route around:
- :spoiler[The Linus version of Four-Fanged Offense looped forever on Hard in early builds.]
- Village flags clashed with :spoiler[Karla's] events in early builds.

**One quirk:** :spoiler[Leila's] new class reuses an old class slot, so a **Swordslayer** counts as effective against her. It only matters if an enemy carries one in Lyn's tale.

**No tactician gifts.** The author once described Emblem weapons for Eliwood and an Emblem Seal for :spoiler[Serra]. That was an older build: version 2.3 gives no such items, and the Emblem weapons get no extra might or critical bonus.

**Open**: the game files couldn't settle these. No step relies on them.
- **Lyn's gem.** The asset bands that decide which gem Lyn brings back weren't traced, and item values changed ([Items and shops](hb:11-items-and-shops#gold)).
- **Chapter card numbers.** Whether Eliwood's tale's chapter title cards show the guide's numbers wasn't checked. Go by the chapter name ([Tales and modes](hb:12-tales-and-modes#the-three-tales)).
