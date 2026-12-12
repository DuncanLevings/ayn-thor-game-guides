---
id: 04-permadeath-and-resets
title: "Permadeath and resets"
summary: "Zero-loss: units who fall are gone for good, so any death means a reset to your last in-game save."
---

## Permadeath

When a unit's HP reaches 0 in battle, it's gone for the rest of that save file. It says a last line and leaves the army. This is **permadeath**, and it's how Fire Emblem is normally played. Blaze and Thunder has no Casual mode to turn it off.

Some deaths end the map at once with a **Game Over**:
- a **lord**: Lyn in her own tale; Eliwood, Hector, and Lyn once she rejoins, in the later tales,
- a unit the map tells you to protect. The map menu's status screen lists these as loss conditions. The hack keeps every one of the original's.

:spoiler[In Living Legend, Pent's death ends the game even though he's a computer-controlled ally.]

**This guide's rule is zero-loss: nobody dies.** Any death means you reset and replay from your last in-game save, as if it never happened. Story scenes where a character leaves don't count; you can't prevent those.

The rule exists because one death can quietly cost far more than one unit: a recruit only that unit can talk to, a support pair, a side chapter or a branch. Examples:
- :spoiler[**Nils**] must reach level 4 in Lyn's tale and stay alive, for a side chapter.
- :spoiler[**Matthew**] must live to recruit :spoiler[Guy].
- **Florina** must live to recruit :spoiler[Fiora].
- :spoiler[**Hawkeye**] must join and live for the side chapter :spoiler[Genesis] and a :spoiler[Heaven Seal].
- :spoiler[**Nino**] must live to recruit :spoiler[Jaffar], and both must live for :spoiler[Night of Farewells].
- :spoiler[**Dart** must live to recruit Geitz in Hector's tale.]
- :spoiler[**Bartre** must live, and be a Warrior of level 5 or higher, for Karla to appear in Hector's tale. If Bartre drops to 0 HP in his scripted duel with her, he isn't killed but she never joins: treat that as a death and reset.]

:spoiler[**Merlinus**], the merchant who carries your spare items, counts too: if he's defeated, reset.

## Resetting

The moment a unit falls (its last line appears), do this:

1. Press **R3**, the reset button the setup phase binds to RetroArch's **Reset Content**. The game restarts at its opening logos.
2. If R3 doesn't respond, hold **A + B + Start + Select** together (or **L + R + A + B**): the game's own soft reset, unchanged in this hack.
3. On the title screen choose **Restart Chapter** and your run's file. The chapter starts over, with everything as it was when you saved after the previous chapter.
4. Before you replay, read the step's risk note again and change the plan that failed: who stands where, who attacks first, which spawn point you left in reach.

On a long map this costs the whole chapter. That's intended: the guide's plans keep every unit out of reach of a lethal hit, so resets should be rare. Hector's tale's ambush waves are the usual culprit ([Tales and modes](hb:12-tales-and-modes#reinforcements-and-ambushes)).

**Reset only after a death or a Game Over.** Never to:
- re-roll a bad level-up, a miss or an unlucky critical,
- retry a turn that merely went badly,
- redo a purchase, a promotion choice or a missed goal. Those have their own fallbacks in the guide.

The one exception: a few goals decide whether a side chapter or a recruit exists at all, and missing them would cost the 100% list for good. Those steps say so and tell you to restart the chapter, the same way as after a death, before the game saves past them.

**In-game saves only.** No emulator save state, load state or rewind is ever part of the plan, not even as a fallback. The setup phase turns them off and unbinds their buttons.

## Suspend and saves

The hack keeps the original save system: **three game files** plus a suspend.

- **Chapter save.** After each chapter the game asks which file to save in. Always pick your run's file (Run 1: file 1, Run 2: file 2; see [Playthrough plan](hb:03-playthrough-plan#the-two-runs)). This is your checkpoint. File 3 stays spare until the very end ([Sound Room and extras](hb:16-sound-room-and-extras#sound-room)).
- **Suspend.** One extra save, kept as you play. Choosing **Suspend** from the map menu saves the battle mid-turn and returns to the title screen; **Resume Chapter** continues from it.

Use Suspend and Resume for breaks only: when you close the game or put it down for a while. Never use Resume to undo a death or a bad result. After a death, always go back with **Restart Chapter** as above.

The unlock save installed in setup holds no game in progress, so all three files start empty. It does carry the hack author's own records: some Sound Room tracks already show as heard, and the records list a few finished tales. That's expected ([Sound Room and extras](hb:16-sound-room-and-extras#sound-room)).

Never rename the ROM after you've played: RetroArch names the save file after the ROM, and a renamed ROM won't find its save.
