---
id: slime-slayer
title: "Slime Slayer"
summary: "Light-damage party that clears the caves before the tower. Demonstrates builds."
sources:
  - { title: "Demo build guide (fictional)", url: "https://example.com/demo/slime-slayer", patch: "1.0" }
order:
  - 01-first-steps
  - 03-trial-caves@normal
  - 02-the-tower
picks:
  cave-path: { normal: left-path, hard: right-path }
  patron: patron-mage
skip:
  - { step: 03-trial-caves-chest@normal, why: "The build doesn't use potions until Hard mode." }
---

:::step{#slime-slayer-gel kind=grind priority=recommended est=15m after=01-first-steps-slime-grind grants="Slime Gel for the light charm"}
### Farm Slime Gel
Keep fighting slimes in the den's outer ring until one drops Slime Gel.

Done when: you have one Slime Gel, or 15 minutes have passed and you take the fallback charm from the shop.
:::

:::step{#slime-slayer-charm kind=prep priority=recommended est=5m before=03-trial-caves@normal}
### Craft the light charm
Take the Slime Gel to the shop and craft the light charm, then equip it on your strongest attacker.

Done when: the light charm is equipped.
:::
