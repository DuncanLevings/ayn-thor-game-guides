---
id: 04-permadeath-and-resets
title: "Permadeath and resets"
summary: "Zero-loss: what a death costs, how the game saves, how to reset, and Reforged's two save quirks."
---

## How death works

A unit whose HP reaches 0 is gone for the rest of that file: nothing brings it back. If a lord falls (**Eirika**, and **Ephraim** on maps where he fights), or an ally the map tells you to protect, the game is over at once.

This guide's rule is **zero-loss**: nobody dies. A death means you reset and replay the chapter from its start, as if it never happened. Story scenes where a character leaves or is lost don't count; you can't prevent those.

The rule exists because one death can quietly cost a lot: a recruit only that unit can talk to, a support partner, a skill or a reward that needs someone alive.

## Saving: chapter saves and Suspend

The game has two kinds of save:

- **Chapter save.** After each chapter the game asks for a slot. It's your real checkpoint: **Restart Chapter** on the title screen goes back to it.
- **Suspend.** One automatic save for the whole cartridge, rewritten constantly: at each phase change, before each of your actions, and during the enemy phase. **Suspend** in the map menu saves it and returns to the title screen; **Resume Chapter** continues from it.

Suspend stores the game's random numbers too. Resuming puts you back at the exact moment it was written, with the same rolls waiting. So:

- **Resume** is for continuing after a break, a crash or a long switch to another app.
- **Resume can't undo a death.** It reloads right before (or during) the attack that caused it, and the same attack gives the same result.

## Resetting after a death

The moment a unit dies (its death message appears), do this:

1. Press **R3** (RetroArch's Reset Content). The game reboots to the title screen. If R3 doesn't work, hold exactly **A + B + Start + Select**.
2. On the title screen choose **Restart Chapter** and the slot you're playing. Never **Resume** after a death.
3. The chapter starts over from its beginning, with everything as it was when you last saved.
4. Before you replay, read the step's risk note again and change the plan that failed (who stands where, who attacks first).

Never quit by swiping RetroArch away; use **Close Content** (see the Setup phase).

Expect this to cost a whole chapter on a long map. That's the point: the plans aim to keep every unit out of reach of a lethal hit, so a reset should be rare.

Reset **only** after a death or a game over. Never to re-roll a level-up, a missed attack, a critical hit, a fishing result or a skill drop that went to the wrong unit, and never to retry a turn that merely went badly. Steps that can go wrong in those ways say what to do instead.

No emulator save state, load state or rewind is ever part of the plan. The Setup phase removes them.

## The Lunatic Suspend quirk

Reforged rewrote the game's save code. On Lunatic, saving to a slot at the end of a chapter may **not** clear the old Suspend, as it would in the original game. The code shows the difference; whether it ever shows up on the title screen hasn't been seen in play yet.

What it could do: right after a chapter-end save, the title screen might still offer **Resume Chapter**, pointing at the map you just finished. Resuming it would put you back in that old map.

The rule that keeps you safe either way:

- After any reset or reboot, choose on purpose. **Restart Chapter** after a death. **Resume Chapter** only when you know the last thing you did was a Suspend in the map you're playing now.
- After a chapter ends and you've saved, the next session starts with **Restart Chapter** (the next chapter's start) unless you suspended inside the new chapter.

## Dungeon black screens

Players have reported the screen going black when leaving the **Tower of Valni** or the **Lagdou Ruins** (by Retreat, a game over, Suspend or finishing a floor). The cause isn't known, and both dungeons only open late on Lunatic.

The guide's routine for every dungeon visit:

1. Before entering, save on the world map, then on the title screen **Copy** your slot to **slot 3**.
2. Don't rely on Suspend inside a dungeon. Finish the floor, or Retreat.
3. On the first visit, test once: Suspend and Resume on floor 1, then leave once.
4. If the screen ever goes black: press **R3**, load your main slot. If that slot is damaged, use the copy in slot 3.

## Units whose death locks content

Under zero-loss they're all protected anyway; these are the ones to watch most closely.

| Who must live | Or you lose |
|---|---|
| **Ross** (Ch 2) | Garcia: only Ross can recruit him |
| **Neimi** (Ch 3) | Colm: only Neimi can recruit him |
| **Natasha** (Ch 5) | Joshua: only Natasha can recruit him |
| Three green civilians (Ch 6) | The Master Seal reward |
| :spoiler[Gerik] | :spoiler[Marisa] on Eirika's route |
| :spoiler[Ewan] | :spoiler[Marisa] on Ephraim's route |
| :spoiler[L'Arachel] | :spoiler[Dozla], and with him :spoiler[Groth] |
| :spoiler[Neimi] | :spoiler[Scylla] on Ephraim's route |
| :spoiler[Cormag] | :spoiler[Kinship], his reunion skill on Eirika's route |
| :spoiler[Vanessa, Tana or Innes] | :spoiler[Syrene] (one of them must talk to her) |
| Green units in later chapters | Rewards that need them alive |
