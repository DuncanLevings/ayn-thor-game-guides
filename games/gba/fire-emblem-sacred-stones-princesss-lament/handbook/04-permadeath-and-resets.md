---
id: 04-permadeath-and-resets
title: "Deaths and resets"
summary: "Zero-loss play, the R3 reset, Resume and Restart Chapter, and how saving works in Lament."
---

## Zero-loss

A unit whose HP reaches 0 is gone for the rest of the file: nothing brings it back. If a lord falls, or an ally the map tells you to protect, the game is over at once.

This guide's rule is **zero-loss**: nobody dies. A death means you reset and replay the chapter from its start, as if it never happened. Story scenes where a character leaves or is lost don't count; you can't prevent those.

The rule matters even more in Lament, because many units are links in a chain:

| Who must live | Or you lose |
|---|---|
| **Ross** (Ch 2) | Garcia: only Ross can recruit him |
| **Neimi** (Ch 3) | Colm: only Neimi can recruit him |
| **Natasha** (Ch 5–6) | Joshua, and the side chapter :spoiler[Night Break] |
| :spoiler[Harriett and Elaine] (Ch 5x) | Both of them: if either dies, neither joins |
| :spoiler[Amelia] | :spoiler[The secret character] |
| :spoiler[Afrira, Na'amah and Qastimon] (Ch 14) | All three |
| :spoiler[Saleh] (Ch 17) | :spoiler[Dara] |
| :spoiler[The summoned dog] (Ch 18) | The game itself: it locks up |
| :spoiler[Margaret and Na'amah] (Ch 21) | The side chapter :spoiler[The Price of Betrayal] |
| Green allies and civilians | Rewards that need them alive |

Every stat-raising talk also needs both of its units alive and deployed.

## Resetting after a death

The moment a unit dies (its death message appears), do this:

1. Press **R3** (RetroArch's Reset Content). The game reboots to the title screen. If R3 doesn't work, hold exactly **A + B + Start + Select**.
2. On the title screen choose **Restart Chapter** and **slot 1**. Never **Resume** after a death.
3. The chapter starts over from its beginning, with everything as it was when you last saved.
4. Before you replay, read the step's risk note again and change the plan that failed (who stands where, who attacks first).

Never close RetroArch with Steam's **Exit Game**; use **Close Content** (see the Setup phase).

Expect this to cost a whole chapter on a long map. That's the point: the plans aim to keep every unit out of reach of a lethal hit, so a reset should be rare.

Reset **only** after a death or a game over. Never to re-roll a level-up, a missed attack or a critical hit, and never to retry a turn that merely went badly. Steps that can go wrong in those ways say what to do instead.

No emulator save state, load state or rewind is ever part of the plan. The Setup phase removes them.

## Resume and Restart Chapter

The game has two kinds of save:

- **Chapter save.** After each chapter the game asks for a slot. It's your real checkpoint: **Restart Chapter** goes back to it.
- **Suspend.** One automatic save for the whole cartridge, rewritten constantly during a map. **Suspend** in the map menu saves it and returns to the title screen; **Resume Chapter** continues from it.

Suspend stores the game's random numbers too, so resuming puts you back at the exact moment it was written, with the same results waiting. So:

- **Resume** is for continuing after a break, a crash or a long switch to another app.
- **Resume can't undo a death.** It reloads right before or during the attack that caused it.

## Saving in Lament

Lament changed the game's save code to store more data, but it still saves to the same kind of memory, and players haven't reported save problems on mGBA. Patching a newer Lament version over an old save keeps the save.

The first phase tests saving once on your own file: a chapter save, a Suspend and Resume, a Restart Chapter, and closing and reopening the game. If any of those fails, stop and re-check the Setup phase before playing on.

Two habits keep the run safe:

1. After every chapter save, wait about 10 seconds before leaving RetroArch. RetroArch writes the game's save to storage every 10 seconds.
2. Before the few moments the guide marks as risky, copy slot 1 to slot 2 from the title screen. If a save ever goes wrong, slot 2 is the fallback.
