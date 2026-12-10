---
id: 01-first-steps
title: "Chapter 1: The Village"
spoilerTitle: "Chapter 1"
summary: "Recruit your first ally, grind slimes, and beat the chapter boss."
est: 1h
recommendedLevel: "8–10"
deathRisk: high
---

The first real chapter. Everything here compounds, so don't rush it.

::area[In the village]{ends="you leave the village"}

:::step{#01-first-steps-shop kind=prep priority=required est=5m at="On arrival"}
### Buy potions before leaving the village
1. Visit the **Item Shop**.
2. Buy 5× [Potion](db:items/potion).

Done when: you have at least 5 potions.
:::

:::step{#01-first-steps-recruit-mira kind=recruit priority=required est=10m missable="Leaving the village without talking to her locks her out permanently" collects="ally-mira" risk="Mira starts at low HP; keep her behind the fence on turn 1."}
### Recruit :spoiler[Mira] at the well
1. Talk to the girl by the well **before** leaving the village.
2. Choose "I'll help you" (the second option).

Done when: she appears in your party menu.
:::

::area[East field]{ends="the Slime King falls"}

::::step{#01-first-steps-slime-grind at="Before the den" kind=grind priority=optional est=30m grants="Levels 8–10; makes the boss safe on Nightmare" ifSkipped="The boss can one-shot allies at level 6–7. Bring all potions and use the Time Crystal liberally." affects="01-first-steps-boss" achievement="slime-hunter"}
### Optional: grind slimes in the east field
1. Enter the **East Field** and fight only slime groups.
2. Use Mira's area spell to hit whole groups.
3. Rest at the inn every ~5 fights (it's free).

Rate: about 1 level every 4 fights at this stage.

:::variant{when="mod:rebalance-plus"}
With **Rebalance Plus**, slimes give double XP, so stop after ~15 minutes.
:::

Done when: everyone is level 8 or higher.
::::

::::step{#01-first-steps-boss at="In the den, turns 1–6" kind=boss priority=required est=10m achievement="first-win" learn="hb:02-permadeath#rewinding" risk="Losing any ally here costs you their later recruit chain."}
### Defeat :spoiler[the Slime King]
**Prep:** everyone level 8+, 5 potions, Time Crystal equipped. Save in a separate slot before entering.

::skipnote[You skipped the slime grind: bring 3 extra potions, and use the Time Crystal if anyone falls.]{of=01-first-steps-slime-grind}

:::threats
- It always targets the ally with the lowest HP.
- Every 3rd turn it slams the whole party for about 40 damage.
:::

:::plan
1. Turn 1: buff ATK, keep Mira back.
2. Turns 2–3: everyone attacks.
3. Turn 3: heal anyone under 45 HP *before* the slam.

::video{url="https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=30" title="Example boss strategy video" creator="Example creator" length="4m"}
:::

Done when: the boss is defeated with no losses.
::::

::area[Bonus dungeon]

:::step{#01-first-steps-bonus-dungeon kind=collect priority=optional est=20m when="mod:rebalance-plus" grants="Early access to a rare ring" verify="Exact ring drop rate unconfirmed"}
### Optional: clear the Rebalance Plus bonus dungeon
Only exists with the mod. Clear all three floors.

Done when: the **Bonus Delver** achievement pops.
:::
