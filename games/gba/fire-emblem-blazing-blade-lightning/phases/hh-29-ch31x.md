---
id: hh-29-ch31x
title: "Hector Hard · Chapter 31x: Battle Preparations"
spoilerTitle: "Hector Hard · Chapter 31x"
summary: "No enemies and 30,000 G: recruit a Hector-only swordswoman through Chapter 27's swordsman with Bartre deployed, buy for the last chapters, fly the Member Card into the fenced top-left shop, and let five turns run out."
est: 45m
recommendedLevel: "Bartre: Warrior 5+"
deathRisk: low
---

A quiet map with no enemies, a full set of shops and 30,000 G from Ostia's treasury. A Hector-only recruit appears here if Bartre is deployed as a Warrior of level 5 or more. The map ends by itself after five turns, so recruit and shop on turns 1–3.

::area[Chapter 31x map]{ends="turn 5 ends"}

:::step{#hh-29-ch31x-deploy at="Preparations" kind=prep priority=required est=5m affects="hh-29-ch31x-recruit-karla" ifSkipped="The recruit doesn't appear, and this is her only chance" missable="She appears only if Bartre is deployed here as a Warrior of level 5 or higher" learn="hb:15-side-chapters-and-branches#tale-only-recruits,hb:10-map-commands#visit-and-talk"}
### Chapter 31x: deploy Bartre and Karel
This map has **no enemies**. You start with **30,000 G** added to your gold, and the map ends by itself after **5 turns**. Up to **10** units; only **Hector** is forced, and **Nils** can't come.

A Hector-only recruit, :spoiler[**Karla**], appears **above the arena** on turn 1, but only if **Bartre** is deployed and is a **Warrior** at **level 5 or higher**. In this hack :spoiler[**Karel**] can then recruit her by talking, with no fight.

**The map:** small, with four armouries along the top and south, a tome vendor on the **west** side, a staff vendor on the **east** and an arena. A two-tile pocket in the **top-left corner** is fenced in: the flier shop step.

**Preparations:**
1. Check **Bartre** on the unit list: he must read **Warrior**, level **5** or more. Deploy him.
2. Deploy :spoiler[**Karel**].
3. Deploy a **flier** holding the **Member Card**: :spoiler[**Vaida**], **Fiora**, :spoiler[**Farina**], **Florina** or **Heath**.
4. Fill the other slots with the units you'll field in the last chapters, so each can buy for themselves.

Done when: Hector, Bartre (a Warrior of level 5 or more), :spoiler[Karel] and the card-holding flier are deployed.
:::

:::step{#hh-29-ch31x-recruit-karla at="Turn 1" kind=recruit priority=required est=5m collects="recruit-karla" requires="hh-29-ch31x-deploy" missable="Lost if Bartre talks to her with no usable weapon (she walks off the map), or if this map ends without a recruiting talk" learn="hb:10-map-commands#visit-and-talk,hb:15-side-chapters-and-branches#tale-only-recruits"}
### Chapter 31x: recruit :spoiler[Karla] with Karel
:spoiler[**Karla**] (**Swordmaster**, green) stands above the arena on turn 1.

1. **Don't let Bartre talk to her.** His talk starts a duel instead; :spoiler[Karel]'s doesn't.
2. Move :spoiler[**Karel**] next to her → **Talk**. She joins at once, with a **Wo Dao**, a **Wind Edge** (a magic sword that reaches two tiles) and an **Elixir**.
3. If the Talk command doesn't appear for :spoiler[Karel], check that Bartre is deployed and still a Warrior of level 5 or more.

**Only if :spoiler[Karel] isn't in your army** (the Pale Flower chapter took the other version): Bartre recruits her instead, through a scripted duel. Heal him to **full HP**, give him the **Iron Rune** (no critical hits against him) and **equip his bow**, so he can't strike back from the next tile and can't hurt her. Then move him next to her → **Talk**. They fight one round; if both survive, she joins. If he falls, or she leaves because he had nothing equipped, press **R3** and choose **Restart Chapter** on file 2 ([Resetting](hb:04-permadeath-and-resets#resetting)).

Unit card: :spoiler[[Karla](db:units/unit-37)].

Done when: :spoiler[Karla] is in your army.
:::

:::step{#hh-29-ch31x-shop at="Turns 1–3" kind=prep priority=required est=15m learn="hb:11-items-and-shops#shops,hb:05-combat#effective-weapons,hb:10-map-commands#doors-chests-and-keys"}
### Chapter 31x: buy for the last chapters
**What to buy**, in this order:
1. **Four Door Keys** (50 each, staff vendor), unless you bought four in Chapter 29: they open the final chapter's sealed rooms early.
2. A **Wyrmslayer** (3,500, sword armoury; needs Sword C) for your strongest sword user: it does triple damage to Chapter 32's many Wyverniers and to :spoiler[the last battle's boss].
3. For Chapter 32x, where staves and magic don't work and every enemy swings an axe: an **Axereaver** for each lance user you'll take (lance armoury), and **Vulneraries** (staff vendor) and **Elixirs** (3,000) for five units.
4. **Restore** (2,000) for any healer nearly out of uses.
5. Gold for the flier shop (next step) and about **5,000 G** for Chapter 32's secret shop (an **Unlock** staff, 1,500, and a **Physic**, 3,750, if you have only one).

Other stock worth knowing: **Killing Edge** 1,300, **Silver Sword** 1,500, **Silver Lance** 1,400, **Silver Axe** 1,600, **Silver Bow** 1,600, **Longbow** 2,000, **Hand Axe** 500, **Javelin** 400; tomes up to **Thoron** 4,600, **Luna** 4,200 and **Nosferatu** 5,400. Don't sell anything.

Skip the arena: the route doesn't need its gold or EXP, and a death there is permanent.

Done when: you hold four Door Keys in all, the Wyrmslayer, the Axereavers and the Vulneraries and Elixirs for Chapter 32x.
:::

:::step{#hh-29-ch31x-flier-shop at="Turns 1–3" kind=collect priority=recommended est=8m grants="Brave weapons (two hits per attack), the Delphi Shield (stops triple damage to a flier) and the Iron Rune (no critical hits against its holder): this shop is the only seller of them" ifSkipped="Nothing the route needs; Chapter 32x is much harder without a second Iron Rune" missable="Lost when this map ends after turn 5" learn="hb:11-items-and-shops#secret-shops,hb:02-lightning-changes#shops-and-treasure"}
### Chapter 31x: fly the Member Card into the fenced top-left shop
This hack adds a hidden shop in the **top-left corner**: the corner tile (forest) and the plain just below it, fenced off on every side. Only a flying unit can cross the fence, and the shop only opens for a unit carrying the **Member Card**.

1. Turn 1: move the flier to the plain just east of the fence, near the top edge.
2. Turn 2 (or the same turn, if it reaches): fly over the fence onto the **corner tile** itself and choose **Shop**.
3. Stock: **Brave Sword** 7,500, **Brave Lance** 7,200, **Brave Axe** 7,800, **Brave Bow** 7,500 (each needs rank B), **Delphi Shield** 10,000, **Iron Rune** 10,000.
4. Buy with what's left after the step above, in this order:
   - an **Iron Rune** for the second front-line unit of Chapter 32x, where every enemy adds +30 to its critical chance (the Chapter 29 rune goes on the first);
   - a **Brave** weapon for your best attacker who has rank B in it (a **Brave Sword** suits Chapter 32x, where swords beat the axes);
   - the **Delphi Shield** only if a flier will fight in Chapter 32.
5. If the **Shop** command doesn't appear on the corner tile, try the plain below it, then fly back out: nothing else on this map needs the flier.

Done when: the flier has opened the shop, or you've confirmed it won't open.
:::

:::step{#hh-29-ch31x-end at="Turns 4–5" kind=prep priority=required est=5m collects="chapter-hector-31x" learn="hb:15-side-chapters-and-branches#side-chapters,hb:11-items-and-shops#stat-boosters"}
### Chapter 31x: use the boosters and let the turns run out
1. Use the **Dracoshield** and **Body Ring** from Chapter 31 now if you haven't: **Items** on the unit → **Use**. Dracoshield (+2 Def) to your main front-line unit for Chapter 32x; Body Ring (+2 Con) to a unit slowed by a heavy weapon.
2. End turn 5. The map ends by itself.
3. Save in file 2 when the game offers.

Done when: turn 5 has ended and you've saved in file 2.
:::
