# Phase research pass — 016-episode-9 (2026-12-07)

Sources [S55]: Gamer Guides Episode 9 (whole page), Succubus, Unlockables, Netherworld Services, Battle Basics, Trophy Guide (2), Steam achievement page. Local: stages.md, R04 (F1.30–F1.34, F1.112, F1.430, F3.41–F3.45), decoded item.dat and string table.

- Squads: Innocent Aid + Skill Training (GG, R04). Farm doubles Innocents, yellow star = maxed (GG). Skill Training: captain's non-unique skills, kept at skill level 1 (GG).
- Base chests (GG only): above the Item Shop; hole by Memories; by the rockets where Christo stands → R15 for a second source.
- Succubus: Seductive Demon, 5 Strange Feelers (GG, R04). item.dat order: 10th ATK monster weapon after Paw Gloves (PR0). Shop rank/price not found → verify, R15.
- This Calls For Teamwork: GG trophy guide says Alliance (Combo) skill, two story characters adjacent, "C" in the skill list; achievement text says Team Attack → step does both. Pairs unknown → verify, R15.
- Maps: GG rosters match stages.md (A+F). Fire Body on every enemy; 9-3 and 9-5 lower your fire resistance by 50; Lightweight Heroic Backbreaker / Super Piledriver; 9-2 two-symbol chain via a throw of 7 (spot only in a picture → R15); 9-4 Welterweights throw Swordswomen in; 9-5 Lilim + Red Blob Magichange onto the Gunner; Red Magnus gains Heart of a Leader (+3% per squad member) and Super Universe (R04 F1.430). GG names no boss for 9-5 → kind=boss on the final map for the achievement and the help ladder.
- Stars: 6★ (difficulty.md), 5★ if 015 levelling skipped (skipnote).

## Continuation — R15 folded in (2026-12-07)
- [S56] independently confirms item rank 10, shop PR4 and list price 18,000; five cost 90,000 before discounts. Removed Succubus verify and the incorrect wait-for-later-rank fallback.
- Chests: Draken70's landmarks refine GG's hole/rockets descriptions. No second-source conflict.
- Normal Team Attack earns Teamwork (Steam text + two GameFAQs trophy notes). Kept its permanent step ID; moved optional Combo practice to a new info step. Killia/Seraphina Cryo Heartbreaker is in the partner table. Immediate skill-specific timing remains verify.
- 9-2 symbols confirmed by GG and Draken70. Inspected GG's linked picture [S58]; no confident exact origin-square wording. Replaced the mandatory throw with an executable normal clear and an optional 9-range yellow-symbol shot from RenamonFOX. No promise of the One Time Bonus on a normal clear.
- 9-4 also has Fire Powder, confirmed by both GameFAQs guides. 9-3/9-4/9-5 affect all units; corrected that wording.
- The Gunner is the level-50 enemy Lost Squad Female, not an extra unit; Draken70 renames him Leader. GG confirms he gains the Lilim/Blob Evilities [S58]. HP is still not sourced; omitted. RenamonFOX's all-level-47 description loses to GG + Draken70.
- Preview and final validator results are recorded in the continuation checks file after verification.

## Audit fixes (2026-12-07) [S73]
- Teamwork corrected: the PC Steam achievement page (fetched 2026-12-07) and MasterVG782 say a Combo Skill; Draken70: story combos open at the start of Ep 9. Teamwork step now uses Cryo Heartbreaker; the combo step lists all story pairs (Draken70 Combo table), `verify` removed. coverage.json desc and handbook 02 updated.
- 9-2: MasterVG782 route: a Throw-7 unit tosses a fighter to the two-symbol section; breaking both clears the panels (blue changes first).
- 9-5 enemies have no Fire Body (MasterVG782 roster); intro and prep reworded.
