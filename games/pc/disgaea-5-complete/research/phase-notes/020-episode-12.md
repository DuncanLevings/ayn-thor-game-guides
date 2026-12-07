# Phase research pass — 020-episode-12 (2026-12-07)

## Sources and scope
- [S63]: read complete Episode12 sections in Draken70 page1, RenamonFOX Chapter12 and Gamer Guides Episode12. Cross-checked all five maps, base chests, class unlock, bonuses and the forced12-4→12-5 transition. Draken70 and RenamonFOX are independent walkthroughs. GG and MasterVG782 are the same author, not a second independent source.
- No new compulsory squad or major story system is listed. Celestial Messenger opens in Episode12 (all three); Magic Knight rank2 and Healer rank3 are confirmed by RenamonFOX and GG's dedicated Celestial Host page. Angel Song is innate, not a spell or a level requirement. Class rank is distinct from character level. No mandatory new level target for the newly unlocked class.
- Base chests: Draken70 bookshelf right of Quest Shop, left of Skill Shop, tables below Curry Shop; GG agrees on the areas but calls the table area Chest Shop. Use Draken70's landmarks rather than the apparently mistyped shop name.
- First-clear rewards: legendary Opera Glasses, legendary Ace Muscle, legendary Scale Mail, Windy Body scroll, legendary Vice Indicator. Draken70's bonus list states applicable one-time items are legendary, agreeing with RenamonFOX. Rewards not obtained now remain in the later cleanup scope.

## Quest and equipment checks
- My Own Color is an actual ten-change quest (RenamonFOX + local Quest.dat ID187 goal10 [S64], also prior [S30 A03]). Alternative Colors bill100 Mana, Change Colors0, More Precise Colors1,000: Draken70 bills and both mod WishDataBase tables agree. The second bill is unlocked by the quest, not exclusively after the story; corrected bills.md's misleading parenthesis.
- Re-read the Steam PC thread [S64]: a reported missing completion entry after story clear, plus confirmation that the first color bill unlocks the quest. Another poster could not recall their exact sequence. Treat the deadline as a conservative precaution, not proof it affects every save. Finish and inspect the completed-quest list now; never mark done just because the cosmetic feature is available.
- Use one generic unit and confirm ten genuinely different preset selections (alternate two), avoiding any assumption that confirming the same color counts. Overlord's reported Killia colors5/6 crash is avoided entirely; the mod-only warning stays behind its toggle.
- Draken70 page15 and expanded Wiki Accessories Shoes table independently confirm Cross-Trainers IR7/PR2/3,000HL/Jump+4. RenamonFOX and GG agree on Jump24 plus yellow Jump+50% panels for12-1; RenamonFOX specifies starting the turn on them. Equip the lead attacker and caster until actual Jump≥24. No expensive Angel's Shoes or uncertain throw origin is mandatory.
- Fairy Dust is a shop ailment cure in Draken70's consumables table; use its actual Item description in the route, with five as a recommended supply count. No required charm-immunity Evility or invented learning cost.

## Encounters and conflicts
- Keep the approved stub's7-star target (Episode11 already uses7); retain lower fallback for skipped training. This is not a new tested calibration. Existing019 prep flag covers that team-performance check; no fabricated7-star roster levels.
- Bombing Run is present on12-1/12-2, absent12-3/12-4 (RenamonFOX, Draken70, GG). GG explains the global battle menu Summon command and one-bar replacement. Game-string evidence in013 notes confirms the cost. Corrected013's earlier inferred unit-menu instruction;17 handbook now says battle menu. No effect-selection purchase is required to replace a harmful effect with none.
- 12-1 No Entry/Jump+50% symbol colors use Draken70's exact table; RenamonFOX's prose incorrectly calls No Entry green, then its own puzzle says null. Route uses yellow panels for the ledge and does not require the bonus chain.
- 12-2 boxes provide a normal walking route; no compulsory throw across the river. Twin Heads makes stationary dragons especially dangerous.12-3 protects against charm/ailments and Armor Knight cover, using actual damage previews rather than guessed resistance or seven-star damage figures.
- 12-4 roster15 and no Bombing Run agree. GG identifies the boss as a Horseman with Immortal Body, independently confirmed in local Skill.dat. Two Zmeus Magichange onto Rune Knights; the shared plan uses spells and concentrates attacks without a vanilla-only Overload dependency.
- 12-5 conflict: GG lists Amphisbaena1/Zmeu2/Spandule2/Orc8, while Draken70 and RenamonFOX agree on four total Twin Dragons, two Imps, seven Orcs. Use Draken70's first-visit roster: giant Amphisbaena1, Zmeu3, Spandule2, Orc7, allLv65 default strength. Corrected stages.md. It begins immediately after12-4, with the scripted Killidia character; RenamonFOX and GG confirm repeated moves/attacks without End Turn. This is an explicit story mechanic, not the excluded class of exploits.
- Boss help for12-4, separate scripted-stage step for12-5. No base save between them is promised. A loss fallback loads the pre12-4 in-game save and may repeat both stages.

## Mod checks
- [S64] local official Overlord/CD5E Skill.dat: Angel Song25/10; char.dat retains innate1170 on Celestial Host1170 in both. Twin Heads retains the stationary second attack; Immortal Body50% physical reduction in both. No reliance on CD5E player Overloads or curry. Base-game tactics carry across unless an explicit mod change is documented.
- Color bill costs match both mods. Quest187 exists in the already decoded Overlord Quest.dat. The CD5E changelog has no specific12-5 scenario change; the step tells the player to inspect the available actions after execution and includes a turn-based fallback if repeat actions are unavailable, rather than promising a mod-specific script result.
- Web extraction failed for Draken70 page17/page15 and Wiki accessories; each was opened once in the normal browser successfully. Page17 contains no additional color-quest requirement; no block was bypassed or left unresolved.

## Verification to complete
- Build/validator and permanent-ID preservation; reverse coverage for quest-my-own-color, class-celestial-host and among-the-flowers.
- All cards/help tiers at538x468,538x412,620x540, with all supported mod selections; confirm inactive mod text is hidden. Record results after checking.

## Completed verification
- npm run build passed: validator 0 errors/109 future-coverage warnings, content compiler, app TypeScript, Vite and PWA generation. Three new coverage outcomes now map to the phase. The compiler generated ten new permanent IDs; no previous ID was removed.
- All ten cards and both boss-help tiers expanded. Vanilla, CD5E and Overlord each checked at 538x468, 538x412 and 620x540. clientWidth equals scrollWidth (523/523/605 respectively, with a desktop scrollbar); zero visible step-body elements extend horizontally beyond the viewport. Screenshot inspected at538x468.
- Vanilla has no CD5E/Classic Disgaea/Overlord V3 mentions in visible phase prose. CD5E shows Angel Song10% and its ordinary-skill scenario note, with no Overlord warning. Overlord shows Angel Song25% and the Killia-color warning, with no CD5E note. Ten cards in every setup.
- Restored local preview to vanilla and reset viewport override. No new gameplay claim marked verified by these browser checks: they validate the guide UI, not the actual game. No new unresolved mandatory mechanic or blocked-source relay. Existing difficulty calibration checks still apply.
- Episode019 remains intact and uncommitted alongside020. Preview server stopped after verification. Next phase:021-episode-13.

## Audit fixes (2026-12-07) [S73]
- Cross-Trainers also add 1 Move (Draken70 shoe table).
