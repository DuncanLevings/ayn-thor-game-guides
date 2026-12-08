# Follow-up checks — 2026-12-07

Requested checks only. Sources [S76–S78]; existing library sources cited below were read locally, without fetching settled pages again. No gameplay test was performed.

## 017 — First Statistician and Manager parents

Still unmeasured for vanilla, Overlord V3 and CD5E. Further English searches for first-pair acquisition and timed early Innocent farming produced no report with the required episode, two separate subdued parents, initial values and mod setup. Reports about already-running farms or other Disgaea games do not establish this rate. Keep 25m/20m as search budgets, not predicted yields. Record elapsed time, all four final parent values, Hunter squad level and carrier route when playing.

## Overlord imported recruits — resolved

The author's local `custom_wishes.txt` independently confirms Stella/Rutile require 399 and Battle Suit requires 17127. It also documents that the gate hides a recruit bill until the flag is active and that a full 128-unit party hides recruit bills.

The PC flag database [S76] identifies:

- **399:** `FLAG_SCENARIO_03_CLEAR`, Japanese description meaning Episode 3 cleared. Stella and Rutile therefore open after Episode 3, at the start of Episode 4. Cross-check: the local Overlord Quest.dat puts the same gate at +0x120 on Cute Animal, Meow, No Ordinary Bug!, Opening Up and Rules of the Nobles. Draken70's quest table and RenamonFOX's Episode 4 opening independently place these quests in Episode 4.
- **17127:** `FLAG_CHARAMAKE_BATTLE_MASTER_1`, Japanese description meaning Dark Knight rank 1 can be created. This is a **class-unlock gate**, not an episode, Carnage or Baal gate. Complete Black Knight: Wrestler, Lady Samurai and Ninja rank 2 or higher (Draken70 quest table + Gamer Guides Unlockables). Battle Suit becomes available once that class is unlocked. The route develops that chain in phase 015; actual timing depends on finishing it.

The post-game step remains the collection catch-up, with the incorrect Carnage/Baal checks removed. No save, executable or mod file was changed.

## 011 — Rabbit Corpses for Still Challenging

Still unresolved. Further targeted searches for the exact quest and Corpse Rabbit did not find an observed counter test or a documented quest-target matching rule. MasterVG782's roster labels the enemies Corpse (Rabbit); that describes their underlying appearance and does not prove the quest counts them. Retain the in-game counter check and Item World fallback. Do not infer acceptance or rejection from roster naming alone.

## 026 — Claimed One Time Bonus display

Still unresolved. Additional English searches covering claimed/taken, blank/empty, greyed, replaced and check marks, plus Japanese searches for the acquired display, produced no direct account of the claimed slot. Existing sources establish persistence until collection, not the later UI state. Retain the visual check on a previously claimed map; do not assume a blank slot or check mark.

## 029/030 — Statistician multiplier resolved; rate open

There is no ×4-versus-×8 conflict for the specified setup:

- Ordinary subdue: ×2 of the unsubdued value.
- Hunter Team **squad level 5**, with a member making the kill: ×4 total, replacing the ordinary ×2 (Fandom squad list [S11i]).
- The above on **Innocent Route**: ×8 total (RenamonFOX sections 4.00 and 5.00; Gamer Guides post-game preparation [S74]; independent explanation in [S78]).
- An Innocent Geo effect adds another doubling; caps still apply.

For example, an unsubdued Statistician 10 becomes 80 on that route. The step and handbook now distinguish the squad-only total from the route total. These are documented intended squad/route/Geo bonuses, with no glitch required. No mod-specific change to this multiplier was found in the previously captured author notes; this is not a timed mod test.

No usable time for **one** 900 stack was found. A few hours for several stacks [S25] is not a per-stack measurement: initial parents, births and growth differ. Keep the rate-only verify and session budgets.

## 034 — Fourth Trial Lv 300 → 1,000

Still unmeasured for this exact setup, especially across mods. [S78] adds two leads but neither is a replacement rate: a Reddit report claims Lv 9999 in at least ten minutes on MT4 **or** MT5, without a starting level or complete setup; a GameFAQs report times an Unopened Soda method to Lv 2000 at 850–1000% EXP, rather than the Bears. Neither establishes the route's EXP 350%, 900-Statistician, rising-star session. The existing rates.md 1–3h estimate is itself derived from a different 1000→9600 report and must not be presented as a measured 300→1000 rate. Retain owner timing.

## 036 — Icic-Hell resolved

Both methods are documented alternatives; their differences do not constitute a contradiction. The guide now routes the simpler lift-and-throw solution, corroborated by Gamer Guides, RenamonFOX's Freedom! entry and two posts in the Complete-version discussion [S77].

- Leave the Prinny's path unchanged for this method.
- After its second enemy turn, the space immediately before Game Over has no No Lifting effect.
- On player turn 3, lift and throw it before ending the turn. Its explosion clears the stage.
- RenamonFOX gives a direct-route threshold of 7 Move / 72 Jump; Gamer Guides recommends three Accelerators. Treat the numerical threshold as one author's route, and check the unit can reach the lifting position. It is not a requirement to own exactly those accessories.
- Draken70's separate 12 Move / 72 Jump caster route uses Hurricane Blow and a level-99 spell to remove Game Over, then kills the Prinny on a yellow block. Do not splice its knockback into the timed lift-and-throw sequence.

This uses intended Prinny throwing and Geo restrictions, not an exploit. No gameplay or mod execution was used to verify it.
