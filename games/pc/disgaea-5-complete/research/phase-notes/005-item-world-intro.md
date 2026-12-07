# Phase notes — 005 Item World intro

Sources read today: Gamer Guides Item World pages (Overview, Innocents, Mystery Rooms (partly), Maximizing the Item World), Episode 3 walkthrough (second half only as a fetcher summary) and trophy guide 1 [S10]; Ludo Episode 3 page [S16]; Steam thread 1639793203762299352 (Mr. Gency Exit sources, user posts). Game data [S35]: StringListDataBase.dat (Item Worlder menu, Skip Gate, Item General/King/God, "Item leveled up"), item.dat (Gate Key, Mr. Gency Exit, Divers), Group.dat / GroupHelp.dat (Hunter Team effects). Local: innocents.md, mods.md, stages.md, rates.md.

Blocked: the r/Disgaea D5 Item World wiki (reddit can't be fetched) and GameFAQs (403). Relay **R10** asks.

## Item World
- Entry: the Item Worlder ("Go to Item World", "Item Assembly", floor prizes) opens after a Dimension Prinny scene (Ludo).
- Clearing a floor levels the item; the Skip Gate goes to the next floor (game strings). Leaving by the exit gives no level (search snippet of the D5 reddit wiki; consistent with GG).
- Item Bosses and Training Bonus +1/+2/+3, Kill Bonus vs Training Bonus, rarity bands: GG Overview / Maximizing.
- Not sourced: whether levels gained in a run survive a Give Up or a wipe, and whether there's a return prompt after boss floors. The step ends the run right after the floor-10 boss and saves first; `verify` + R10.
- Gate Key needs about level 10 for 3-5: GG Episode 3 (summary) and stages.md. Done-when is "3-5 is open" so the exact number doesn't matter.

## Innocents
- GG Innocents page and innocents.md. Hunter Team: unlocked by 10 subdued (GG, innocents.md [S10]); effects from GroupHelp.dat (Innocent rate +3% per member, deathblow Innocents, double growth when subdued).

## 3-5 Fiendish Dance Floor
- Ludo: Hedler Lv 15 (listed as boss), Winged Warriors (Mothman, Messenger) Lv 14 ×2 each, Orc Captain Lv 14 ×6, Mischief ×4, Warcat ×4, Nether Noble Lv 15 ×2; only the Lost forces need to fall; Hedler joins; reward Dark Rosary. GG (summary): Minotaurs ×2 instead of Nether Nobles; base on a small island with one lane; ignore the Mothmen. Both listed in the step.
- Some Kind of Gale = clear Episode 3 (GG trophy guide 1).

## Episode 3 base chests (cross-check for 004)
- Ludo: behind the Netherworld Hospital; lower left of the Innocent Shop, down the stairs; between Seraphina's room and the plaza. GG: behind the Hospital NPC; a pillar on the way up to the top room; behind the hedge down the stairs near the Innocent Shop. Same three spots in different words; the 004 step uses GG's wording.

## Relay R10 answer (2026-12-06) [S41]
- Gate Key to item level 10 (RenamonFOX checklist). Item Worlder after 3-4 via the Dimension Prinny (both GameFAQs guides).
- Every 10th floor → Innocent Town; the Guide Slumber Cat is the exit (Draken70). Step now leaves from there.
- Mr. Gency Exits: only from Item World Mystery Room merchants, random; no early guaranteed supply.
- Hunter Team: subdue ten Innocents (Draken70), matching GG.
- Episode 3 chests: Draken70 matches Ludo.
- Still not found anywhere: what a Give Up, wipe or Gency exit keeps. `verify` narrowed; stays in to-confirm.

## Codex check (2026-12-06) [S42]
- Innocent Town exit keeps levels and bonuses (Famitsu). Mr. Gency Exit keeps progress and re-entry resumes on that floor (Bagoum, reddit). A wipe rolls the item back to before the visit (reddit, D5-specific answer). Give Up after progress: not covered. Handbook 10 now lists these; `verify` narrowed to Give Up.

## Audit fixes (2026-12-07) [S73]
- 3-5 Minotaur is the Nether Noble rank name; the 'guides differ' line was a naming mismatch, now dropped.
- Poison Vaccine prep reworded as the Skill Shop Evility.
