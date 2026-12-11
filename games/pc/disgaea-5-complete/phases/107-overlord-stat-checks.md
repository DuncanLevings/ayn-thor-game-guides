---
id: 107-overlord-stat-checks
title: "Overlord stat checks"
spoilerTitle: "Overlord stat checks"
summary: "Test how the mod's raised stat caps actually behave."
est: 60m
when: "mod:overlord-v3"
recommendedLevel: "9999 attackers; one spare save slot"
---

Overlord raises the displayed stat cap to **199,999,999**, but its raised base-stat ceiling has no known way to be filled: reincarnation cycles don't stack, and Chara World stats share the 10M extract cap. The route reaches the display cap with gear plus Evilities, squads and a buff spell instead; these four checks test that plan before the Trapezohedron rounds commit to it.

:::step{#107-overlord-stat-checks-save kind=prep priority=required est=2m learn="hb:21-saves-and-retries"}
### Make a test save
Record every number from these checks in your notes; the strongest-state check at the end of the route uses them.

1. Save in your **main slot** as usual.
2. Save again in a **separate spare slot**. Every test below runs on the spare; load your main slot afterwards.

Done when: two in-game saves of the same state exist.
:::

:::step{#107-overlord-stat-checks-chara kind=info priority=required est=15m learn="hb:16-chara-world#how-a-run-works,hb:14-prisoners-extracts"}
### Chara World flat stats: which part moves?
1. Pick an attacker whose extract stats are already capped. Write down its six combat stats on the status screen, with **all gear removed**.
2. Run its Chara World and take every **flat stat panel** you can reach. The mod's data multiplies these rewards (×6 configured, ×3 in its changelog). Finish the run.
3. With gear still removed, read the six stats again.

Done when: you've noted whether the flat panels raised the stats. If nothing changed, they share the capped extract pool, as the route assumes. If they rose, note by how much: that's extra headroom the later rounds can use.
:::

:::step{#107-overlord-stat-checks-item kind=info priority=required est=10m learn="hb:18-equipment,hb:10-item-world"}
### The item stat maximum
1. Look at attacker 1's soft-capped weapon (level 500, Kill Bonus 400, rarity 100). Note its highest stat.
2. The mod configures items up to **3,000,000** per stat, but vanilla's hard cap is about **2,500,000**. The Trapezohedron rounds will show which applies; for now, note whether any stat on this weapon is already pinned at 2,500,000.

Done when: the weapon's top stat is noted, with whether it sits at 2,500,000.
:::

:::step{#107-overlord-stat-checks-buffs kind=info priority=required est=15m learn="hb:06-stats#the-stats,hb:07-evilities,hb:08-squads"}
### Evility, squad and spell bonuses in battle
1. Equip attacker 1 fully, with its stat Evilities and squad as in the build. Note its main stat on the status screen.
2. Enter any easy map. Read the same stat in battle.
3. Cast a stat buff on it (**Braveheart** for ATK, **Magic Boost** for INT). Read the stat again.
4. Compare: the Evility and squad bonus should stop at **+100%** of the unboosted value, and the spell should add up to another **+100%** on top.

Done when: you've noted the stat before buffs, after the spell, and whether the total is shown capped. Over 199,999,999 means the cap holds; well under means the Trapezohedron rounds matter more.
:::

:::step{#107-overlord-stat-checks-growth kind=info priority=optional est=20m learn="hb:09-reincarnation#how-it-works,hb:08-squads#the-squads"}
### Growth-hook test (spare save)
This checks whether Overlord's raised level-up cap works. If it does, one focused growth run could reach the display cap with soft-capped gear.

1. On the **spare save**, give attacker 1 a maxed **Elite Four** squad, **Secret Trainer**, and the **Super** and **Ultimate** growth Evilities for its main stat.
2. Reincarnate it to level 1 and level it back to **9999** with your usual levelling loop.
3. Remove all gear and boosts. Read the main stat.
4. Load your **main slot** afterwards. Nothing from the spare carries over.

**Skip:** the route doesn't depend on this; it reaches the cap with gear and buffs either way.

Done when: you've noted the unboosted main stat. About **21M** means the raised level-up cap works; stuck at **10M** means it doesn't.
:::
