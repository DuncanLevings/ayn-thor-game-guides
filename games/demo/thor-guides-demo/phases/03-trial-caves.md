---
id: 03-trial-caves
title: "Side trip: The Trial Caves"
spoilerTitle: "Side trip"
summary: "A short optional cave, played once on each difficulty. Demonstrates repeated phases."
est: 30m
recommendedLevel: "12"
deathRisk: low
repeat: [normal, hard]
opensAfter: 01-first-steps-boss
---

The caves open once the village boss falls, so you can clear them before the tower. They repeat on every difficulty, with tougher foes each time.

::area[The Trial Caves]{ends="you leave the caves"}

::::step{#03-trial-caves-chest kind=collect priority=optional est=10m at="On arrival" grants="A Potion stash"}
### Open the chest at the entrance
Take the right fork and open the chest at its end.

:::variant{when="pass:hard"}
On Hard mode the chest is guarded by two slimes. Clear them first.
:::

Done when: the chest is open.
::::

::::step{#03-trial-caves-warden kind=boss priority=optional est=15m at="Deepest room" affects="03-trial-caves-relic" ifSkipped="Without the warden down, the relic room stays sealed."}
### Defeat the cave warden
**Prep:** bring three Potions. Check [the chest step](step:03-trial-caves-chest) first.

:::threats
- Slams the whole party every third turn.
:::

:::plan
1. Heal after every slam.
2. Attack between slams.
:::

Done when: the warden is defeated.
::::

:::step{#03-trial-caves-relic kind=collect priority=optional est=5m at="After the warden" when="pass:hard" grants="The Hard-mode relic"}
### Take the relic from the sealed room
This room only opens on Hard mode.

::skipnote[You skipped the warden, so this room is sealed. Come back after beating it.]{of=03-trial-caves-warden}

Done when: the relic is in your inventory.
:::
