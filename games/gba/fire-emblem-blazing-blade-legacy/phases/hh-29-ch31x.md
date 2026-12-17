---
id: hh-29-ch31x
title: "Hector Hard · Chapter 31x: Battle Preparations"
spoilerTitle: "Hector Hard · Chapter 31x"
summary: "A quiet map with no enemies: deploy Bartre so a swordswoman appears, recruit her with Karel, spend Ostia's 30,000 G, and stock up for the last chapters."
est: 30m
deathRisk: low
---

No enemies here: five quiet turns, 30,000 G and a row of shops. Bring Bartre so a Hector-only swordswoman shows up, and let Karel recruit her.

::area[Chapter 31x map]{ends="turn 5 ends"}

:::step{#hh-29-ch31x-bartre-and-karel at="Preparations" kind=prep priority=required est=5m affects="hh-29-ch31x-recruit-karla" ifSkipped="She doesn't appear, and this is her only chance" missable="She only appears if Bartre is deployed here as a Warrior of level 2 or more"}
### Deploy Bartre (Warrior, level 2+) and Karel
This map has **no enemies** and ends by itself after 5 turns. You get **30,000 G** from Ostia's treasury at the start. Hector is forced.

A Hector-only recruit, :spoiler[**Karla**], appears on turn 1, but only if **Bartre** is deployed and is a **Warrior at level 2 or higher**.

1. Check Bartre on the preparations screen. He must read **Warrior**, level **2** or more. If he isn't, she won't appear and can't join this run.
2. Deploy him, and deploy :spoiler[**Karel**]: his talk recruits her with no fight.
3. Deploy **Lyn** (for the [Sound Room talk](step:hh-29-ch31x-lyn-and-hector-talk)) and **Merlinus**, for the shops.

Done when: Bartre (Warrior, level 2+) and :spoiler[Karel] are deployed.
:::

:::step{#hh-29-ch31x-recruit-karla at="Turn 1" kind=recruit priority=required est=3m collects="recruit-karla" requires="hh-29-ch31x-bartre-and-karel" learn="hb:10-map-commands#visit-and-talk"}
### Recruit :spoiler[Karla] with Karel
:spoiler[**Karla**] (**Swordmaster**, green, **Wo Dao**) walks in on the **west side** of town on turn 1.

1. Move :spoiler[**Karel**] next to her → **Talk**. She joins at once, with no fight.
2. Don't let Bartre talk to her while :spoiler[Karel] can: his talk starts a real duel, and she joins only if both survive it. Use it only if :spoiler[Karel] isn't here, with Bartre at full HP and an **Iron Rune** if you have one.

Data: :spoiler[[Karla's unit card](db:units/char-55)].

Done when: :spoiler[Karla] is in your army.
:::

:::step{#hh-29-ch31x-lyn-and-hector-talk at="Turns 1–5" kind=collect priority=recommended est=2m collects="track-081-respite-in-battle" ifSkipped="Sound Room track 81 stays locked" missable="Only on this map, and only if Lyn and Hector have an A support" learn="hb:09-supports#limits,hb:16-sound-room-and-extras#sound-room"}
### Let Hector and Lyn talk, for a Sound Room track
If **Lyn and Hector** have an **A support**, a special **Talk** between them opens on this map. It plays a music track that unlocks Sound Room track 81.

1. Move Hector next to Lyn. If **Talk** shows, choose it and let the music play.
2. If there's no Talk, their support isn't at A, and the track is out of reach this run.

Done when: they've talked, or you've confirmed there's no Talk.
:::

:::step{#hh-29-ch31x-arena-bout at="Turns 1–5" kind=collect priority=required est=5m collects="track-086-arena-entrance,track-087-arena-battle,track-088-arena-victory" missable="No later map in this route has an arena; the arena tracks need one bout won here" risk="A unit that falls in the arena is dead like anywhere else" learn="hb:11-items-and-shops#arenas"}
### Win one arena bout, for three Sound Room tracks
The town has an **arena**, a building in its **west half**. Entering it, fighting and winning each play a track that unlocks in the Sound Room (tracks **86**, **87** and **88**). The guide skips every other arena, so win one bout here.

1. Pick a promoted unit with high HP and Def and a weapon it's strong with, at full HP.
2. Move it onto the arena → **Arena** → pay the bet. :spoiler[Karla] appears standing on the arena, so recruit her and move her off it first.
3. Fight. Between exchanges, press **B** to give up if the bout turns risky; then try again next turn.
4. One win is enough.

Done when: one unit has won an arena bout.
:::

:::step{#hh-29-ch31x-shop-and-end at="Turns 1–5" kind=prep priority=required est=20m collects="chapter-hector-31x" learn="hb:11-items-and-shops#shops,hb:11-items-and-shops#arenas"}
### Shop for the last chapters and let the turns run out
**Shops** (Legacy prices):
- **Swords**: Silver Sword 1,700, Killing Edge 1,950, Lancereaver 2,400, Silver Blade 2,000, Wind Edge 3,400, plus Iron and Steel.
- **Lances**: Silver Lance 1,400, Killer Lance 1,800, **Axereaver** 2,600, Javelin 800, Short Spear 750, **Spear** 5,000.
- **Axes**: Silver Axe 1,200, Killer Axe 1,500, Swordreaver 2,800, Hand Axe 600, **Tomahawk** 5,000.
- **Bows**: Silver Bow 1,800, Killer Bow 2,100, Short Bow 2,400, Longbow 3,000.
- **Tomes**: Elfire 1,500, **Fimbulvetr** 6,000, Shine 1,050, Divine 3,000, **Aura** 8,000, Flux 800, Nosferatu 1,680, **Fenrir** 9,000.
- **Items and staves**: Vulnerary 500, Elixir 3,000, Pure Water 900, **Door Key** 50, Heal 600, Mend 1,000, Recover 2,250, **Restore** 2,000.

1. Sell the **White Gem** (and any other gem) for gold.
2. Buy **four Door Keys** for the final chapter's sealed rooms.
3. For Chapter 32x, where every enemy swings an axe: **Axereavers** for lance users, and **Vulneraries** and **Elixirs** for five units.
4. Two more **Restore** staves for the final chapter's status staves.
5. Keep **20,000 G** for Chapter 32's secret shop (**Earth Seal**, **Hammerne**).
6. More **arena** bouts for EXP if you like; press **B** between exchanges to give up a bout that turns risky.
7. End turn 5, and save in file 2 when the game offers.

Data: [chapter card](db:chapters/chapter-43-h).

Done when: turn 5 has ended and you've saved.
:::
