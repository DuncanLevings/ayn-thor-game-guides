---
id: 04-permadeath-and-resets
title: "Deaths and resets"
summary: "Classic mode, zero-loss play, the R3 reset, Resume and Restart Chapter, and how saving works in Sacred Trilogy."
---

## Zero-loss

In **Classic** mode a unit whose HP reaches 0 is gone for the rest of the file: nothing brings it back. If a lord falls, or an ally the map tells you to protect, the game is over at once. (Casual mode would bring fallen units back next chapter; this guide doesn't use it.)

This guide's rule is **zero-loss**: nobody dies. A death means you reset and replay the chapter from its start, as if it never happened. Story scenes where a character leaves or is lost don't count; you can't prevent those.

Some units are links in a chain, so their survival protects more than themselves:

| Who must live | Or you lose |
|---|---|
| **Ross** (Ch 2) | Garcia: only Ross can recruit him |
| **Neimi** (Ch 3) | Colm: only Neimi can recruit him |
| **Natasha** (Ch 5) | Joshua |
| :spoiler[Anna] (Ch 10 on Eirika's route, Ch 9 on Ephraim's) | :spoiler[Anna and Jake in Chapter 19x] |
| :spoiler[L'Arachel] | :spoiler[Dozla] |
| Green allies and villagers | Rewards that need them alive |

## Resetting after a death

The moment a unit dies (its death message appears), do this:

1. Press **R3** (RetroArch's Reset Content). The game reboots to the title screen. If R3 doesn't work, hold exactly **A + B + Start + Select**.
2. On the title screen choose **Restart Chapter** and your file's slot. Never **Resume** after a death.
3. The chapter starts over from its beginning, with everything as it was when you last saved.
4. Before you replay, read the step's risk note again and change the plan that failed (who stands where, who attacks first).

Never close RetroArch with Steam's **Exit Game**; use **Close Content** (see the Setup phase).

Reset **only** after a death or a game over. Never to re-roll a missed attack, a critical hit, an item drop, a chance chest or a Survey result, and never to retry a turn that merely went badly. Steps that can go wrong in those ways say what to do instead. (With fixed growths, level-ups have nothing to re-roll.)

No emulator save state, load state or rewind is ever part of the plan. The Setup phase removes them.

## Resume and Restart Chapter

The game has two kinds of save:

- **Chapter save.** After each chapter the game asks for a slot. It's your real checkpoint: **Restart Chapter** goes back to it.
- **Suspend.** One automatic save for the whole cartridge, rewritten constantly during a map. **Suspend** in the map menu saves it and returns to the title screen; **Resume Chapter** continues from it.

Suspend stores the game's random numbers too, so resuming puts you back at the exact moment it was written, with the same results waiting. So:

- **Resume** is for continuing after a break, a crash or a long switch to another app.
- **Resume can't undo a death.** It reloads right before or during the attack that caused it.

## Saving in Sacred Trilogy

Sacred Trilogy saves to the same kind of memory as the original game, but its save code changed in places, and it adds saving between floors of the Tower of Valni and Lagdou Ruins. Saves from 1.x versions of the hack don't carry over to 2.x; this guide starts a fresh 2.1.3 file anyway.

The first phase tests saving once on your own file: a chapter save, a Suspend and Resume, a Restart Chapter, and closing and reopening the game. If any of those fails, stop and re-check the Setup phase before playing on.

Two habits keep the run safe:

1. After every chapter save, wait about 10 seconds before leaving RetroArch. RetroArch writes the game's save to storage every 10 seconds.
2. Before the few moments the guide marks as risky, copy your slot to a spare slot from the title screen. If a save ever goes wrong, the spare is the fallback.
