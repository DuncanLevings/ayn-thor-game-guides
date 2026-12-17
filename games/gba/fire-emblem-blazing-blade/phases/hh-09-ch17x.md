---
id: hh-09-ch17x
title: "Hector Hard · Chapter 17x: The Port of Badon"
spoilerTitle: "Hector Hard · Chapter 17x"
summary: "Recruit a dark mage, rout a level 17 pirate crew, then end the map by talking to Fargus, with a throwaway play to defeat him first if the achievement still needs it."
est: 130m
recommendedLevel: "10–14"
deathRisk: high
---

Only six units fit on this map, and Fargus's crew is level 17 with killer weapons. You win by talking to the captain, never by fighting him.

::area[Chapter 17x map]{ends="you talk to Fargus"}

::::step{#hh-09-ch17x-recruit-canas at="Preparations to turn 2" kind=recruit priority=required est=8m collects="recruit-canas" achievement="dark-scholar" learn="hb:09-map-commands#visit-and-talk,hb:14-side-chapters-and-branches#the-pale-flower-branch"}
### Chapter 17x: deploy six and recruit :spoiler[Canas] from the far-east village
Unit card: [bases, growths and supports](db:units/unit-0x16).

:::variant{when="!mod:fe7-plus"}
If **Dark Scholar** unlocked in an earlier run, you can skip the extra effort: :spoiler[Canas] still joins here and you need him.
:::

When Chapter 17 ends, choose to go to the port.

**The map:**
- A harbour town. **Fargus**, the pirate captain, and his mate :spoiler[**Dart**] stand by the docks. Neither ever acts.
- Most of the crew waits until one of your units walks into the **south-west part of town**. Two Pirates, one with a **Swordslayer** (an axe that beats swords) and one with a **Halberd** (a lance that wrecks horseback units), attack anyone in reach anyway.
- A path along the **north edge**, past the inn, reaches the villages without entering that zone.
- Villages: :spoiler[**Canas**] in the far east; a **Short Bow** in the middle; a **Lancereaver** in the north-west; a **Devil Axe** in the south-east; a **Sleep** staff in the west by the shop. The shop sells staves and tomes. Skip the arena.

**Preparations:** deploy **6**: **Hector**, **Eliwood**, **Lyn**, **Marcus**, **Sain** and **Priscilla**. Leave **Merlinus** out. Give Sain a lance and a **Hand Axe** or Javelin, and give **Marcus** every **Javelin** in the army (**Trade** or **Convoy**): he needs them for the Fargus step.

1. Turn 1: **Sain** rides the north path toward the **far-east village**. Turn 2: he visits it. :spoiler[**Canas**] (**Shaman**, dark magic) joins. :spoiler[Canas] isn't counted by either branch check, so he can take kills freely.
2. Visit the middle village for the **Short Bow** on the way.

Done when: :spoiler[Canas] is on your side.
::::

::::step{#hh-09-ch17x-clear-the-port-of-badon at="Turns 2–8" kind=boss priority=required est=30m risk="Level 17 Pirates with a Killer Axe, a Devil Axe and a Hammer, plus a Killer Bow Archer, an Elfire Mage and a Nosferatu Shaman. Two of them can kill Priscilla or Canas in one enemy phase" learn="hb:05-weapons#the-weapon-triangle,hb:05-weapons#effective-weapons"}
### Chapter 17x: rout the crew and :spoiler[Damian]
Map data: [enemies, boss and loot](db:chapters/ch-0x15).

**Never attack Fargus or :spoiler[Dart]** in a real play: fighting Fargus is a Game Over, and a beaten :spoiler[Dart] won't join (:spoiler[he's needed for a recruit in Chapter 24]). Defeat every other enemy.

:::threats
- Five **level 17 Pirates** (32–38 HP, Def 4–6, Res 1–4): a **Killer Axe**, a **Devil Axe**, a **Hammer** (wrecks armour), a **Swordslayer** and a **Halberd**. The last two attack in reach from the start.
- A level 17 **Archer** with a **Killer Bow**, a level 15 **Mage** with **Elfire** and a level 17 **Shaman** with **Nosferatu**. All three hit from two tiles; killer weapons land critical hits often.
- About a dozen weak level 4–5 Pirates.
- The enemy phase after you provoke the crew: :spoiler[**Damian**] (**Paladin**, 37–38 HP, Def 14–15, Steel Sword and Steel Lance) arrives in the south with a **Cavalier**, a **Nomad** and a **Troubadour** who heals them.
:::

:::plan
1. Everyone at full HP with a Vulnerary. Turn 2 or 3: step **Hector** (full HP) onto the edge of the **south-west part of town**, the rest two or three tiles behind him. The crew comes over the next two enemy phases.
2. Each player phase, kill the **Mage**, the **Archer** and the **Shaman** first when they're in reach, then the strongest Pirate. **Canas**'s Flux nearly ignores their Res.
3. **Sain** and **Marcus** fight with lances (lances beat axes) but stay out of the **Halberd** Pirate's reach. Lyn and Eliwood keep their swords away from the **Swordslayer** Pirate.
4. Kills go to the lords and Canas; **Priscilla** heals every turn (her staff EXP counts for the Chapter 27 branch).
5. :spoiler[**Damian**]: kill the Troubadour first. **Hector**'s **Wolf Beil** is extra effective against horseback units: about 17–19 damage a hit, so chip him first (Canas or a lance), then two Wolf Beil hits finish him. Lyn's **Mani Katti** works too.
6. If anyone falls, reset and choose **Restart Chapter** on this run's file ([Resetting](hb:03-permadeath-and-resets#resetting)).
:::

:::variant{when="mod:fe7-plus"}
Effective weapons hit three times as hard: the Wolf Beil kills :spoiler[Damian] in one hit, but the **Halberd** Pirate kills Marcus, Sain or Priscilla in one hit. Keep every horse out of his reach until he's dead.
:::

Done when: every enemy except Fargus and :spoiler[Dart] is defeated and every village is visited.
::::

::::step{#hh-09-ch17x-defeat-fargus-method-checked-in-phase-re at="After the crew, before talking to Fargus" kind=achievement priority=required est=75m achievement="what-mooncalves" risk="Defeating Fargus always ends in Game Over. The whole play of this map is thrown away and replayed"}
### Chapter 17x: defeat Fargus in a throwaway play
:::variant{when="!mod:fe7-plus"}
If **What Mooncalves!** unlocked in an earlier run, you can skip the extra effort: go straight to the next step.
:::

The achievement needs Fargus actually defeated, and the game answers with a Game Over. The suspend save is rewritten after every action, so it can't take you back to before the attempt: afterwards you replay this map from its start.

Fargus (**Berserker**, 61–63 HP, Def 18–19) never moves, and his **Silver Axe** reaches adjacent tiles only. From **two tiles away** he can't hit back.

1. Do this after the crew is cleared (previous step), so nothing else can reach you.
2. Every turn, move **Marcus** to a tile exactly two tiles from Fargus and throw a **Javelin**: about 2–3 damage a hit. Anyone else whose forecast shows more than 0 damage from two tiles throws too. Never attack from an adjacent tile.
3. It takes roughly 25 hits, so many turns. Nothing else is alive, so the wait is safe.
4. When he falls, the achievement unlocks and the Game Over plays.
5. At the title screen, choose **Restart Chapter** on this run's file. Play the map again with the first two steps (villages and Canas again too), and this time don't touch Fargus. If a Game Over comes before he's down, the attempt failed: do the same.

Done when: **What Mooncalves!** has unlocked (now or in an earlier run) and you're replaying or finishing 17x with Fargus untouched.
::::

::::step{#hh-09-ch17x-talk-to-fargus-to-clear at="After the crew" kind=achievement priority=required est=5m achievement="commander-of-the-pirate-armada"}
### Chapter 17x: talk to Fargus
:::variant{when="!mod:fe7-plus"}
If **Commander of the Pirate Armada** unlocked in an earlier run, the achievement is done; talking to Fargus is still how the map ends.
:::

1. Check every village is visited: **Lancereaver** (north-west), **Devil Axe** (south-east; keep it unused: it can hurt its user) and **Sleep** staff (west).
2. Move any unit next to **Fargus** and choose **Talk**. The map ends.
3. Save in this run's file.

Done when: you've talked to Fargus and saved.
::::
