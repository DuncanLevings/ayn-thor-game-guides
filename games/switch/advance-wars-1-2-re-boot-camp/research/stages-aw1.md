# Stages: Advance Wars 1 (AW1) campaign, Classic and Challenge

Phase-0 research file. Written from the private source library only (`source-notes/raw/`), no web fetches. All wording is mine; facts, numbers and names come from the sources. Build 1.0.0, Switch.

Sources: **S052** = YoyoYoshi walkthrough v3.6 (line numbers below are lines in `S052-yoyoyoshi-rbc-walkthrough-p01.md`). **S010** = Wars World News (speed-limit table, overview, unlockables). **S020** = GBA Let's Play (second source only for unchanged facts, always labelled GBA). **S022** = derived from S052, used only to spot extraction errors (none found in the missions checked). **S023/S039** = Retro Dodo hard-mission tips (partial, independent). **S040/S031** = short unlock articles (partial summaries). **S057** = fatgamecat's GBA AW1 guide (Matthew Emirzian), added 2026-12-17: independent of S052, covers the GBA campaign (22 levels) and the Advance Campaign (GBA hard mode). **S056** = kikutaro's GBA War Room guide, see `warroom.md`.

## 1. Intro

- **Mission count.** AW1 has 24 numbered missions plus the secret mission 25 (Rivals). Because of branches and per-CO versions, **37 distinct maps** exist per mode (24 + Rivals = 25 numbers; 12 extra variants: 7, 8, 9, 10 split in two; 18, 19, 20, 21 split in three). The same 37 exist in Classic and Challenge. IDs below run in S052 order: `AW1-C-01`..`AW1-C-37` (Classic) and `AW1-X-01`..`AW1-X-37` (Challenge). Each block also shows the in-game number and variant letter (A = Andy version, M = Max version, S = Sami version).
- **Numbering in RBC.** Missions 1-3 (Tank Ops, Copter Tactics, Fog of War) are the old Field Training missions turned into campaign maps, so RBC numbers run three higher than the GBA game (GBA only: S052 m10.04 says It's War was the first normal-campaign map in the original).
- **How branching works.** At mission 7 you pick **Max Strikes (Andy)** or **Max Strikes (Max)**. The Andy pick opens Max's Folly, Olaf's Navy, Olaf's Sea Strike (8, 9, 10 on the Andy branch). The Max pick opens Sniper!, Blizzard Battle, History Lesson. Both branches rejoin at mission 11, Sami's Debut (S010 unlockables; GBA S020 shows the same split and rejoin). Missions 18, 19, 20, 21 each offer an Andy, a Max and a Sami version (different maps or setups, different Challenge limits). You play one per mission first time round.
- **Missed alternates.** Maps you did not play on the first run open after you finish the campaign (S010 overview; S031 says they reappear after The Final Battle). Rivals opens only after **every** AW1 mission, main and alternate, is cleared (S010, S031). It is a change from the GBA rule (GBA only: S020 reached the secret mission through an Andy, Max, Eagle Final Battle).
- **Sonja missions (15, 16, 17).** S052 (m11.15) says these no longer need fast clears of the Kanbei missions; S040 agrees. Treat the PNG "campaign unlock flowchart" in the raw folder as GBA rules (see Conflicts).
- **The Final Battle (24).** In RBC you pick the left and right COs freely (S052). Left: Max, Olaf, Grit. Centre: Andy. Right: Sami, Eagle, Drake, Kanbei. Sonja is not selectable. Grit/Eagle/Drake/Kanbei must have been bought in Hachi's Shop first (S010 unlock list).
- **Field Training** (S052 m07, lines 797-996). Three missions, all Nell vs Olaf, no difficulty rating on the first two (1 star on the third):
  - FT-1 Troop Orders: 2 Infantry each side. Win by routing; S052 does it by day 3. Forced moves, Lucky Star forced.
  - FT-2 Cities & Terrain: 4 Infantry vs 4 Infantry + 2 Mech. Use mountains and forests to take less damage. Win by routing, day 3.
  - FT-3 Repair & Transport: you 4 Infantry + 2 Mech; Olaf 2 Infantry + 2 Mech + 4 Tank, 4 Olaf cities and 3 neutral cities. Plan: capture the western cities, kill infantry and mechs, then sneak an infantry round to the HQ because the tanks cannot cross the river and mountains. Win by HQ capture or rout.
  - Rewards (S010): ID Tag, Andy's Anthem track, Nell wallpaper becomes buyable. Whether Field Training is required before the campaign, and whether it is scored, is **not stated** (Gap 9). GBA had 14 Field Training missions (GBA only, S020), so RBC's 3 is a change.
- **S057 cross-check (added).** GBA level N maps to RBC mission N+3 for the whole campaign (GBA It's War = RBC 4 ... GBA Rivals = RBC 25; GBA has 22 numbered levels, RBC 25, so the three new opening maps are the only renumbering). Each block below has an `S057` bullet naming the GBA level. S057's `Days: a-b` line is the author's range (fastest he reached to the perfect-speed day count), not the game's limit, and RBC limits are mostly **looser** than the GBA upper bound (S010 Classic is longer in 23 of the 34 comparable maps, equal in 7, shorter in 4), so GBA day counts are context only; RBC limits stay S010 + S052. Exact matches in S057: 5A/8A (6), 16A/19A (10), 20M Challenge (6), 13/10 Mighty Kanbei (7), 18S/21S Challenge (8), Gunfighter (10).
- **Challenge vs GBA Advance Campaign (S057).** S052's Challenge changes match the GBA Advance Campaign map by map (for example Olaf's Navy loses a tank, recon and infantry; Sami Marches On gets a Rocket, a Medium Tank and a second battleship; Wings of Victory M, 20M, Battle Mystery M gain fog; Rivals is fogged; Enigma is fogged). So RBC Challenge is the Advance Campaign **with looser speed limits** (usually 1 to 4 days more, up to double on 18S) and **the three RBC opening maps as extras with no GBA Advance equivalent**. Where S052 and S057 differ: X-08 (S057 says no Rocket, S052 says same units), X-16 (S057: suicide HQ capture with Sami; S052: wave-clearing with Andy), X-35 (S057 adds Sturm units, S052 says same units), X-18 (S057: no fog mention; S052 says fog is new), X-37 (start units differ). The Challenge Speed limits in S010 are therefore not the Advance Campaign numbers; do not import them from S057.
- **Scoring in Advance vs Challenge (S057).** S057 says Advance Campaign scoring is speed only, with no technique penalty ("you have no technique to worry about"). That matches S010's 'Power and Technique are automatic 100' for AW1 Challenge, and contradicts S052's habit of discussing them as earned (Conflict 5, now leaning S010 + S057).
- **Scoring reminder (S010).** Max 300 per map. Speed is 100 only if you finish within the limit. Challenge (AW1): Power and Technique are automatic 100 per S010, which conflicts with S052's wording (Conflict 5). S rank is 280 or more.
- **Marker meaning.** `2 sources (S052 + S057 GBA)` = S057, an independent GBA guide, agrees on the facts named and RBC sources show no change; the limit then keeps its own marker. `3 sources` adds S010. `2 sources` = S010 independently confirms the speed limit and the CO/objective is consistent (S020 GBA used only for enemy CO and mission names). `1 source (S052)` = nothing independent confirms the key facts, or a conflict is open. For Challenge blocks, S052 gives no limit line, so the limit is `S010 only`; the plan and unit changes are `S052 only`.

## 2. Classic missions (AW1-C-01 .. 37)

Field key: **Limit** = days for 100 Speed (S052 header / S010 Classic column). **Plan** = S052's plan in my words. **Lines** = S052 line range for the full text. **Unlocks** per S010 unless stated (wallpapers and songs are 200 and 150 coins; CO purchases 900-1000).

### AW1-C-01 Mission 1 Tank Ops!
- CO: Nell (forced, Lucky Star forced). Enemy: Olaf. Fog: no. Diff 1.
- Win: HQ capture or rout (S052; S023 also says killing the lone Medium Tank ends it).
- Forces: you 4 Inf, 2 Mech, APC, Tank, Artillery; Olaf 2 Inf, 2 Mech, 2 Tank, Artillery, Medium Tank. Load the artillery as taught. Keep out of Medium Tank and enemy artillery range.
- Production: none stated.
- Limit: S052 7 / S010 7. Plan: block the bridge with tank + mech, kill three tanks, spread south to stop neutral captures, then APC-drop an infantry on the HQ while blockers hold the bridge.
- Unlocks: Andy wallpaper, Nell's Theme and the Fanfare/Prologue/Mission Start/Battle Success/Defeat/Count Up/Move Out/WWN/Cosmo Land songs (all "Tank Ops"), HQ-capture easter-egg dialogue (S010).
- S057 (GBA): no coverage. RBC missions 1-3 come from GBA Field Training, which S057 does not cover (it has no Field Training chapter).
- Lines 2025-2052. Marker: `2 sources` (limit S010; enemy CO and name GBA-consistent via S020 mission list).

### AW1-C-02 Mission 2 Copter Tactics!
- CO: Nell. Enemy: Olaf. Fog: no. Diff 1.
- Win: HQ capture or rout. S052's fast route is HQ capture.
- Forces: you 4 Inf, 2 Mech, APC, Tank, Artillery, T-Copter, B-Copter; Olaf 2 Inf, 2 Mech, 2 Tank, Artillery, 3 Medium Tank, B-Copter.
- Limit: S052 3 / S010 3. Plan: day 1 load an infantry in the T-Copter, fly it next to the enemy HQ, start capture day 2, finish day 3; B-Copter and ground units shield it.
- Unlocks: Olaf's-rout easter-egg line (S010).
- S057 (GBA): no coverage (Field Training map).
- Lines 2053-2082. Marker: `2 sources`.

### AW1-C-03 Mission 3 Fog of War
- CO: Nell. Enemy: Olaf. Fog: yes. Diff 2.
- Win: HQ capture or rout (rout needs the hidden lander on the reef).
- Hidden: Rocket and Medium Tank southeast (day 1 recon between two forests), second Tank and two Infantry, Artillery on the forest NE of the HQ, Rocket on the northern forest SE of the HQ, Lander on a reef. S023 confirms enemy Rockets/Artillery hidden in the dark and Recon use.
- Limit: S052 6 / S010 6. Plan: day 1 recon reveals Rocket + Medium Tank; Rocket fires, Medium Tank finishes, two Tanks kill the Rocket; day 2 kill first Tank; then reveal and kill the Artillery/Rocket and capture the HQ.
- Unlocks: nothing individual listed.
- S057 (GBA): no coverage (Field Training map).
- Lines 2083-2109. Marker: `2 sources` (S023 confirms hidden Rockets and Artillery).

### AW1-C-04 Mission 4 It's War!
- CO: Andy (CO Power heals 2 HP). Enemy: Olaf. Fog: no. Diff 2.
- Win: HQ capture (infantry in the APC) or rout.
- Forces: you 2 Inf, 2 Mech, APC, 2 Tank, Medium Tank, A-Air, 2 Artillery; Olaf 4 Inf, 2 Mech, 3 Tank, Medium Tank, 3 A-Air, 2 Artillery, 2 Rocket.
- Limit: S052 8 / S010 8. Plan: day 1 kill the northern tank, move east while checking Rocket and Artillery range; day 2 southern Medium Tank hits the Rocket, Tank the A-Air, Mech the Artillery; north front captures; Andy heals.
- Unlocks: Olaf wallpaper, "It's War!" song.
- S057 (GBA Level 1 It's War!, 8-10 days, tech limit 2): agrees on enemy Olaf, HQ capture by APC along the north side of the river, the Medium Tank and a Mech held back at home against the southern units, Andy's CO Power on day 6. Detail differs: S057's walkthrough uses a Recon and S052's roster has none (possible RBC roster change; unverified). GBA days 8-10 is the author's range, RBC limit is 8 (S010 + S052).
- Lines 2110-2151. Marker: `2 sources (S052 + S057 GBA)` on enemy, objective and plan shape; limit `2 sources (S052 + S010)`.

### AW1-C-05 Mission 5 Gun Fighter!
- CO: Andy. Enemy: Grit (+range on indirects, Snipe Attack). Fog: no. Diff 2.
- Win: HQ capture or rout.
- Starting: you 3 cities; Blue Moon 4 cities, 0 neutral. You 2 Inf, APC, Tank; Grit's side 2 Inf, 2 Mech, Recon, 3 Tank, Medium Tank, 2 Rocket (plus artillery per S052 prose). Olaf also fields infantry and mechs north of the river (S052).
- Production: you have two bases NE of your HQ (build two units a turn); Grit has none (S052). S023 agrees you hold the bases.
- Limit: S052 10 / S010 10. Plan: infantry and tanks east in a protected group with artillery covering; kill his tanks, then rockets and artillery with tanks; infantry cross the river and take the cities; build a Medium Tank later.
- Unlocks: Grit wallpaper.
- S057 (GBA Level 2 Gunfighter!, 9-10 days, 20 units built, lose at most 4): agrees on Grit, HQ capture with an APC by day 10 (RBC limit 10 = GBA upper bound), recons and tanks as the main force, and keeping Grit's CO meter low until his indirects are dead.
- Lines 2152-2201. Marker: `2 sources (S052 + S057 GBA)` on enemy, objective and limit (10); also `2 sources` (S052 + S010).

### AW1-C-06 Mission 6 Air Ace!
- CO: Andy. Enemy: Eagle. Fog: no. Diff 2.
- Win: HQ capture (keep the T-Copter alive); S052 says capture by day 6.
- Forces: Eagle has fighters, a bomber, battle copters, tanks; a medium tank and a missile are on your side. No airport to repair the T-Copter.
- Limit: S052 7 / S010 7 (S052 text says capture by day 6 to be safe). Plan: day 1 A-Air kills a B-Copter, Medium Tank hurts a Tank; box the T-Copter in with ground units; kill the bomber with the Missile or A-Air before landing the infantry; park the T-Copter north of the HQ to absorb tank hits.
- Unlocks: Eagle wallpaper, "Air Ace!" song.
- S057 (GBA Level 3 Air Ace!, 6 days): agrees on Eagle, T-Copter HQ capture, the bomber near his base that must die before landing, and the large AA force on your side. GBA limit 6 matches S052's own 'capture by day 6' text; S010 lists 7. S057 does not describe the neutral upper-left base that S023 stresses.
- Lines 2202-2236. Marker: `2 sources (S052 + S057 GBA)` on enemy and plan; limit S010 7 vs S052 text 6 (GBA 6).

### AW1-C-07 Mission 7A Max Strikes! (Andy)
- Selects the **Andy branch**. CO: Andy. Enemy: Olaf. Fog: no. Diff 2.
- Win: HQ capture via the southeast island (fastest) or rout.
- Forces: Olaf has a navy of several battleships plus land forces; you have battleship, subs, lander, infantry, mech, artillery, rocket, tanks.
- Limit: S052 7 / S010 7. Plan: day 1 battleship then sub sink his first battleship, lander with infantry + mech heads east out of the second battleship's range; subs dive and sink battleships; land on the island and capture; north army keeps the Power score up.
- Unlocks: Max wallpaper (either 7A or 7M); opens 8A, 9A, 10A.
- S057 (GBA Level 4A Max Strikes!, 5 days): agrees on Olaf, HQ capture after sinking his charging battleships and landing infantry; adds that two enemy units must die in one turn for Power. GBA limit 5 vs RBC 7: RBC is looser, so GBA days do not transfer.
- Lines 2237-2269. Marker: `2 sources (S052 + S057 GBA)` on enemy and objective; limit `2 sources (S052 + S010)`.

### AW1-C-08 Mission 7M Max Strikes! (Max)
- Selects the **Max branch**. CO: Max (indirect range -1, direct units strong). Enemy: Olaf. Fog: no. Diff 3.
- Win: rout (S052 says 4-day full destruction is possible) or HQ capture.
- Plan: day 1 battleship hits his battleship, dive subs; subs and battleship deal with three remaining battleships; Medium Tank vs Medium Tank, Tanks vs Tanks; artillery and rocket as far east as possible. Max Force available (S052 20M text).
- Limit: S052 7 / **S010 6** (mismatch, Conflict 1). Marker: `1 source (S052)` until settled.
- Unlocks: Max wallpaper; opens 8M, 9M, 10M.
- S057 (GBA Level 4M Max Strikes!, 3-4 days): Max, rout of Olaf's units (3 days is the shortest possible). Agrees S052 that rout is the aim. It does not settle the 6 vs 7 limit: GBA 3-4 days is far below both.
- Lines 2271-2297.

### AW1-C-09 Mission 8A Max's Folly (Andy branch)
- CO: Max (forced). Enemy: Grit. Fog: no. Diff 3.
- Win: survive until the S052 "6-day period" ends without Grit's two infantry taking your HQ (S052); clearing the west force is the aim. Check Intel in game to confirm the exact term (Gap 7).
- Forces: Grit has 2 Rocket and 3 Artillery west of your HQ plus 2 Infantry marching on it; your artillery and rocket have range -1 so tanks lead.
- Limit: S052 6 / S010 6. Plan: check Grit's boosted ranges before moving; tanks advance a few at a time; expect to lose some to Sharp Shooter; wipe the rockets/artillery and the two infantry, then hold out of the remaining range.
- Unlocks: Max's Theme.
- S057 (GBA Level 5A Max's Folly?, 6 days, tech limit 2): Grit's infantry must be stopped from capturing your property; the S-rank limit is 6 days; rocket launcher in place by day 4 with tanks behind it; keep Grit from using his CO Power until the infantry are dead. This confirms S052's '6-day period' is the speed limit and the win is 'do not lose the property' (closes Gap 7 for this map).
- Lines 2298-2328. Marker: `2 sources (S052 + S057 GBA)` on enemy, CO, objective and limit (6 = S010 = S057).

### AW1-C-10 Mission 8M Sniper! (Max branch)
- CO: Andy or Max (S052 lists both usable). Enemy: Grit. Fog: yes. Diff 3.
- Win: HQ capture or rout. A T-Copter + B-Copter can reach the HQ; full rout needs a B-Copter on the northeast island.
- Hidden: infantry, tank, Rocket in the forest south, second Recon, Rocket on a city (a Missile near the central-north blue city covers it), anti-air and artillery to clear, an artillery east of the HQ.
- Limit: S052 7 / S010 7. Plan: day 1 recon down 5 and right 1 reveals the infantry; tank down the road reveals a tank, B-Copter weakens it; day 2 find and kill the forest Rocket and Recon; attack the city Rocket from the top/left only after locating the Missile, or from below/right; tanks kill the A-Air and Artillery; bring infantry by T-Copter beware artillery east of the HQ.
- Unlocks: Grit's Theme, "Sniper!" song.
- S057 (GBA Level 5M Sniper!, 5 days, fog): agrees on Grit, fog, T-Copter capture along the south, one Rocket in the last forest south of the copter and another on the city inside the curved mountains, missiles and AA to the north. Adds that the CO Power on day 3 gives the copter its extra move. RBC limit 7 vs GBA 5.
- Lines 2329-2362. Marker: `2 sources (S052 + S057 GBA)` on enemy, fog, hidden Rockets and objective; limit `2 sources (S052 + S010)`.

### AW1-C-11 Mission 9A Olaf's Navy! (Andy branch)
- CO: Max recommended (S052 lists Andy, Max). Enemy: Olaf. Fog: yes. Diff 3.
- Win: HQ capture (S052 plan); rout is also possible (GBA had a separate rout run, see Conflict 7).
- Hidden: battleship fleet, Rocket on a forest two north of the first mech spot across the river, tank and medium tank on the bridge.
- Limit: S052 6 / S010 6. Plan: day 1 lander with APC + 2 mechs along the NE bridge, others north along the south bridge, battleship and sub south to the reef to pull his battleships off the bridge; day 2 sink northern battleships, Medium Tank kills the tank; days 3-5 mech reveals and kills the Rocket, capture the HQ day 5-6.
- Unlocks: rout easter-egg dialogue (S010). Opens 10A (Conflict 7).
- S057 (GBA Level 6A Olaf's Navy!, 6-7 days): Olaf; base capture or full rout both allowed (Max routs him in 6 days); recommends Max. In GBA, routing all Olaf's units gives Olaf in the Final Battle and gates Olaf's Sea Strike (see Conflict 7). S057 does not mention fog for this map.
- Lines 2363-2410. Marker: `2 sources (S052 + S057 GBA)` on enemy, CO and both win types; limit `2 sources (S052 + S010)`.

### AW1-C-12 Mission 9M Blizzard Battle (Max branch)
- CO: Max (S052 lists Andy, Max). Enemy: Olaf. Fog: not stated. Diff 4.
- Win: capture every neutral property on your side of the river **plus one** across it; do not let Olaf take any city on your side (S052). S023: you start with 3 cities vs his 6.
- Limit: S052 8 / S010 8. Plan: day 1 two infantry capture, tanks and a mech east/north, APC drops a mech; build infantry/tanks; hold both bridges with tanks and a Medium Tank; take the southern-bridge city.
- Unlocks: nothing individual listed.
- S057 (GBA Level 6M Blizzard Battle!, 6 days): Olaf; Max best; a capture race for 12 cities in 6 days, about four infantry needed, APC to reach the north-bridge city and as bait. RBC wording is 'all neutral properties on your side plus one across'; same kind of objective. RBC limit 8 vs GBA 6.
- Lines 2411-2445. Marker: `2 sources (S052 + S057 GBA)` on enemy, CO and objective type; limit `2 sources (S052 + S010)`.

### AW1-C-13 Mission 10A Olaf's Sea Strike (Andy branch)
- CO: Andy or Max listed. Enemy: Olaf. Fog: yes. Diff 4.
- Win: HQ capture on the NE island (battleships soften it first); rout not described.
- Hidden: battleship NW of the island, Rocket on the NE forest, two tanks, two infantry, lander.
- Limit: S052 11 / S010 11. Plan: day 1 north battleship + cruiser kill the sub, T-Copter south, subs east and dive, south battleship on the reef; win the sea by the triangle (battleship beats cruiser, cruiser beats sub, sub beats battleship); battleships shell the island; mech/infantry captures.
- Unlocks: Olaf's Theme; Grit CO (900) opens on this or History Lesson.
- S057 (GBA Level 7A Olaf's Sea Strike!, 7-8 days): Olaf; base capture by landing; hidden battleship in the reef 3 west and 2 north of his base, Rocket in the forest east of the base, Artillery in the SE forest, Recon in the south forest, two tanks and infantry; reveal forests with a cruiser; CO Power on day 4. S057 names Max as the leader. S052's list has no Recon or SE Artillery (small difference, unresolved). RBC limit 11 vs GBA 7-8.
- Lines 2446-2475. Marker: `2 sources (S052 + S057 GBA)` on enemy, objective, hidden battleship and Rocket; limit `2 sources (S052 + S010)`; unit list differs slightly.

### AW1-C-14 Mission 10M History Lesson (Max branch)
- CO: Max. Enemy: Grit. Fog: yes (S052 says "hidden units"; GBA S020 says fog). Diff 4.
- Win: HQ capture by sea (S052 rejects the creeping rout for speed).
- Forces: Grit's hidden units north, a battleship NE of the HQ, an artillery on a forest. Land party: 2 mechs, infantry, medium tank.
- Limit: S052 7 / S010 7. Plan: cruiser kills the sub day 1, subs dive NE and kill the battleship that covers the HQ; lander with infantry runs to the HQ; recon and others go north.
- Unlocks: Grit CO (900), shared with 10A.
- S057 (GBA Level 7M History Lesson!, 5 days): Grit; rush by sea, capture by day 5 (the 'creep up' hint is wrong); lander with two Mechs; hidden Artillery in the northmost forest; Battleship in the NE sea killed by a rushed sub. Agrees. In GBA, Grit's CO needed the Max branch; RBC (S010, S052, S040) allows 10A or 10M.
- Lines 2476-2506. Marker: `2 sources (S052 + S057 GBA)` on enemy, objective and hidden units; limit `2 sources (S052 + S010)`.

### AW1-C-15 Mission 11 Sami's Debut!
- CO: Andy, Max or Sami (S052 recommends Andy; Max if bad at indirects). Enemy: Eagle (Lightning Drive: acts twice). Fog: yes. Diff 3.
- Win: HQ capture by T-Copter (keep it alive) or rout.
- Forces: B-Copters, a missile, bombers, fighters; vehicles use the road.
- Limit: S052 9 / S010 9. Plan: day 1 bomber hits the missile, A-Airs the B-Copters, fighter softens the rest; protect the Medium Tank from bomber strikes; kill fighters with A-Air days 2-3; land infantry.
- Unlocks: Sami wallpaper, Eagle's Theme. Both branches rejoin here.
- S057 (GBA Level 8 Sami's Debut!, 7-8 days): Eagle; fog; T-Copter capture; two bombers, a fighter and two copters rush you and a fighter and copter guard his base; kill both bombers and the fighter on day 3 to blunt his CO Power; recommends Max (S052 says Andy; Conflict 8). Rejoin of both branches here confirmed.
- Lines 2507-2542. Marker: `2 sources (S052 + S057 GBA)` on enemy, objective, fog and branch rejoin; limit `2 sources (S052 + S010)`.

### AW1-C-16 Mission 12 Kanbei Arrives
- CO: Andy (S052; Sami weak direct, Max weak indirect; S023 recommends Max). Enemy: Kanbei. Fog: no. Diff 4.
- Win: defeat Kanbei's waves (rout) - S052 describes a hold-and-wear-down plan.
- Limit: S052 6 / S010 6. Plan: day 1 the two Medium Tanks chip the Rockets then retreat to the cities; mountains block his tanks; artillery/rockets behind a wall; targets: Medium Tank, Artillery, Tank; heal on cities/HQ.
- Unlocks: Kanbei wallpaper.
- S057 (GBA Level 9 Kanbei Arrives!, 4-6 days): Kanbei; rout by rushing; recommends Max (so Max has S057 + S023 against S052's Andy, Conflict 8); lose only the APC and an infantry. S057 says rush and crush, S052 says hold and wear down; both end in a rout.
- Lines 2543-2575. Marker: `2 sources (S052 + S057 GBA)` on enemy and rout; limit `2 sources (S052 + S010)`; CO pick disputed.

### AW1-C-17 Mission 13 Mighty Kanbei!
- CO: Andy (S052 recommended; Sami OK; not Max). Enemy: Kanbei. Fog: no. Diff 5.
- Win: HQ capture (his HQ is lightly guarded) or rout. Two bridges must be blocked.
- Limit: S052 7 / S010 7. Plan: two bases, build artillery and rockets behind Medium Tanks; neutral properties next to your HQ taken by mech and infantry; break the south, APC an infantry toward his HQ.
- Unlocks: Kanbei's Theme, "Mighty Kanbei!" song.
- S057 (GBA Level 10 Mighty Kanbei!, 7 days): Kanbei; defensive hold of the east and south bridges with indirect units; Andy, not Max (agrees S052); 7 days = RBC 7. S057 frames it as elimination; S052 also allows HQ capture (unconfirmed by S057).
- Lines 2576-2616. Marker: `2 sources (S052 + S057 GBA)` on enemy, CO choice and limit (7); win type: S052 HQ or rout, S057 elimination only.

### AW1-C-18 Mission 14 Kanbei's Error?
- CO: Max (S052 lists Andy, Max, Sami; only air can reach the other islands). Enemy: Kanbei. Fog: no in Classic (S052 says Challenge adds fog). Diff 4.
- Win: own **15 properties before Kanbei** (S052); S052 also says you must wipe out his air force and one tank on the far NE island (unclear if required, Gap 7).
- Limit: S052 11 / S010 11. Plan: infantry take your home island, then the north, NE (with airport) and far NE islands via T-Copters; build a second T-Copter; B-Copters and fighter get first strikes; watch missile and A-A range.
- Unlocks: Kanbei CO (900).
- S057 (GBA Level 11 Kanbei's Error?, 8-10 days): Kanbei; capture race; Max best (finishes in 9); kill 3 units in one turn for Power, using bombers. S057 treats the extra kills as a Power need, not a win need, which supports reading S052's 'wipe out his air force' as optional. RBC limit 11 vs GBA 8-10.
- Lines 2617-2650. Marker: `2 sources (S052 + S057 GBA)` on enemy, CO and capture-race objective; limit `2 sources (S052 + S010)`.

### AW1-C-19 Mission 15 Divide & Conquer!
- CO: Max (forced). Enemy: Sonja (Enhanced Vision). Fog: yes. Diff 4.
- Win: rout of Sonja's forces (S052 describes clearing hidden units; no factories on the map per S023). HQ is not described as the plan.
- Limit: S052 8 / S010 8. Plan: sequence of revealing-then-killing hidden Rockets and Artillery with two units each (one reveals, one attacks); keep tanks and rockets on forests; keep an APC and mech home against the infantry from the SE corner.
- Unlocks: Sonja wallpaper. No prerequisite in RBC (S052, S040).
- S057 (GBA Level 12 Divide and Capture!, 6-13 days): Sonja; fog; **base capture by day 6 is a valid win** (rush a tank and APC north), or clear the hidden indirects at leisure; five hidden indirect units listed (3 Rockets, 2 Artillery) plus three tanks. S052/S023 describe a rout plan only. Likely both win types work in RBC (inferred). S052 m10.15 says RBC unlocks this mission without the Kanbei 8/10/12-day gates (Conflict 6).
- Lines 2651-2698. Marker: `2 sources (S052 + S057 GBA)` on enemy, fog and hidden indirects; win: S057 HQ or clear, S052 rout; limit `2 sources (S052 + S010)`.

### AW1-C-20 Mission 16 Sami Marches On!
- CO: Sami. Enemy: Sonja (Kanbei's units appear in S052 Challenge text). Fog: yes. Diff 5.
- Win: capture almost all properties on the northern and southern islands (S023: capture 16 locations; Sonja starts with 10, you with 7).
- Limit: S052 10 / S010 10. Plan: sub dives to reveal a tank, cruiser to a reef, battleship shells it; units to both islands; infantry shuttle by lander; build medium tanks in the south each turn.
- Unlocks: Sami's Theme and Sonja's Theme.
- S057 (GBA Level 13 Sami Marches On!, 5-7 days): Sonja; Sami; capture the north and south island properties; tank and artillery in the north forest, tank to the south, a stationary sub, cruiser and battleship NE; kill 3 units in one turn for Power; Sami captures in 2 turns. RBC limit 10 vs GBA 5-7. S057 does not mention Kanbei's units (S052's Challenge text did).
- Lines 2699-2748. Marker: `2 sources (S052 + S057 GBA)` on enemy, CO and objective; limit `2 sources (S052 + S010)`.

### AW1-C-21 Mission 17 Sonja's Goal!
- CO: Andy. Enemy: Sonja. Fog: yes. Diff 4.
- Win: HQ capture by T-Copter, or rout (two NE tanks remain).
- Hidden: sub and Rocket NW, missile, bomber, battle copter, rocket on a forest below a mountain.
- Limit: S052 12 / S010 12. Plan: sub and cruiser/battleship clear the north; lander to the north island; A-Air shoots B-Copter and bomber; southeast tanks lead; battleship and sub clear the sea; keep the T-Copter alive.
- Unlocks: Sonja CO (900), "Sonja's Goal!" song.
- S057 (GBA Level 14 Sonja's Goal!, 6-8 days): Andy; Sonja; T-Copter base capture in the NE; Sonja has a cruiser, sub, two copters, bomber and battleship coming, a fighter and Rocket stationary; trigger her CO Power on day 2 to speed up. Agrees; RBC limit 12 vs GBA 6-8.
- Lines 2749-2797. Marker: `2 sources (S052 + S057 GBA)` on enemy, CO and objective; limit `2 sources (S052 + S010)`.

### AW1-C-22 Mission 18A Captain Drake! (Andy)
- CO: Andy. Enemy: Drake (Squall). Fog: not stated. Diff 5.
- Win: capture 12 properties (NW, central, SE, NE islands, in that order) (S052; S023 agrees).
- Limit: S052 11 / S010 11. Plan: dive both subs SE, protect lander; build 2 infantry day 1; subs sink battleship then sub; infantry take the central island; APC refuels subs; hold the north-south bridge.
- Unlocks: Drake wallpaper, "Captain Drake!" song. S023 says use Hyper Repair after Squall.
- S057 (GBA Level 15A Captain Drake!, 8 days): Drake; capture race; subs kill his sub and battleship; **no fog** (S057 says so; closes Gap 6 for 18A); weather random, so Squall may be a factor. RBC limit 11 vs GBA 8.
- Lines 2798-2836. Marker: `2 sources (S052 + S057 GBA)` on enemy, objective and no fog; limit `2 sources (S052 + S010)`.

### AW1-C-23 Mission 18M Captain Drake! (Max)
- CO: Max. Enemy: Drake. Fog: yes in GBA (S020 + S057), S052 silent (Gap 6). Diff 4.
- Win: rout (S052 finds the last battleship SW of the HQ and last sub SE).
- Forces: Drake has 3 subs, 2 cruisers, 3 battleships.
- Limit: S052 6 / S010 6. Plan: dive all four subs, lander drops a rocket (north) and infantry (west) on the southern beach, hold on day 2, attack days 3-5 with the naval triangle plus rockets on cruisers.
- S057 (GBA Level 15M Captain Drake!, 4 days): Max; destroy every enemy unit; described as a naval fog-of-war map with a stationary battleship in the SW corner. So **fog yes** in GBA (S020 + S057); S052 is silent (closes Gap 6 for 18M, GBA-based). RBC limit 6 vs GBA 4.
- Lines 2837-2860. Marker: `2 sources (S052 + S057 GBA)` on enemy, CO and rout; fog from 2 GBA sources (S020 + S057), S052 silent.

### AW1-C-24 Mission 18S Captain Drake! (Sami)
- CO: Sami. Enemy: Drake. Fog: not stated. Diff 5.
- Win: capture every neutral property north of the mountains **plus one south**; if Drake takes even one north city you lose.
- Limit: S052 11 / S010 11. Plan: stay on defence, reefs for ships, dive subs day 3, mechs from both bases, sink the southern battleship with subs, mech army crosses the mountains.
- S057 (GBA Level 15S Captain Drake!, 7 days): Sami; capture race; land a Mech on the SW shore to take the shore city; kill 3 units in one day for Power; hide units in forests and reefs (suggests fog; not stated outright). RBC limit 11 vs GBA 7.
- Lines 2862-2923. Marker: `2 sources (S052 + S057 GBA)` on enemy, CO and capture-race objective; fog unverified (S057 implies it).

### AW1-C-25 Mission 19A Naval Clash! (Andy)
- CO: Andy. Enemy: Drake. Fog: no (GBA says no). Diff 4.
- Win: **keep the Missile unit alive for 10 days** (survival); kills only raise Power.
- Limit: S052 10 / S010 10. Plan: retreat landers (with the missile, tanks, recon), battleship, north sub; kill two units one turn (Power); Hyper Repair day 3; hold on reefs; last subs sink day 9 for lack of fuel.
- Unlocks: Drake's Theme (any of the 3).
- S057 (GBA Level 16A Naval Clash!, 8-10 days): Drake; survive and keep the Missile unit alive; two units must be sacrificed; elimination by day 8 is possible in GBA but advised only for experts. RBC limit 10 = GBA upper bound. S052 does not mention an early rout win.
- Lines 2924-2970. Marker: `2 sources (S052 + S057 GBA)` on enemy, survival win and limit (10).

### AW1-C-26 Mission 19M Naval Clash! (Max)
- CO: Max. Enemy: Drake. Fog: likely yes (corrected at Stage 4: S020 p034 line 39 describes fog on GBA 16M, and S052 implies hidden units). Diff 4.
- Win: HQ capture or rout (two tanks and a rocket to clear).
- Limit: S052 9 / S010 9. Plan: subs dive and hit his battleship; battleship + cruiser east; land tank + mech north; kill tanks; battleship vs cruiser, cruiser vs sub, subs vs battleship; APC infantry to the HQ.
- S057 (GBA Level 16M Naval Clash!, 6 days): Max; crush Drake by sea and land; can lose APC, lander and one more unit. Win type not stated beyond that (rout implied). RBC limit 9 vs GBA 6.
- Lines 2972-3013. Marker: `2 sources (S052 + S057 GBA)` on enemy and CO; win type (HQ or rout) not confirmed by S057.

### AW1-C-27 Mission 19S Naval Clash! (Sami)
- CO: Sami. Enemy: Drake. Fog: yes. Diff 6.
- Win: HQ capture; **losing a lander loses the mission** (S052; S023 agrees).
- Hidden: Rocket (3-5 range) on a forest SW of the HQ, Artillery (2-3) E of the HQ, recon, two tanks, two battleships, sub.
- Limit: S052 12 / S010 12. Plan: kill his navy first; ships on reefs; clear both battleships before landing on the east beach; APC + infantry to the HQ.
- S057 (GBA Level 16S Naval Clash!, 6-8 days): Sami; base capture; landers must survive; Drake has 2 Artillery, Rocket, 2 Tanks, Medium Tank, a battleship from the SE, a cruiser NW and a sub NE; expose indirects in forests. S052 lists two battleships (small difference). RBC limit 12.
- Lines 3015-3058. Marker: `2 sources (S052 + S057 GBA)` on enemy, objective, lander rule and fog; unit counts differ slightly.

### AW1-C-28 Mission 20A Wings of Victory! (Andy)
- CO: Andy. Enemy: Eagle. Fog: **no** (resolved: S052 m11.20, S020 and S057 say none; S052 m10.20 says yes and is the outlier, Conflict 3). Diff 5.
- Win: HQ capture (keep 2 fighters, bomber, T-Copter, infantry/mech alive); watch his infantry heading for your HQ.
- Limit: S052 8 / S010 8. Plan: rocket and missile north day 1; ground units right of the air units to shield them; day 3 kill his fighters/bombers with Missile, A-Air, fighters; fly the top edge past his A-A; attack the Missile on a forest S of the HQ; land a mech on the forest NW of the HQ; capture in two turns.
- Unlocks: Eagle CO (900) (any version).
- S057 (GBA Level 17A Wings of Victory!, 6-8 days): **no fog of war**; fewer units than Sami's version (no Missile, no NE bomber, one AA); two fighters; HQ capture. With S052 m11.20 and S020 this settles Conflict 3 as no fog in Classic.
- Lines 3059-3109. Marker: `2 sources (S052 + S057 GBA)` (plus S020 GBA and S052 m11.20): Classic 20A has no fog; S052 m10.20 is the outlier.

### AW1-C-29 Mission 20M Wings of Victory! (Max)
- CO: Max (Max Force). Enemy: Eagle (Lightning Drive). Fog: no. Diff 5.
- Win: rout (S052: win in 5-6 days).
- Limit: S052 7 / S010 7. Plan: day 1 Medium Tank kills the tank, fighters hit the fighter and bomber, bomber kills Medium Tank; day 2 Max Force, Missile and A-Air kill the air force.
- S057 (GBA Level 17M Wings of Victory!, 4 days): Max; smash Eagle's units (rout), do not trigger his CO Power too early, use Max's power on day 3; fog is described as added only in the Advance version, so none in the normal one. RBC limit 7 vs GBA 4.
- Lines 3111-3140. Marker: `2 sources (S052 + S057 GBA)` on enemy, rout and no fog; limit `2 sources (S052 + S010)`.

### AW1-C-30 Mission 20S Wings of Victory! (Sami)
- CO: Sami. Enemy: Eagle. Fog: yes. Diff 6.
- Win: HQ capture (same shape as 20A).
- Limit: S052 9 / S010 9. Plan: as 20A; Eagle has more units (S052 Challenge text says "harder than Andy's").
- S057 (GBA Level 17S Wings of Victory!, 5-8 days): Sami; fog; HQ capture; two fighters, two bombers, several AA and two bombers parked NE and SE; neutralise his CO Power and kill 3 units in one day. RBC limit 9 vs GBA 5-8.
- Lines 3142-3190. Marker: `2 sources (S052 + S057 GBA)` on enemy, fog, objective; limit `2 sources (S052 + S010)`.

### AW1-C-31 Mission 21A Battle Mystery! (Andy)
- CO: Andy. Enemy: Drake. Fog: yes. Diff 5.
- Win: destroy the **hidden lander** on a reef by the SE bridge (S052); no HQ capture.
- Limit: S052 12 / S010 12. Plan: load/unload medium tank + recon west, rocket (forest) + tank east, dive subs; naval triangle in the north; APC refuels subs; march tanks and rocket down, subs sink the lander.
- Unlocks: Drake CO (900) (any version).
- S057 (GBA Level 18A Battle Mystery!, 4-5 days): Drake; reveal and destroy the lander in the southmost reef (land units reveal it from shore); enemy land force: two tanks, recon, two infantry. Agrees. RBC limit 12 vs GBA 4-5.
- Lines 3191-3239. Marker: `2 sources (S052 + S057 GBA)` on enemy, objective and enemy land force; limit `2 sources (S052 + S010)`.

### AW1-C-32 Mission 21M Battle Mystery! (Max)
- CO: Max. Enemy: Drake (S052 sometimes names Eagle by mistake). Fog: no. Diff 5.
- Win: HQ capture by mech (after killing the artillery south of it with the rocket).
- Limit: S052 11 / S010 11. Plan: sub north and dive; battleship, sub and cruiser NE; lander with medium tank on the forest; rocket and mech in a second lander for the shoal near the HQ; win the sea then the north island.
- S057 (GBA Level 18M Battle Mystery!, 7 days): Max; base capture; units other than transports must not be lost; fog described as added only in the Advance version, so none in the normal map (agrees S052). S057 names Drake, so S052's 'Eagle' is a slip.
- Lines 3240-3276. Marker: `2 sources (S052 + S057 GBA)` on enemy (Drake), objective and no fog; limit `2 sources (S052 + S010)`.

### AW1-C-33 Mission 21S Battle Mystery! (Sami)
- CO: Sami. Enemy: Drake. Fog: not stated (GBA S020 says fog; Gap 6). Diff 5.
- Win: get the stranded infantry from the east island to the SW island by T-Copter.
- Limit: S052 8 / S010 8. Plan: infantry north 3 on turn 1, a T-Copter collects it, escort with the other copters NW, then fly across in one go; navy retreats west and dives; rocket NE.
- S057 (GBA Level 18S Battle Mystery!, 5-8 days): Sami; T-Copter escape with the infantry past Drake's three cruisers, sub, battleship, Medium Tank, three AA and a missile; **capturing Drake's base by day 5-6 also ends the map in GBA** (S052 lists only the rescue). RBC limit 8 = GBA upper bound.
- Lines 3278-3306. Marker: `2 sources (S052 + S057 GBA)` on enemy and rescue objective and limit (8); alternate HQ win unconfirmed in RBC.

### AW1-C-34 Mission 22 Andy Times Two
- CO: Andy or Sami (Max also listed); ally Eagle. Enemy: Clone Andy. Fog: no. Diff 5.
- Win: HQ capture by T-Copter + mech (Andy can also rout).
- Limit: S052 8 / S010 8. Plan: T-Copter east day 1 then north three turns, capture by day 6; block the bridge with the T-Copter; lander takes rocket + medium tank north; dive the sub for his sub and battleship; Eagle's air wipes the east island.
- Unlocks: Clone Andy wallpaper, Clone's Theme.
- S057 (GBA Level 19 Andy Times Two!, 5 days): Sami; T-Copter drop next to the Rocket, CO Power to capture on day 4; Eagle is an AI ally; kill 3 units in one turn for Power. Agrees with S052's T-Copter capture. RBC limit 8 vs GBA 5.
- Lines 3307-3339. Marker: `2 sources (S052 + S057 GBA)` on enemy, ally and T-Copter capture; limit `2 sources (S052 + S010)`.

### AW1-C-35 Mission 23 Enigma!
- CO: Max (S052; S023 recommends Sami). Enemy: Sturm. Fog: no. Diff 7.
- Win: not stated by S052. S023 says capture bases/seaport; presumably HQ or rout (Gap 7).
- Limit: S052 18 / S010 18. Plan: sub east and dive; lander drops infantry + A-Air; T-Copter with a mech; sub sinks his navy; APC or port by day 5 to refuel; concentrate on the southern neutral base; many tanks with 1-2 A-A.
- Unlocks: Sturm wallpaper, Enigma! song, Alt. Colors (300).
- S057 (GBA Level 20 Enigma!, 9-16 days): Sturm; Max best (S052 + S057 vs S023's Sami, Conflict 8); no fog (added only in the Advance version); win by capturing his base or clearing him (S057 talks of 'eliminating Sturm by day 9'), so rout works (closes the 'win not stated' part of Gap 7). RBC limit 18. S057 gives campaign Sturm +20% attack, -20% defence; S010 says 130%/80% in RBC (see Conflict 12).
- Lines 3340-3381. Marker: `2 sources (S052 + S057 GBA)` on enemy, CO choice, no fog and win types; limit `2 sources (S052 + S010)`.

### AW1-C-36 Mission 24 The Final Battle!
- COs: three-army map (left Max/Olaf/Grit, centre Andy, right Sami/Eagle/Drake/Kanbei). Enemy: Sturm (Meteor Strike: 8 HP damage in a 5x5 diamond, cannot kill). Fog: no. Diff 8.
- Win: defeat Sturm (HQ capture or rout); **Andy must survive**.
- Limit: S052 12 (Kanbei) / 13 (others); S010 12 (Andy, Kanbei) / 13 (Max, Sami, Olaf, Grit, Eagle, Drake) - see Conflict 11.
- Plan: S052 recommends Max left, Kanbei (or Eagle) right; spread units against Meteor Strike; kill bombers, fighters, battle copters first; advance directly; park on his bases/airport to block production; keep building.
- Unlocks: Clone Andy CO (900), CO Dossier (300), Challenge Campaign (1 coin), Free Play, Sturm's Theme. Missed alternates open.
- S057 (GBA Level 21 The Final Battle!, 6-15 days): same line-up (left Max/Olaf/Grit, right Kanbei/Sami/Drake/Eagle); Technique and Power count for Andy only, so keep Andy's units alive and have Andy do the big kill turn (S010 says only the objective-completing army is scored; see Conflict 13). Meteor Strike leaves units alive (S057: down to 2 HP; RBC 8 HP damage). Limit by CO choice not addressed. In GBA the teammate is decided by earlier choices; RBC lets you pick (S052).
- Lines 3382-3459. Marker: `2 sources (S052 + S057 GBA)` on roster, Andy-must-live and Sturm; limit `2 sources (S052 + S010)`, which CO sets it still open.

### AW1-C-37 Mission 25 Rivals!
- CO: Andy. Enemy: Eagle (back-to-back power). Fog: no. Diff 7.
- Win: HQ capture by T-Copter with an infantry after gaining air superiority.
- Start: you 2 Inf + 2 Mech; Eagle has about three times your properties.
- Limit: S052 none given / S010 21. Plan (S052): day 1 two T-Copters with mechs, then keep ferrying infantry east; fighters from day 5; trap his bomber; 2 medium tanks camp at home on a healing property; at least one more fighter than Eagle; then bomber for A-A, then the capture.
- Unlocks: "Resolve" song. Opens only after every other AW1 mission.
- S057 (GBA Level 22 Rivals!, 11-19 days; S020 says 21 for the perfect Speed): Eagle; build fighters and a T-Copter, no ground units; HQ capture by T-Copter. S010's limit 21 equals S020's GBA 21. Conflict: S057 says both sides start with almost nothing but factories and airports, S052 says you start with 2 Infantry and 2 Mechs (likely an RBC change). Unlock rule in GBA was Green Earth as Sami (S020); RBC needs every AW mission (S010, S031).
- Lines 3460-3515. Marker: `2 sources (S052 + S057 GBA)` on enemy, objective and air-superiority plan; limit `2 sources (S010 + S020 GBA)`; start units differ.

## 3. Challenge missions (AW1-X-01 .. 37)

Challenge needs the Classic/Casual campaign cleared and bought (1 coin) (S010, S052 m14). Own save file, Reset Turn disabled (S010). Coin multiplier 2.0 (S010). For each block: **Limit (S010)** is the 100-Speed target; **S052 hint** is any day count in S052's prose. IDs match Classic order. Unlock rewards for Challenge clears are not itemised by S010 except Reward Artwork 3 and the Gold medal for finishing the campaign (Gap 11).

### AW1-X-01 1 Tank Ops!
- Enemy Olaf. Fog no. Diff 3. Changes: the two Classic infantry are now mechs; you keep tank and APC alive plus a full-HP infantry/mech for the HQ.
- S057 (GBA Advance Level 1 It's War!, 6 days): suicide speed capture; only an infantry and a tank must survive; protect the APC at all costs; Rocket in the south. S052 says keep the tank and APC alive; limit 8 (S010) vs GBA 6, so RBC Challenge is looser.
- Win: HQ capture (block the bridge with APC and tank). Limit S010 8 (S052 none). Lines 3529-3549. Marker: `1 source` each.

### AW1-X-02 2 Copter Tactics!
- Enemy Olaf. Fog no. Diff 3. Changes: **no T-Copter**; you get an extra B-Copter. You defend first: two B-Copters kill his B-Copter, infantry hold cities with artillery behind, mechs vs tanks, shield your Medium Tank. Win by rout then (HQ rush removed).
- S057: no GBA equivalent (RBC-only opening mission).
- Limit S010 5. Lines 3550-3571. Marker: `1 source`.

### AW1-X-03 3 Fog of War
- Enemy Olaf. Fog yes. Diff 3. Changes: infantry -> mechs, one tank -> medium tank, extra medium tank beside the HQ. Same three hidden units (Artillery 2-3, Rocket 3-5, Lander).
- Plan: stay out of indirect range, lure the Medium Tank out, hit with indirects; S052 says this gives the "300-point" S rank (hints at earning Power/Technique, Conflict 5). Win HQ capture or rout.
- S057: no GBA equivalent (RBC-only opening mission).
- Limit S010 6. Lines 3572-3590. Marker: `1 source`.

### AW1-X-04 4 It's War!
- Enemy Olaf. Fog no. Diff 4. Changes: your southern Medium Tank is a Tank, **no A-A**; Olaf has a northern Medium Tank and a new southern Medium Tank.
- Plan: whole army north, HQ capture with the APC (protect it). S052 day-by-day plan finishes the capture **on day 10**.
- S057 (GBA Advance Level 1 It's War!, 6 days): the same Rocket-in-the-south suicide capture. S052's day-10 plan vs S010's 9 stays unresolved; GBA 6 is not comparable.
- Limit S010 9 (S052 plan day 10: Conflict 2). Lines 3591-3656. Marker: `1 source` (conflict).

### AW1-X-05 5 Gun Fighter!
- Enemy: Grit (S052 header says "Olaf", Conflict 4). Fog no. Diff 4. Changes: Grit +2 Tank and +1 Artillery west of the mountains; east: +1 Medium Tank, +1 Rocket, +1 Infantry; you lose tank, artillery and APC at the start.
- Plan: defend first: infantry wall, build 5 artillery, then a 3-tank/3-artillery strike on his artillery and two rockets; build an APC to capture the HQ.
- S057 (GBA Advance Level 2 Gunfighter!, 10 days): enemy is Grit and you build the army from scratch, so S052's header 'Olaf' is a slip (Conflict 4 resolved). GBA limit 10 vs RBC 15.
- Limit S010 15. Lines 3657-3696. Marker: `2 sources (S052 + S057 GBA)` on enemy Grit; limit `1 source (S010)`.

### AW1-X-06 6 Air Ace!
- Enemy Eagle. Fog no. Diff 4. Changes: +1 A-A for you; Eagle gets +5 B-Copters, +1 bomber, +1 tank.
- Plan: defend three turns, wall the copters with infantry/A-A, kill bombers and B-Copters first, kill the last bomber before landing. Win HQ capture **by day 8**.
- S057 (GBA Advance Level 3 Air Ace!, 6 days): Eagle; suicide speed T-Copter capture. S052 says capture by day 8 (= S010 8), GBA 6, so RBC is 2 days looser.
- Limit S010 8; S052 hint 8 (agree). Lines 3697-3730. Marker: `2 sources`.

### AW1-X-07 7A Max Strikes! (Andy)
- Enemy Olaf. Fog no. Diff 4. Changes: you have **half** the army (no 2 medium tanks, rocket, 2 mechs, 2nd sub); Olaf +1 battleship (all out of range day 1), +2 medium tanks, +2 rockets, a tank -> medium tank, 2 inf -> 2 mechs.
- Plan: HQ capture only. Build nothing days 1-2; lander SE out of range; subs sink battleships; tank-swap on land; build a sub day 3; APC to refuel subs; two infantry give margin.
- S057 (GBA Advance Level A4 Max Strikes!, 5-6 days): Olaf has a Rocket and a Medium Tank at his base, you have no time for a land force, APCs are used as battleship bait. Matches S052 (half army, build nothing early). GBA 6 vs RBC 7.
- Limit S010 7. Lines 3731-3805. Marker: `2 sources (S052 + S057 GBA)` on enemy and approach; limit `1 source (S010)`.

### AW1-X-08 7M Max Strikes! (Max)
- Enemy Olaf. Fog no. Diff 3. Changes: same units; Olaf trades 2 infantry for 2 mechs, +1 battleship, +1 medium tank. Hold back day 1; infantry wall right of artillery; from day 4 send a lander with mech + APC as an HQ insurance.
- Win rout or HQ. **S052 says 7 days for perfect speed; S010 6** (Conflict 1).
- S057 (GBA Advance Level M4 Max Strikes!, 4 days): rout in 4 days; you have no Rocket. S052 says 'same units' and a 7-day perfect speed (S010 6): conflict on the Rocket and on the day count; GBA 4 supports neither 6 nor 7.
- Lines 3807-3835. Marker: `1 source` (conflict).

### AW1-X-09 8A Max's Folly (Andy)
- Enemy Grit. Fog no. Diff 5. Changes: you have one fewer medium tank and tank, 2 mechs -> 2 infantry; Grit 2 artillery -> rockets, 1 tank -> medium tank.
- Plan: day 1 kill the artillery, stay out of the east rocket's range; day 2 rockets hit the medium tank; day 3 Max Force, infantry onto the mountain; day 4 kill the HQ-capturing infantry; survive the 6-day period.
- S057 (GBA Advance Level A5 Max's Folly?, 6 days): Grit has more indirects and his tank is a Medium Tank; no technique to worry about; stop the infantry capturing. Matches S052's changes and the 6-day limit.
- Limit S010 6; S052 hint 6 (agree). Lines 3836-3891. Marker: `2 sources (S052 + S057 GBA)` on unit changes, objective and limit (6 = S010 = S057).

### AW1-X-10 8M Sniper! (Max)
- Enemy Grit (+1 indirect range). Fog yes. Diff 5. Changes: new Medium Tank; the artillery E of the HQ is a Rocket; NE island holds a Missile (forest) and a Rocket (city).
- Plan: hidden Rocket 6 squares south of your tank, artillery 3S/3E, tank 2S/4E, A-A arrives; protect expensive units, use forests; B-Copter attacks the city Rocket from the south only.
- S057 (GBA Advance Level M5 Sniper!, 5 days): same capture day as normal; Grit's artillery near his base becomes a Rocket; ignore the Rocket on the middle city; no technique limit. Matches S052's changes. RBC limit 7 vs GBA 5.
- Limit S010 7. Lines 3893-3937. Marker: `2 sources (S052 + S057 GBA)` on unit changes; limit `1 source (S010)`.

### AW1-X-11 9A Olaf's Navy! (Andy)
- Enemy Olaf. Fog yes. Diff 4. Changes: you lose a tank, recon and infantry; extra Artillery on the southern bridge; his tank is a Medium Tank.
- Plan: HQ capture, Max recommended; Max Force on day 5; mech reveals the Rocket day 4.
- S057 (GBA Advance Level A6 Olaf's Navy!, 6 days): you have one less infantry, tank and recon; a big force from north and east; capture is easy, a full rout in 6 days is almost impossible. Exact match with S052's lost units. RBC limit 8 vs GBA 6.
- Limit S010 8. Lines 3938-3989. Marker: `2 sources (S052 + S057 GBA)` on the unit changes and win type; limit `1 source (S010)`.

### AW1-X-12 9M Blizzard Battle! (Max)
- Enemy Olaf. Fog not stated. Diff 6. Changes: you start with Medium Tank, Tank, 2 Inf, 2 Mech, APC; Olaf +1 Rocket and 2 mechs west of the river.
- Plan: kill the two mechs first; take the northern base; tanks on both bridges; take one city across the river.
- S057 (GBA Advance Level M6 Blizzard Battle!, 8 days): more enemy units from the north, Olaf near winning, one lost city on your side loses, mid tank and tank must stay undamaged. Matches S052. RBC limit 10 vs GBA 8.
- Limit S010 10. No video link in S052. Lines 3991-4030. Marker: `2 sources (S052 + S057 GBA)` on the changes and loss condition; limit `1 source (S010)`.

### AW1-X-13 10A Olaf's Sea Strike (Andy)
- Enemy Olaf. Fog yes. Diff 4. Changes: **no 2 HP T-Copter**; more Olaf units: battleship, lander, Medium Tank (from tank), tank, 2 infantry, 2 rockets on NE and SE forests; battleship on a reef NW.
- Plan: Andy; battleships stay on reefs; subs back to refuel day 6; reveal the north Rocket and battleship with a sub; lander capture.
- S057 (GBA Advance Level A7 Olaf's Sea Strike!, 7-9 days): fog-like; battleship in the NW reef, lander and two infantry north, Medium Tanks, Rockets in the east and north forests, extra ships. Matches S052's forces. RBC limit 11 vs GBA 9.
- Limit S010 11. Lines 4031-4073. Marker: `2 sources (S052 + S057 GBA)` on forces; limit `1 source (S010)`.

### AW1-X-14 10M History Lesson (Max)
- Enemy Grit. Fog yes. Diff 4. Changes: you lose 1 sub; gain a tank, an infantry, 2 mechs. Hidden: Rocket on the north forest, artillery S of the HQ, a tank and artillery on the central island.
- Plan: HQ capture, win the naval fight, sub kills the NE battleship.
- S057 (GBA Advance Level M7 History Lesson!, 5 days): hidden Rocket in the north forest of your land, artillery on the middle island, Battleship NE. Matches S052's hidden units. RBC limit 7 vs GBA 5.
- Limit S010 7. Lines 4075-4106. Marker: `2 sources (S052 + S057 GBA)` on hidden units; limit `1 source (S010)`.

### AW1-X-15 11 Sami's Debut!
- Enemy Eagle. Fog yes. Diff 5. Changes: you lose the bomber, 1 A-A, 1 B-Copter, 1 T-Copter; Eagle shows 2 B-Copters but defends with many extra air units (bomber, fighter, 3 B-Copters) and 2 Medium Tanks.
- Plan: preserve T-Copter, A-A and Missile; day 1 fighter weakens the B-Copter but **keep the A-A back for bombers**; day 2 Missile + A-A kill the bomber; advance as a group on forests; lure the Medium Tank for an HQ capture. Called the 3rd hardest Challenge mission by S052.
- S057 (GBA Advance Level 8 Sami's Debut!, 7-12+ days): fog; five bombers, a fighter, copters and a Medium Tank in the air force; keep the fighter, AA, T-Copter and infantry unscratched; Missile helps; limit probably longer than 12. RBC 13 fits. Matches S052's plan.
- Limit S010 13. Lines 4107-4167. Marker: `2 sources (S052 + S057 GBA)` on fog, forces and plan; limit `2 sources (S010 + S057 GBA, 12+)`.

### AW1-X-16 12 Kanbei Arrives!
- Enemy Kanbei. Fog no. Diff 6. Changes: one Rocket is an Artillery; Kanbei +2 artillery (front) and +2 tanks (back).
- Plan: mountains block tanks; Medium Tanks as bait just outside rocket range; kill 2-3 HP units instead of letting them heal; stay out of rocket range until tanks and artillery are dead.
- S057 (GBA Advance Level 9 Kanbei Arrives!, 5 days): Sami; suicide HQ capture with a transport slipped past Kanbei's huge force. S052's Challenge text describes a wave-clearing plan (Andy). The objective may differ in RBC; limit GBA 5 vs RBC 7. Unresolved.
- Limit S010 7. Lines 4168-4206. Marker: `1 source`.

### AW1-X-17 13 Mighty Kanbei!
- Enemy Kanbei. Fog no. Diff 7. Changes: Kanbei +2 tanks, +2 rockets, +1 artillery, mostly all at once on the east.
- Plan: block the eastern bridge; build many artillery; first days kill the south tank, east tank and east rocket; need 16,000G for a Medium Tank on day 2; APC + infantry for an **8-day HQ capture**.
- S057 (GBA Advance Level 10 Mighty Kanbei!, 6 days): Sami; bait Kanbei along the north road and slip an APC along the south road to capture. S052 also uses an APC and infantry for an HQ capture (8 days = S010 8). Agrees on the capture; GBA 6.
- Limit S010 8; S052 hint 8 (agree). Lines 4207-4273. Marker: `2 sources (S052 + S057 GBA)` on the APC capture; limit `2 sources (S052 + S010)`.

### AW1-X-18 14 Kanbei's Error?
- Enemy Kanbei. Fog **new in Challenge**. Diff 7. Changes: you get +1 A-A and +1 bomber; three straight days of air raids on your home island.
- Win: 15 properties before Kanbei; kill the infantry that threatens the 15th city. Max recommended.
- S057 (GBA Advance Level 11 Kanbei's Error?, 9 days): air raids on your base, Kanbei takes his last city by day 6, kill the infantry on the NE island by day 6, capture the NE cities. Matches S052. S057 does not mention fog (S052 says new in Challenge). RBC limit 11 vs GBA 9.
- Limit S010 11. Lines 4274-4335. Marker: `2 sources (S052 + S057 GBA)` on raids and the infantry; fog `1 source (S052)`.

### AW1-X-19 15 Divide & Conquer!
- Enemy Sonja. Fog yes. Diff 5. Changes: one fewer tank; a second hidden Rocket (left) plus the Classic one; extra tank and mech groups, a Medium Tank by the HQ; S052 notes the map opens without the old speed gates.
- Plan: reveal-then-kill pairs; move on forests; kill the infantry heading for your HQ.
- S057 (GBA Advance Level 12 Divide and Conquer!, 6 days): HQ capture with a tank, Medium Tank and APC racing north; two Rockets in the first curve, extra Rocket in the 3rd and 4th curves, artillery near the base. Agrees on the extra Rocket and HQ capture. RBC limit 10 vs GBA 6.
- Limit S010 10. Lines 4336-4399. Marker: `2 sources (S052 + S057 GBA)` on forces and HQ capture; limit `1 source (S010)`.

### AW1-X-20 16 Sami Marches On!
- Enemy Sonja. Fog yes. Diff 5. Changes: north tank -> Medium Tank, north artillery -> Rocket, +1 battleship, two tanks on the southern island at once. If Sonja takes the northern base and port (possible by day 4) she reaches 16 properties and wins.
- Plan: build 2 mechs a turn, take both islands; Double Time day 3; watch Sonja's property counter.
- S057 (GBA Advance Level 13 Sami Marches On!, 6 days): north artillery becomes a Rocket, a Medium Tank on the north island, a second battleship by the south island; Sonja builds ships and is about to take her bases; you need all north and south properties but one. Exact match with S052 and the 16-property loss. RBC limit 10 vs GBA 6.
- Limit S010 10. Lines 4400-4476. Marker: `2 sources (S052 + S057 GBA)` on changes and property race; limit `1 source (S010)`.

### AW1-X-21 17 Sonja's Goal!
- Enemy Sonja. Fog yes. Diff 7. Changes: extra bomber NW, extra B-Copter east, SE artillery is a Rocket; NE HQ defended by a Medium Tank.
- Plan: sub reveals the sub and Rocket; lander north with rocket and A-A; wall air units against the new fighter.
- S057 (GBA Advance Level 14 Sonja's Goal, 7 days): two bombers, three copters, a stationary fighter and Medium Tank by the base, two Rockets. Matches S052's extra bomber and copter. RBC limit 9 vs GBA 7.
- Limit S010 9. Lines 4477-4548. Marker: `2 sources (S052 + S057 GBA)` on forces; limit `1 source (S010)`.

### AW1-X-22 18A Captain Drake! (Andy)
- Enemy Drake. Fog not stated. Diff 6. Changes: no rocket for you; Drake +1 battleship and a second infantry on the central island.
- Win: 12 properties (NW, central, NE, SE island).
- S057 (GBA Advance Level A15 Captain Drake!, 9 days): extra battleship, a big army heading west to the SW island, take a SW city before it falls. Matches S052's +1 battleship. RBC limit 11 vs GBA 9.
- Limit S010 11. Lines 4549-4597. Marker: `2 sources (S052 + S057 GBA)` on the +1 battleship and race; limit `1 source (S010)`.

### AW1-X-23 18M Captain Drake! (Max)
- Enemy Drake. Diff 6. Changes: Drake 3 subs, 2 cruisers, **4 battleships**; your lander is sunk by the new battleship.
- S057 (GBA Advance Level M15 Captain Drake!, 4 days): destroy his navy; one extra battleship in the reef south of the west island; rain. Matches S052's 4 battleships. RBC limit 6 vs GBA 4.
- Limit S010 6. Lines 4599-4624. Marker: `2 sources (S052 + S057 GBA)` on the extra battleship; limit `1 source (S010)`.

### AW1-X-24 18S Captain Drake! (Sami)
- Enemy Drake. Diff 8. Changes: you get +1 cruiser; Drake has many more naval and land units; **15 properties**; only the four northern shoal tiles are safe to land on (a rocket hits the south ones). Defend about eight days.
- S057 (GBA Advance Level S15 Captain Drake!, 9 days): Drake adds a Rocket, three Medium Tanks, artillery in forests and a larger fleet; fog-of-war play; capture the last city by day 9. Matches S052's 'many more units'. RBC limit 18 vs GBA 9 (double).
- Limit S010 18. Lines 4625-4696. Marker: `2 sources (S052 + S057 GBA)` on the buildup; limit `1 source (S010)`.

### AW1-X-25 19A Naval Clash! (Andy)
- Enemy Drake. Diff 6. Changes: Drake +1 battleship and a cruiser in sight; a tank is a Medium Tank. Survive 10 days with the Missile.
- S057 (GBA Advance Level A16 Naval Clash!, 10 days): survive 10 days with the Missile alive; three Medium Tanks, more ships. Matches S052; limit 10 = S010 10.
- Limit S010 10. Lines 4697-4746. Marker: `2 sources (S052 + S057 GBA)` on survival and limit (10).

### AW1-X-26 19M Naval Clash! (Max)
- Enemy Drake. Diff 6. Changes: +1 medium tank north, the tank by the HQ is a Medium Tank; cruiser arrives end of day 2; Max Power on day 2.
- S057 (GBA Advance Level M16 Naval Clash!, 6 days): destroy all units; extra battleship in the reef east, Rocket and three Medium Tanks. Direction matches S052 (more Medium Tanks). RBC limit 8 vs GBA 6.
- Limit S010 8. Lines 4748-4799. Marker: `1 source`.

### AW1-X-27 19S Naval Clash! (Sami)
- Enemy Drake. Fog yes. Diff 7. Changes: more hidden enemies; the east-of-HQ artillery is now a Rocket; extra Medium Tank SE of it. **Losing either lander loses.** S052 lands 4 tanks and a rocket on day 6 after clearing 2 subs, cruiser, 2 battleships.
- S057 (GBA Advance Level S16 Naval Clash!, 6-10 days): base capture, no air units, fog-style land fight, Mechs, Rockets, Medium Tanks. S010's 9 sits inside GBA 6-10. Agrees on the direction.
- Limit S010 9. Lines 4800-4865. Marker: `2 sources (S052 + S057 GBA)` on enemy build; limit `2 sources (S010 + S057 GBA range)`.

### AW1-X-28 20A Wings of Victory! (Andy)
- Enemy Eagle. Fog **yes** (S052 says Classic had none). Diff 6. Changes: like Sami's Classic version, no NE bomber, tank by the HQ.
- S057 (GBA Advance Level A17 Wings of Victory!, 5-8 days): fog added, as in Sami's version; no NE bomber; capture the base, bait the two fighters. Matches S052. RBC limit 7 vs GBA 8 (range 5-8).
- Limit S010 7. Lines 4866-4916. Marker: `2 sources (S052 + S057 GBA)` on fog and the missing bomber.

### AW1-X-29 20M Wings of Victory! (Max)
- Enemy Eagle. Fog **new**. Diff 7. S052 states "Perfect S-Rank: 6 Days". Move vision units first.
- S057 (GBA Advance Level M17 Wings of Victory!, 4-6 days): fog added, destroy all of Eagle's units, finish by day 6. Matches S052 and S010 (6).
- Limit S010 6; S052 6 (agree). Lines 4918-4959. Marker: `3 sources (S052 + S010 + S057 GBA)` on fog and limit (6).

### AW1-X-30 20S Wings of Victory! (Sami)
- Enemy Eagle. Fog yes. Diff 8 ("hardest version" per S052). Changes: 2 tanks within range on day 1; third tank day 2; more bombers, A-A and medium tanks arriving days 3-7.
- S057 (GBA Advance Level S17 Wings of Victory!, 5 days): capture by day 5; extra NE bomber and three tanks through the NW pass. Matches S052's added tanks. RBC limit 8 vs GBA 5.
- Limit S010 8. Lines 4961-5018. Marker: `2 sources (S052 + S057 GBA)` on added units; limit `1 source (S010)`.

### AW1-X-31 21A Battle Mystery! (Andy)
- Enemy Drake. Fog yes. Diff 6. Changes: lander moved two reefs up, within battleship range; more Drake units; he also has 2 extra cruisers and a sub. Sink the hidden lander to win.
- S057 (GBA Advance Level A18 Battle Mystery!, 5 days): lander moved to the middle reef, a sub added in the SW, a battleship west of the middle bridge; the cruiser reveals the lander. Matches S052's moved lander and extra sub. RBC limit 7 vs GBA 5.
- Limit S010 7 (Classic 12; large change). Lines 5019-5073. Marker: `2 sources (S052 + S057 GBA)` on the moved lander; limit `1 source (S010)`.

### AW1-X-32 21M Battle Mystery! (Max)
- Enemy Drake. Fog **new**; 2 extra cruisers; a battleship (range 2-6) on the reef SE of the HQ covers the HQ. Diff 5.
- S057 (GBA Advance Level M18 Battle Mystery!, 7 days): fog added, east battleship moved within range of his base, extra Rocket. Matches S052's fog and battleship. RBC limit 11 vs GBA 7.
- Limit S010 11. Lines 5075-5126. Marker: `2 sources (S052 + S057 GBA)` on fog and the battleship; limit `1 source (S010)`.

### AW1-X-33 21S Battle Mystery! (Sami)
- Enemy Drake. Diff 7. Changes: extra A-A near your infantry; Drake has 2 battleships, 3 subs, 3 cruisers. Same goal: T-Copter the infantry out.
- S057 (GBA Advance Level S18 Battle Mystery!, 5-8 days): Drake gains two subs, a battleship and a cruiser; no technique penalty. Matches S052's larger navy. RBC limit 8 = GBA upper bound.
- Limit S010 8. Lines 5127-5158. Marker: `2 sources (S052 + S057 GBA)` on the larger navy and limit (8).

### AW1-X-34 22 Andy Times Two!
- Enemy Clone Andy; ally Eagle. Diff 7. Changes: you lose an APC; Clone has +1 battleship, +1 tank, +1 A-A, +1 Missile at the HQ.
- Plan: T-Copter mech to the HQ by day 6, block the bridge; Hyper Repair day 4; hold the mech until Clone uses his power.
- S057 (GBA Advance Level 19 Andy Times Two!, 5 days): Sami T-Copter capture relying on Eagle's AI. S052 plays Andy (Hyper Repair day 4). RBC limit 7 vs GBA 5.
- Limit S010 7. Lines 5159-5225. Marker: `1 source`.

### AW1-X-35 23 Enigma!
- Enemy Sturm. Fog **new**. Diff 9. Same units as Classic. Stay on forests and reefs, same plan as Classic.
- S057 (GBA Advance Level 20 Enigma!, 12-23 days): Sturm gains two Medium Tanks, a Rocket, infantry, Mechs and fog; Max still best; the limit 23 is close to S010's 22. S052 says 'same units as Classic', so there is a conflict on the added units (Conflict 14); fog agrees.
- Limit S010 22. Lines 5226-5268. Marker: `2 sources (S052 + S057 GBA)` on fog and Max; limit `2 sources (S010 22 + S057 23)`; added units conflict.

### AW1-X-36 24 The Final Battle!
- Enemy Sturm. Diff 10. Same COs. Sturm gets, on both left and right, +1 bomber, +1 medium tank, +2 infantry; in the middle +1 medium tank and +5 mechs. Andy must survive; build mechs to soak Meteor Strike. S052 recommends Max and Kanbei.
- S057 (GBA Advance Level 21 The Final Battle!, 9-10 days): Sturm masses more units; manage building across three COs. RBC limit 12/15 vs GBA 9-10.
- Limit S010 12 (Andy) / 15 (others). Lines 5269-5315. Marker: `1 source`.

### AW1-X-37 25 Rivals!
- Enemy Eagle. **Fog yes** (enemy ignores fog), no forests. Diff 10.
- Changes: you have one fewer infantry, +1 artillery, +1 tank; Eagle starts with a big air force (about 3 bombers, 6 B-Copters, 2 fighters in the first five days).
- Plan: pure defence first; 4 infantry day 1; never build a unit above 12,000G early; infantry walls; two missiles and A-A; no air force; late game one T-Copter and an APC; infantry capture the HQ.
- S057 (GBA Advance Level 22 Rivals!, 15+ days): fog; you start with two Mechs and an infantry; Eagle sends copters and bombers by air plus a ground wave each side, has four fighters waiting and a Missile NE of his airport; defend, then build a transport. Matches S052's fog and defence-first plan; S052 adds an artillery and a tank. RBC limit 35* vs GBA 15+.
- Limit S010 **35*** (asterisk unexplained) (Gap 2). Lines 5316-5419. Marker: `2 sources (S052 + S057 GBA)` on fog and defensive plan; limit `1 source (S010)`.

## 4. Conflicts

Status: **resolved** (evidence chosen), **narrowed** (likely answer, still needs a game check), **open**.

1. **7M Max Strikes (Max) limit.** S052 7 vs S010 6. **Open.** S057 (GBA 3-4 days) does not decide it; take 6 as the target (the S010 number is the stricter).
2. **X-04 It's War (Challenge).** S052's plan completes on day 10, S010 says 9. **Open.** S057's Advance figure (6) is not comparable to RBC.
3. **C-28 20A Classic fog.** **Resolved: no fog in Classic.** S052 m11.20, S020 (GBA) and S057 (GBA, "there isn't any fog of war") agree; S052 m10.20 is the outlier. Challenge 20A has fog (S052 + S057 Advance).
4. **X-05 header.** **Resolved: slip.** The enemy is Grit (S057 Advance Gunfighter, S052 text and Classic).
5. **Challenge scoring.** S010: Power and Technique are automatic 100 in AW1 Challenge. S052 prose treats them as earned. **Narrowed to S010**: S057 says Advance Campaign has no technique penalty and only speed matters. Treat Challenge S rank as a Speed-only target, verify on the first Challenge result screen. (Likely not an RBC change from GBA.)
6. **Unlock rules for 15-17.** **Resolved for RBC: no gate.** S052 m10.15 says the Sonja missions open without the Kanbei 8/10/12-day clears, S040 agrees; S057 and S020 confirm that the gate existed in the GBA (flowchart image is GBA). So RBC changed the rule, and 15-17 sit on the main path (mandatory by inference; confirm the mission order in game).
7. **Olaf's Sea Strike unlock.** S010: selecting Max Strikes (Andy) opens 8A, 9A and 10A. GBA (S020 and S057): Olaf's Sea Strike followed a **rout** of Olaf's Navy (and a rout also gives Olaf in the Final Battle). S052 silent. **Narrowed: likely an RBC change** (RBC Olaf is a start CO per S010 shop list and Final Battle picks are free), but no RBC source states it. To confirm: clear 9A by HQ capture and see if 10A opens.
8. **CO recommendations (not facts).** 12: S052 Andy vs S023 and S057 Max (Max leads 2 to 1). 23: S052 and S057 Max vs S023 Sami (Max leads). 24: S052 Max + Kanbei/Eagle, S057 agrees (Eagle best right side, Max and Kanbei strong, Sami weakest, Olaf decent). 11: S052 Andy or Max, S057 Max.
9. **Mission 6 emphasis.** S057 agrees with S052 (T-Copter HQ capture, kill the bomber first). S023's neutral-base framing is not in S057 or S052. **Resolved: S052 + S057 plan.**
10. **Count of S010 rows.** Extraction count only. Closed.
11. **Final Battle limit by CO.** S052 12 (Kanbei) / 13 others; S010 12 for Andy and Kanbei, 13 for the rest. **Open.** S057 gives 6-15 and no per-CO rule. Which pick sets the limit is still unknown.
12. **Sturm's campaign stats.** S057 (GBA): +20% attack, -20% defence; S010 RBC: 130% attack / 80% defence for Campaign Sturm. **Open, likely a small RBC change**; not route-critical.
13. **Final Battle scoring owner.** S057 (GBA): Technique and Power count for Andy only. S010: on multi-army maps the army that completes the objective is scored. **Open**; safe play is to let Andy's army take the kill turn.
14. **Enigma Challenge units.** S052: "same units as Classic"; S057 Advance: two extra Medium Tanks, a Rocket, infantry and Mechs. **Open.**
15. **Rivals start units.** S052 Classic: 2 Infantry + 2 Mechs; S057 GBA normal: almost nothing but production buildings. **Open, likely an RBC change.** Unlock rule moved from 'Green Earth as Sami' (S020) to 'every AW mission' (S010, S031).
16. **Mission 15 win type.** S057 allows HQ capture by day 6; S052/S023 describe a rout. **Narrowed: both probably work** in RBC.
17. **18S fog.** S052 silent; S057 implies fog (hide in forests and reefs, 'FOW tactics' in Advance). **Narrowed to fog yes**, verify.

## 5. Missables and order

- Nothing is permanently missable in the AW1 Classic campaign per S010/S031: skipped alternates open after The Final Battle. Rivals requires **every** main and alternate map cleared.
- First-pass choices: mission 7 (Andy or Max) and, in 18-21, which CO version to play. The unplayed ones come back later.
- S052 gives **no** recommended ordering. The cleanest plan from S010/S031: finish the campaign once on either branch, then clear the missing branch's three missions and the unplayed CO versions of 18-21 for Rivals. You need Grit bought for the Final Battle left slot; he opens from either 10A or 10M.
- CO purchases (900 coins each): Grit (10A or 10M), Kanbei (14), Sonja (17), Eagle (20), Drake (21), Clone Andy (24); Nell needs every AW1 stage; Challenge Campaign (1 coin) after the Final Battle; Alt. Colors after Enigma (300); Dossier (300).
- Challenge campaign: needs the Classic/Casual clear, own save, Reset Turn disabled. Whether missed alternates and Rivals work the same way in Challenge is not stated.

## 6. Gaps

1. S052 gives no Challenge speed-limit lines; S010 is the only source for most. S057's Advance figures are lower and do not substitute.
2. Rivals: S010 gives 21 (Classic, matches GBA S020's 21) and 35* (Challenge, asterisk unexplained; S057 Advance 15+).
3. Rout versus HQ-capture availability on many maps is inferred from prose; S057 confirms capture on 15 and 23 (GBA); check Intel Terms in game.
4. Whether missions 15-17 appear in order for everyone: resolved to 'no gate' (Conflict 6), still check in game.
5. How the A/M/S choice for 18-21 is shown, and whether all three versions are needed for Rivals (S010 says every mission).
6. Fog status: 18M yes (GBA, S020 + S057), 18S likely yes, 21S yes (S020), 12/9M no mention. Verify in game.
7. Exact win terms: 8A/9A resolved (S057: stop the capture; 6 days); 14's extra air-force kill looks like Power only (S057); 18M rout, 23 rout or HQ (S057).
8. Enemy pre-deployed lists are only in S052 for missions 1, 2, 4, 5 (S057 adds partial hidden-unit lists for GBA 5M, 7A, 12, 13, 14, 16S, 17M, 17S, 18A and others, GBA only); reinforcement schedules are not given in S052 or S057.
9. Whether Field Training is mandatory or scored.
10. S052's Challenge text has no S-rank day count for most maps.
11. Which unlock rewards fire on Challenge clears.
12. Which CO pick sets the Final Battle limit.
13. Whether the GBA 'Days' ranges in S057 hold in RBC (they appear looser in RBC; do not use).
