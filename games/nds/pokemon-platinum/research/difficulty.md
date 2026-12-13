# Difficulty — Pokémon Platinum (US)

Owner rule (intake, 2026-12-12): max difficulty means **only what the game itself lets you set**, no self-imposed rules. Levels and grinds stay sensible: what's efficient for the whole run, never brute-force overlevelling.

## What the game offers

- **DF-01 Options menu.** Platinum's Options hold six settings: text speed (slow / normal / fast), sound (stereo / mono), Battle Style (Shift / Set), Battle Scene (on / off), button mode (normal / Start = X / L = A) and the text-box frame. A new save starts on normal text, stereo, **Shift**, scene on, normal buttons. [S001 `include/constants/game_options.h`, `src/game_options.c` `Options_Init`]
- **DF-02 No difficulty setting exists.** Nothing in the options, and no other menu, changes enemy levels, AI or rewards. Battle Style is the only option that makes battles harder. [S001, same files]
- **DF-03 Battle Style: Set** removes the prompt that lets the player switch for free after knocking out an opponent's Pokémon. Under Shift that prompt appears only in single battles; doubles, link and Battle Frontier battles always play as Set whatever the option says (`BATTLE_TYPE_FORCED_SET_MODE`). [S001 `src/battle/battle_controller_player.c` ~4145, `include/constants/battle.h:50`]
- **DF-04 Text speed and Battle Scene** don't affect difficulty. Fast text and scene off save time; the guide's `00-setup` can recommend them as comfort settings.

## Max setting for this pack

- **Battle Style: Set**, from the first chance to open Options (the Options menu is in the start menu from the start of the game; confirm the first menu access point from the walkthrough notes in batch 2).

## How max shifts the route

- Set only removes the free switch, so the effect is small: the guide's boss plans assume the opponent's next Pokémon comes out before the player can react, and lead choices and switch-ins are planned with that in mind.
- Enemy teams are fixed by the game's data (S001 trainer files; full boss parties in the private digest `source-notes/decomp-digest/bosses.md`). Level targets in the route come from these parties and the efficient training plan in `rates.md` (batch 2), never from overlevelling.
