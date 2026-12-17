---
id: hh-28-ch31x
title: "Hector Hard · Chapter 31x: Battle Preparations"
spoilerTitle: "Hector Hard · Chapter 31x"
summary: "Hector Hard: a quiet map with no enemies: recruit a swordswoman through Bartre, spend Ostia's 30,000 G, and push the weapon S ranks in the arena."
est: 40m
recommendedLevel: "Bartre: Warrior 5+"
deathRisk: low
---

No enemies here: five quiet turns, 30,000 G and an arena. Recruit a Hector-only swordswoman through Bartre, stock up for the last chapters, and check which weapon S ranks are done.

::area[Chapter 31xH map]{ends="turn 5 ends"}

::::step{#hh-28-ch31x-recruit-karla-with-bartre at="Preparations" kind=prep priority=required est=5m achievement="a-challenger-approaches" affects="hh-28-ch31x-recruit-karla" ifSkipped="She doesn't appear, and this is her only chance" missable="She only appears if Bartre is deployed here as a level 5+ Warrior"}
### Deploy Bartre as a level 5 Warrior
Map data: [enemies, boss and loot](db:chapters/ch-0x2b).

:::variant{when="!mod:fe7-plus"}
If the achievement unlocked in an earlier run, you can skip the extra effort for it; still recruit her, for the full roster.
:::

This map has **no enemies** and ends by itself after 5 turns. You get **30,000 G** from Ostia's treasury. Deploy **10**: Hector is forced and Nils can't come. **Merlinus** can come without a slot: deploy him for a free level toward his class change.

A Hector-only recruit, :spoiler[**Karla**], appears **above the arena** on turn 1, but only if **Bartre** is deployed and is a **Warrior at level 5 or higher**.

1. Check Bartre on the preparations screen. He must read **Warrior**, level **5** or more.
2. Deploy him. In **Items**, give him an **Iron Bow** (south armoury, 540, if you have none) and the **Iron Rune** from Chapter 29, and **equip the bow**.

The bow matters: he can't shoot at one tile, so he can't hurt her in the duel that follows, and the Iron Rune stops her critical hits.

Done when: Bartre is deployed as a level 5+ Warrior with a bow equipped and the Iron Rune in his items.
::::

:::step{#hh-28-ch31x-recruit-karla at="Turn 1" kind=recruit priority=required est=5m collects="recruit-karla" achievement="a-challenger-approaches" requires="hh-28-ch31x-recruit-karla-with-bartre" risk="She and Bartre fight one round; if either falls, or Bartre talks with nothing equipped, she's gone"}
### Recruit :spoiler[Karla] with Bartre
Unit card: [bases, growths and supports](db:units/unit-0x37).

:spoiler[**Karla**] (**Swordmaster**, green, **Wo Dao**) stands above the arena.

1. Make sure Bartre is at **full HP** and his bow is **equipped** (with nothing equipped, she leaves the map).
2. Move **Bartre** next to her → **Talk**. They fight one scripted round: she hits him twice for about **15** each; he can't hit back from one tile. Even a Bartre with only his promotion gains survives it.
3. If both survive the round, she joins.
4. Put the cursor on her and press **R** to view her status screen.

If Bartre falls, soft reset and choose **Restart Chapter** on this run's file ([Resetting](hb:03-permadeath-and-resets#resetting)).

Done when: :spoiler[Karla] is in your army and you've viewed her status screen.
:::

:::step{#hh-28-ch31x-eight-weapon-s-ranks-each-viewed at="Turns 1–5" kind=achievement priority=required est=15m achievement="slasher,chopper,stabber,shooter,elementalist,support-artist,shadowy-magics,enlightened" learn="hb:05-weapons#weapon-ranks-and-s-rank,hb:10-items-and-shops#arenas"}
### Push and view the eight weapon S ranks
Eight achievements, one per weapon type: a unit reaches **S** in that type and you open its status screen. A unit can hold only one S rank, so it takes eight units. This guide's picks, with backups:

| Weapon type | Unit (backup) |
|---|---|
| Sword | **Karel** (Jaffar, :spoiler[Karla]) |
| Lance | **Marcus** (:spoiler[Vaida]) |
| Axe | **Hector** (Hawkeye) |
| Bow | **Louise** (Rebecca or Wil) |
| Anima | **Pent** (Erk) |
| Staff | **Serra** (Priscilla) |
| Light | **Lucius** (:spoiler[Renault], from Chapter 32) |
| Dark | **Canas** (no one else) |

**How the rank grows:** every combat earns weapon experience, hit or miss, and a kill doubles it. Heavier weapons earn 2 per fight: **Iron/Steel Blades**, **Steel Lance**, **Steel Axe**, **Hammer**, **Short Bow**, **Elfire**, **Shine**. Staves earn more per cast: Heal 2, Physic and Restore 3, Barrier 4, **Unlock 5**, **Warp 7**. From A, S is 70 more.

**Watch for:**
- Unpromoted units stop at **A**: Serra, Lucius and Canas need a **Guiding Ring** before their bar fills.
- Once a unit reaches S in one type, the rest stop at A. **Pent** holds A in anima and in staves: keep his staff use to Warp and emergencies so anima gets there first. Lucius and Canas, once promoted, can use staves too: keep them off staves.

**Here, turns 1–5:**
1. Open each pick's status screen (**R**) and look at the weapon-rank page. Every one already at **S**: the view counts, so the achievement should unlock as you look.
2. **Arena** (one bout per unit per turn): send the physical picks still short of S: **Karel**, **Marcus**, **Hector**, **Louise**. Equip the S-rank weapon type first: the arena uses the type with the most experience. After one bout, check the rank bar. If it grew, keep going each turn; press **B** between exchanges to give up if a bout turns risky.
3. Healers heal the arena damage every turn: free staff experience.
4. Buy what the long climbs need: **Shine** (900) for Lucius, **Flux** (900) for Canas, **Elfire** (1,200) for Pent, a **Short Bow** (1,760) for Louise, **Steel Lances** and **Steel Axes** for Marcus and Hector.
5. Write down who is still short. They finish in Chapter 32 and the [final chapter](step:hh-31-final-1-finish-the-weapon-s-ranks).

Done when: every pick already at S has been viewed, and you know who's still short.
:::

:::step{#hh-28-ch31x-clear-battle-preparations at="Turns 1–5" kind=prep priority=required est=15m learn="hb:10-items-and-shops#arenas"}
### Shop for the last chapters and let the turns run out
**Shops:**
- **East vendor**: **Door Key** 50, Restore 2,000, Elixir 3,000, Pure Water 900, Mend 1,000, Recover 2,250, Heal 600, Vulnerary 300.
- **West vendor** (tomes): **Divine** 2,000, Elfire 1,200, Shine 900, Flux 900, Fire, Thunder, Lightning.
- Armouries: **north-west** swords (Killing Edge 1,300, Lancereaver 1,800, Silver Sword 1,500); **north** lances (Killer Lance, **Axereaver** 1,950, Javelin); **north-east** axes (Killer Axe, Swordreaver 2,100, Hand Axe); **south** bows (Killer Bow, Short Bow, Longbow).

1. Buy **four Door Keys** for the final chapter's sealed rooms.
2. For Chapter 32x, where magic and staves fail and every enemy swings an axe: **Axereavers** for lance users (swords already beat axes), and **Vulneraries** and **Elixirs** for five units.
3. **Restore** staves for the final chapter's status staves.
4. Keep about **2,000–5,000 G** for the next chapter's secret shop (**Unlock** 1,500, Barrier 2,250).
5. End turn 5, and save in this run's file when the game offers.

Done when: turn 5 has ended and you've saved.
:::
