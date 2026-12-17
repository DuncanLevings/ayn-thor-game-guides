---
id: l01-prologue-ch1
title: "Prologue and Chapter 1"
spoilerTitle: "Prologue"
summary: "Start the Hard file, set the options, check saving once, clear the two opening maps and catch Franz's two talks."
est: 1h15m
recommendedLevel: "1–3"
deathRisk: medium
---

Start the Hard file and clear the two opening maps. Lament's enemies hit far harder than the original's: two hits from almost anything kill Eirika (18 HP). Seth carries the fights once he is healed; Eirika takes only the kills she can survive.

::area[Title screen]{ends="the Prologue starts"}

:::step{#l01-prologue-ch1-new-file at="Title screen" kind=prep priority=required est=3m learn="hb:03-playthrough-plan#one-run-both-twins,hb:01-basics#difficulty"}
### Start a new Hard file in slot 1
1. Load `FE8 Lament.gba` and press Start at the title screen.
2. Choose **New Game**, then **slot 1**.
3. Pick the harder of the two modes, **Difficult** (Hard). Lament removed Easy, so the choice is only Normal or Difficult.
4. Watch or skip the opening (Start skips a scene).

Done when: the Prologue map appears with Eirika and Seth.
:::

::area[Prologue map]{ends="Eirika seizes the fort"}

:::step{#l01-prologue-ch1-options at="Turn 1, before you move" kind=prep priority=required est=3m learn="hb:02-lament-changes#known-bugs"}
### Set the game options
Open the map menu (A on an empty tile) → **Options**, and set:

- **Autoend Turns: OFF.** Lament has a bug where waiting with some units can end your turn early; the author's fix is this setting. You'll choose **End** yourself.
- **Animation: OFF.** Fights resolve in a second on the map. You can also hold **L** to skip one animation.
- **Combat: Detail.** The full forecast before every attack: damage, hit, crit, doubling.
- **Game Speed: Fast** and **Text Speed: Fast** or **Max.**

Leave the rest as they are. Then try the two displays Lament adds: press **Select** on the map to see every enemy's range in red (press again to hide it), and open Eirika's status screen with **R** to see her stats and growth rates.

Done when: Autoend Turns is OFF and the other options match the list.
:::

::::step{#l01-prologue-ch1-prologue at="Turn 1 to the seize" kind=boss priority=required est=15m collects="recruit-eirika,recruit-seth" risk="Seth starts at 13 of 30 HP: one Halberd hit (about 26) kills him until he has healed past it, and Halberds stay dangerous to him all map" learn="hb:01-basics#controls-and-ui"}
### Prologue: defeat O'Neill and seize the fort
Unit data: [Eirika](db:units/unit-01), [Seth](db:units/unit-02). Enemy data: [Prologue card](db:chapters/chapter-00).

Eirika (Rapier) and Seth start in the middle of a mountain pass. The goal is the **fort** in the top-left corner, across two bridge tiles; the boss **O'Neill** (Fighter, Hand Axe) sits on it and never moves. Eirika must stand on the fort and choose **Seize**.

Seth starts **wounded, at 13 of 30 HP** (press **R** on him to check). Before moving, give him the **Silver Lance**: select Seth → **Item** → Silver Lance → **Equip**. His **Crimson Javelin** reaches two tiles and never misses, but it's so heavy that every axe user would strike him twice. Leave it in his bag for now. His **Vulnerary** has 3 uses and heals 10 each.

:::threats
- **Two Soldiers** (lances) come from the south-east. Each hits Eirika for about **12**, Seth for about **4**.
- **Two Fighters with Halberds** come from the west. Halberds are strong against mounted units: about **26** to Seth (30 HP) at roughly even odds, about **11** to Eirika at about 25%.
- **A Fighter with a Steel Axe** waits near the bridges: about **13** to Eirika, **8** to Seth.
- **O'Neill** on the fort reaches 1–2 tiles: about **10** to Eirika, **4** to Seth.
- A **Brigand** stands on the village at the right edge and never moves. His Tomahawk reaches 1–2 tiles and hits Eirika for about **19**: one hit kills her. Keep her 3+ tiles from him.
:::

:::plan
1. Turn 1: Seth uses his **Vulnerary** (Item → Vulnerary) where he stands. Soldiers only do about 4 to him, so let them come. Eirika stays next to Seth on the side away from the Soldiers, outside the western Fighters' red zone (press **Select**).
2. On the enemy phase the Soldiers attack Seth; each counter from his Silver Lance (about 27, twice) kills one.
3. Keep Seth out of every **Halberd** Fighter's red zone for the whole map, even when healed: each of their hits is about 26.
4. **Halberd Fighters:** Eirika fights them. Her sword beats axes, so she strikes twice for about 8 and they hit her only about one time in four. A Fighter she has hit at least once dies to Seth's first hit (about 22), so it never swings back: Seth may finish it on your turn, then must end his move out of the other Halberd Fighter's reach. Only one Fighter may reach Eirika per enemy phase; check with Select.
5. Eirika drinks her **Vulnerary** whenever she's below 13 HP instead of attacking.
6. The **Steel Axe Fighter** hits Seth for about 8 and Eirika for about 13; let Seth take it once he is above 20 HP.
7. **O'Neill:** Seth attacks him from next to the fort. Each hit does about 20 and O'Neill hits back for only about 4. When the forecast shows Eirika's attack kills him, she takes the kill from full HP.
8. Move Eirika onto the fort and choose **Seize** unless you want the optional Brigand below first.
:::

After the seize, the game asks where to save: choose **slot 1**.

Done when: Eirika has seized the fort and the file is saved in slot 1.
::::

::::step{#l01-prologue-ch1-brigand at="Before the seize" kind=boss priority=optional est=8m grants="Boss EXP for Seth and an Iron Sword from the village" ifSkipped="No Iron Sword; Chapter 2's armory sells them"}
### Optional: defeat the Brigand at the village with Seth
Enemy data: [Prologue card](db:chapters/chapter-00).

The Brigand on the village at the right edge is an optional boss. Only Seth can fight him safely. Do this before Eirika seizes the fort; the map ends with the seize.

:::threats
- Tomahawk, 1–2 tiles: about **14** to Seth per hit at about 90%. He doesn't strike Seth twice.
- About **19** to Eirika: one hit kills her.
:::

:::plan
1. Seth, at **25 HP or more** with the **Silver Lance** equipped, attacks the Brigand. He hits for about 21 at roughly two in three, the Brigand back for about 14.
2. If Seth is below 16 HP afterwards, move him 3+ tiles away (the Brigand never follows) and drink a **Vulnerary** next turn before attacking again. If the Vulnerary is used up, skip the Brigand.
3. Two rounds usually kill him. Eirika stays out of his reach the whole time.
4. Move Seth (or Eirika, once it's safe) onto the village and choose **Visit** for the **Iron Sword**.
:::

Done when: the Brigand is defeated and the village visited, or you chose to skip it.
::::

::area[After the Prologue]{ends="Chapter 1's battle starts"}

:::step{#l01-prologue-ch1-save-check at="Right after the Prologue save" kind=prep priority=required est=5m learn="hb:04-permadeath-and-resets#saving-in-lament"}
### Check saving, Suspend and Restart once
Lament changed the game's save code, so test it once on your own file before relying on it.

1. Let the Chapter 1 opening play until you control Eirika on the map.
2. Map menu → **Suspend**. On the title screen choose **Resume Chapter**: you should be back on the same turn.
3. Press **R3**. On the title screen choose **Restart Chapter** → slot 1. Chapter 1 should start again from its opening.
4. **L3** → **Close Content**, wait 10 seconds, load the game again, and check that slot 1 shows Chapter 1.

If anything fails (Resume missing, a stall, slot 1 not showing Chapter 1), stop and re-check the clean-exit step in Setup before playing on.

Done when: Suspend/Resume, Restart Chapter and a close and reopen all work.
:::

::area[Chapter 1 map]{ends="Eirika seizes the gate"}

:::step{#l01-prologue-ch1-franz-talks at="Turns 2–4" kind=collect priority=required est=5m collects="talk-1-seth-franz,talk-1-eirika-franz" missable="Both talks are lost when Chapter 1 ends" learn="hb:11-stat-talks#how-they-work"}
### Franz talks to Seth and to Eirika
On turn 2, **Franz** (Cavalier) and **Gilliam** (Knight) arrive at the north edge, near the middle, and join. Franz has two talks on this map; each gives him **+1 Luck** for good.

1. Move Franz toward Seth and Eirika, staying out of the red zone.
2. When he's next to Seth, choose **Talk** → Seth. Franz can still attack or wait afterwards.
3. On the same or a later turn, put him next to Eirika and choose **Talk** → Eirika.

Done when: both talks have played.
:::

::::step{#l01-prologue-ch1-ch1 at="Turn 1 to the seize" kind=boss priority=required est=25m collects="recruit-franz,recruit-gilliam" risk="Franz dies to one Halberd hit (about 28 to his 21 HP); Gilliam nearly dies to one Hammer hit"}
### Chapter 1: defeat Breguet and seize the gate
Unit data: [Gilliam](db:units/unit-03), [Franz](db:units/unit-04). Enemy data: [Ch 1 card](db:chapters/chapter-01).

Eirika and Seth start in the south-east corner. The castle **gate** is in the north-west corner; Eirika must stand on it and choose **Seize**. The boss **Breguet** (Knight, Short Spear) stands three tiles south of the gate and never moves. Most enemies hold the west side around him, with two Archers in the south-west corner.

Check Seth still has the **Silver Lance** equipped. **Gilliam** carries an **Iron Lance** and an **Iron Bow**: in Lament, Knights can use bows.

:::threats
- **Soldiers** hit Eirika for about **12**, **Fighters** about **11**, **Archers** about **12** from two tiles. Two hits kill her.
- The **Halberd Fighter** hits Seth for about **24** and **Franz for about 28**, which kills Franz.
- **Gilliam** takes only 4–6 from anything except Hammers.
- The first time one of your units ends a move level with or west of the two forts in the middle of the map, a wave arrives at the start of your next turn: a **Fighter**, a **Cavalier with a Javelin** and a **Fighter with a Hammer** at the **south-east corner**, where you started, and a **Wyvern Rider** at the **north-east edge**. Once only. The Hammer hits Gilliam for about **26** of his 27 HP.
- **Breguet** reaches 1–2 tiles: about **17** to Eirika (she survives one hit only from full HP), about **9** to Seth and Gilliam.
:::

:::plan
1. Turns 1–2: move Seth and Eirika a few tiles north-west and stay **east of the forts** until Franz and Gilliam have joined and the western enemies come to you.
2. Fight with Seth and Gilliam in front. Seth's Silver Lance kills a Soldier or Fighter in one round. Eirika and Franz finish wounded enemies only when the forecast shows a kill and they end out of every red zone.
3. Keep Franz away from the Halberd Fighter until it's dead.
4. Before anyone crosses the line of the forts, put **Seth** on the army's south-east side to meet the corner wave (the Hammer can't hurt him much) and keep Gilliam away from the Hammer.
5. The **Wyvern Rider**: Gilliam equips the **Iron Bow** and shoots it from two tiles. Bows are strong against fliers; the forecast should show a kill. Re-equip his lance afterwards so he can fight back up close.
6. **Breguet**: Gilliam attacks first (about 11), then Eirika's Rapier (strong against armour, about 16 per hit) should kill with her first hit. Check the forecast says so and that she's at full HP. Otherwise Seth attacks: he hits twice for about 19 and kills him.
7. Move Eirika onto the gate and choose **Seize**.
:::

Done when: Eirika has seized the gate with no losses.
::::

::area[Castle Frelia]{ends="Chapter 2 starts"}

:::step{#l01-prologue-ch1-castle-frelia at="After the seize" kind=recruit priority=required est=3m collects="recruit-vanessa,recruit-moulder"}
### Collect Vanessa, Moulder and 5,000 G at Castle Frelia
Unit data: [Moulder](db:units/unit-05), [Vanessa](db:units/unit-06).

After the seize, the story moves to Castle Frelia. **Vanessa** (Pegasus Knight) and **Moulder** (Priest, heals with staves) join and the army gets **5,000 gold**. Nothing to do but watch.

Save in **slot 1** when asked.

Done when: the save after Chapter 1 is in slot 1 and Chapter 2 is starting.
:::
