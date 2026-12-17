---
id: dx05-fossils
title: "Fossils"
spoilerTitle: "Fossils"
summary: "Dig every fossil in the Underground and revive them in Oreburgh."
est: 75m
---

With the National Dex, the Underground gives every fossil. Your Trainer ID decides which of Skull or Armor you can find.

::area[The Underground]{ends="you leave the Underground"}

:::step{#dx05-fossils-dig kind=grind priority=optional est=50m learn="hb:15-underground#fossils" grants="The fossils for six Pokémon lines, plus shards, spheres and evolution stones on the way" ifSkipped="Those six lines stay missing from the Pokédex"}
### Dig the fossils in the Underground
With the National Pokédex, five more fossils can turn up when you dig:

- **Helix Fossil** (Omanyte), **Dome Fossil** (Kabuto), **Old Amber** (Aerodactyl), **Root Fossil** (Lileep) and **Claw Fossil** (Anorith).
- Plus your Trainer ID's fossil: **Skull Fossil** (Cranidos) if your ID ends in an odd number, **Armor Fossil** (Shieldon) if it's even.

1. Go into the Underground and dig every wall you find ([how](hb:15-underground#digging-walls)).
2. Each fossil is rare, roughly one in every 20 to 30 digs. Keep the duplicates: they're worth nothing, but nothing is lost by holding them.
3. Keep digging until you have one of each.

Done when: you have one of each of the six fossils you can get.
:::

::area[Mining Museum]{ends="you leave the Mining Museum"}

:::step{#dx05-fossils-revive at="Every fossil" kind=collect priority=optional est=15m collects="dex-138-omanyte,dex-140-kabuto,dex-142-aerodactyl,dex-345-lileep,dex-347-anorith" affects="dx11-evolve-levels-2-lv-36-40" ifSkipped="Later steps that build on it (linked in the warning) can't be finished until you come back for it"}
### Revive each fossil at the Mining Museum
1. Fly to **Oreburgh City** and go into the **Mining Museum**.
2. Give a fossil to the scientist at the counter. Leave the building and come back in: it's now a level 20 Pokémon.
3. One fossil at a time, and you need a free party slot to take the Pokémon. Repeat for each.

Worth keeping an eye on: **[Aerodactyl](db:pokemon/slot-142)** is very fast; **[Omanyte](db:pokemon/slot-138)**, **[Kabuto](db:pokemon/slot-140)**, **[Lileep](db:pokemon/slot-345)** and **[Anorith](db:pokemon/slot-347)** all evolve at 40.

Done when: Omanyte, Kabuto, Aerodactyl, Lileep and Anorith show as caught in the Pokédex.
:::

:::step{#dx05-fossils-revive-skull at="Odd Trainer IDs" kind=collect priority=optional est=5m collects="dex-408-cranidos" affects="dx10-evolve-levels-1-rampardos" ifSkipped="Later steps that build on it (linked in the warning) can't be finished until you come back for it"}
### Revive the Skull Fossil (odd Trainer IDs)
Skip this step if your Trainer ID ends in an even number: the Skull Fossil can never be dug on your game.

1. Give the **Skull Fossil** to the Mining Museum scientist and collect **[Cranidos](db:pokemon/slot-408)**.

Done when: Cranidos shows as caught, or your ID is even.
:::

:::step{#dx05-fossils-revive-armor at="Even Trainer IDs" kind=collect priority=optional est=5m collects="dex-410-shieldon" affects="dx10-evolve-levels-1-bastiodon" ifSkipped="Later steps that build on it (linked in the warning) can't be finished until you come back for it"}
### Revive the Armor Fossil (even Trainer IDs)
Skip this step if your Trainer ID ends in an odd number: the Armor Fossil can never be dug on your game.

1. Give the **Armor Fossil** to the Mining Museum scientist and collect **[Shieldon](db:pokemon/slot-410)**.

Done when: Shieldon shows as caught, or your ID is odd.
:::
