# Phase research pass — 021-episode-13 (2026-12-07)

## Research scope
- [S65]: complete Episode13 sections read in independent Draken70 page1 and RenamonFOX Chapter13; full Gamer Guides Episode13 content read for encounter tactics. Compared quests, chests, map effects, five rosters and rewards. GG and MasterVG782 are one author, not independent guides.
- RenamonFOX quest3.06 confirms Treasure & Dragons: one Rare/Legendary orb, not a particular item rank. Quest3.07 confirms Prideful King, elevenLv65 escorts and Bombing Run. Existing research cross-check supplies The Dragon Overlord prerequisite and map disappearance. Route uses area/map names to avoid the conflicting12-6/13-6 number.
- Draken70 page17 extraction failed; one normal browser fallback succeeded. Hospital Rewards explicitly says all prizes are Legendary, Common Orb50SP/Psycho Orb400SP/Dark Orb2,000SP. This gives a deterministic early orb if unclaimed. No rerolling shop inventory or prize rarity. Already consumed prizes do not magically reappear; leave the class quest pending if needed.13-3's legendary Lunar Orb is an additional bonus-dependent option.
- Chest landmarks use Draken70; GG independently agrees on areas. Bonuses: legendary Electric Pulse/Flower Wreath/Lunar Orb, Mega Heal scroll, legendary Pravda Pendant. Existing cleanup covers missed gauge9 rewards.

## Encounters and decisions
- Retain current7-star story setting with existing lower fallback; no invented7-star roster or recommended level. All encounter levels explicitly0-star references.
- Gale Force Winds only13-1/13-4;13-2 has panel effects instead,13-3 none. Windy Body is not erased by Summon. Existing one-bar global Y-menu summon instructions are reused.
-13-2 GG sentence says stand on Silence to use skills, contradicting its own effect table. Use RenamonFOX and Draken70: greenWind−50/redSilence. Null→green then destroyred is optional gauge chain; attackingred first spreadsSilence. Move allies off panels before chain. Do not make a guessed exact throw origin mandatory.
-13-3 prioritize Slumber-casting Dinasy before sleep-enhanced cats; portal spawnsone/turnmaxsix.13-4 prioritize poison threats, use ranged elemental attacks on jellies and cure/heal rather than rely on mod-dependent immunity builds.
-13-5 Draken70 confirms Avidya before/TyrantRevelio after. GG explicitly describes Killia deployed, cannot enterbase, three actions perturn continuing in this scenario. Corrected earlier stages.md wording which read like onlythree turns total. Three Avidya uses are recommended damage, not a scripted win condition; no guaranteed one-turn kill at7stars. BigfootMagichange/RageCharge, HeavyArmor noLift checked in GG. No manualOverload requirement insharedplan.

## Mod and recruit explanation checks
- [S66] already downloaded official Overlord/CD5E magic.dat: AvidyaHolyWaterID10013 family0 ordinaryunique/SP72 retainedboth; TyrantRevelioID3000 family4 existsboth but CD5E changelog removes playableOverloads. Presence inmagic table does not prove scenario action scripting or a usable CD5E Overload. Route inspects action availability and provides ordinary turn fallback; no mod scenario behavior asserted as tested.
- User requested useful role explanations for mod-added jobs/recruits. Existing25 handbook was an empty stub; populated its recruit section from previously decoded [S30] profiles and new Berserkcheck. Overlord char90 BerserkUsalia has one innateunique161; Skill161 MagicEnhancement value25/allstats. This is separate from normalUsalia and not claimed to inherit her support kit. Added short strengths/team-fit explanation and handbooklink to019 recruitstep.
- Clarified generic-unlock prose in01/05: QuestShop describes base-gamegenericunlock system; Overlord imports are Assemblyrecruits. Handbook25 and addedvariant remain gatedbyOverlordtoggle. The remaining handbook25 headers are still unwritten; no claim of a finished mod handbook or detailed future unit builds.

## Verification
- Final npm run build passed: validator0errors/106future-coverage warnings, content compiler, appTypeScript, Vite/PWA. Ten new permanent stepIDs; no priorID removed. Three new outcomes map to021 (class/recruit/episodeachievement). gitdiff--check clean.
- All ten021cards and fourbosshelp tiers expanded. Vanilla/CD5E/Overlord each checked at538x468,538x412,620x540: clientWidth=scrollWidth523/523/605 and zero visible stepbodyelements outside the viewport. Vanilla has no visible CD5E/ClassicDisgaea/OverlordV3 text; each mod shows only its relevant advice.
- Separately requested recruit-explanation check:019Berserkstep displays role+25%allstats, is absentwithOverlordoff; handbook25profile renderedat538x468 without overflow, screenshotinspected. Added ReadfirstOverlordEdition chip and confirmed it opens the profile's handbookdialog. Fulltopicdirectrouting also verified. Restored both mods unchecked and reset viewport. UI checks are not gameplay tests.
- Existing broader25handbook systems/QoL/knownissues sections remain unwritten. Role profiles and detailedBerserkentry are complete for this request; future recruitment steps still need their phase research.
- Next phase022Episode14. Episode021and recruit-explanation edits are local; Episodes019/020 were pushed in75129e9 before this continuation.

## Audit fixes (2026-12-07) [S73]
- Prideful King: Orc Masters' Goddess of Orc charms → kill first; Brave's Overload = immune 3 turns, can't move; Power of Bowls +5% per empty slot (MasterVG782).
- 13-1: Fungi take 30% less from female units (MasterVG782). 13-5: Bloodis +100% stats at full Revenge (MasterVG782).
