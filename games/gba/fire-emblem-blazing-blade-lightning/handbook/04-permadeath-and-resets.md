---
id: 04-permadeath-and-resets
title: "Permadeath and resets"
summary: "Zero-loss: units who fall are gone for good, so any death means a reset to your last in-game save, and Casual Mode stays off."
---

## Permadeath

When a unit's HP reaches 0 in battle, it's gone for the rest of that save file. It says a last line and leaves the army. This is **permadeath**, and it's how Fire Emblem is normally played.

Some deaths end the map at once with a **Game Over**:
- a **lord**: Lyn in her own tale; Eliwood, Hector, and Lyn once she rejoins, in the later tales,
- a unit the map tells you to protect. The map menu's status screen lists these as loss conditions. The hack keeps every one of the original's.

:spoiler[In Living Legend, Pent's death ends the game even though he's a computer-controlled ally.]

Two softer cases, still treated as deaths here:
- **In Lyn's tale**, a companion who falls only leaves for the rest of Lyn's tale and comes back later at default levels. Their training is lost.
- :spoiler[**Merlinus**], the merchant who carries your spare items, isn't lost if defeated; he sits out the rest of the map. He gains a level for each map he survives while deployed, so a defeat costs that.

**This guide's rule is zero-loss: nobody dies.** Any fall means you reset and replay from your last in-game save, as if it never happened. Story scenes where a character leaves don't count; you can't prevent those.

The rule exists because one death can quietly cost far more than one unit: a recruit only that unit can talk to, a support pair, a side chapter or a branch. The ones to watch most:

| Who must live | Or you lose |
|---|---|
| :spoiler[**Nils**] in the second Lyn's tale | :spoiler[his level 5 for A Glimpse in Time] |
| :spoiler[**Matthew**] | :spoiler[Guy, who joins by talking to him] |
| **Florina** and **Eliwood** | :spoiler[Fiora: either can recruit her] |
| :spoiler[**Hawkeye**] | :spoiler[the side chapter Genesis] |
| :spoiler[**Nino**] | :spoiler[Jaffar, and Night of Farewells] |
| :spoiler[**Dart**] | :spoiler[Geitz in Hector's tale] |
| :spoiler[**Bartre**], as a Warrior of level 5+ | :spoiler[Karla in Hector's tale] |
| :spoiler[**Karel**] | :spoiler[the duel-free way to recruit Karla] |
| **Hector** | :spoiler[Farina]. Losing Hector ends the map anyway |

## Casual Mode

The hack adds a **Casual Mode**. In it, a unit at 0 HP retreats from the battle instead of dying.

- The game asks **once**, as a Yes/No question at the start of **Chapter 11** in Eliwood's and in Hector's tale. Lyn's tale never asks.
- So each run meets the question once, when its Lyn's tale ends and the main tale begins.
- **Always answer No.**

Why No: the zero-loss rule already means nobody stays fallen, and the guide's plans are built for real permadeath. Casual Mode would hide the moment a plan failed, and every recruit, branch and side-chapter condition is written for a run where everyone lives.

If you answer Yes by mistake, the run still works: keep resetting on every fall exactly as below, and Casual Mode never comes into play.

## Resetting

The moment a unit falls (its last line appears), do this:

1. Press **R3**, the reset button the setup phase binds to RetroArch's **Reset Content**. The game restarts from its start-up screens.
2. If R3 doesn't respond, hold **A + B + Start + Select** together (or **L + R + A + B**): the game's own soft reset, unchanged in this hack.
3. On the title screen choose **Restart Chapter** and your run's file. The chapter starts over, with everything as it was when you saved after the previous chapter.
4. Before you replay, read the step's risk note again and change the plan that failed: who stands where, who attacks first, which enemy you left in reach.

On a long map this costs the whole chapter. That's intended: the guide's plans keep every unit out of reach of a lethal hit, so resets should be rare. Every Hard enemy in this hack has hidden bonus levels, and many carry stronger weapons than the original's. Trust the danger zone (Select) and the forecast, not the level shown ([Difficulty](hb:01-basics#difficulty)).

**Reset only after a death or a Game Over.** Never to:
- re-roll a bad level-up, a miss or an unlucky critical,
- retry a turn that merely went badly,
- redo a purchase, a promotion choice or a missed goal. Those have their own fallbacks in the guide.

The one exception: a few goals decide whether a side chapter or a recruit exists at all, and missing them would cost the 100% list for good. Those steps say so and tell you to restart the chapter, the same way as after a death, before the game saves past them.

**In-game saves only.** No emulator save state, load state or rewind is ever part of the plan, not even as a fallback. The setup phase turns them off and unbinds their buttons.

## Suspend and saves

The game keeps **three game files** plus one suspend save.

- **Chapter save.** After each chapter the game asks which file to save in. Always pick your run's file (Run 1: file 1, Run 2: file 2; see [The runs](hb:03-playthrough-plan#the-runs)). This is your checkpoint: Restart Chapter goes back to it.
- **Suspend.** One extra save, kept as you play. Choosing **Suspend** from the map menu saves the battle mid-turn and returns to the title screen; **Resume Chapter** continues from it.

Use Suspend and Resume for breaks only: when you close the game or put it down for a while. Never use Resume to undo a death or a bad result. After a death, always go back with **Restart Chapter** as above.

File 3 stays empty. Never start a new game on a file that holds a run in progress: it erases that run.

**Saves are Lightning-only.** The hack stores units differently to make room for Magic, so a save from the original game or another hack won't work with it, and the other way round. Setup starts from an empty save, and no unlock save is needed.

Never rename the ROM after you've played: RetroArch names the save file after the ROM, and a renamed ROM won't find its save.
