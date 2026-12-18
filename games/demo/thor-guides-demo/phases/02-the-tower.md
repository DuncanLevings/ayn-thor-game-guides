---
id: 02-the-tower
title: "Chapter 2: The Tower of Dawn"
spoilerTitle: "Chapter 2"
summary: "Climb the tower and take the legendary sword."
est: 1h30m
recommendedLevel: "15"
deathRisk: medium
---

::area[The tower]{ends="the guardian falls"}

::::step{#02-the-tower-patron kind=choice choice=patron priority=required est=2m at="Tower gate"}
### Choose who sponsors your climb
The smith upgrades your weapons; the mage teaches a light spell. The other one leaves town.

Done when: you've accepted one sponsor's offer.
::::

::::step{#02-the-tower-sword at="Floors 1–10" kind=collect priority=required est=20m collects="sword-dawn"}
### Grab the [Dawn Blade](db:items/dawn-blade) on floor 10
It's in the chest behind the breakable wall on the east side.

:::variant{when="pick:patron-smith"}
The smith's upgrade makes the wall break in one hit.
:::

Done when: the Dawn Blade is in your inventory.
::::

::::step{#02-the-tower-boss kind=boss priority=required est=15m}
### Defeat the tower guardian
**Prep:** Dawn Blade equipped on your strongest attacker.

:::threats
- Its shield blocks everything except light damage.
:::

:::plan
1. Break the shield with the Dawn Blade.
2. Focus fire while the shield is down.
:::

Done when: the guardian is defeated.
::::
