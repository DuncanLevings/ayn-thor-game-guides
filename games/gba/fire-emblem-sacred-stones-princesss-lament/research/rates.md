# Rates and budgets — Fire Emblem: The Sacred Stones, The Princess's Lament

Original summary, written 2026-12-10 (Stage 2 batch 5). Version pack: the base pack's `rates.md` (RATE-01 to RATE-15) is the template; this file lists only what Lament changes. No source measured Lament play times, so every time is a **budget**: a planning number, never a `verify` flag (AGENTS.md rule 4). Never renumber an LR ID.

## Repeatable sources

- LR-01 **None.** Tower of Valni, Lagdou Ruins, skirmishes and arenas are gone (delta area table, LM-10, LM-33). RATE-01 to RATE-05 don't apply. EXP, gold and items are finite: every enemy, chest, village and reward is counted once. There are no optional grinds to skip, so the "every optional grind is skippable" rule has nothing to act on; optional content here is recruits, talks and rewards, each with its own condition (missables in `delta.md`).

## Thresholds the route plans against

- LR-02 **EXP (RATE-08 template).** Hard adds enemy levels as vanilla (LM-20); enemy classes grow about 15 points more per stat (LM-25), so the same level hits harder. With no grinding, level targets per chapter come from the EXP the maps themselves give; Stage 3 sets them from chapters.md and spreads kills across the units the final team needs.
- LR-03 **Gold.** Fixed story gold (chapters.md, LM-23, LM-27): chests 2,500 + 10,000 + 5,000 + 5,000; Castle Frelia 5,000 (after Ch 1) + 10,000 (before Ch 9), both unconditional; Ch 27 5,000. That is **42,500 G** before village gold, drops sold, starting money and the gem sale values (Red Gem from Ch 6x and Ch 20). Fixed costs the route commits to: Lorell 8,000 G and Rennac's paid recruitment 9,980 G (both owner-approved choices, LM-22). Stage 3 totals the rest from the chapter dumps.
- LR-04 **Boosters (replaces RATE-11, RATE-13).** Story boosters from chests, villages, drops and rewards (chapters.md; e.g. Angelic Robe Ch 8 and Ch 9, Speedwing Ch 12 and Ch 25, Energy Ring Ch 15 and Ch 25, Body Ring Ch 16, Swiftsole Ch 25). Buyable only in the **Ch 28 Darkling Woods secret shop**, all nine at **8,000 G** each (LM-24), with the Member Card from Rennac (LM-27). Spend everything left after LR-03's fixed costs and the weapons the finale needs. **Budget: the shop visit is one step, about 10 min.**
- LR-05 **Supports (replaces RATE-07).** Points build each turn between partners within 3 tiles (LM-31), so normal play builds them; vanilla cap (LM-31). Per-pair start values and gains are in `source-notes/rom/supports.txt` (LM-28). Elaine and Harriett start at 81 points with +5 a turn, the fastest pair, which the Ch 28 talk needs at A (LM-27). **Budget: no separate grinding; Stage 3 plans deployments so the target pairs stay within 3 tiles.**
- LR-06 **Weapon ranks.** Legendary weapons arrive as scripted rewards (LM-27). S ranks come only from story use; Stage 3 assigns each to the unit that already uses that type.
- LR-07 **Promotions.** Master Seals are 1,000 G in the secret shops (Ch 19, 20, 25), plus drops and rewards (chapters.md). Not a bottleneck.

## Strongest state (budget)

- LR-08 **Strongest state.** No post-game and no grind, so the strongest state is "every booster the game holds plus every one the leftover gold buys at Ch 28, spent on the final team", reached by the last chapter. **Budget: included in LR-04.** `endgame` targets in the base pack (END-*) that depend on Valni or Lagdou gold don't apply.

## Story timing (budget)

- LR-09 **Story chapters on Hard.** Budget **40–70 min** per map for a first-time player following the guide, **80–100 min** for maps with turn limits, many recruit talks or heavy reinforcements (Ch 6x, 10, 14, 17, 21, 21x, 23, 25, 26). One playthrough, 34 maps: **about 28–38 h** by these ranges; the Stage 3 skeleton budgets 39 h (60–90 min per phase, Prologue + Ch 1 and Ch 29 grouped).
