# Phase research pass — 019-episode-11 (2026-12-07)

## Sources and scope
- [S61]: read the complete Episode11 sections in Draken70 page1, RenamonFOX Chapter11 and Gamer Guides Episode11. Compared all five rosters, first-clear rewards, base chests, unlocks and the ending sequence. Draken70 and RenamonFOX are independent complete walkthroughs; Gamer Guides adds encounter mechanics. No new major class quest or squad is listed for this episode.
- Martial Training Second Trial bill opens now: both walkthroughs; Draken70's page16 bills table supplies 5,000 Mana and 14% starting approval. First Trial remains the suggested levelling loop; never use the excluded 1-star Lv99 method from GG.
- Base chests: GG and Draken70 agree on Hospital, lamp and the room/hole by Memories. Use Draken70's dresser behind Hospital, lamp in front of Item Shop and room below/left of Memory Shop landmarks.
- Default-strength rosters agree between Draken70 and GG. RenamonFOX calls 11-4 thirteen enemies but lists sixteen on revisit; both detailed tables give sixteen on first visit. Use sixteen. Stage11-5 has eighteen, including boss, with no portals (GG); Draken70 independently lists all eighteen.
- Bonuses: legendary Witch's Hat, legendary Skogsra, legendary Aura Belt, Tough Guy scroll, legendary Sophia's Mirror. Existing later cleanup handles rewards missed here. No compulsory capture/bonus grind was added.

## Route decisions and mechanics
- Use the approved hybrid progression: 7 stars after Episode10's 6, or 5 if the optional Martial Training levelling was skipped. The exact 7-star performance is untested, explicitly flagged on the prep step and in to-confirm.md. No false default-level recommendation; all roster levels are labelled 0-star reference.
- 11-1: separate the twelve Maids' weapon groups; Magichange retains monster Evilities. Focus enemies carrying Chimera Evil Eye, then protect the healer from ranged attackers. Existing Magichange handbook covers the system.
- 11-2: both sources describe the high ledge and bomb-throwing Wrestlers. Route lets Maids descend, then approaches the Wrestlers after they come down. No required Jump60, three Angel Shoes, new Thief skill or inferred box height. GG says the Wrestlers eventually descend; RenamonFOX says they stay up throwing bombs for a few turns. Do not promise an exact turn.
- 11-3: both guides agree on Silence/No Lifting blue panels, thrown bombs and exploding Magichanged Maids. Use the stairs and a ranged normal attack on the green symbol when reachable. No unverified origin-square throw bypass is mandatory. Draken70 independently confirms green Silence/null No Lifting; leave blue panels before a chain. No guaranteed full Bonus Gauge from this chain.
- 11-4: take a side route rather than throwing a weak unit into the center. Boss is Housekeeper with rabbit Magichange. Separate help ladder for this miniboss.
- 11-5: source strategy prioritizes the boss; own cautious spacing/healing recommendations add no claimed guaranteed turn count. The Ghasts' Undead Evility reverses healing magic; no claim that every zombie has it. New battle handbook paragraph explains targeting a healing spell at an enemy bearing that Evility.
- Ending3: Draken70 Ending3 + RenamonFOX 90.00 + independent GameSkinny Regrettable End agree on 50 ally kills and losing 11-5. Draken70 explicitly returns the player to before 11-5, with the pre-battle kill count. Banked50 from phase018 meets this. Do not win the first visit, use Give Up, reload to erase the loss or begin New Game+. Preserve the pre-battle save; after the ending, heal and win normally.

## Mod file checks
- [S62]: directly read the existing Overlord and CD5E WishDataBase.dat. Bill402 Train More at Martial Training costs5,000 in both; Overlord bill1049 Recruit Berserk Usalia also costs5,000 (not the10-Mana bills for certain other recruits).
- Overlord custom_wishes.txt row1049 specifies character90, level60, flag1199, with author comment beat Toto Bunny Castle. This is the official mod's evidence for the post-episode11 recruit timing, so remove the stub's timing verify. The recruit is a separate unit, not Usalia's Overload transformation. It does not replace normal Usalia in the main team by assumption.
- Read Skill.dat in both mods: Queen of Coffins10/5; Undead defence50/40 with reversed healing in both; Explosive Body50% and Seal of Betrayal retained. CD5E removes player Overloads and changes Maid support skills: no Afternoon Tea dependency or Overload plan. Shared advice does not promise vanilla coefficients in the mod. Mod-only recruit step has when=mod:overlord-v3; no inactive-mod mentions in shared prose.
- Draken70 class tables page21/page26 opened with one normal browser fallback after web extraction failed. No challenge bypass or unresolved blocked source.

## Checks to complete
- Run validator/build, check new permanent IDs and reverse coverage for ending-11-5, disaster-averted and ole-char-berserk-usalia.
- Expand all cards and help tiers; check vanilla/CD5E/Overlord at all three Thor sizes, including hidden recruit visibility. Record results below after testing.

## Completed verification
- npm run build passed: validator0 errors/112 future-coverage warnings, content compiler, app TypeScript and Vite/PWA. git diff --check passed. Eleven new IDs were generated and no prior ID was removed. Reverse coverage now maps Ending3, Disaster Averted and Overlord Berserk Usalia.
- Vanilla: ten cards expanded, all six threat/full-plan tiers opened. No CD5E/Classic Disgaea/Overlord V3/Berserk Usalia mentions in visible phase content.
- CD5E: ten expanded cards, its reversed-healing/ordinary-skill paragraph visible; the Overlord recruit is absent.
- Overlord: eleven expanded cards, the recruit's5,000-Mana/level60 instructions visible; no CD5E text.
- Each setup checked at538x468,538x412,620x540. clientWidth equals scrollWidth523/523/605, respectively; zero visible expanded step-body elements extend outside the viewport. Screenshot inspected at538x468. The viewport override was reset and local mod selection restored to vanilla afterward.
- Only new verify: the exact7-star difficulty calibration, already logged in to-confirm.md. No new blocked-source relay. Preview server stopped after checking; changes are local. Next phase:020-episode-12.

## Audit fixes (2026-12-07) [S73]
- 11-3: No Lifting only applies to the unit on the panel (MasterVG782): throw from the Base Panel. RenamonFOX: turn-1 Prinny throw onto the bomb stack clears ~3.
- Second Trial first visit: Thalia, Succubus, Pharbitis, Felynn ×2 each, Lv 150, Null Enemy Boost +50% (Draken70); warning added. OTB Royal Ring.
