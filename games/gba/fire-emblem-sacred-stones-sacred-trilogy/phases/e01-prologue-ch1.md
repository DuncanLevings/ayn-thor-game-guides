---
id: e01-prologue-ch1
title: "Prologue and Chapter 1"
spoilerTitle: "Prologue and Chapter 1"
summary: "Start the Difficult/Classic file with fixed growths, win the Prologue with Eirika alone for the first Magvelian Ore, check saving once, and clear Chapter 1."
est: 1h
recommendedLevel: "1–3"
deathRisk: medium
---

Start the file and clear the two opening maps. The Prologue has a hidden reward: if Seth never fights, the game gives a **Magvelian Ore**, so Eirika wins it alone.

::area[New file and opening]{ends="the Prologue map appears"}

:::step{#e01-prologue-ch1-new-file at="Title screen" kind=prep priority=required est=3m learn="hb:01-basics#difficulty,hb:03-playthrough-plan#three-parts-eirika-ephraim-the-creature-campaign"}
### Start a new Difficult, Classic file in slot 1
1. Load `FE8 Trilogy.gba` and press Start at the title screen.
2. Choose **New Game**, then **slot 1**.
3. Pick **Difficult**, the hardest of the three (its description says enemies are more plentiful and will brutalize you).
4. On the next choice pick **Classic**, the one whose description says fallen units are gone forever. Not Casual.
5. Watch or skip the opening (Start skips a scene).

Done when: the opening scenes are playing on a Difficult, Classic file in slot 1.
:::

:::step{#e01-prologue-ch1-fixed-growths at="During the opening scenes" kind=prep priority=required est=1m learn="hb:08-units-and-fixed-growths#fixed-growths-step-by-step"}
### Turn on fixed growths
During the opening, the game explains fixed growths mode and asks **"Activate fixed growth rates mode?"**. Answer **Yes**.

Every stat target in this guide assumes fixed growths. The choice is asked once per file.

Done when: you've answered Yes and the Prologue map appears.
:::

::area[Prologue map]{ends="O'Neill falls"}

:::step{#e01-prologue-ch1-options at="Turn 1, before you move" kind=prep priority=required est=3m}
### Set the game options
Open the map menu (A on an empty tile) → **Options**, and set:

| Option | Set to | Why |
|---|---|---|
| Animation | **OFF** | Fights resolve in a second on the map |
| Game Speed | **Fast** | Units move faster |
| Text Speed | **Fast** or **Max** | |
| Combat | **Detail** | The full forecast before every attack: damage, hit, crit, doubling |
| Terrain | **ON** | Shows each tile's avoid and Defence |
| Autoend Turns | **OFF** | You choose End yourself, after checking enemy ranges |

Leave the rest as they are. Then press **Select** once on the map: every enemy's reach shows in red. Press it again to hide it. You'll use this before every End.

Done when: the options match the table and you've seen the danger display.
:::

::::step{#e01-prologue-ch1-prologue at="Turn 1 to the end of the map" kind=boss priority=required est=20m collects="recruit-eirika,recruit-seth,ore-prologue" missable="The Ore is lost the moment Seth attacks or is attacked, even once" risk="Eirika fights three axe users alone: two hits from any of them kill her (16 HP)" learn="hb:01-basics#controls-ui,hb:05-combat"}
### Prologue: defeat O'Neill with Eirika alone
Seth gives Eirika the **Rapier** before the battle. Two **Fighters** (Iron Axes) start right next to you, and the boss **O'Neill** (Fighter, Iron Axe) waits south-east of them. Win by defeating O'Neill.

**The Ore:** if **Seth is never in a fight** on this map, attacking or being attacked, the game gives a **Magvelian Ore** after the battle. The first time he fights, the chance is gone for good. So Eirika wins this map alone, and Seth spends it out of reach.

The key is the **pass**: the path west of your start runs between peaks, one tile wide, for three tiles. Whoever stands in it can be attacked from one side only, and nobody can get past them.

:::threats
- Each Fighter hits Eirika for about **10**, roughly **40%** of the time. O'Neill hits her for about **11**, about half the time. Two hits from anyone kill her.
- Eirika's sword beats axes: she strikes each Fighter **twice** for about **7–10**, almost never missing. Each Fighter takes two of her rounds. O'Neill takes three of her hits; she strikes him only once a round.
- With Eirika in the pass, only **one enemy at a time** can reach her.
:::

:::plan
1. **Turn 1, Seth first.** Move him west along the path, through the pass and on to the open ground beyond it, toward the river. Choose **Wait**. Don't attack and don't stop next to an enemy.
2. **Eirika** moves west four tiles to the **west end of the pass** (the last tile before it opens out), then **Wait**. Press **Select**: Seth must not be in the red. If he is, press B and move him further west.
3. **Enemy phase:** one Fighter walks up the pass and attacks Eirika; she counters twice. The other has to wait behind it.
4. **Each of your turns:** if Eirika has **12 HP or more**, she attacks the Fighter next to her without moving. If she has **11 or less**, she uses her **Vulnerary** instead (Item → Vulnerary; 3 uses, 10 HP each). Seth only ever chooses **Wait** where he stands.
5. Repeat until both Fighters are down.
6. **O'Neill:** if he comes up the pass, the same rules apply. If he stays put for two turns, first heal Eirika to full, then walk her toward him and attack, checking with Select that Seth stays outside the red the whole time. Attack him only at 12 HP or more.
7. Before every **End**, press Select: Seth outside the red, and Eirika never next to two enemies.
:::

If Seth ever fights, the Ore is gone, but nothing else is lost; finish the map normally and note it. No reset: a lost Ore isn't a death.

After the win, the game asks where to save: choose **slot 1**.

Enemy, boss and loot data: [Prologue](db:chapters/ch-00).
Unit data: [Eirika](db:units/unit-01), [Seth](db:units/unit-02).

Done when: O'Neill is defeated, Seth never fought, Seth's items include a **Magvelian Ore**, and the file is saved in slot 1.
::::

::area[After the Prologue]{ends="Chapter 1's battle starts"}

:::step{#e01-prologue-ch1-save-check at="Right after the Prologue save" kind=prep priority=required est=5m learn="hb:04-permadeath-and-resets#saving-in-sacred-trilogy"}
### Check saving, Suspend and Restart once
Sacred Trilogy changed parts of the game's save code, so test it once on your own file now, while there's nothing to lose.

1. Start Chapter 1 from slot 1. On the map, open the map menu → **Suspend**. The game returns to the title screen.
2. Choose **Resume Chapter**: you should be back on the same turn.
3. Press **R3**. At the title screen choose **Restart Chapter** → slot 1: Chapter 1 starts from its beginning.
4. **L3** → **Close Content**, wait a few seconds, load the game again: the title screen still offers slot 1.

If any of these fails, stop and re-check the Setup phase before going on.

Done when: Suspend, Resume, Restart Chapter and a close-and-reopen all worked.
:::

::area[Chapter 1 map]{ends="Eirika seizes the gate"}

::::step{#e01-prologue-ch1-seize-gate at="Turn 1 to the seize" kind=boss priority=required est=20m collects="recruit-franz,recruit-gilliam"}
### Chapter 1: defeat Breguet and seize the gate
Eirika must **Seize** the castle gate in the north-west. The boss **Breguet** (Knight, Iron Lance) guards it and never moves. **Franz** (Sword Cavalier) and **Gilliam** (Knight) arrive on turn 2 at the north edge and join automatically. Seth fights normally from here on.

Give the kills to Eirika, Franz and Gilliam when the forecast shows they'll kill. Seth is already strong and gains little; use him to take hits and finish what the others can't.

:::threats
- **Soldiers** (lances, one with a Javelin that reaches 2 tiles) beat Eirika's sword: about **9–10** per hit on her. **Fighters** (axes) are the ones she should fight.
- Soldiers and Fighters do only **1–2** to Seth. Gilliam takes little from Soldiers but more from Fighters (axes beat lances); Franz should use a **sword** against Fighters.
- Once a unit of yours reaches the western half of the map, **two Fighters and a Soldier** appear at the south-east corner where you started. Keep a healthy unit on the army's south-east side.
- **Breguet** hits Eirika for about **14**: she survives one hit only from full HP.
:::

:::plan
1. Advance north-west as a group, Seth in front. Fighters to Eirika and Franz (sword), Soldiers to Gilliam or Seth.
2. Clear every other enemy, including the south-east group, before touching Breguet.
3. **Eirika at full HP** attacks Breguet with the **Rapier**, which deals triple might to armour: about **15**, twice, about 96% each. Two hits kill him; he counters once in between and leaves her at about 2 HP.
4. If either of her hits misses and he survives, **Seth** attacks him at once in the same turn; one round from Seth kills him.
5. Never end a turn with Eirika next to Breguet below 15 HP.
6. With Breguet dead, move Eirika onto the gate and choose **Seize**.
:::

Enemy, boss and loot data: [Chapter 1](db:chapters/ch-01).
Unit data: [Gilliam](db:units/unit-03), [Franz](db:units/unit-04).

Done when: Eirika has seized the gate with no losses.
::::

::area[Castle Frelia]{ends="Chapter 2 starts"}

:::step{#e01-prologue-ch1-castle-frelia at="After the seize" kind=recruit priority=required est=2m collects="recruit-vanessa,recruit-moulder"}
### Collect Vanessa, Moulder and 5,000 G
After the seize, the story adds **Vanessa** (Pegasus Knight) and **Moulder** (Priest, heals with staves) to the army and gives **5,000 gold**. Nothing to do but watch.

Save in **slot 1** when asked.

Unit data: [Moulder](db:units/unit-05), [Vanessa](db:units/unit-06).

Done when: the save after Chapter 1 is in slot 1 and Chapter 2 is starting.
:::
