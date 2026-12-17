# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (Reforged v1.0.4 on the US ROM, Lunatic, no mods, both routes + Creature Campaign, Iron Mode off)
- **Steam Deck retarget (2026-12-13):** target is now the Steam Deck; Odin research kept in odin-compat.md (vanilla packs) or the device-compat.md history. 00-setup rewritten for RetroArch on Steam + mGBA DLC: Menu Toggle on L3, Reset Content on R3, new step 00-setup-keyboard-lockdown (keyboard keys cleared in retroarch.cfg), clean exit via Close Content + Quit RetroArch (never Exit Game), app-switching rewritten (verify; to-confirm.md). Shared findings SD-01 to SD-14 in ../../fire-emblem-sacred-stones/research/device-compat.md. game.json device filled, unverified.
- Current stage: **Stage 2 complete; research gate passed** (2026-12-09). Iron Mode off (owner). Working on 1.0.4. No owner tasks open. Owner accepted all four gate gaps (gate.md). **Stage 3 skeleton approved by the owner** (2026-12-10). **Stage 4 in progress** (see Stage 4 progress below).
- Last updated: 2026-12-17
- **Data retrofit (2026-12-17, R-D01):** 5 generated databases (units 50, classes 119, items 243, skills 62, chapters 64; 316 KB), links from steps and handbook, audit with 4 text fixes and nothing for the owner. See data.md and audit.md. chread.js now follows event value arithmetic (Last Hope main army).
- Completed: Stage 0 scaffold; versions survey (../../fire-emblem-sacred-stones/research/versions.md); Stage 1 intake approved 2026-12-09 (../intake.md); patch applied and checksummed (source-manifest R-S02); **batch 1**: FEU thread captured in full and swept (R-S01), table locator pass on the patched ROM, first delta map (./delta.md, RF-01 to RF-04, bugs RF-B1 to RF-B6).

## Stage 4 progress

Phases are written in game.json order; each has a research pass in `phase-notes/<phase-id>.md`. `writtenThrough` in game.json is the last finished phase.

- 2026-12-10: **00-setup** written (soft-patched `FE8 Reforged.gba`, lockdown, R3 reset, clean exit, app switching, Reforged save rules). Handbook 01-basics, 03-playthrough-plan and 04-permadeath-and-resets written. `ids.lock.json` created.
- Handbook topics still stubs: 02 and 05–18. Write each before or with the phase that first links it (06-skills with e02, 13-monsters with e04, 14 with e08).
- 2026-12-10: **e01-prologue-ch1** written; RF-B12 withdrawn by RF-76, `verify` removed from the save-check step. Its device persistence/latency checks remain.
- 2026-12-10: **e02-ch2** written, handbook 06-skills written; skill-drop hand-over resolved by RF-75, `verify` removed from Bone and Zonta.
- 2026-12-10: **e03-ch3** written; no verify.
- 2026-12-10: **e04-ch4** written, handbook 13-monsters written; no verify.
- 2026-12-10: **e05-ch5** written (Sacred Scroll needs all four villages: ending-scene read); no verify.
- 2026-12-10: - 2026-12-10: e06-ch5x written (plan, chests, skill-zonta, clear). chapters.md Ch 5x boss corrected to Zonta; Ch 5 Sacred Scroll condition recorded.
- 2026-12-10: - 2026-12-10: **e07-ch5xx** written (plan, Body Ring before Valter, defeat Valter); no verify. e06-ch5x plan and clear rewritten around the cracked-wall shortcut (wall HP 20).
- 2026-12-10: - 2026-12-10: **e08-serafew** written (recruits, Steel Blade, Balmthorn, shop); handbook 14 written; no verify.
- 2026-12-10: - 2026-12-10: **e09-ch6** written (prep, civilians, loot incl. Red Gem steal, Novala skill to Gilliam, clear); no verify.
- 2026-12-10: - 2026-12-10: **e10-ch7** written (prep, drops incl. Energy Ring steal, Murray + seize); RF-77 (no throne/gate healing) fixed in e03/e06; no verify.
- 2026-12-10: e01–e10 converted to play order inside area bands (no new facts). New stretch steps: e04-ch4-river, e05-ch5-town, e06-ch5x-wall, e06-ch5x-hall, e09-ch6-start, e09-ch6-centre, e10-ch7-centre. The Elixir moved from e09-ch6-loot to e09-ch6-start; the Talisman and Pure Water moved from e10-ch7-drops to e10-ch7-centre. 00-setup has no area (not a place in the game).
- 2026-12-10: **e11-ch8** written in play order (prep, east hall, Ephraim rejoin + turn 5 cavalry, NE 3,000 G, west side + NW room (Angelic Robe, Hammer, Zanbato), central-hall wave (Speedwing), Tirado Cleave → Ephraim, seize, save + copy 1→2, choose Eirika); no verify.
- 2026-12-10: **e12-ch9** written in play order (Tana/prep, north road + Sniper Dragonshield, both villages → Angelic Robe, Amelia turns 5–11, south road + Talisman steal, Binks rout); no verify.
- 2026-12-10: **e13-port-kiris** written (hire Lucan 5,000 G, inn Elixir + shops, optional fishing to 5,000 G, leave + save); out-of-bounds armory excluded; no verify.
- 2026-12-10: **e14-ch10** written in play order (refuge recruits, centre + Red Gem steal, Marisa + Lunatic wave, door + gate approach, optional arena, Pablo Soul Shackle → Seth, seize); goal text read from chapter data; no verify.
- 2026-12-10: **e15-ch11** written in play order (west room + Restore, SW corner + Talisman steal + L'Arachel/Dozla, centre Master Seal + NE Secret Book, SE Deathgoyle Master Seal, rout); fog confirmed from chapter data; no verify.
- 2026-12-10: **e16-ch12** written in play order (Saleh, start ambush on entering the middle band, villages Ewan + Rune, Terror Dragonspear + vendor Master Seal, Maelduin); Fado settled as a scene actor; no verify.
- 2026-12-10: **e17-ch13** written (survive 12: Cormag turn 3, Dozla kills Aias for Frontline by turn 8, turn 6 west wave, Groth via flag 0x10 event, hold to turn 12); no verify.
- 2026-12-10: **e18-ch14** written in play order (Rennac, six chests, secret shop with the Member Card, Carlyle + seize); deploy tiles read from the event group's prep list; no verify.
- 2026-12-10: **e19-ch15** written in play order (north patches + Energy Ring steal, Ephraim/Duessel/Knoll + village, centre patches + two steals, turn 8 west wave, SE patches + Master Seal steal + Caellach Ambition, sacred weapons); Limpet corrected to a received staff; no verify.
- 2026-12-10: **e20-jehanna** written (Vike free, Warp from the Savant, Killer weapons, leave + save); no verify.
- 2026-12-10: **e21-ch16** written in play order (south + Dragonshield, Glen for Kinship, Wyrmslayer + Brave Bow, -bane shop, Valter with Fili Shield); bane weapon types read from items.json; no verify.
- 2026-12-10: **e22-ch17** written in play order (Myrrh; lower castle + Master Seal steal + Recover without tripping the wave; wave set off in the SW hall + Null Brace; chest column before turn 11; NW rooms; Orson Duskblade + seize); no verify.
- 2026-12-10: **e23-ch18** written (Speedwing vendor, west bank, Syrene via Innes, Brave Axe Commander, Fimbulvetr Commander + stop the Warrior pairs, Lyon Sariel); Juna Fruit found unconditional, greens step dropped; no verify.
- 2026-12-10: **e24-ch19** written (centre eggs, east + SE, north + Talisman steal, big Gorgon (char 0x56) for Dark Binding, rout); no verify.
- 2026-12-10: **e25-ch20** written (Memento deploy, hold the throne + two steals, west chests + two steals, east chests + secret shop + Wyrmslayer, survive or Riev); fog confirmed; no verify.
- 2026-12-10: **e26-rausten** written (Halo Band shrine with 10,000 G in hand / script takes 1,000, village + houses, optional Old Sword reforge, Master Seals); no verify.
- 2026-12-10: **e27-valni** written (save + copy to slot 3, Suspend/exit test, optional climb with floor notes and a promoted-level-10 stop); no verify.
- 2026-12-10: **e28-ch21** written (east woods, Caellach + Fado/Dainsleif, Selena + Valter, SW corner, Riev Soulbound + Morva Soulstone, seize); band reinforcements settled from decomp (start on entry, alternate turns); 1 verify (Summoner trigger rect swapped).
- 2026-12-10: **e29-ch22** written (two corner chests, hall waves one at a time, corner Dracozombies for Energy Ring + Dragonshield, Lyon from the side stairs avoiding the ten-turn centre-stairs trigger); no verify.
- 2026-12-10: **e30-final** written (copy to slot 3, twin weapons effective vs monsters, Demon King with Nightmare/Latona plan, turn-5 Dracozombies); no verify.
- 2026-12-10: **e31-wrap-up** written (ending + freeze fallback from slot 3, Sound Room check); Eirika's route complete; no verify.
- 2026-12-10: **p01-ch9** written (slot 2 start + Ephraim choice, western hall, Amelia via Ephraim, Tana + three chests + corridor waves, Gheb + seize); Ephraim run saves to slot 2; no verify.
- 2026-12-10: **p02-ch10** written (north + Torch + Goddess Icon + Secret Book Fleet, Duessel and Cormag talks, Mercenaries for the Angelic Robe + village/shops, turn-6 cavalry, Beran last for Hawkeye); no verify.
- 2026-12-10: **p03-bethroen** written (Alice 5,000 G, village Dragonshield + free Horseslayer, shops, optional fishing for Res/Str-Mag fish, save slot 2); no verify.
- 2026-12-10: **p04-ch11** written (fog; fliers, phantom ship crew, Neimi on the grate square for Scylla + Talisman steal, L'Arachel/Dozla talks, turn-5 Deathgoyle Master Seal, rout); talk lists re-read with 16-byte entries (p01 Franz restored); no verify.
- 2026-12-10: **p05-ch12** written (Saleh joins, Gargoyles + SE ship Dragon Axe, Ewan village + two steals, arena/vendor, Ewan→Marisa, Light Sage Null Brace + Caellach); Caellach not a carrier here (chapters.md fixed); no verify.
- 2026-12-10: **p06-ch13** written (centre + Energy Ring, Gerik/Tethys join, west + SW village Rune + two Speedwing steals + Blue Gem, Selena Stormcall + east Talisman village, rout); no verify.
- 2026-12-10: **p07-ch14** written (two corner groups, south hall, Rennac talk, wings + three steals + secret shop, chest room (door trigger) + corner chests, Vigarde Master Seal + two steals + seize); door-trigger waves read; no verify.
- 2026-12-10: **p08-ch15** written (SW start; west side village + three patches + Speedwing + Energy Ring + turn-8 group; centre group + three patches; north-east Commander Brave Sword + White Gem + Limpet + Talisman; south + ruins Master Seal + Berserk; Caellach Ambition at the centre fort); no verify.
- 2026-12-10: **p09-jehanna** written (same as e20 on Ephraim's file: Vike free, Warp, Killer weapons, save slot 2); no verify.
- 2026-12-10: **p10-ch16** written (same map as e21 without Glen: south hold + Dragonshield Hero, south-west village Wyrmslayer + Brave Bow Commander + Red Gem steal, middle shops, Valter); no verify.
- 2026-12-10: **p11-ch17** written (SW start; south strip + Master Seal steal; SW hall trap 1 + Plate Shield + Thief + west column Recover/Blue Gem; middle + trap 2 cavalry Red Gem + east Angelic Robe + chest column; NW; Orson + Bolting Sage + Red Gem); Myrrh joins here (p07 mention fixed); no verify.
- 2026-12-10: **p12-ch18** written (e23 adapted: Commander Warrior Brave Axe, Goddess Icon steal from the Wyvern Lord, no Energy Ring, Berserker pairs); no verify.
- 2026-12-10: **p13-ch19** written (e24 adapted; Talisman steal from the Axebane Gargoyle; Dark Binding from the big Gorgon); no verify.
- 2026-12-10: **p14-ch20** written (e25 adapted: no Memento on this route, Arcane Edge + Longbow chests); no verify.
- 2026-12-10: **p15-valni** written (e27 adapted: slot 2 live, copy 2 → 3); no verify.
- 2026-12-10: **p16-ch21** written (e28 adapted: Glen + Mortal Axe instead of Fado, Riev gives no Soulbound on this route, Summoner verify shared); 1 verify (shared).
- 2026-12-10: **p17-ch22** written (e29 adapted: hall waves swapped, Restore chest); no verify.
- 2026-12-10: **p18-final** written (e30 adapted: copy slot 2 → 3); no verify.
- 2026-12-10: **p19-wrap-up** written (save the clear in slot 2, freeze fallback from slot 3). **Ephraim's route is complete.**
- 2026-12-10: **cc01–cc03** written (start on slot 2 Extras → Map, Master Seals, team + copy; Valni climb 1: Caellach, Orson, Riev count, legendary heroes, Dioltach, Ismaire) and handbook 15 and 17; no verify.
- 2026-12-10: **cc04–cc13** written (Lagdou climb 1 with Hayden, Glen, Valter, Skulvacht + Fado; Valni and Lagdou climbs 2 and 3 with Selena and Lyon); no verify.
- 2026-12-10: **cc14-catch-up** and handbook 18 written (Sound Room by title; new tracks traced through chapter music, event 0x1220 and the boss-music table; Precious Things and Fodlan Winds verify).
- 2026-12-10: **cc15–cc37** written (11 optional Lagdou rounds with booster shopping at Rausten Court; final check). **All phases written.**
- Next: the phase after cc37-strongest-check in game.json order.

## Findings for the owner (batch 1)

- **Iron Mode** (R-S01 #289, #316, implementer and author): it keeps vanilla rules except that you **can't reset to undo a death**. While an Iron Mode file has a suspend, no new save file can be started, and the only ways to clear the suspend are finishing the map or erasing the file. The owner who tried it couldn't make a second save at the route split. So Iron Mode conflicts with zero-loss and with the base pack's route-split save copy (two routes from one file). Recommendation: **off**; owner chose off (2026-12-09). Exact behaviour of Restart Chapter under Iron Mode is still unread in the ROM; not needed if off.
- **Final release pending**: the author aims to finish the final updates by the end of 2026, mostly post-game (#479, #508). Main story expected to stay largely the same. A post-game written on 1.0.4 may need changes.
- **Author's guide document** is only in the Reforged Discord (owner task T2).
- **Lunatic changes the route**: Tower of Valni opens only late in the game (#432); marked enemies give a rare skill to their killer (ROM help text), a new missable class of collectible.
- **No weapon durability** (staves excepted). Big simplification of base economy claims.

## Reuse plan for the base pack

Rule (research-and-sourcing.md → Version groups): the base pack owns shared research; this pack records every area as unchanged / changed / new / removed in `delta.md`, each with Reforged's own evidence. "Not in the changelog" is not evidence. Adapted text is allowed only where delta.md marks content unchanged.

**Carries over as-is (cite base claim IDs, no re-research):**
- Device and emulator setup: RetroArch + mGBA, lockdown, Reset Content on R3, Close Content exit, UPS soft-patching naming (base DC-01 to DC-14). Re-check only that the patched ROM (33.4 MB, RF-04) boots and saves, and that Reforged keeps the vanilla soft-reset combo and Suspend/Copy/Restart behaviour (ExModularSave, RF-01).
- Engine mechanics *pending a code check*: the skill system hooks battle calc (RF-01), so each formula claim is "unchanged" only after checking the patched ROM's routines against the decomp.
- Method: the fireemblem8u decomp (base S014) and read-only scratch decoders. Table addresses are in RF-02 (character table unmoved; class, item, chapter data and text tables repointed). Entry layouts match vanilla so far.
- Coverage scaffolding: the base pack's E / P / CC playthrough split and Q1–Q6 decisions as the template, re-confirmed at the gate (Q1's save copy needs Iron Mode off).

**Re-read from the patched ROM (never assumed):** class and unit data, items, every chapter (maps, Lunatic enemies, reinforcements, events, chests, villages, shops), recruit conditions, skills and Lunatic skill carriers, promotions, supports, districts and fishing, Valni (Lunatic timing), Lagdou, Creature Campaign.

**Files:** clean ROM and patch in Downloads; patched copy `Downloads/reforged-work/FE8-Reforged-1.0.4.gba`. Never copied into the repo.

- Handbook: `02-reforged-changes` stub added 2026-12-09 (owner rule: version differences topic, content-schema.md → Handbook). Write it from delta.md once Stage 2 settles the areas.

## Stage 3 results (2026-12-10)

game.json now lists 88 phases (00-setup; E e01–e31; P p01–p19; CC cc01–cc37) and 18 handbook topics, each with a stub. research/skeleton-coverage.md maps every coverage item to planned steps (none unmapped) and totals the budgets: about 107h35m, 73h25m without optional phases. RF-72: Riev carrier location corrected; district opening times from R-S03.

## Next bounded tasks

- 2026-12-10 **RF-75 resolves RF-45**: active death-flag grant scripts call the surviving-combatant selector, then the event learner and pending-skill writer. Enemy-phase kills count; four learned slots are separate from personal/class skills, and full learned storage opens replacement. Both step `verify` flags removed; 42 asserted isolated execution cases pass. Aias gives +10 Avoid Frontline; runtime carrier IDs corrected. **RF-B9 confirmed:** Riev's Ephraim-route branch skips new Soulbound grants, now excluded from coverage. Full trace: `phase-notes/marked-skill-transfer.md`.
- 2026-12-10 **RF-76 resolves Resume and withdraws RF-B12**: the actual writer `0xA5010` → `0xE966C0` clears both Suspend copies unconditionally; RF-27/RF-73 had reversed it with the reader. No stale Resume during Chapter 1's opening; fresh Chapter 1 Resume after its first phase checkpoint. Fourteen asserted save/reset/menu/reader cases pass. Save-check `verify` and the alleged handbook quirk removed. Full evidence: `phase-notes/chapter-end-resume.md`.

1. Owner approved the skeleton 2026-12-10.
2. Stage 4, phases in order from 00-setup, each with its own research pass (guide-authoring.md Stage 4).

## Batch 18 results (2026-12-09)

R-S03 cross-check done for every story chapter (RF-70: five item conflicts, ROM wins). coverage.json filled: 158 items (40 recruits, 10 post-game recruits, 9 + 9 Lunatic skill drops, 5 secrets, 2 district items, 2 post-game bosses, 80 Sound Room tracks (RF-71: 11 new), support log excluded pending owner confirmation). rates.md written (RR-01 to RR-14, budgets). gate.md updated.

## Batch 17 results (2026-12-09)

chapters.md now covers the Creature Campaign and post-game (RF-67 to RF-69, RF-B14, RF-B5): same ten recruits with item changes; skirmish groups identical to vanilla except for table rolls; Rausten Court's secret shop sells every booster including Swiftsoles, and its vendor unlimited Master Seals. Private: source-notes/rom/skirmish-groups.txt, frelia-melkaen.txt, worldmap-shops.txt. Not settled: Valni/Lagdou opening on Lunatic (RF-C2, RF-19).

## Batch 16 results (2026-12-09)

chapters.md now covers Lagdou Ruins 1–10 (RF-65, RF-66, RF-B1). Placement matches vanilla except floors 2, 9 and 10; the new floor-10 boss Skulvacht drops a Gold Gem, and inspecting his weapon crashes 1.0.4. Dungeon chests are randomized per the author. Private: source-notes/rom/lagdou-floors.txt. Not done: Lagdou Lunatic unlock timing; where table row 27 (Dullahan) is used.

## Batch 15 results (2026-12-09)

chapters.md now covers Tower of Valni 1–8 (RF-63, RF-64): generated-monster table decoded, floor-by-floor monster rows, levels, fixed units and loot. Floors 1–7 match vanilla placement; floor 8 has the new Dioltach boss and two random legendary heroes. Private: source-notes/rom/valni-floors.txt. Not done: Valni 8 chest script and hero pick; Phantom Ship change layer; district opening visits.

## Batch 14 results (2026-12-09)

chapters.md now covers every story chapter on both routes, through the Final (RF-62). Darkling Woods' Glen/Fado swap confirmed in the event script (Eirika only). Lunatic Sacred Stone has its own army with two ring/shield Dracozombie drops. Not done: Phantom Ship change layer, district opening visits, Tower of Valni, Lagdou Ruins, Creature Campaign and post-game content.

## Batch 13 results (2026-12-09)

chapters.md now covers Ch 18 to Ch 20 on both routes (RF-60, RF-61) and records objectives for Ch 14 to Ch 20 from the chapter data; Beyond Escape's objective is defeat Valter. Last Hope's main army needed a hand decode (private: source-notes/rom/last-hope-units.txt). Not done: Phantom Ship change layer, district opening visits.

## Batch 12 results (2026-12-09)

chapters.md now covers Ch 14 to Ch 17 on both routes (RF-57 to RF-59, RF-C5). Main finds: Beyond Escape is a new Ch 16, so Ruled by Madness is Ch 17 and later numbers shift by one; Valter moves from Scorched Sand (now Caellach) to Beyond Escape; secret shops sell dance items and Master Seals; new hidden treasure in Scorched Sand. Not done: Beyond Escape objective, Phantom Ship change layer, district opening visits.

## Batch 11 results (2026-12-09)

chapters.md now covers Ch 11 to Ch 13 on both routes (RF-55, RF-56): Creeping Darkness (0x3D), Phantom Ship (0x3E), Village of Silence, Hamill Canyon, Landing at Taizel, Fluorspar's Oath. Main finds: more Master Seals (Creeping Darkness chest and Deathgoyle, Phantom Ship Deathgoyle, two vendors), new accessory drops (Plate Shield from Aias, Null Brace at Taizel), Ewan via village on both routes. Not done: Phantom Ship's event map layer, district opening visits.

## Batch 10 results (2026-12-09)

Details in chapters.md and delta.md RF-50–RF-54. Private additional evidence: source-notes/rom/batch10-events.txt.

1. **Chapter notes extended:** Ch 6–8, the route split and Ch 9–10 on both routes; maps, enemy levels, drops vs held loot, chests/villages, shops, recruits and reinforcement landmarks. R-S03's older loot/shop sheet cross-checked; current ROM wins on conflicts.
2. **Trigger/counter details:** Ch 8's Speedwing Shaman is area-triggered; Carcino's fliers/mounted groups follow Gerik recruiting Marisa; Rigwald has finite waves (RF-51), not unlimited reinforcements.
3. **Rewards:** Ch 6 Master Seal needs all three civilians; Distant Blade Angelic Robe needs both villages visited; Turning Traitor Angelic Robe needs all three green Mercenaries alive (RF-52). Split branch gives 10,000 G; the shared event group's 5,000 G gift belongs to early Frelia (RF-53).
4. **Beran correction:** his marker is embedded in the called turn-1 enemy-phase scene (RF-54). RF-C4's no-drop conclusion is superseded; include the Hawkeye opportunity. Each route has **9 marked carriers**, with kill-side transfer still unread (RF-45).
5. **Not done:** district opening world-map visits; house-visit EXP helper not traced (R-S03 records 10 EXP at the noted houses). No new device tests or route design.

## Batch 9 results (2026-12-09)

Details in delta.md RF-46 to RF-49 and the new chapters.md.

1. **Chapter reads started** (chapters.md): Prologue to Ch 5xx, with map landmarks, enemies, drops, loot, shops, recruits, reinforcement triggers and changes from vanilla.
2. **Lunatic bonus levels (RF-46):** +2 early, rising to +8 in the finale, +10 in Lagdou 10; generic enemies and bosses only.
3. **Maps decoded (RF-47):** all 85 maps rendered privately as terrain grids for landmark descriptions.
4. **Darkling Woods (RF-48):** saving Glen swaps an enemy Glen (Mortal Axe drop) for Fado (Dainsleif drop).
5. Not done: district opening visits (world-map events; RF-34 table reading stands, confirm in play).

## Batch 8 results (2026-12-09)

Details in delta.md RF-41 to RF-45.

1. **Missable recruits (RF-41).** Lucan must be hired in Port Kiris before Queen of White Dunes, Alice in Bethroen before Father and Son; otherwise each loads as an enemy with no talk option and is lost.
2. **Glen (RF-42).** Saving Glen in Unbent Will changes a Hamill Canyon scene, brings Glen as a green unit on turn 5 of Eirika's Beyond Escape, adds Fado as an enemy in Darkling Woods, and enables the Cormag reunion. Flags 0x86 and 0x88 are vanilla.
3. **Turn arrivals (RF-43).** Sacred Stone (turn 5), Landing at Taizel (turn 2) and Last Hope (turn 14) are single fixed-turn arrivals.
4. **Serafew item (RF-44).** One Balmthorn for 1,000 G; the Steel Blade reading was wrong.
5. **Skill-drop kill side (RF-45).** Not found after four more search patterns; drops are routed as optional with a fallback.
6. Not done: which world-map visit opens each district (table reading RF-34 stands; confirm in play).

## Batch 7 results (2026-12-09)

Details in delta.md RF-34 to RF-40; private dump source-notes/rom/gated-reinforcements.txt.

1. **Districts (RF-34, RF-35).** An access table gives each district a chapter number and a route: Serafew (Mina, Zenald) and Port Kiris (Lucan) and Rausten are Eirika's, Bethroen (Alice) Ephraim's, Jehanna (Vike) both. Halo Band shrine is once only; its prompt says 10,000 G but the script takes 1,000 G (check in play). Fishing odds decoded (6/14 Waterbass, rare stat fish 2/14 each). Open: the exact world-map visit that opens each district, the Serafew mystery-item branch.
2. **Gated reinforcements (RF-36).** Every flag-gated group is paired with its release: area triggers (some re-arming each turn), the Gerik–Marisa talk in Revolt at Carcino (Lunatic), fixed turns, objective flags, and permanent flags from earlier chapters (0x7A, 0x86, 0x88, 0xA6) whose setters are still to read.
3. **Skill drops (RF-37).** Command 0x34 sub 7 confirmed as the marker. Riev's two route scripts are identical, so RF-B9 has no event-side cause. Kill-side code and Aias's Frontline variant not found in budget.
4. **Supports (RF-38).** Gain runs once per finished action, from a hook in the post-action (Canto) function. Range and values still single-source.
5. **Saves (RF-39, corrected by RF-76).** The slot save clears both Suspend copies; the next chapter's first phase checkpoint creates a fresh one. RF-B12 withdrawn. Valni/Lagdou exit flow remains a separate question; RF-DC3 workaround stands.
6. **Classes (RF-40).** Trainee chains for Ross, Amelia (Recruit → Knight or Wyvern Rider), Ewan, Mina (Fencer → Myrmidon or Thief); Zenald, Lucan, Vike, Alice classes.

## Batch 6 results (2026-12-09)

Details and evidence in delta.md RF-25 to RF-32, RF-C4, RF-B12; device notes in device-compat.md.

1. **Lunatic skill carriers (RF-25), settled from code.** The marker is a Lunatic-only turn-1 event that flags one named unit. There are 9 carriers on Eirika's route and 8 on Ephraim's: Bone, Zonta, Novala, Tirado, Pablo (E), Aias (E), Selena (Ep), Caellach, the Two Faces of Evil Gorgon, and Riev. None in Valni, Lagdou or the Creature Campaign. Beran has an uncalled marker (RF-C4: no drop on 1.0.4). Aias's Frontline variant and the kill-side code are unread.
2. **Saves (RF-27, corrected by RF-76).** ExModularSave keeps the save/Suspend timing, Restart Chapter and Copy (SYS-51/SYS-56; SRAM). Slot saves clear both Suspend copies, including on Lunatic; RF-B12 was a reversed writer/reader identification and is withdrawn. Dungeon black screens (RF-28) remain separate; mitigation/device check in RF-DC3. Lunatic EXP ×0.85 confirmed in RF-26.
3. **Untitled entries (RF-29).** 0x3F–0x4E are vanilla placeholders. The districts are 0x3B Serafew (Mina, Zenald), 0x3C Jehanna (Vike), 0x4F Port Kiris (fishing, Lucan), 0x50 Bethroen (fishing, Alice) and 0x51 Rausten (Halo Band shrine, Gilded reforge). From 0x55 on, the reads are past the table end, so 0x5A–0x5D are not chapters.
4. **Ch 4 Revenants (RF-30).** An area trigger clears the gating flag, so they come the phase after a unit enters the south area. The method for the other RF-22 cases is recorded.
5. **Promotions (RF-31)** from the ROM table, dumped privately. **Supports (RF-32):** no per-turn gain; action factors decoded. Range and point values are still single-source. **RF-B3 settled**: bug, excluded.
6. **RetroAchievements: settled, no set** (RF-33): the owner checked the site on 2026-12-09. Relay R02 closed unsent.

- Open gaps and consequences: final release pending (post-game may change; continue on 1.0.4 and re-check the post-game when it ships); full skill-assignment review remains beyond RF-75's decoded carrier assignments; bugs RF-B1, RF-B2, RF-B4–RF-B8 and RF-B10–RF-B11 to check in play or flag. RF-B9 is confirmed/excluded by RF-75; RF-B12 is withdrawn by RF-76.
- Sources or private captures unavailable: Reforged Discord (login); owner supplied R-S03 and R-S04 from it. Base pack blocks (romhacking.net, retroachievements.org) apply; Reforged has no RetroAchievements set (owner, RF-33).
- Gate / owner checkpoint status: Stage 1 intake approved 2026-12-09. Research gate passed 2026-12-09; Stage 3 skeleton approved 2026-12-10.

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.
- 2026-12-10: handbook topics **02, 05, 07–12, 16** written (weapon triangle and stone bonuses read from the ROM; see phase-notes/handbook-topics.md). Coverage: all 80 tracks map to cc14. **Stage 4 content complete; 0 warnings for this pack.**
- 2026-12-10: game.json status set to **complete** (owner request).
