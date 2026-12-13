---
id: 03-permadeath-and-resets
title: "Permadeath and resets"
summary: "Why nobody may die, how the game saves, how to reset after a death, and what a reset is never for."
---

## How death works

A unit whose HP reaches 0 is gone for the rest of that file: nothing brings it back. If a lord falls (**Eirika**, and **Ephraim** on maps where he fights), or an ally the map tells you to protect, the game is over at once.

This guide's rule is **zero-loss**: nobody dies. A death means you reset and replay from the chapter's start, as if it never happened. Story scenes where a character leaves or is lost don't count; you can't prevent those.

The rule exists because one death can quietly cost a lot: a recruit only that unit can talk to, a support pair, a reward that needs someone alive, or the achievement for finishing with nobody lost.

## Saving: chapter saves and Suspend

The game has two kinds of save:

- **Chapter save.** After each chapter the game asks for a slot. It's your real checkpoint: *Restart Chapter* goes back to it.
- **Suspend.** The game keeps one automatic Suspend save for the whole cartridge and rewrites it constantly: at each phase change, before each of your actions, and during the enemy phase. Choosing **Suspend** from the map menu just saves it and returns to the title screen. On the title screen, **Resume Chapter** continues from it.

Suspend also stores the game's random numbers. Resuming puts you back at the exact moment it was written, with the same rolls waiting. So:

- **Resume** is for continuing after a break, a crash, or switching away for a long time.
- **Resume can't undo a death.** It reloads right before (or during) the attack that caused it, and the same attack gives the same result.

## Resetting after a death

The moment a unit dies (its death message appears), do this:

1. Press **R3** (RetroArch's Reset Content). The game reboots to the title screen. If R3 doesn't work, hold exactly **A + B + Start + Select**.
2. On the title screen choose **Restart Chapter** and the slot you're playing.
3. The chapter starts over from its beginning, with everything as it was when you saved after the last chapter.
4. Before you replay, read the step's risk note again and change the plan that failed (who stands where, who attacks first).

Never close RetroArch with Steam's **Exit Game**; use **Close Content** (see the Setup phase).

Expect this to cost a whole chapter on a long map. That's the point: the guide's plans aim to keep every unit out of reach of a lethal hit, so a reset should be rare.

## What a reset is never for

Reset **only** after a death (or a game over). Never to:

- re-roll a bad level-up, a missed attack, an unlucky critical, or a random drop;
- retry a turn that merely went badly;
- redo a promotion choice, a purchase or a missed timed goal (those have their own fallbacks in the guide).

The one planned exception: early in Eirika's run, the guide lets one unit fall and then the lord, on purpose, right after a chapter save, because two Sound Room tracks only play then. You reset straight afterwards.

:::variant{when="mod:sacred-stones-plus"}
With the Plus patch the Sound Room is already complete, so even this exception is skipped.
:::

No emulator save state, load state or rewind is ever part of the plan. The Setup phase removes them.

## Units whose death locks content

Under zero-loss these are all protected anyway; they're the ones to watch most closely.

| Who must live | Or you lose |
|---|---|
| **Ross** (Ch 2) | Garcia: only Ross can recruit him |
| **Neimi** (Ch 3) | Colm: only Neimi can recruit him |
| **Natasha** (Ch 5) | Joshua: only Natasha can recruit him |
| Green civilians (Ch 6) | The Orion's Bolt reward |
| :spoiler[Gerik and Tethys] | If one dies, the other leaves |
| :spoiler[Gerik] | :spoiler[Marisa] on Eirika's route |
| :spoiler[L'Arachel] | :spoiler[Dozla], and :spoiler[Rennac] for free |
| :spoiler[Ewan] | :spoiler[Marisa] on Ephraim's route |
| :spoiler[Rennac] | The Member Card, which opens every secret shop |
| :spoiler[Vanessa, Tana or Innes] | :spoiler[Syrene] (one of them must talk to her) |
| Green units in later chapters | Rescue staff and Light Brand rewards |
| Anyone | The achievement for finishing with every recruit and no deaths |
