---
id: l1-01-prologue-ch1-ch2
title: "Lyn · Prologue to Chapter 2: A Girl from the Plains, Footsteps of Fate, Sword of Spirits"
spoilerTitle: "Lyn · Prologue to Chapter 2"
summary: "Start Run 1 on file 1 and clear Lyn's first three maps, which double as the game's tutorial."
est: 60m
recommendedLevel: "1–5"
deathRisk: low
when: "!mod:fe7-plus"
---

Start Run 1 on file 1 and play the first three maps of Lyn's tale. On Normal they are a guided tutorial: do what the game asks, and keep Lyn's HP high, because her death ends the map.

::area[New game]{ends="the Prologue map appears"}

:::step{#l1-01-prologue-ch1-ch2-create-the-tactician-profile at="Title screen" kind=prep priority=required est=5m learn="hb:02-playthrough-plan#the-runs"}
### Start a new game on file 1 and make your tactician
Map data: [enemies, boss and loot](db:chapters/ch-0x00).

The game casts you as the army's **tactician**, an unseen strategist the characters talk to. Your profile gives a small permanent bonus, and a later item is only handed out if you have one.

1. At the title screen press **Start**, choose **New Game**, then **file 1**.
2. Your first game is always Lyn's tale on Normal. If the game asks for a mode or difficulty, pick **Lyn** and **Normal**.
3. Enter any **name** you like. It has no effect on play.
4. For **birth month**, pick **June**. It gives the tactician the Anima affinity, which matches Eliwood, who leads this run after Lyn's tale. Any month works; the bonus is small.
5. Pick either **gender**. It only changes how characters address you.
6. Watch the opening, or press **Start** to skip each scene.

Done when: the Prologue map appears with Lyn on it.
:::

::area[Prologue map]{ends="Lyn seizes the gate"}

:::step{#l1-01-prologue-ch1-ch2-clear-a-girl-from-the-plains at="The whole map" kind=story priority=required est=10m collects="recruit-lyn" learn="hb:01-basics#controls-ui,hb:01-basics#the-core-loop"}
### Prologue: defeat :spoiler[Batta] and seize the gate
Unit card: [bases, growths and supports](db:units/unit-0x2d).

The Prologue is a step-by-step lesson. Lyn is alone against two bandits (**Brigands**, axe users), and on Normal the game tells you exactly which button to press and where to move. Follow every prompt. The script makes sure Lyn wins.

What the lesson covers, in order:
1. Moving Lyn, and attacking the Brigand that comes at her.
2. Using a **Vulnerary** (Items → Vulnerary) to heal.
3. Attacking the boss, :spoiler[**Batta**], who stands on the gate and never moves.
4. Moving Lyn onto the gate and choosing **Seize** to end the map.

**Don't reset after :spoiler[Batta] falls.** Resetting while Lyn starts talking after his defeat can freeze the game when you come back. If something goes wrong in that moment, let the scene finish first.

When asked to save, choose **file 1**.

Done when: Lyn has seized the gate and the game is saved in file 1.
:::

::area[Chapter 1 map]{ends="the last enemy falls"}

::::step{#l1-01-prologue-ch1-ch2-clear-footsteps-of-fate at="The whole map" kind=boss priority=required est=15m collects="recruit-sain,recruit-kent" learn="hb:04-combat"}
### Chapter 1: rout the bandits with :spoiler[Sain] and :spoiler[Kent]
Map data: [enemies, boss and loot](db:chapters/ch-0x01). Unit cards: [first recruit](db:units/unit-0x30) and [second recruit](db:units/unit-0x2f).

:spoiler[**Sain**] and :spoiler[**Kent**], two knights on horseback (**Cavaliers**), join from the start. Win by defeating every enemy: four Brigands and the boss :spoiler[**Zugu**], who sits in the far corner and never moves.

The first three turns are scripted lessons: :spoiler[Sain] attacks first and misses, the game shows how weapons beat each other, how forests help you dodge, and how to trade items. Follow the prompts; free play starts on turn 4.

**Keep Lyn's level low for the whole tale.** She rejoins Eliwood's tale at the level she ends with here, and :spoiler[this run needs Lyn, Eliwood and Hector's combined level to stay low for a story branch in Chapter 23]. Give kills to everyone else. Lyn attacks only when the game makes her, or when nobody else can safely finish an enemy that threatens someone.

**The map:**
- Open ground with patches of forest. Units standing in a forest are harder to hit.
- The bandits come at you in two groups, one from the south and one from the east.

:::threats
- Every enemy uses an **Iron Axe**. Axes lose to swords, so Lyn and :spoiler[Kent]'s sword take less from them and hit more often.
- :spoiler[**Zugu**] hits Lyn for about **11** (she has 16 HP), so one hit is fine but two would kill her. He never leaves his corner.
- Brigands hit hard but miss often. Lyn on a forest tile is very hard to hit.
:::

:::plan
1. Fight the Brigands as they come, the cavaliers in front and Lyn on a forest tile behind them. :spoiler[Sain] and :spoiler[Kent] take the kills.
2. Heal anyone under half HP with a **Vulnerary** before ending the turn.
3. With only :spoiler[Zugu] left, :spoiler[**Sain**] and :spoiler[**Kent**] attack him on the same turn: :spoiler[Sain]'s lance does about **10**, :spoiler[Kent]'s sword about **8**, against his 23 HP. He hits each of them for about 8, so both survive his counter and his next attack. Heal, then finish him next turn.
4. Lyn stays out of his reach. She attacks him only if both cavaliers are too hurt to go again, and only at full HP: about **6** a hit, twice.

If anyone falls, press **R3** and choose **Restart Chapter** on file 1 ([Resetting](hb:03-permadeath-and-resets#resetting)).
:::

Done when: the last enemy is defeated, the map ends, and you've saved in file 1.
::::

::area[Chapter 2 map]{ends="Lyn seizes the throne"}

::::step{#l1-01-prologue-ch1-ch2-options at="Turn 1, before you move" kind=prep priority=recommended est=3m}
### Set the game options
Press **A** on an empty tile to open the map menu, then choose **Options**. Set:

- **Animation**: **OFF**, so fights resolve on the map in a second. **Solo** lets you pick units that still show full battle scenes.
- **Game Speed**: **Fast**.
- **Text Speed**: **Fast** or **Max**.
- **Combat**: **Detail**, for the full forecast (damage, hit chance, critical chance, double attacks) before every attack.
- **Terrain**: **ON**, to see each tile's dodge and defence bonus.
- **Autoend Turns**: **OFF**, so you always end the turn yourself after checking enemy ranges.
- **Subtitle Help**: leave it **ON** for Lyn's tale. It explains things as you play, and **Select** toggles it.

Leave the rest as they are.

Done when: the options match the list.
::::

::::step{#l1-01-prologue-ch1-ch2-clear-sword-of-spirits at="Turn 1 to the seize" kind=boss priority=required est=20m}
### Chapter 2: break into the shrine and seize the throne
Map data: [enemies, boss and loot](db:chapters/ch-0x02).

No new units. The boss, :spoiler[**Glass**], sits on the throne inside a shrine and never moves. Lyn wins by standing on the throne and choosing **Seize**.

**The map:**
- Your group starts west of the shrine. Three houses stand in the south-west corner.
- The shrine's front entrance is guarded. Its **west wall is cracked**: attack it like an enemy until it breaks, which opens a short way in for everyone, horses included.
- Mountains lie between you and the south. Horses can't cross them.

On Normal, the chapter opens by making you visit all three houses, one unit each. They're only hints (one points out the cracked wall), so go along with it on turn 1.

:::threats
- Five Brigands with Iron Axes. The ones south of the mountains walk toward you; one waits near the cracked wall.
- :spoiler[**Glass**] is a swordsman (**Mercenary**). His sword beats lances, so Sain and Kent's lances do less against him and he hits them more often.
- :spoiler[Glass] hits Lyn for about **8** (16 HP), Kent and Sain about **5**. He never strikes anyone twice.
- The throne makes him harder to hit and heals him a little each turn, so finish him in one turn.
:::

:::plan
1. Visit the three houses on turn 1 as the game asks.
2. Kill the Brigands that come at you first, Sain and Kent taking the kills and Lyn on forest tiles behind them.
3. Send Kent and Sain to the cracked west wall and attack it until it breaks. It takes a few hits.
4. Kill the Brigand inside. Then, with both healthy: **Sain** attacks :spoiler[Glass] (about 9 damage), then **Kent** with his Iron Sword (about 6). He has 20 HP, so this takes two turns; heal them in between.
5. Lyn stays one tile out of his reach (he can't move) and doesn't attack him: a boss kill is a lot of EXP.
6. :spoiler[Glass] drops a **Vulnerary** when defeated. Keep it.
7. Move Lyn onto the throne and choose **Seize**.

If anyone falls, press **R3** and choose **Restart Chapter** on file 1 ([Resetting](hb:03-permadeath-and-resets#resetting)).
:::

Done when: Lyn has seized the throne.
::::

::area[After Chapter 2]{ends="Chapter 3 starts"}

:::step{#l1-01-prologue-ch1-ch2-recover-the-mani-katti at="Story scene after the seize" kind=achievement priority=required est=3m achievement="chosen-one"}
### Take the Mani Katti and equip it on Lyn
In the closing scene Lyn draws the shrine's sacred sword, the **Mani Katti**. Only she can use it.

1. Watch the scene and save in **file 1** when asked.
2. On Chapter 3's first turn, select Lyn → **Items** → **Mani Katti** → **Equip**.

The Mani Katti is stronger than her Iron Sword and is extra effective against horseback and armoured enemies. It also never counts against your money total at the end of Lyn's tale, unlike other weapons, so let Lyn use it for every fight.

Done when: the Mani Katti is in Lyn's items.
:::
