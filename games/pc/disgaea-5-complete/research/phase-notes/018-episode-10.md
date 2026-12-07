# Phase research pass — 018-episode-10 (2026-12-07)

## Sources and coverage
- Read the complete Episode 10 sections in Draken70 72523 page=1 and RenamonFOX 72496 Chapter 10; cross-checked all five maps and bonuses. Gamer Guides Episode 10 adds tactical advice. Its author is MasterVG782, so those two are not independent sources.
- [S59] records the chapter pass. Felynn's I Wanna Fight! requires five fist weapons, available in Episode 10 (both GameFAQs walkthroughs). Thimble IR1/PR0/80 HL is confirmed by Draken70 page=12 and the expanded Wiki weapon table.
- Chest landmarks: Draken70 lists above Equipment/Item Shops, left of Quest Shop, opposite Curry Shop. Gamer Guides independently places the first two on the shop railing and between the Quest Shop stairs and wall; its third is in the Cheat Shop open area. Use Draken70's third landmark without asserting the two descriptions are identical.
- First-clear bonuses: Workshop Intern, Mega Star, legendary Mysterious Blade, legendary Spirit Pike, Safety. The collection phase remains responsible for any bonus not earned now.
- No new compulsory squad/bill, recruit or exclusive item beyond the Felynn unlock and Episode 10 achievement was found. S Flame exterior is decoration; do not make it a strength requirement.

## Mechanics and route decisions
- 50 ally kills before losing 11-5: Draken70's Ending 3 and RenamonFOX's endings section agree. Draken70 explicitly recommends farming 1-1. The route banks all 50 on successful clears now; it does not rely on the nine deaths in a lost ending battle persisting. Attack your own units with another party member, then clear and revive. This is an intended ending requirement, not an exploit.
- [S60]: the game's string table names Netherworld Records, Enemy Kill Count and Allies Defeated. GameFAQs player PainAmplifier supplies an actual Netherworld Records list containing enemy and ally counts. Use the ally figure, never total enemy kills. RenamonFOX independently identifies the Data Shop as the records service. No invented page number.
- Poison Vaccine: Draken70 Common Evilities and the expanded Wiki generic table both say one slot / 200 Mana. RenamonFOX says 100; prefer the two matching tables. Local mod files confirm 50 in Overlord V3 and 200 in CD5E. (2026-12-07 audit [S73]: no source names a Netherworld Effect of that name; the earlier 3-1 advice meant this Evility.)
- 10-3 and 10-4 Group Activity: both walkthroughs agree it boosts the most influential unit. No unsupported formula or guaranteed recipient is supplied. Draken70 confirms two Corpse reinforcements each turn on 10-3 and 10-5.
- 10-4 conflict: GG gives all 23 rabbits as Lv52; Draken70 splits 18 Lv50, four Lv52, one Lv54. Use the detailed split as default-strength reference, not 6-star levels. First visit ATK+50% red panels and initially unplaced green DEF+50%; EXP+50% belongs to the five-undead revisit. RenamonFOX confirms the rabbits cannot be captured.
- Boss plan: prioritize Majorita rather than repeatedly killing adds. Source tactics are adapted to a cautious advance with a humanoid thrower, damage preview, concentrated attacks and healer. No invented move distances or guaranteed one-turn kill at 6 stars. Boss roster is Draken70. Usalia's upgrade is covered in the help plan, not the prep.
- GG describes Precious People as ATK; the mod tables' underlying effect is PWR. Use attack power in prose. CD5E changes the coefficient from 20 to 5 and removes player Overloads; its variant never instructs Murmur of Rage. Enemy Overloads remain. Overlord's separate Berserk Usalia recruit bill stays in Episode 11 (flag1199).
- Approved hybrid target stays 6 stars, 5 if Martial Training was skipped. Exact encounter timings are estimates, not tested performance or a new levelling prescription. Innocent farming is optional and never assumed complete.

## Conflicts and remaining checks
- Poison Vaccine's RenamonFOX price is superseded by two tables and local mod data as above.
- MasterVG782 says first-visit bad endings cannot be recovered with Back to Square One, contradicting the old handbook. Removed that promise; direct the player to collect on the first visit. This phase prepares before that deadline.
- No required new relay or unresolved phase mechanic. Browser fallback successfully read the equipment/Evility tables when web extraction failed. A first web lookup to MasterVG's PC listing failed, but the Switch listing was already read in this research pass.

## Mod visibility check
- Owner requested all mod instructions be gated by their toggle. Audit written phases and handbook, correct the stray phase017 stock instruction, and verify vanilla versus enabled-mod rendering. Future planning bullets also need their mod notes gated where they are visible in phase introductions.

## Completed verification
- npm run build passed: validator, content compiler, app TypeScript, Vite and PWA generation. Existing future-coverage warnings reduced by the two newly mapped outcomes (Felynn and Episode10); no ID was removed. git diff --check passed.
- All ten Episode10 cards and the boss threat/full-plan sections were expanded. Vanilla, CD5E and Overlord branches were each inspected. Vanilla has no CD5E/Classic Disgaea/Overlord V3 mention; CD5E has its ordinary-skill plan and no Murmur of Rage instruction; Overlord has the 50-Mana price and its Usalia plan.
- Every branch checked at 538x468, 538x412 and 620x540. Document clientWidth equals scrollWidth (523,523,605 respectively, including the desktop scrollbar); no visible expanded step-body element extends outside the viewport. Screenshot inspected at 538x468. Temporary viewport override reset afterward.
- Separately checked the owner's visibility request: phase017 with all four cards open has no mod mentions in vanilla; enabling CD5E reveals both the 0-star fallback and treasure-carrier instructions. Phase029's two mod notes have display:none and zero rectangles in vanilla; CD5E reveals only its own note. All Markdown was scanned for mod mentions outside conditions; 46 future introductions were corrected without changing their shared route actions. Mod handbook topics already have matching frontmatter conditions. No app-code or interaction change was needed.
- Preview restored to vanilla; local preview server stopped. The owner subsequently requested committing and pushing this update; Git records the published revision. Next authoring phase is 019-episode-11.

