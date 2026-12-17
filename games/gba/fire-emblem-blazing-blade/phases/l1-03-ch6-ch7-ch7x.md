---
id: l1-03-ch6-ch7-ch7x
title: "Lyn · Chapters 6, 7 and 7x: Blood of Pride, Siblings Abroad, The Black Shadow"
spoilerTitle: "Lyn · Chapters 6, 7 and 7x"
summary: "Recruit four more units, beat Chapter 7 within 15 turns, and play the side chapter it opens."
est: 75m
recommendedLevel: "6–9"
deathRisk: low
when: "!mod:fe7-plus"
---

Four units join here, and Chapter 7 has a deadline: defeat its boss by turn 15 to open the side chapter 7x. From now on, keep every valuable item unused unless a step says otherwise: Lyn's money and items at the end of her tale decide a reward later.

::area[Chapter 6 map]{ends="the third switch is pressed"}

::::step{#l1-03-ch6-ch7-ch7x-recruit-matthew at="Turns 1–2" kind=recruit priority=required est=5m collects="recruit-matthew" learn="hb:10-items-and-shops"}
### Chapter 6: recruit :spoiler[Matthew] and open the treasure chest
Unit card: [bases, growths and supports](db:units/unit-0x23).

You're inside the castle of Araphen. Win by pressing three **switches**: a unit presses one by ending its move on it. There's no preparation screen; all eight units fight.

**The map:**
- Locked doors split the castle into rooms. **Door Keys** and a thief's **Lockpick** open them.
- Switch 1 is in the small room behind the nearest locked door. Pressing it opens the main hall.
- Switch 2 is in a locked room to the south, guarded by a **Soldier**. Pressing it reveals the boss, :spoiler[**Bool**]. The last switch is where he stands.
- A village in the centre gives a **Door Key**. A house in the north holds :spoiler[**Matthew**].

:spoiler[**Rath**] (**Nomad**, a mounted archer) fights alongside you from turn 1. He's yours for good only if he survives the chapter.

1. Turn 1: the game makes Lyn visit the northern house. :spoiler[**Matthew**] (**Thief**) joins. If you don't visit, he joins on turn 3 anyway.
2. The game then has :spoiler[Matthew] open the nearest door and :spoiler[Rath] step onto switch 1.
3. Turn 2: :spoiler[Matthew] opens the chest in the centre with his **Lockpick**. It holds the **Angelic Robe**. Keep it unused in someone's items.
4. Send a unit to the central village for its **Door Key**.

Done when: :spoiler[Matthew] has joined and the Angelic Robe is in your items.
::::

::::step{#l1-03-ch6-ch7-ch7x-clear-blood-of-pride at="Turn 2 to the third switch" kind=boss priority=required est=20m collects="recruit-rath" risk="The nomad must survive the chapter to join for good"}
### Chapter 6: press the switches and defeat :spoiler[Bool]
Map data: [enemies, boss and loot](db:chapters/ch-0x06). Unit card: [bases, growths and supports](db:units/unit-0x32).

:::threats
- Two **Mercenaries** come straight at your starting group.
- An Archer hides near :spoiler[Bool] and can kill Florina with two arrows.
- :spoiler[**Bool**] is a **Knight**: heavy armour, very slow, and his **Steel Lance** hits Lyn for about **17**, which can kill her. He never moves.
- Swords and bows barely scratch :spoiler[Bool]. Magic hits him hard.
:::

:::plan
1. Beat the Mercenaries near the start, then open the south room with a Door Key or Matthew's Lockpick.
2. Kill the Soldier guarding it and press **switch 2**. :spoiler[Bool] appears.
3. Find and kill the hidden Archer before Florina goes near :spoiler[Bool].
4. Attack :spoiler[Bool] only from **two tiles away**, where his lance can't reach: **Erk's Fire** does about 10 a hit, twice per attack. Two turns of Erk finish his 26 HP.
5. Nobody stands next to :spoiler[Bool]. Lyn's Mani Katti hurts him, but his counter could kill her.
6. With :spoiler[Bool] gone, Lyn steps onto his tile to press the last switch.

If anyone falls, press **R3** and choose **Restart Chapter** on file 1 ([Resetting](hb:03-permadeath-and-resets#resetting)).
:::

After the battle :spoiler[Rath] gives Lyn **5,000 G** and joins. A locked room next to :spoiler[Bool]'s holds an **Armorslayer** (a sword strong against armour); take it with Matthew before the last switch if you like. It adds to your total but isn't needed.

Done when: all three switches are pressed, :spoiler[Rath] is alive, and you've saved in file 1.
::::

::area[Chapter 7 map]{ends="the boss falls"}

::::step{#l1-03-ch6-ch7-ch7x-pure-water at="Turns 1–4" kind=collect priority=recommended est=5m missable="Lost if the southern Brigand reaches the village first"}
### Chapter 7: set up and visit the village
This is the first **preparation** screen. Pick 8 units, Lyn included: leave out **Matthew** (nothing to steal here) and **Erk** (fire magic is weak against this map's dark mages). Then **Fight**.

:spoiler[**Nils**] (**Bard**) and :spoiler[**Lucius**] (**Monk**, light magic) join automatically on turn 1. :spoiler[Nils] can't fight: his **Play** command lets a unit that has already acted move again.

**The map:**
- Brown peaks only fliers can cross; green mountains block horses and slow everyone else.
- A village in the north-east gives **Pure Water** (a drink that raises magic resistance for a while). A Brigand from the south heads for it.
- A house on the way south has a short scene with a familiar face. Visit it with **Matthew** if he's deployed, or anyone else for a shorter one. No item.
- A shop sells Vulneraries, Heal staves and Fire tomes.

1. On Normal, turn 1 is scripted: :spoiler[Lucius] fights the nearest dark mage and :spoiler[Nils] plays for him.
2. Send **Sain** or **Kent** toward the north-east village and visit it by turn 4.

Done when: you have the Pure Water.
::::

::::step{#l1-03-ch6-ch7-ch7x-clear-siblings-abroad at="Turn 1 to the boss's defeat" kind=boss priority=required est=25m collects="recruit-nils,recruit-lucius" missable="Side chapter 7x is lost if the boss isn't defeated by turn 15"}
### Chapter 7: defeat :spoiler[Heintz] by turn 15
Map data: [enemies, boss and loot](db:chapters/ch-0x07). Unit cards: [first recruit](db:units/unit-0x26) and [second recruit](db:units/unit-0x10).

Win by defeating :spoiler[**Heintz**], who stands at the far end of the map and never moves. Defeat him **on turn 15 or earlier** to open the side chapter 7x.

:::threats
- Most enemies are **Shamans** using dark magic (**Flux**). Dark magic goes through armour: it hits about as hard on Kent and Sain as on anyone. Erk's fire magic is weak against it; :spoiler[Lucius]'s light magic is strong.
- :spoiler[**Heintz**] hits Lyn for about **10**. He has 22 HP.
:::

:::plan
1. Move the army along the path toward :spoiler[Heintz], killing what comes at you. :spoiler[Lucius] takes the Shamans: they do only 2–3 to him.
2. From turn 2, **Florina** can **Rescue** :spoiler[Lucius] (pick him up), and :spoiler[**Nils**] plays for her so she flies again. Drop :spoiler[Lucius] on a forest tile across the peaks, near :spoiler[Heintz].
3. :spoiler[Lucius] hits :spoiler[Heintz] for about 7. Add Sain or Kent's lance (about 12) once they arrive.
4. Keep a turn count in mind: the map's status screen shows the turn. :spoiler[Heintz] should be down by turn 10 with this plan.

If anyone falls, press **R3** and choose **Restart Chapter** on file 1 ([Resetting](hb:03-permadeath-and-resets#resetting)).
:::

Done when: :spoiler[Heintz] is defeated on turn 15 or earlier and you've saved in file 1.
::::

::area[Chapter 7x map]{ends="the last enemy falls"}

::::step{#l1-03-ch6-ch7-ch7x-hammer at="Turns 1–3" kind=collect priority=optional est=10m missable="Lost if the enemy thief loots the chest first, on turn 3"}
### Chapter 7x: beat the thief to the Hammer
At the end of Chapter 7 the game asks whether to chase the stolen treasure. Choose **Yes** to play side chapter 7x. Pick 10 units, including **Matthew**.

**The map:**
- A fortress with three corridors. Your army starts at the bottom.
- On the west side a treasure room sits behind a **cracked wall**, guarded by a Soldier. Its chest holds a **Hammer** (an axe that wrecks armour).
- An enemy **Thief** unlocks two doors, then loots the chest on turn 3 and runs for the stairs in the north-west.

1. Turn 1: kill the Soldier by the cracked wall; Florina's Javelin helps.
2. Break the wall and get **Matthew** into the room by turn 2. Open the chest with his Lockpick.
3. If the Thief comes near, Matthew can **Steal** his Lockpick (Matthew must be at least as fast), then kill the Thief. Thieves give extra experience.

Done when: the Hammer is in Matthew's items.
::::

::::step{#l1-03-ch6-ch7-ch7x-clear-the-black-shadow at="Turn 1 to the last enemy" kind=boss priority=required est=25m achievement="niniss-grace"}
### Chapter 7x: rout the fortress and defeat :spoiler[Beyard]
Map data: [enemies, boss and loot](db:chapters/ch-0x08).

Win by defeating every enemy.

:::threats
- Mercenaries and Brigands in the corridors; a Cavalier and an Archer that attack anything in reach.
- Turn 3: a Soldier arrives from the stairs north of your start. Turn 4: a Shaman and a Mage from the stairs next to the boss.
- :spoiler[**Beyard**] (**Mercenary**, Steel Sword) hits Lyn for about **11**. He never moves.
:::

:::plan
1. Clear one corridor at a time, Kent and Sain in front, healers behind.
2. Optional, for money: Matthew can **Steal** a **Vulnerary** from the Archer, the upper-right Mercenary and the Cavalier, and a **Door Key** from the Mage. Steal before anyone kills them.
3. Hit :spoiler[Beyard] from **two tiles** with Erk, Lucius and Wil: his sword can't reach them. He has 24 HP.

If anyone falls, press **R3** and choose **Restart Chapter** on file 1 ([Resetting](hb:03-permadeath-and-resets#resetting)).
:::

Done when: every enemy is defeated and you've saved in file 1.
::::
