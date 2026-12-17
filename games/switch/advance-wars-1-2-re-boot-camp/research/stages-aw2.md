# Stages: Advance Wars 2 (Black Hole Rising) campaigns, Classic and Challenge

Scope: RBC 1.0.0 (Switch), both AW2 campaign modes. Built only from the local library, no web fetches. Written in the project's own words. Raw text of the primary source is at S052 line numbers below (file `source-notes/raw/S052-yoyoyoshi-rbc-walkthrough-p01.md`).

Sources and how they are used:
- **S052** (YoyoYoshi walkthrough v3.6): mission order, COs, forces, plans, labs, unlock text. Gives few numeric S-rank limits.
- **S010** (Wars World News, independent): the AW2 speed-limit table (`S010-c2-00`), campaign overview (`S010-c0`), unlock list (`S010-unlockables-and-secrets`). It is the main source of speed limits.
- **S021** (LP Archive, **GBA** hard campaign): only for structure that RBC sources show is unchanged. Always tagged "GBA".
- **S022** (Ludo.guide, derived from S052): not used as evidence. The Challenge page days/limits text was checked for extraction slips; none found in scope.
- **S053** (lars, GBA AW2 Guide and Walkthrough v1.4, independent of S052): the normal campaign, mission by mission, with the author's own S-rank run (days, scores). Its hard-campaign section is an empty template apart from the mission index. Always tagged "GBA".
- **S054** (Clark James / Translucent_Air, GBA AW2 S-Rank Walkthrough v0.23, independent of S052): the fastest 300-point run per mission, normal and hard campaign, plus the scoring formulas. Always tagged "GBA". Its day figures are records (earliest possible S-rank), not speed limits.

Mode mapping (confirmed from S053/S054, see section 1): GBA normal campaign = RBC Classic; GBA hard campaign = RBC Challenge. RBC's Casual column in S010 has no GBA counterpart.

Agreement marker, per mission:
- `2 sources (S052 + S053/S054 GBA)`: S052 (RBC) and at least one of the independent GBA guides agree on the facts that matter for routing (army, CO, lab role, objective, a limit or deadline). More sources are listed by name, e.g. `3 sources (S052 + S010 + S053/S054 GBA)`; S021 (GBA hard) counts when named.
- `1 source (S052)`: only S052 backs the objective, forces and unlock role. Where S010 supplies the speed limit alone, that is stated in the Speed line ("speed: S010 only").
- A GBA guide agreeing is not proof for RBC: where a rule could have changed in the remake (scoring, lab capture, fog), the Conflicts table says so.
- Plans stay S052 text; the "GBA check" and "Fastest S-rank plan (S054, GBA)" lines are cross-checks and speed records, not RBC-tested routes.

Speed limits: S010 numbers are "S-rank speed limit in days" (full 100 Speed points). S010 notes that limits of 34 or more days effectively get one extra day. S052 rarely states a limit; its few numbers are listed and compared. S053 and S054 give no limits either, but their scores fix some exactly. Speed loses 100/(3 x limit) per day over the limit, rounded down (S054), reaching 0 at four times the limit, so a run that finishes N days with a known Speed score pins the limit. That derivation is used for Cleanup, Show Stopper, Sensei's Return, Hot Pursuit and Final Front (section 7).

## 1. Campaign structure

- **Mission count.** Classic: 34 missions (AW2-C-01 to AW2-C-34, S052 m12.01 to m12.34). Challenge: 34 missions (AW2-X-01 to AW2-X-34, S052 m13.01 to m13.34). S010's table has 37 rows, which is 34 plus the 3 that exist in only one mode.
- **Challenge swaps three Orange Star missions.** Classic-only: Cleanup, Flak Attack, Lash Out. Challenge-only: Mountain Ops, Sea for All, POW Rescue (S010 table shows "--" for these in the other mode; S021 GBA says the hard campaign's three new missions replace Flak Attack, Lash Out and Cleanup respectively). The other 31 missions exist in both, in the same order of names, but the maps and unit placements differ in Challenge (S010: "alternative layouts"; S052 describes each).
- **GBA mode mapping, confirmed (S053/S054).** GBA normal = RBC Classic and GBA hard = RBC Challenge, on four independent points: (1) S053's hard index lists the Orange Star set Border Skirmish, Orange Dawn, Andy's Time, Mountain Ops, Sea for All, POW Rescue, Test of Time, Liberation, with no Cleanup, Flak Attack or Lash Out, exactly S010's Challenge column; (2) S054's hard section includes Sea for All (Andy vs Hawke), which exists only in Challenge; (3) S054 states "Orange Star lab map: Flak Attack (Campaign) / Andy's Time (Hard Campaign)" and puts the hard-campaign city two spaces north of the west mini-cannon, S010's [2,15]; (4) S054's hard intro says layouts are rearranged and Power and Technique "can no longer be taken for granted", matching S010's Challenge formulas. S054's classic records also sit under S010's Classic limits and its Show Stopper and Factory Blues evidence matches the Classic column, not Casual (section 7).
- **Chapters by army (S052 order):** Orange Star 1-8 (Classic) / 1-8 (Challenge), Blue Moon 9-16, Gold Comet 17-24, Green Earth 25-32, Black Hole 33-34. Black Hole has only Hot Pursuit and Final Front.
- **Non-linear (S010):** unlocked missions can be played in any order; side (lab) missions open through hidden objectives on other maps. S021 (GBA) describes the unlock rhythm: clear two missions of an army and the next three of that army open; a found lab map adds the army's lab mission to the choices. S053 and S054 (GBA normal) add no gating text. RBC's exact gating is not spelled out in S052, S010, S053 or S054 (see Gaps). S053's hard index is only a title list; it calls the Blue Moon hard mission "T Minus 16" where S052 and S010 say T Minus 15, a GBA-only title slip or variant with no routing effect.
- **Labs, one per army (S052, S010, S021, S053 and S054 agree on the pairing).** A neutral "lab map" city on one mission unlocks that army's lab mission; clearing the lab mission lets that army's COs deploy Neotanks in later missions (S010: Neotanks for OS from Test of Time, BM from Neotanks?!, GC from Sea of Hope, GE from Danger Times Nine).

| Army | Lab-map mission (capture the city) | Lab mission unlocked | Neotanks for |
|---|---|---|---|
| Orange Star, Classic | Flak Attack (island neutral city, the one just north of your HQ, reachable on day 1; S052, S021, S053 GBA) | Test of Time | Orange Star |
| Orange Star, Challenge | Andy's Time, city at [2,15], just north of the west mini-cannon (S010, S052, S054 GBA) | Test of Time | Orange Star |
| Blue Moon | Toy Box, city at [3,8], SW one-tile island (S010, S052; S053 GBA: odd island south of centre) | Neotanks?! | Blue Moon |
| Gold Comet | Showstopper, city at [6,8], far SW (S010, S052; S053/S054 GBA: west one of the two south-west cities) | Sea of Hope | Gold Comet |
| Green Earth | Sinking Feeling, city at [0,9], south of the two NW-island cities (S010, S052; S053/S054 GBA: southernmost city of the western island) | Danger Times Nine | Green Earth |

- **Test of Time in Classic vs Challenge.** Classic: the lab map is in Flak Attack, so the mission is optional and sits at star rating 3. S010 lists only the Challenge unlock tile; the Classic Flak Attack unlock is S052 plus S021 (GBA). Challenge: Flak Attack does not exist, so the lab map moves to Andy's Time. Capturing the tile and winning Andy's Time unlocks Test of Time (S010).
- **Hidden-mission unlock rule, GBA wrinkle (S054).** On GBA the Flak Attack city is optional: the lab map and Test of Time are granted when Flak Attack is completed whether or not you took the city. The other four lab cities must be captured. S052 and S010 say nothing about RBC making Flak Attack optional, so keep capturing it (it is a day-1 grab for the mech, S053); if RBC does grant it anyway, a missed Flak Attack city costs nothing.
- **Classic Orange Star flow (S052):** Cleanup, Border Skirmish, Orange Dawn, then a choice of three star-2 missions (Flak Attack, Lash Out, Andy's Time). Capturing Flak Attack's lab map opens Test of Time (star 3). Liberation is the finale of the chapter. S052, S053 and S054 do not say whether Liberation needs Test of Time or the other options cleared (see Gaps); S053 only recommends Blue Moon before Gold Comet.
- **Challenge Orange Star flow:** Border Skirmish, Orange Dawn, Andy's Time (lab map), then Mountain Ops, Sea for All, POW Rescue and Test of Time as four choices (GBA S021 says the same four options appear after Andy's Time, then Liberation, and that all four were cleared before Liberation). Cleanup is gone and the very first mission is Border Skirmish. S053's hard index (updated in its v1.4 from a reader's report) lists exactly this order, and S054's pending note that the hard Andy's Time lab run costs one extra day fits the same flow.
- **Challenge rules (S010):** time limits may be shorter, unit placements harder, "Reset Turn" disabled, 2.0x coin multiplier (Classic 1.1x). Scoring: Speed within the limit; Power needs destroying 5% of enemy units built in one turn (rounded up), against 10% in Classic; Technique needs losing under 30% of built units (Classic: 20%). Challenge formulas: Power = 50 + 1000 x (destroyed in one turn / enemy built); Technique = 130 - 100 x (lost / built). **Two Week Test always awards 100 in all three categories (S010; S053's GBA run scored Technique 75, so verify).** Rank S is 280-300.
- **Scoring cross-check (S054, GBA normal and hard).** S054 gives the same Classic formulas independently: Power needs 1:10 of the enemy units built (the Intel > Status "Units" figure, which never drops when units die), counted as the most destroyed on one day, otherwise floor(ratio x 1000); Technique needs losses at or under 2:10 of your units built, otherwise 120 minus the floor percentage; Speed as in the note above. Extras that matter for planning: units killed by capturing an HQ do not count toward Power; Black Hole structures (cannons, lasers) never count; a destroyed joined unit adds 1 to Lost but counts as all its parts in Units, which helps Technique; building extra units late raises your Units total and so helps Technique; in Black Hole missions the army completing the objective is the scoring army (S010 says the same), otherwise the army that moves first that day. Rank bands in S054 are A 250-279, B 200-249, C 1-199; S010 lists A from 240. Only S (280-300) matters for this guide.
- **Unlock of the Challenge campaign itself (S010):** buy "Challenge Campaign 2" in Hachi's shop for 2 points after clearing the AW2 campaign on Casual or Classic. Challenge has its own save file and records its own scores.
- **Hidden multi-army missions** (Great Sea Battle, Hot Pursuit, Final Front, Factory Blues, T Minus 15, Hunt's End, Sea of Hope, Duty and others) let the owner assign several COs; recommended picks are listed per mission.

## 2. Classic campaign (AW2-C)

Format per mission: S052 lines (full turn-by-turn), COs, win, fog, forces/warnings, lab or hidden objective, speed (S010 Classic, S052), plan, unlock, marker. "Stars" are S052's difficulty stars.

### Orange Star

**AW2-C-01 Cleanup** (m12.01, S052 lines 5541-5647). Andy vs Flak. Stars 1. No fog.
- Win: kill both enemy infantry or capture the enemy HQ. Forces: OS 3 infantry + APC vs 2 BH infantry. Tutorial.
- Speed: S010 8, and S054's scoring example fixes Cleanup's limit at 8 days (day 15 scores 71). S052's "no more than 5 days" is a hint, not the limit (resolved, section 5). S052's own walkthrough wins on day 4.
- Plan: push everything east, use the APC to move infantry faster, double up on the lead infantry; stay out of its attack range to strike first.
- Unlock: nothing material (S010: an easter-egg dialogue for running every unit out of fuel). Classic only.
- `2 sources (S052 + S053/S054 GBA)`; speed limit 8: S010 + S054.
- GBA check: S053 agrees (Andy vs Flak, 3 infantry + APC vs 2 infantry, no properties, rout). S053's own run took 4 days.
- Fastest S-rank plan (S054, GBA): 4 days (S010 limit 8, consistent). All infantry and the APC run east on day 1; the APC blunts the first attack and lures their infantry into reach of yours; kill on days 3-4.

**AW2-C-02 Border Skirmish** (m12.02, 5648-5776). Sami vs Flak. Stars 1. No fog.
- Win: not stated; rout or HQ. Forces: OS 1 infantry, mech, APC, artillery, tank vs BH 2 infantry, APC, 3 tanks. Teaches terrain and healing.
- Plan: kill the first tank with mech + tank on day 1, then hold the bridge with tank in front, artillery behind, mech beside; do not lose a unit.
- Speed: S010 8. S052 gives none (turn-by-turn ends day 7).
- Unlock: none listed. `2 sources (S052 + S053/S054 GBA)`; speed: S010 8, GBA records 4 and 6 are inside it.
- GBA check: S053 agrees on Sami vs Flak and the tanks, infantry and APC to be killed in that order; its run took 6 days.
- Fastest S-rank plan (S054, GBA): 4 days (S010 limit 8, consistent). Kill a tank with mech then tank on day 1; the APC drops infantry in the forest next to the enemy HQ on day 2; artillery and a tank decoy pull the tanks away; capture the HQ on day 3 with a mech blockade guarding damaged units.

**AW2-C-03 Orange Dawn** (m12.03, 5777-5903). Max vs Flak. Stars 1. No fog.
- Win: rout or HQ. Forces: OS 1 infantry, artillery, 2 tanks, medium tank, transport copter, 2 battle copters vs BH 2 infantry, 2 tanks, 2 medium tanks, battle copter.
- Warning: kill the enemy battle copter first; S052 notes the HQ gets left open later (a transport copter HQ grab is an option).
- Plan: copters hit the copter and medium tank, hold the bridges with the medium tank in front; finishes day 5 in S052's turn-by-turn.
- Speed: S010 6. Consistent with S052's day 5 finish and with S053's 5-day run.
- Unlock: opens the three star-2 Orange Star missions. S010: Orange Star Theme and four other music items. `2 sources (S052 + S053/S054 GBA)`; speed: S010 6, records 4 and 5 are inside it.
- GBA check: S053 agrees (Max vs Flak, two medium tanks, battle copters, rout).
- Fastest S-rank plan (S054, GBA): 4 days (S010 limit 6, consistent). Weaken the medium tanks with the two battle copters, use Max's artillery, keep the transport copter as bait and kill infantry last.

**AW2-C-04 Flak Attack** (m12.04, 5904-6033). Max vs Flak. Stars 2. No fog.
- Win: rout (enemy air force). Forces: OS 1 infantry, mech, A-Air, rocket, missile, transport copter vs BH 1 infantry, tank, 4 battle copters, fighter, 2 bombers.
- **Lab map:** the neutral city on the player's island. Capture with the mech or infantry to unlock the hidden Test of Time mission (S052; S021 GBA confirms the lab map is in Flak Attack).
- Plan: day 1 defensive with A-Air shielding the missile; day 2 hit bombers first then copters; Max's Super Power on day 3 cleans up. Flak uses his Super on day 2 for nothing if you hit hard.
- Speed: S010 8. S052 none.
- Unlock: Test of Time (via lab map). S010: Flak wallpaper (Classic only).
- `3 sources (S052 + S021 + S053/S054 GBA)` (lab role).
- GBA check: S053 agrees (Max vs Flak, rout of the air force) and puts the lab city just north of your HQ, capturable on day 1. S054 adds that on GBA the capture is optional: the lab map and Test of Time are granted on completing Flak Attack regardless. S052 and S010 do not say that RBC does the same, so still capture the city.
- Fastest S-rank plan (S054, GBA): 3 days (S010 limit 8, consistent). Kill the first battle copter with an anti-air, ring the weak copter with anti-airs, charge the CO Power by day 2 and use it to wipe the bombers; capture the city only if you want the dialogue early.

**AW2-C-05 Lash Out** (m12.05, 6034-6204). Sami vs Lash. Stars 2. No fog. **Timed mission.**
- Win: rout or HQ capture. Hard limit: 7 days, because Flak arrives on day 7 (S052). Forces: OS 3 mechs, APC, artillery, 2 tanks, rocket, lander, sub, cruiser, battleship vs BH 3 infantry, 2 A-Air, rocket, sub, cruiser. Naval tutorial.
- Warning: Lash goes for your transports; the transport copter must survive (park it in the cruiser).
- Plan: clear the navy first, land troops on the east shore and take the HQ, using Sami's Victory March if needed. S052's walkthrough ends on day 7.
- Speed: S010 7, equals the 7-day limit. `3 sources (S052 + S010 + S053/S054 GBA)` (7-day limit).
- Unlock: S010: Lash wallpaper (Classic only).
- GBA check: S053 agrees (Sami vs Lash, "7 days max or the mission is failed", own run 6 days; the single factory in the north-west must be blocked with APC, transport copter and mechs because Lash's infantry reach it first).
- Fastest S-rank plan (S054, GBA): 3 days (S010 limit 7, consistent). Feed the sub and indirect units to the enemy to charge the Super CO Power, bait the cruiser so the transport copter can carry a mech to the HQ on day 2, Super on day 3. This is an HQ-capture win; S053 routs instead.

**AW2-C-06 Andy's Time** (m12.06, 6205-6403). Andy vs Flak. Stars 2. No fog.
- Win: destroy the Black Cannon (S053 and S054 both finish this way; S052 does not state it). Forces: OS 1 infantry, transport copter, no BH units at start. Black Cannon: 5 damage to the highest-HP unit in a large range (S052: about 82 squares, 99 HP).
- Plan: stay out of the cannon's range; take the middle and northwest factories (transport copter reaches them before Flak); flank Flak's factory; rockets can shell the cannon.
- Speed: S010 12. S052 none.
- Unlock: S010 easter egg for building a Neotank. Classic lab map is not here (it is in Flak Attack); in Challenge it is (see AW2-X-03).
- `2 sources (S052 + S053/S054 GBA)`; speed: S010 12, records 7 (S054) and 11 (S053) are inside it.
- GBA check: S053 agrees (Andy vs Flak, Flak builds only infantry, a lone city west of the cannon can be taken out of range, one medium tank plus indirects kill the cannon). Neither GBA source has a lab here in the normal campaign; S054 places that lab in the hard campaign only, matching S010.
- Fastest S-rank plan (S054, GBA): 7 days (S010 limit 12, consistent). Transport copter drops infantry on the north-west city; take the base nearest the cannon on day 1, walk an artillery toward the cannon on days 2-6 while guarding it, rockets from the captured base by day 6, recon handles infantry, block Flak's base with the copter early; bomber-free.

**AW2-C-07 Test of Time** (m12.07, 6404-6531). Andy vs Flak. Stars 3. **Fog (first fog map).** Hidden mission, unlocked by Flak Attack's lab map.
- Win: capture the secret lab or rout. **7-day hard limit** (S052 and S021 GBA both say seven days). Forces: OS 1 infantry, mech, APC, recon, A-Air, tank, medium tank, artillery, rocket vs BH 2 infantry, recon, APC, A-Air, artillery, rocket, lander. Hidden artillery, rocket and lander in the east forest; two threats in the north.
- Plan: move in groups; infantry/mech on mountains for +3 vision; find and kill the hidden indirects before the lab push.
- Speed: S010 7 (equals the day limit). S052 turn-by-turn ends day 4.
- Unlock: Neotanks for Orange Star (S010). S010 easter egg: win by rout.
- `3 sources (S052 + S010 + S053/S054 GBA)` (7 days: S052 + S010 + S021 + S053; Neotank unlock: S010).
- GBA check: S053 agrees (Andy vs Flak, fog, "7 days max or the mission is failed", hidden indirect units in a north forest and the east forests near the HQ, lander in the reef).
- Fastest S-rank plan (S054, GBA): 3 days (S010 limit 7, consistent), won by rout, so the lab is not needed. Infantry lure; kill anti-air and artillery on day 1; rockets cover the bridge; recon, anti-air, tank and mech with APC flush out the long-range units; a tank spots the lander in the reef.

**AW2-C-08 Liberation** (m12.08, 6532-6628). Andy, Max or Sami vs Flak. Stars 4. No fog.
- Win: destroy the pipeline seam (also stops the BH factory). Forces: start with BH factory behind a pipe, property split 3 factories OS vs 1 BH plus 11 neutral.
- Plan: take the neutral airport and the base below it, block the three factory doors, rush the seam; take eastern cities for income if the win will take over ten days.
- Speed: S010 15. S052 none.
- Unlock: finishes Orange Star. S010: Flak CO (shop), Orange Star National Anthem, BH Super CO Power track, Factory Domination track.
- `3 sources (S052 + S010 + S053/S054 GBA)`; objective and CO choice.
- GBA check: S053 agrees (Max recommended, Sami or Andy fine; a bomber on the 100-HP pipe seam; block the factory; own run 13 days). Nothing in S053 or S054 says Liberation needs other Orange Star missions cleared.
- Fastest S-rank plan (S054, GBA): Max 6 days, Andy or Sami 7 days (S010 limit 15, consistent). Capture the airport, have a bomber out by day 5 before the enemy missiles can get into position, keep anti-air from moving up, kill the mech and artillery by the factory, battle copter on day 6 (Andy and Sami).

### Blue Moon

**AW2-C-09 Toy Box** (m12.09, 6629-6701). Olaf vs Lash. Stars 3. No fog.
- Win: not stated. Forces: no predeployed units (bases only). Lash comes over rivers and mountains toward undefended cities.
- **Lab map:** the neutral city on the small SW island, nearest the enemy HQ (S010: [3,8]; S021 GBA confirms). Capturing it and winning unlocks Neotanks?!.
- Plan: guard the mountain passes, take the east fast with infantry from the two right bases, take the middle base, then tanks, anti-air, artillery. Lose at most two units.
- Speed: S010 18. S052 states "20 or less", then "16 days" for the plan; 20 is S010's Casual figure. S053's run (16 days, 100 Speed) and S054's 10-day record both fit inside 18 (resolved, section 5). S052 has a separate video for a faster no-lab run, but S054's 10 days already includes the lab.
- Unlock: lab map, Neotanks?!. S010: Blue Moon Theme.
- `3 sources (S052 + S010 + S053/S054 GBA)` (lab role; limit 18 not contradicted).
- GBA check: S053 agrees (Olaf vs Lash, no predeployed units, infantry from both bases day 1-2, lab city on the odd island south of the map centre). S054 captures the lab city inside its 10-day record, so the lab costs no S-rank.
- Fastest S-rank plan (S054, GBA): 10 days (S010 limit 18, consistent). Cripple the infantry nearest the enemy base with a tank while it is on the road so it returns and blocks deployment; capture the HQ with infantry; take the lab city; destroy at least two units in one day for Power.

**AW2-C-10 Tanks!!!** (m12.10, 6702-6761). Grit vs Adder. Stars 2. No fog (pre-deployed only).
- Forces: BM 2 infantry, 4 recon, 2 artillery, 4 rockets vs BH 4 mech, 4 recon, 12 medium tanks. 4 missile silos.
- Plan: sit in the mountains, rockets and artillery hit advancing medium tanks from day 2, kill mechs first, recon for spotting; silos (3 damage each, also hurts your units, never below 1 HP) via the eastern infantry.
- Speed: S010 8, confirmed by S053 ("8 days (maximum limit)"). S052 none.
- Unlock: S010 Adder wallpaper. `3 sources (S052 + S010 + S053/S054 GBA)` (8-day limit; BH medium-tank count differs, section 5).
- GBA check: S053 agrees on Grit vs Adder, your 2 infantry, 4 recon, 2 artillery, 4 rockets, the 4 silos and the 4 mechs; it counts only 8 BH medium tanks where S052 lists 12 (section 5).
- Fastest S-rank plan (S054, GBA): 5 days (a safer 6-day line is also given; S010 limit 8, consistent). Lure the medium tanks south then north by revealing and hiding the nearest recons, kill the four mechs on days 2-3, use the central silo with rockets and the northern artillery so damaged medium tanks join, fire silos on days 4-6.

**AW2-C-11 Reclamation** (m12.11, 6762-6809). Colin vs Lash. Stars 2. No fog.
- Forces: none at start. Colin's units are cheap. Lash builds APC and infantry early and rushes both airports.
- Plan: mass infantry, take the neutral factory and the middle airport, add a few medium tanks vs A-Air and tanks, battle copters for finishing.
- Speed: S010 17 (S053's run: 16 days at 100 Speed). S052 none.
- Unlock: S010 Colin wallpaper and theme. `2 sources (S052 + S053/S054 GBA)`; speed: S010 17.
- GBA check: S053 agrees (Colin vs Lash, infantry first, then APC + infantry, take the base and airports, HQ capture or rout both end it).
- Fastest S-rank plan (S054, GBA): 7 days (S010 limit 17, consistent). March an APC with infantry into the thinly guarded enemy HQ with a recon escort and kill the one infantry unit that can block.

**AW2-C-12 Neotanks?!** (m12.12, 6810-6865). Olaf, Grit or Colin vs Lash (S052 header says Flak, text says Lash; GBA S021 says Lash). Stars 4. No fog.
- **Hidden mission** from Toy Box's lab map. Win: capture the BH lab (northeast) within 15 days (S052; S010 speed 14).
- Forces: BH 2 medium tanks, rocket. 8 missile silos, 3 BM factories, 13 neutral cities.
- Plan: pick Grit. Send missiles into Lash's troops near the lab and the northwest; APC infantry take a neutral base partway to the lab, then tanks escort the capture.
- Unlock: Neotanks for Blue Moon (S010). `3 sources (S052 + S010 + S053/S054 GBA)` (role, enemy CO Lash, lab win; S021 also Lash).
- GBA check: S053 agrees on Lash (so S052's "Flak" header is a slip), Colin recommended with Grit or Olaf, "15 days" (the mission limit; S010's 14 is the S-rank day), three infantry on day 1, silos fired at the target, 14 cities, 8 factories, 1 airport. S053 counts 6 silos where S052 says 8 (S053's table is not exhaustive). S053 calls the target the HQ; S052 and S054 call it the lab.
- Fastest S-rank plan (S054, GBA): Colin 8 days, Grit or Olaf 9 (S010 limit 14, consistent). Four infantry on day 1, three work the missile silos on chosen days, one takes the lab by APC; silos plus tank and recon destroy the rockets and both medium tanks.

**AW2-C-13 T Minus 15** (m12.13, 6866-6944). Olaf and Andy vs Flak. Stars 3. No fog. Three fronts.
- Win: capture the eight cities / finish by day 15 (S052; S021 GBA also says eight cities). Forces: north OS 1 APC, 4 battle copters, fighter, bomber (Andy) and BM infantry/mechs/tanks vs BH; central BM 2 tanks, 4 medium tanks vs BH 4 tanks, 4 medium tanks, 4 A-Air, 3 rockets, 2 missiles; south BM 2 mechs, 3 A-Air, rocket vs BH rocket, 2 medium tanks, 2 neotanks, 5 battle copters, 3 bombers.
- Plan: Andy's bombers break both pipeline seams in the east; Andy's fighter or bomber blocks the south neotanks; leave BM infantry and mechs unhurt until city capture. S052 says a day 11 finish is possible via the middle push.
- Speed: S010 15, matches S052's day 15 target.
- Unlock: S010 Flak's Theme and a reinforcements track. `3 sources (S052 + S010 + S053/S054 GBA)` (15 days; S021 and S053: eight cities).
- GBA check: S053 agrees (Olaf and Andy; Andy has only air units; Olaf's two infantry and two mechs must capture the eight cities around the missile, and destroying every enemy unit is not enough without them; own run 14 days).
- Fastest S-rank plan (S054, GBA): 9 days (S010 limit 15, consistent). Pull the vulnerable southern units east, push west breaking both east pipe seams so anti-air can go south, Andy's fighter heads east then south to guard Olaf's anti-air, use APC to soak anti-air hits.

**AW2-C-14 Two-Week Test** (m12.14, 6945-6994). Colin vs Lash. Stars 4. No fog.
- Win: survive 14 days. Lash has far more units and bases. Forces: none at start for you. Chokepoint two squares wide.
- Plan: two early infantry for the three bases and nearby cities, wall at the chokepoint with infantry in front, anti-air and artillery behind, avoid indirect range.
- Speed: S010 15, but S010 states this mission always awards full Speed, Power and Technique. S021 and S053 (GBA) confirm the 14-day survive remit. S053's GBA run scored Technique 75 (rank A), so the free-100 rule is RBC-only or S010's; treat it as to be confirmed.
- Unlock: Colin CO (S010). `3 sources (S052 + S010 + S053 GBA)`; scoring rule disagrees (section 5).
- Not in S054. S053 tip: replace the front tank before it dies, because losses cost Technique; do not advance past the bottleneck south-east of your HQ.

**AW2-C-15 Nature Walk** (m12.15, 6995-7069). Grit vs Lash. Stars 4. **Fog.**
- Win: move any unit onto Blue Moon's own HQ at the north end; lose if Lash captures it (corrected at Stage 4: S052 sends a tank, recon or APC there, which cannot capture; S053 sends a recon to stand on it; S021 GBA quotes the briefing). S052's start-property table (8 silos) repeats Neotanks?!'s and its map shows none. Forces: BM 2 infantry, mech, 2 recon, 2 APC, A-Air, 4 tanks, medium tank, 4 artillery, 2 rockets vs BH 2 infantry, 2 mechs, 4 recon, 6 tanks, medium tank, A-Air, 3 artillery, rocket. 3 Black Cannons, units hide in forests, 8 silos.
- Plan: stay in forest, out of sight, since cannons only hit what the enemy sees; recons and tanks move first for vision; sneak a tank, recon or APC to the HQ.
- Speed: S010 15. S052 none.
- Unlock: S010 Lash's Theme. `2 sources (S052 + S053/S054 GBA)`; speed: S010 15, records 6 (S054) and 8-9 (S053) are inside it.
- GBA check: S053 agrees (Grit vs Lash, play in forests so cannons never see you, a recon walks to the enemy HQ; own run 8-9 days). S053's header does not flag fog; S052 does (Challenge text says it is "still" fog), so fog is kept. S053 lists 2 medium tanks and 20 units for you where S052 lists 1 and 19.
- Fastest S-rank plan (S054, GBA): 6 days (S010 limit 15, consistent). Tank plus decoy toward the enemy HQ with long-range support; kill the tank, recon and artillery on day 1 for Power; handle advancers on days 3-4 slowly so Lash's CO Power does not fire on day 3; medium tank and anti-air draw Black Cannon fire.

**AW2-C-16 Factory Blues** (m12.16, 7070-7130). Grit and Max vs Lash per header. Stars 5. No fog. Two allied armies (BM, OS).
- Win: destroy the pipeline seam (S052, S053). Text recommends Colin (BM, owns the bases) and Max (OS) and mentions "Sami has the predeployed units"; header says Grit and Max. Resolved to Colin + Max by S053 and S054 (section 5).
- Plan: wall with weak units in front, strong behind, block Lash's factory doors, take airports and silos, use Olaf's tanks to break the seam (S052).
- Speed: S010 18. S052 none.
- Unlock: Lash CO, Blue Moon National Anthem, BH CO Power track, maps Pay Dirt, Banker Hills, Big Daddy, Lock Ridge (S010).
- `3 sources (S052 + S053/S054 GBA)`; speed: S010 18, S053's 16-day run at 100 Speed fits 18 (not Casual's 15).
- GBA check: S053 agrees (Colin recommended, Grit or Olaf possible; Max recommended, Sami or Andy possible; Lash; do not fire silos until Lash has built expensive units; block her factory; copters with Max take the seam). S054's note: clear The Hunt's End before this mission to be allowed a Gold Comet CO as the second army.
- Fastest S-rank plan (S054, GBA): 8 days with Colin, still pending in S054 (S010 limit 18, consistent).

### Gold Comet

**AW2-C-17 Silo Scramble** (m12.17, 7131-7182). Kanbei vs Flak. Stars 3. No fog.
- Win: not stated; HQ capture counts (S010 easter egg for HQ win). 10 silos in the middle. Forces: none predeployed.
- Plan: race to the middle silos and bases with fast troops, fire on massed groups, two transport copters, charge SW toward the HQ and camp on enemy bases.
- Speed: S010 19. S052 none. S052 gives a "race to the middle" plan only.
- Unlock: S010 easter-egg dialogue. `2 sources (S052 + S053/S054 GBA)`; speed: S010 19 (S053's run: 18 days at 100 Speed).
- GBA check: S053 agrees (Kanbei vs Flak, 10 silos, 6 factories, 3 ports; hold the silos until Flak has built expensive units; capture the ports for funds). S054 wins by HQ capture, so that win is valid.
- Fastest S-rank plan (S054, GBA): 10 days (S010 limit 19, consistent). Pass day 1 to bank funds, weaken the HQ defenders with recon, infantry by APC and silo shots, capture the HQ while a recon blockades.

**AW2-C-18 Showstopper** (m12.18, 7183-7229). Sonja vs Adder. Stars 5. Fog (S053 and S021 GBA; S052 does not say).
- Forces: BH 1 infantry, 2 mechs, 4 recon, 2 tanks, medium tank, A-Air, APC, T-copter, 2 artillery, 4 rockets, 5 battle copters, 2 bombers; mini-cannons in the north; a battleship and sub in each lake.
- **Lab map:** the southwest city (S010 [6,8]; S021 GBA). Lab capture unlocks Sea of Hope. S052 has videos both with and without the lab; S054's 16-day record includes the lab city, well inside the limit.
- Plan: infantry wall in front, tanks, A-Air, recon and artillery behind; rockets kill mini-cannons from range; shift west by day 12 and take both ports for subs.
- Speed: S010 23, confirmed by S053: its 24-day run scored 99 Speed, which a 23-day limit gives and Casual's 25 would not. S052 none.
- Unlock: Adder's Theme (S010), Sea of Hope. `4 sources (S052 + S010 + S021 + S053/S054 GBA)` (lab; limit 23 confirmed).
- GBA check: S053 agrees (Sonja vs Adder, fog, lab = the west-most natural city of the two south-west of the Black Cannon). S054's lab city is "the western city of the pair nearest the southern shoal". S054 wins by capturing the HQ and ignoring the mini-cannons.
- Fastest S-rank plan (S054, GBA): 16 days (S010 limit 23, consistent). Five infantry grab properties, two anti-air + medium tank + two tanks meet the first wave, split into three prongs; two landers carry a tank and anti-air pair and loaded APCs to the southern shoal for an HQ raid; lure the enemy medium tank away twice to reach the lab city.

**AW2-C-19 Sensei's Return** (m12.19, 7230-7270). Sensei vs Adder. Stars 3. No fog.
- Fog: S053 flags it (S052 and S010 do not); treat it as a fog map until seen. Plan: land infantry on the eastern peninsula under battle copter cover, take the neutral base and arm a tank in the south, expect indirects and infantry in the western forest, missiles in the northeast.
- Speed: S010 18. S052 none.
- Unlock: S010 Sensei wallpaper and theme. `2 sources (S052 + S053/S054 GBA)`; limit 18: S010 + S053 (19 days scored 99 Speed).
- GBA check: S053 agrees (Sensei vs Adder, battle copters are Sensei's strength, a tank on each flank for Adder's anti-air, an artillery for the western cities, Adder hides a missile near his HQ around day 10-12).
- Fastest S-rank plan (S054, GBA): 7 days (S010 limit 18, consistent). Day 1 pass; two transport copters with infantry paratroopers storm the enemy HQ; recons kill the infantry.

**AW2-C-20 Sea of Hope** (m12.20, 7271-7322). Sami plus Kanbei, Sonja or Sensei vs Adder. Stars 5. No fog.
- **Hidden mission** from Showstopper's lab map (S052 calls it secret mission 20).
- Plan: pick Sensei. Adder's CO powers add movement; bait his air force with infantry and APCs; battleships hit the most expensive units; keep one bomber; Sami's battleships will die eventually.
- Speed: S010 18. S052 none.
- Unlock: Neotanks for Gold Comet (S010). `3 sources (S052 + S010 + S053 GBA)` (hidden role; CO pick disagrees, section 5).
- GBA check: S053 agrees on the army (Sami's battleships plus one of Kanbei, Sonja or Sensei; Adder has no factory; transport copters take the airport and port on the island north; skip the sea fight, bring a copter with infantry around day 13-14, then bombers). S053 recommends Kanbei; S052 and S021 (GBA hard) recommend Sensei. Not in S054.

**AW2-C-21 Duty & Honor** (m12.21, 7323-7351). Kanbei vs Adder. Stars 4. No fog (pre-deployed only).
- Laser cannons fire on every even turn; kill them from range with rockets then mechs. BH infantry and mechs start capturing your cities on day 5 and could finish by day 11.
- Plan: tanks east, stay out of BH indirect range, use the bridge, Super Power to roll them.
- Speed: S010 14. S052 says speed is not on your side; none stated.
- Unlock: S010 Gold Comet Theme. `2 sources (S052 + S053/S054 GBA)`; speed: S010 14, S053's 14-day run at 100 Speed agrees.
- GBA check: S053 agrees (Kanbei vs Adder, lasers on even days, kill the north-west laser with artillery placed in range the day after it fires, south-east laser with mechs then rockets). S053 says the enemy's ten north-east captures finish on day 10 and you lose if none of the capturers has been damaged by then; S052 says day 11. Use day 10 until seen.
- Fastest S-rank plan (S054, GBA): 10 days (S010 limit 14, consistent). APCs the only units in laser line; mech and rockets kill the lasers early; fight from allied cities; indirects handle the stragglers.

**AW2-C-22 A Mirror Darkly** (m12.22, 7352-7403). Sonja vs Lash. Stars 4. No fog. Pre-deployed only.
- Forces: YC 5 mechs, 2 recon, 2 APC, 3 tanks, 4 artillery, 9 rockets vs BH 3 infantry, 3 mechs, 2 recon, 2 APC, 4 tanks, 9 medium tanks, 2 neotanks, 2 artillery, 2 rockets, 2 A-Air.
- Plan: defensive: medium tank always on the HQ, rocket hidden in forest, indirects shoot rockets and artillery first, hold mechs and central tanks until Lash is nearly spent (about day 7).
- Speed: S010 12. S052 none.
- Unlock: none listed. `2 sources (S052 + S053 GBA)`; speed: S010 12, S053's 12-day run at 100 Speed.
- GBA check: S053 agrees (Sonja vs Lash, 10 cities, no factories; mechs on mountains for vision, a rocket each side of the HQ, APCs to resupply). New detail: Lash wins by standing any unit on your HQ, so never leave it empty. Not in S054.

**AW2-C-23 Foul Play** (m12.23, 7404-7472). Sensei vs Adder. Stars 5. No fog.
- Win: destroy the three mini-cannons. Forces: YC 3 infantry, 3 transport copters, 3 battle copters, 5 bombers vs BH a very large land army.
- Plan: send the air force to break the seams to reach the northern base; first CO power should be the Super (it spawns infantry in the NE cities for the missiles); an APC refuels the bombers for the mini-cannons.
- Speed: S010 12. S052 none.
- Unlock: Sensei CO (S010). `2 sources (S052 + S053/S054 GBA)`; speed: S010 12, records 6 (S054) and 10 (S053).
- GBA check: S053 agrees (Sensei vs Adder, send three or more bombers north to break the pipes, rest of the southern army pushes east firing silos). S054 confirms the win: all three mini-cannons destroyed.
- Fastest S-rank plan (S054, GBA): 6 days (S010 limit 12, consistent). Break the pipe seams with artillery and bombers; medium tank and tank hold the mountain gaps; one bomber pair stops the silos and helps Power, three battle-copter + bomber pairs each kill one mini-cannon; kill five or more units on day 6.

**AW2-C-24 The Hunt's End** (m12.24, 7473-7573). Sensei and Max vs Adder. Stars 5. No fog.
- Win: destroy the pipeline seam (guarded by a mini-cannon). Three mini-cannons on one island, Adder has 3-4 bases and a factory.
- Plan: S052 gives a day-by-day plan (infantry plus APC and lander for Sensei, Max to the northwest island); Sensei's bomber kills the cannon and then the seam. For high Power, kill many units in one go with the army that hits the seam.
- Speed: S010 21. S052 none.
- Unlock: Adder CO, Gold Comet National Anthem, CO Power track, maps Nest Egg, Lost Basin, Risky Vale, Pipe Maze (S010). Completes Gold Comet.
- `3 sources (S052 + S010 + S053/S054 GBA)` (seam objective; CO pick disagrees, section 5).
- GBA check: S053 agrees (Adder; Kanbei recommended with Sonja or Sensei; Max recommended with Sami or Andy; seam by bombers and copters).
- Fastest S-rank plan (S054, GBA): Sonja 11 days (S010 limit 21, consistent). One infantry takes neutral properties heading east; one battleship kills the north-east mini-cannon on the way, then the seam; tanks and anti-air stop invaders; Sonja is used because battleships kill structures cheapest; Sami recommended as the second CO.

### Green Earth

**AW2-C-25 Sea Fortress** (m12.25, 7574-7608). Eagle vs Hawke. Stars 5. No fog.
- Win: destroy all 8 cannons. Day 1 advance out of fighter range, day 2 fighters vs fighters and copter kills, day 4 assault with bombers in front, Super CO Power for the front mini-cannons. Lose at most two units.
- Speed: S010 8. S052 none.
- Unlock: Hawke's Theme (S010). `2 sources (S052 + S053/S054 GBA)`; speed: S010 8, S054 4.
- GBA check: S053 agrees (Eagle vs Hawke, predeployed, Super CO Power when attacking the main island; bombers are the key unit).
- Fastest S-rank plan (S054, GBA): 4 days (S010 limit 8, consistent). Advance while crippling battle copters, fighters and cruisers, destroy the westernmost mini-cannons by day 3, Lightning Strike on day 3 to put bombers and copters in reach of the rest on day 4, fighters blockade and absorb anti-air.

**AW2-C-26 Drake's Dilemma** (m12.26, 7609-7675). Drake (and Kanbei) vs Hawke. Stars 4. No fog.
- Fog: S053 flags it and S054's plan relies on sub vision; S052 does not say, treat as fog. Win: destroy the Black Cannons (GBA S021 and S053: two). Two rockets in forests east and south of the east cannon; subs spot, 1-2 battleships go south; hurt many units with the other battleships for full Power. Kanbei holds the line with recon, infantry, artillery.
- Speed: S010 16. S052 none.
- Unlock: Green Earth Theme (S010). `2 sources (S052 + S053/S054 GBA)`; speed: S010 16, S054 8 (S053's speed line is inconsistent, section 5).
- GBA check: S053 agrees (Drake builds battleships, subs and cruisers are scouts, Kanbei holds and builds tanks; a rocket and two artillery west, a rocket north-east, a rocket east of the cannons; neotanks from about day 15).
- Fastest S-rank plan (S054, GBA): 8 days (S010 limit 16, consistent). Two battleships go south and kill the Black Cannons from reefs, others wait in reefs, subs give vision, cruisers and one sub feed Hawke's rockets to fill Drake's power bar, Typhoon, then kill units near Kanbei with a tank and three with battleships.

**AW2-C-27 Sinking Feeling** (m12.27, 7676-7726). Jess vs Lash. Stars 6. No fog.
- Win: sink the nine unfueled battleships. **Lab map:** southern of the two NW-island cities, reached by lander (S052; S010 [0,9]; S021 GBA). Unlocks Danger Times Nine.
- Plan: keep the predeployed units alive as bait, keep churning aircraft, medium tanks in front with artillery and rockets behind, two A-Air up north; build artillery and battleships to sink the fleet; lose no more than 6 units for full Technique.
- Speed: S010 15, matches S052's "win in 15 days".
- Unlock: Danger Times Nine; S010 Jess wallpaper and theme. `4 sources (S052 + S010 + S053/S054 GBA)` (lab city, 15-day limit).
- GBA check: S053 agrees (Jess vs Lash, nine unfueled battleships, "15 days, 17 max", lab = southernmost city of the western island by lander, anti-air bait on day 1). S054's 11-day record captures that city on days 8-9. S054 also kills mini-cannons on that island, which S052 does not mention.
- Fastest S-rank plan (S054, GBA): 11 days (S010 limit 15, consistent). Take the nearest port on day 1, battleship on day 3, lander on day 4, second battleship on day 7; tanks screen, infantry and APC decoy, artillery breaks the enemy encasement; south base by day 6; CO power to remove far units, then to sink the fleet.

**AW2-C-28 Danger Times Nine** (m12.28, 7727-7764). Jess, Eagle or Drake vs Hawke. Stars 6. **Fog.**
- **Hidden mission** from Sinking Feeling's lab map. Win: capture the enemy lab, 10-day mission limit, so win by day 9 (S052; S010 speed 9).
- Plan: Eagle for battle copters is the efficient pick (S052, Challenge text). Anti-air and battle copter from the west base, infantry and recon from the middle, do not build from the east base until units reach it. Lose at most two units.
- Unlock: Neotanks for Green Earth (S010). `3 sources (S052 + S010 + S053 GBA)` (role; limit 9 vs S053's "ten days", section 5).
- GBA check: S053 agrees (Eagle recommended, or Jess and Drake; capture the lab by bomber kill-all or by transport copter; bombers only after the first units; bomb the north-east pipe). S053's header omits fog, which S052 states, so fog is kept. Not in S054.

**AW2-C-29 To The Rescue** (m12.29, 7765-7859). Eagle (plus pre-placed Sami) vs Adder. Stars 5. No fog.
- Win: destroy all four laser cannons (S053 and S054 both end that way; S052 only says save Sami's force). Forces: GE 1 infantry, APC, recon, 2 A-Air, transport copter, 3 battle copters, 2 fighters, 2 bombers; OS 3 mechs, APC, A-Air, missile, rocket; BH very many units. Laser cannons fire every day.
- Plan: race west, kill the southern forces first, fighters vs bombers, A-Air and copters vs copters, bombers vs anti-air, then kill the missile and rocket; S052 expects a win around day 8. Adder's Sidewinder extends movement by 2.
- Speed: S010 11. S052 hint: about day 8.
- Unlock: none listed. `2 sources (S052 + S053/S054 GBA)`; speed: S010 11, records 5-6.
- GBA check: S053 agrees (Eagle plus Sami, laser cannons in four directions, Lightning Strike on day 3, bombers on the lasers; own run 6 days).
- Fastest S-rank plan (S054, GBA): 5 days (S010 limit 11, consistent). All Eagle's units north vs the eastern air force except one fighter west vs the southern force; then split land and air, mobilise Sami toward Eagle's backup while keeping indirects out of air range; last laser dies to a bomber on day 5.

**AW2-C-30 Navy vs Air** (m12.30, 7860-7925). Drake vs Hawke. Stars 5. No fog.
- Forces: GE 2 infantry, A-Air, 3 cruisers (plus lander) vs BH 6 battle copters. Becomes a build map from day 6.
- Plan: capture neutral bases, keep cruisers out of copter range until they come at you (day 4), then kill the copters with A-Air and cruisers by day 6, then ship anti-air and tanks to the mainland with Drake's Super.
- Speed: S010 28. S052 none.
- Unlock: none listed. `2 sources (S052 + S053/S054 GBA)`; speed: S010 28, records 10 (S054) and 20 (S053, 100 Speed).
- GBA check: S053 agrees (Drake vs Hawke, six battle copters, many infantry for the big south island, artillery and rockets for the south-east bottleneck; S053 finished within 20 days at 100 Speed).
- Fastest S-rank plan (S054, GBA): 10 days (S010 limit 28, consistent), won by HQ capture. Lander with anti-air and infantry plus all cruisers; kill the air force, take the airport nearest the enemy HQ, then the HQ; two fighters protect the capture; destroy as few units as possible after day 5 so Hawke's CO power never fires (needs exact enemy moves from day 5).

**AW2-C-31 Rain of Fire** (m12.31, 7926-7982). Jess vs Hawke. Stars 5. No fog.
- Volcano. Attack from the north, the south has many mechs; build four infantry and an APC in the first two days; use tanks plus a couple of medium tanks; plan on 17-18 days.
- Speed: S010 22. S052 gives an expected clear time of 17-18, not a limit; S053's 20-day run kept 100 Speed, which fits 22. Hazard (S053): lava stones land in two alternating patterns, one on even days and one on odd days, on named tiles around the volcano and bridges; keep units off them.
- Unlock: Jess CO (S010). `2 sources (S052 + S053/S054 GBA)`; speed: S010 22, no conflict.
- GBA check: S053 agrees (Jess vs Hawke; take the two south bases first, tanks plus a few medium tanks, enemy mostly goes south). S054 shows an HQ capture is a valid win.
- Fastest S-rank plan (S054, GBA): 9 days (S010 limit 22, consistent). APC with infantry east then north to the enemy HQ with six recons plowing the way.

**AW2-C-32 Great Sea Battle** (m12.32, 7983-8094). Eagle, Max and Sensei (or Kanbei) vs Hawke. Stars 7. No fog. Three armies.
- Plan: S052 skips the sea war, wins on the north land front with Max and Eagle, uses Sensei for the central-east island; destroy the seam with Sensei for the best speed (lowest power), Eagle for medium, Max for slowest and highest power. Uses missiles sparingly; the north Black Cannon is dangerous for Eagle's non-infantry. S052 expects a long game (25+ days to cross the bridges).
- Speed: S010 25. S052 none.
- Unlock: Hawke CO, Green Earth National Anthem, Super CO Power track, maps Long Road, The Trident, Crossroad, Knotted Keys (S010).
- `3 sources (S052 + S010 + S053/S054 GBA)` (limit 25 confirmed; CO pick, section 5).
- GBA check: S053 agrees (Eagle, Max or Sami, Kanbei; limit 25, S053 ran 25 days at 100 Speed; seam by Eagle's bombers or Kanbei's rockets from the south). S053 does not recommend Sensei or Sonja; S052 and S054 use Sensei.
- Fastest S-rank plan (S054, GBA): Eagle + Sami + Sensei 13 days, still pending in S054 (S010 limit 25, consistent).

### Black Hole

**AW2-C-33 Hot Pursuit** (m12.33, 8095-8139). Any three COs vs Sturm. Stars 7. No fog.
- Win: destroy the 3 Black Cannons. BM gets 12 properties, OS and GE 10. Recommended: Grit middle, Andy left, Eagle right.
- Plan: Grit builds infantry then artillery every turn; Andy clears his side including the navy; Eagle masses artillery and sends help to Grit after about day 10; then rockets, artillery and air hit the cannons.
- Speed: S010 21. S052's "win in 23 days" is wrong: both S053 scores (24 days gives 96 Speed, 32 days gives 83) work out to a 21-day limit exactly (resolved, section 5).
- Unlock: Black Hole National Anthem, maps The Ring, Strong Land, Wyrm's Eye, Heartland (S010). `3 sources (S052 + S010 + S053/S054 GBA)`; limit 21 confirmed.
- GBA check: S053 agrees (Grit in the middle with rockets; Andy and a navy CO on the sides; Grit's Super Snipe kills all Black Cannons in one turn; Sturm's Meteor hits whatever is bunched, so bunch decoys). Grit is the one CO all sources need.
- Fastest S-rank plan (S054, GBA): Grit with Jess and Max, 10 days (S010 limit 21, consistent). Rockets kill the mini-cannons that block the path to the Black Cannons; Grit's artillery and rocket group goes to the second CO's side and wipes the western navy in one day; medium tanks from the other two COs draw cannon fire; Kanbei, if used, must be the third CO.

**AW2-C-34 Final Front** (m12.34, 8140-8207). Three COs vs Sturm. Stars 8. No fog.
- Deathray fires every 7 days, 5 damage to allied units in its path. S052 mentions a 30-day limit. Header lists BM + OS + GE COs (Colin, Max, Eagle); text recommends Eagle (middle), Max (left), Kanbei (right), which does not match the header (section 5).
- Plan: infantry on all three fronts to grab properties, then Eagle's air force pushes the Deathray after the first firing while Max and Kanbei hold their flanks; build extra units at the end for Technique.
- Speed: S010 25, confirmed by S053 ("max number of days for perfect speed: 25"; its 26-day run scored 99). S052's 30 is the mission limit, not the speed target (resolved).
- Unlock: Hachi's Theme, Black Hole's Theme, Final Front! track (S010); finishing the campaign unlocks Sturm (S010) and counts toward Hachi.
- `3 sources (S052 + S010 + S053/S054 GBA)`; limit 25; CO picks and Deathray objective.
- GBA check: S053 agrees on the three-CO layout of S052's header (Colin middle, Max right, Eagle left) and S053's 10-day strategy kills the Deathray with Colin's bomber on the way past the Black Cannons. The Deathray is the real objective (S053 and S054), not the cannons. S052's text pick (Eagle middle, Kanbei, Max) has no GBA backing.
- Fastest S-rank plan (S054, GBA): Colin centre, Max and Eagle at the sides, 9 days (S010 limit 25, consistent). A bomber from the central army flies north and kills the Deathray while dodging its fire; Colin is needed because only he can have a bomber by day 3; battle copters and a fighter secure Power; each side army builds one bomber and infantry; Kanbei, if used, must command the west army.

## 3. Challenge campaign (AW2-X)

Same format. Speeds are S010 Challenge column. S052's Challenge text is mostly a diff against the Classic version plus the changed plan.

### Orange Star

**AW2-X-01 Border Skirmish** (m13.01, S052 lines 8217-8252). Sami vs Flak. Stars 3. Fog (GBA S021; not stated by S052).
- Forces: much larger than Classic (medium tank, artillery, rocket, 2 mechs, recon, tank, battle copters, anti-airs on your side).
- Plan: set up behind the river on day 1, day 2 copters and medium tank hit his advance, then indirects fire first for days 3-6 on his anti-airs, artillery and medium tank before crossing.
- Speed: S010 10 (Classic 8).
- Unlock: none listed. `2 sources (S052 + S053 GBA)`; speed: S010 only; GBA S021 and S053's hard index confirm this is the opening hard mission.

**AW2-X-02 Orange Dawn** (m13.02, 8253-8280). Max vs Flak. Stars 4. No fog.
- Much larger map than Classic; no predeployed units; a laser cannon. Day 1 two infantry; use APC to take the port early, build one battleship to kill the laser cannon, tanks and recons; then bases in the far northeast, lander for tanks.
- Speed: S010 34* (asterisk unexplained; 34-plus limits get one extra day per S010, so effectively 35).
- Unlock: Orange Star Theme and four other music items (S010). `2 sources (S052 + S054 GBA)`; speed: S010 34*, GBA record 15.
- GBA check: S054 agrees (no predeployed units, APC on day 1, laser fire to avoid). Fastest S-rank plan (S054, GBA hard): 15 days (S010 Challenge 34*, consistent; the record is far under it, so the asterisk looks like a generous limit). Capture the nearest port with access to the inner channel, medium tank guards it, lander carries infantry in an APC and a second medium tank to the enemy HQ area, two medium tanks kill two units the same day.

**AW2-X-03 Andy's Time** (m13.03, 8281-8301). Andy vs Flak. Stars 3. No fog.
- **Lab map:** city just north of the west mini-cannon, [2,15] (S010 + S052 + S021 GBA). Capture it and clear the mission to unlock Test of Time.
- Versus Classic: Flak starts with two bases next to the cannon, two extra laser cannons, and the middle base is now in the Black Cannon's range; the west can be reached by bridges.
- Plan: transport copter to the northwest base, build artillery there to shell the cannon (three shots), build copters and tanks for kills on the east for full Power.
- Speed: S010 17 (Classic 12).
- Unlock: Test of Time (via lab map). `4 sources (S052 + S010 + S021 + S054 GBA)`.
- GBA check: S054 states the Orange Star lab map is in Andy's Time in the hard campaign (Flak Attack in the normal one) and puts the city 2 spaces north of the western mini-cannon, the same place as S010's [2,15]. The mission ends by destroying the Black Cannon with a bomber.
- Fastest S-rank plan (S054, GBA hard): 8 days, or 9 with the lab city (S010 Challenge 17, consistent). Transport copter drops infantry on the north-west city, bomber out on day 5 (day 4 without the lab), kept out of cannon range, kills the infantry on the southern bridge on day 7, then hits the cannon on days 8 and 9.

**AW2-X-04 Mountain Ops** (m13.04, 8302-8338). Sami vs Lash. Stars 4. No fog stated. Challenge-only (replaces Lash Out).
- Black Cannon with a large range shapes the plan. Infantry on cheap units only into its range; north: mechs, artillery and a medium tank; south: two infantry per turn outnumber Lash, capture the neutral base after the cannon dies. Sami's CO power moves foot soldiers; add APCs and medium tanks.
- Speed: S010 19. Not in S052; S021 GBA says this is not the lab mission.
- `3 sources (slot: S052 + S021 + S053 GBA index; speed: S010)`; objective detail 1 source (S052).

**AW2-X-05 Sea for All** (m13.05, 8339-8357). Andy vs Hawke. Stars 3. No fog stated. Challenge-only (replaces Cleanup).
- Quick mission. Build no naval units; build battle copters from the middle airport nearest Hawke from day 1; fighter only if Hawke builds one; bomber only for cruisers. Keep copters out of cruiser range and planes out of fighter range so Hawke comes to you.
- Speed: S010 8.
- Unlock: Hawke wallpaper, only here (S010). `3 sources (S052 + S010 + S054 GBA)` (slot, speed, artwork unlock; opponent Hawke).
- Fastest S-rank plan (S054, GBA hard): 5 days (S010 limit 8, consistent). Pass day 1, deploy a cruiser from the east port on day 2 and kill a battle copter on day 3, fighters from the airport on the smallest island, finish the bomber and the rest on day 5. This uses a ship and fighters where S052 says no naval units and battle copters; both are plans, not a rules conflict.

**AW2-X-06 POW Rescue** (m13.06, 8358-8393). Max vs Adder. Stars 4. **Fog.** Challenge-only (replaces Flak Attack).
- Plan: stay grouped, recon near the front, use copters on day 2, tanks and indirects to kill the northwest mini-cannon on days 4-5, then the next cannon from north and south; mechs on the mountains to find the rest.
- Speed: S010 17.
- Unlock: none listed. `3 sources (slot: S052 + S021 + S053 GBA index; speed: S010)`; objective detail 1 source (S052).

**AW2-X-07 Test of Time** (m13.07, 8394-8410). Andy vs Flak. Stars 5. Fog implied (vision tips; S052 does not say it outright). Hidden mission via Andy's Time.
- Plan: use the orange city and the square northwest of it for formations; snipe the battleship then the medium tanks; kill the hidden rocket and capture the lab; ignore the two northern hidden artillery.
- Speed: S010 7 (day limit assumed the same as Classic; not stated in S052 Challenge text).
- Unlock: Neotanks for Orange Star (S010). `3 sources (S052 + S010 + S021/S053 GBA)` (role; limit 7 assumed from Classic).

**AW2-X-08 Liberation** (m13.08, 8411-8435). One OS CO (S052 recommends Max) vs Flak. Stars 8. No fog.
- Plan: S052 says do not fight in the west; move infantry north, capture the neutral base between HQ and the seam, build a medium tank at the base next to the seam to kill it.
- Speed: S010 12 (Classic 15).
- Unlock: Flak CO, Orange Star National Anthem and tracks (S010). `1 source (S052)`; speed: S010 only; S054 lists a pending 9-day Max record for the hard campaign (S010 12, consistent). Challenge Orange Star ends here.

### Blue Moon

**AW2-X-09 Toy Box** (m13.09, 8436-8460). Olaf vs Lash. Stars 4. No fog.
- Versus Classic: both sides get predeployed units (BM mech, APC, tank; BH recon, tank, medium tank, artillery, rocket) and pipe seams to break to reach the southeast.
- **Lab map:** the SW city on a one-tile island with two bridges, same place as Classic ([3,8]).
- Plan: build one infantry early to break a seam and take the southeast cities; mix tanks, artillery and infantry going west.
- Speed: S010 27 (Classic 18). `2 sources`.

**AW2-X-10 Tanks!!!** (m13.10, 8461-8492). Grit vs Adder. Stars 4. No fog.
- Same plan as Classic with missile silo use (3 damage, hurts your own units, never below 1 HP); more difficult units per GBA S021 (extra neotanks, 4 mechs instead of 2 infantry). Speed: S010 8; S054 lists a pending 5-day hard-campaign record, consistent. `1 source (S052)`.

**AW2-X-11 Reclamation** (m13.11, 8493-8533). Colin vs Lash. Stars 4. No fog.
- Lash starts with rocket, recon, tank, artillery, medium tank, anti-air; middle has more bases, silos and a laser cannon (keep units off the road in its range).
- Plan: S052 gives a day-by-day build (infantry days 1-3, tank day 2, second tank day 5, artillery days 6-7), use two artillery for the laser cannon and the medium tank, fire the central silos, then battle copters and tanks vs the mountain-ringed HQ.
- Speed: S010 20 (Classic 17). `1 source (S052)`; speed: S010 only.

**AW2-X-12 Neotanks?!** (m13.12, 8534-8586). Colin vs Lash. Stars 5. No fog.
- **Hidden mission** from Toy Box. Lash starts with 4 battle copters, a Neotank, medium tank, rocket, tank, mech and artillery; you start with 2 tanks. Win: capture the lab.
- Plan: S052 gives a day-by-day plan: infantry to the silos to fire missiles on the copter clump by day 3-4, a second missile on the lab group, anti-air for the copters, win by HQ capture. Unlocks Neotanks for BM.
- Speed: S010 12 (Classic 14). `2 sources` (role: S052 + S010).

**AW2-X-13 T Minus 15** (m13.13, 8587-8631). Olaf and Andy vs Flak. Stars 5. No fog.
- Versus Classic: Andy has 2 extra bombers; Flak has an extra Neotank north, 2 more anti-air, 2 more tanks and 2 medium tanks converted to Neotanks in the centre, an extra artillery and a battle copter swapped for a bomber in the south.
- Plan: break both east seams so Andy's air arrives south by day 3; keep Andy's APC alive to refuel around mid-game; target bombers then anti-air in the south.
- Speed: S010 13 (Classic 15), tighter than the 15 days S052 names for Classic. `1 source (S052)`.

**AW2-X-14 Two-Week Test** (m13.14, 8632-8661). Colin vs Lash. Stars 6. No fog.
- Survive 14 days. You get 2 tanks and a rocket; Lash starts with 2 mechs, 2 infantry on the mountain range, battleship, 2 medium tanks, tank, 2 recon, artillery. Same defensive plan as Classic.
- Speed: S010 15, with the exception that full scores are always awarded. Unlock: Colin CO. `2 sources`.

**AW2-X-15 Nature Walk** (m13.15, 8662-8692). Grit vs Lash. Stars 6. **Fog.**
- Two fewer medium tanks for you, a wider Lash army; same forest-and-fog plan as Classic. Speed: S010 12 (Classic 15). `1 source (S052)`.

**AW2-X-16 Factory Blues** (m13.16, 8693-8771). Grit and Max vs Lash. Stars 7. No fog.
- Lash starts with 3 battle copters, Neotank, 2 artillery, 2 more anti-air, tank, 2 recon and builds stronger units. Blue Moon setup unchanged; Orange Star gets 2 more mechs and a rocket, a tank swapped for a medium tank. Do not use Olaf in co-op maps (his powers hurt allies). S052 picks Grit (artillery spam behind infantry) and Max.
- Choice of finisher: bomber with Max for sure speed at some Power cost; Grit for more Power at some Speed risk.
- Speed: S010 21 (Classic 18). Unlock: Lash CO, maps and tracks as Classic. `1 source (S052)`.

### Gold Comet

**AW2-X-17 Silo Scramble** (m13.17, 8772-8808). Kanbei vs Flak. Stars 4. No fog.
- Islands are bridge-linked, each bridge has a base and two silos, the central base is gone; BH starts with 6 units (2 battle copters, 2 rockets, a sub in each lake); you have APC and mech.
- Plan: mech by APC to a silo by day 3 and fire on the copters and rocket; anti-air on day 4; tank each turn from day 7; APC to carry infantry to the HQ.
- Speed: S010 18 (Classic 19). `1 source (S052)`.

**AW2-X-18 Showstopper** (m13.18, 8809-8849). Sonja vs Adder. Stars 7. Fog (GBA S021).
- Adder has more units and arrival timing is listed by S052 (recons day 2, tank and anti-air days 4-5, bomber day 6, battle copters and medium tank day 7, wave over by about day 12). Eight mini-cannons. Same lab (SW city, [6,8]) as Classic (S021 GBA: same place).
- Speed: S010 38* (asterisk unexplained; effectively 39 per S010's 34+ note). `2 sources` (lab role).

**AW2-X-19 Sensei's Return** (m13.19, 8850-8883). Sensei vs Adder. Stars 5. No fog.
- Larger version with an extra airport and two cruisers; a recon first, then two battle copters to weaken the cruisers, transport copter to take the neutral base and two airports; hidden rocket in the north; missile on Adder's HQ.
- Speed: S010 22 (Classic 18). `1 source (S052)`.

**AW2-X-20 Sea of Hope** (m13.20, 8884-8936). Sami plus Sensei (recommended) vs Adder. Stars 7. No fog.
- **Hidden mission** from Showstopper. Adder starts with 4 more Neotanks, 2 tanks, an anti-air, an extra bomber; Gold Comet gets mech, tank, APC, battleship, sub, cruiser. First air unit a fighter by day 3-4. Adder's CO powers add 1-2 movement on days 2 and 3; keep 3 of Sami's 4 battleships alive.
- Speed: S010 18. Unlock: Neotanks for Gold Comet (S010). `2 sources` (S052 + S010).

**AW2-X-21 Duty & Honor** (m13.21, 8937-8972). Kanbei vs Adder. Stars 6. No fog.
- Extra units on both sides (you get a medium tank and two anti-air; Adder two more Neotanks in the southeast, extra artillery and rockets); same plan; BH capturing finishes day 12.
- Speed: S010 12 (Classic 14). `2 sources (S052 + S054 GBA)`.
- Fastest S-rank plan (S054, GBA hard): 11 days, one day under S010's Challenge limit of 12, so little slack; same method as Classic: only APCs in laser line, kill the lasers with mech and rockets, fight from allied cities, indirects clear stragglers.

**AW2-X-22 A Mirror Darkly** (m13.22, 8973-9001). Sonja vs Lash. Stars 5. No fog.
- Your central tanks are medium tanks, eastern artillery is gone, Lash has many more units. Same defensive plan, around day 7 for the push.
- Speed: S010 10 (Classic 12). `1 source (S052)`.

**AW2-X-23 Foul Play** (m13.23, 9002-9039). Sensei vs Adder. Stars 7. No fog.
- Adder's army is much larger. From the northern base build only medium tanks; Super CO Power first for the northeast missiles; destroy the three mini-cannons.
- Speed: S010 13 (Classic 12). Unlock: Sensei CO. `1 source (S052)`.

**AW2-X-24 The Hunt's End** (m13.24, 9040-9092). Sensei or Kanbei plus Max vs Adder. Stars 8. No fog.
- Adder has 19 more units; most reach Gold Comet by day 4. Plan: three artillery plus infantry first, mech/APC/artillery/anti-air mix, battleship vs mini-cannons, Max builds infantry and later copters; destroy the pipeline seam.
- Speed: S010 27 (Classic 21). Unlock: Adder CO and extras as Classic. `1 source (S052)`.

### Green Earth

**AW2-X-25 Sea Fortress** (m13.25, 9093-9141). Eagle vs Hawke. Stars 6. No fog.
- Map flipped to vertical; Hawke has six more battle copters, six more Neotanks, two more cruisers and subs, two cannons moved forward. You get 2 extra bombers, copters, battleships and cruisers. Destroy all 8 cannons; same day 1-4 plan with Super CO Power on day 4.
- Speed: S010 8. `2 sources (S052 + S054 GBA)`.
- Fastest S-rank plan (S054, GBA hard): 3 days (S010 limit 8, consistent). Do not trigger Hawke's Super CO Power on day 2: only cripple fighters and the southernmost battle copters, wall off the rest with planes; Lightning Strike on day 3; clear blockers with fighters and copters; every mini-cannon dies to the bombers in one sweep.

**AW2-X-26 Drake's Dilemma** (m13.26, 9142-9208). Drake and Kanbei vs Hawke. Stars 7. No fog.
- Extra battleship for you, no APC on the island; Hawke has many more artillery and rockets around the lake. Refuel subs every turn at your single port early on; battleships on reefs; full Power needs heavy damage in one turn.
- Speed: S010 16. `2 sources (S052 + S054 GBA)`; fog likely (see AW2-C-26).
- Fastest S-rank plan (S054, GBA hard): 8 days (S010 limit 16, consistent). Same as Classic: two battleships kill the Black Cannons from reefs, subs scout, cruisers feed Hawke's rockets to charge Drake's power, one battleship hit fills the bar, then Typhoon: two kills near Kanbei by Drake's land units and three by battleships.

**AW2-X-27 Sinking Feeling** (m13.27, 9209-9248). Jess vs Lash. Stars 8. No fog.
- 17-day limit (S052 and S010 agree). **Lab map:** the southern of the two NW-island cities, via lander. Lash has a navy and Neotanks now. Keep both anti-air, both artillery, the rocket and at least two foot soldiers alive early. Lure the two subs with a lander, then cruisers.
- Unlock: Danger Times Nine; Jess wallpaper and theme. Speed: S010 17. `2 sources`.

**AW2-X-28 Danger Times Nine** (m13.28, 9249-9303). Jess, Eagle or Drake vs Hawke. Stars 9. **Fog.**
- **Hidden mission.** Win by capturing the enemy lab on day 9 (10-day mission limit; S010 speed 9). Start with 2 battle copters, cruiser, rocket and mech. Eagle recommended. Do not build from the east base for six turns. Units should reach the lab (northeast) by about day 7.
- Unlock: Neotanks for Green Earth. `2 sources`.

**AW2-X-29 To The Rescue** (m13.29, 9304-9367). Eagle vs Adder. Stars 8. No fog.
- Adder gets extra medium tanks, bomber, four infantry around Sami and an extra eastern air group. Same race-west plan; bombers may suicide-kill the three far mini-cannons.
- Speed: S010 12 (Classic 11). `1 source (S052)`.

**AW2-X-30 Navy vs Air** (m13.30, 9368-9453). Drake vs Hawke. Stars 7. No fog.
- Completely different from Classic: Hawke starts with 6 battle copters and 2 bombers; you have 2 anti-air, 3 cruisers, infantry and a lander. Attack bombers first from day 3.
- Speed: S010 28. `1 source (S052)`.

**AW2-X-31 Rain of Fire** (m13.31, 9454-9486). Jess vs Hawke. Stars 8. No fog.
- Hawke starts with eight mechs around the volcano, two medium tanks, two tanks, two recon, a rocket. S052: win in 26 days or fewer for full speed (S010 29). Do not attack mechs until they leave the mountains; use infantry as walls.
- Speed: S010 29. Unlock: Jess CO. `1 source (S052)`; speed: S010 only (S052 gives a safer target).

**AW2-X-32 Great Sea Battle** (m13.32, 9487-9581). Eagle, Max and Kanbei vs Hawke. Stars 9. No fog.
- Hawke has many extra predeployed units (north: 2 recon, tank, 2 artillery, anti-air, rocket, medium tank; south: 2 battleships, 2 subs, 3 cruisers, missile, mech). Avoid the sea, win north with Max and Eagle, Kanbei takes the central-east island.
- Speed: S010 21 (Classic 25). Unlock: Hawke CO, anthem, tracks and maps (S010). `1 source (S052)`.

### Black Hole

**AW2-X-33 Hot Pursuit** (m13.33, 9582-9703). Kanbei (middle), Andy (left), Grit (right) vs Sturm. Stars 10. No fog.
- Different map, pipes split the COs. Win by destroying the Black Cannons at the top; Grit's extra artillery range kills a cannon in two hits; all armies build artillery; days 2-3 missile strikes on the Neotank and medium tank clumps; expect Sturm's Super CO Power on day 6 and Meteor strikes; spread artillery to avoid its blast.
- Speed: S010 20 (Classic 21). `1 source (S052)`.

**AW2-X-34 Final Front** (m13.34, 9704-9846). Grit (centre), Drake (left), Max (right) recommended vs Sturm. Stars 10. No fog.
- 30-day limit (S052). Deathray fires on days 7, 14, 21, 28. Sturm starts with 2 Neotanks, 2 medium tanks, 2 tanks, 2 anti-air in the middle plus a navy in the west (2 battleships, 2 subs, 2 cruisers); a mini-cannon and two anti-air stop a straight bomber run. Silos can hit the west sea or the land units near the Deathray (the latter is the safer pick). Grit kills the Black Cannons; Drake's Tsunami drains Sturm's navy; Max pushes the seams toward the Deathray; Meteors hit dense and expensive groups so use Drake as the target.
- Speed: S010 25. Unlock: Reward Artwork 4 (clearing Challenge), Gold medal (S010). `1 source (S052)`.

## 4. Missables and order (for 100% with S ranks, Challenge as the hardest mode)

Missables and locks:
- **Lab maps (hidden objectives) are the only mission-level miss.** Five missions grant unlocks via a neutral city: Classic Flak Attack, Challenge Andy's Time, Toy Box, Showstopper, Sinking Feeling. Miss the capture and the matching hidden mission (Test of Time, Neotanks?!, Sea of Hope, Danger Times Nine) stays locked until the map is replayed, except Classic Flak Attack, which on GBA grants the lab map on completion regardless (S054). Replay: no RBC source states it in words; S054 (GBA) treats repeating a mission as normal (Cleanup's alternate ending needs a repeat) and S010 records a high score per map and difficulty, so replay is probable and should be checked on the first cleared mission (see Gaps).
- **Lab capture vs speed.** S052 gives separate videos for Toy Box and Showstopper "with lab" and "faster without lab". Lab capture does not threaten S rank: S054's records for Toy Box (10 days) and Show Stopper (16 days) both include the lab city and sit well inside S010's Classic limits of 18 and 23, and Challenge limits are 27 and 38*. Neotanks?! (8-day record incl. lab capture) and Sinking Feeling (11 days, lab city on days 8-9) are the same. A separate no-lab replay for speed is not needed.
- **Mode-exclusive content (S010).** Flak and Lash wallpapers need Classic (their missions are Classic-only). Hawke wallpaper needs Challenge (Sea for All). Reward Artwork 4 and the Gold AW2 medal need a Challenge clear; Bonus Artwork 2, Silver (every mission) and Bronze medals need Classic or Casual. Hachi CO and artwork need "every stage" cleared.
- **Challenge access order.** Challenge AW2 must be bought for 2 points after clearing AW2 on Casual or Classic (S010). Classic first, then Challenge.
- **Choices that matter.** Liberation (Max fastest, Andy and Sami one day slower, S054), Neotanks?! (Colin fastest, S053 and S054; S052 prefers Grit), Sea of Hope (Sensei, S052 and S021; S053 prefers Kanbei), Danger Times Nine (Eagle), Great Sea Battle (Eagle, Max or Sami, Sensei for the seam; Kanbei also works), Hot Pursuit (Grit is the core CO), Final Front (Colin in the middle). In multi-army missions the Power and Technique scores come from the army that completes the objective (S010 scoring note), so choose which CO delivers the final blow (S052 for Factory Blues, Great Sea Battle, Hunt's End).
- **Deadlines.** Hard mission limits: Lash Out 7 days (S052, S053), Test of Time 7 (S052, S053), Two-Week Test survive 14 (S052, S053), Neotanks?! 15 (S052; S053 shows 15), Danger Times Nine 10 (S052; S053 "ten days"), Sinking Feeling 17 (S053 "15 days, 17 max"), Final Front 30 (S052 only; the S-rank limit is 25). The first three also are the S-rank limits in S010; none can be "missed" except by failing.
- **One-off oddities.** Flak's CO unlock is tied to Liberation. All CO shop unlocks (Colin, Sensei, Jess, Flak, Lash, Adder, Hawke) come from Classic mission names per S010; it is not stated whether Challenge clears also count (see Gaps).

Cleanest order (Classic then Challenge):
1. Clear AW2 Classic first; take the Flak Attack lab map and the other three labs on the way (they cost no S rank: S054's Toy Box and Show Stopper records include the lab city).
2. Buy Challenge Campaign 2, then clear Challenge: take the Andy's Time lab map, finish Test of Time, and remember Reset Turn is disabled.
3. In each mode, within an army, do the lab-map mission before its lab mission; Orange Star's order is flexible after Orange Dawn (Classic) or Andy's Time (Challenge).
4. Do shared-CO missions (T Minus 15, Factory Blues, Great Sea Battle, Hot Pursuit, Final Front) last in their chapters since they need the Neotank/CO unlocks and S052 recommends specific COs.
5. GBA ordering note (S054): clearing The Hunt's End before Factory Blues adds dialogue and lets any Gold Comet CO lead the second army there. Not needed for the recommended Colin + Max pair, and RBC behaviour is unconfirmed.

## 5. Conflicts (both values shown)

"Resolved" = a source beyond S052/S010 settles it; "RBC change?" is my judgement of whether the remake could differ from the GBA evidence.

| Item | S052 | S010 | GBA (S053/S054/S021) | Status and ruling |
|---|---|---|---|---|
| Cleanup S-rank days | hint "no more than 5 days" (own walkthrough ends day 4) | 8 | S054 scoring example: limit 8, 'base deduction' 4.167 per day, day 15 scores 71 | **Resolved: 8** (S010 + S054). S052's 5 is a hint. Not an RBC change. |
| Toy Box (Classic) days | "20 or less", plan 16 | 18 (Casual 20) | S053 16 days at 100 Speed; S054 record 10 | **Resolved: 18.** 20 is S010's Casual figure, so S052 likely quoted it; both GBA numbers fit inside 18. No GBA finish above 16 exists, so 18 is S010-backed, not independently derived. |
| Hot Pursuit (Classic) days | "win in 23" | 21 | S053: 24 days = 96 Speed, 32 days = 83; both solve to limit 21 exactly (limit 23 would give 99 and 87) | **Resolved: 21.** S052's 23 is wrong; a 23-day finish loses 3 Speed. S054's 10-day record leaves ample room. Not an RBC change. |
| Rain of Fire (Classic) | expects 17-18 days | 22 | S053: 20 days kept 100 Speed; S054 record 9 | **Resolved: no conflict**, 22 stands (S052 gives expected time, S053 shows 20 is fine). |
| Rain of Fire (Challenge) | "26 days or less" | 29 | none (hard not covered) | Remaining: S010 29, S052's 26 is a safe margin. |
| Final Front limit | 30-day mission limit | 25 speed (all modes) | S053: "max number of days for perfect speed: 25", 26 days = 99 | **Resolved: 25 for S rank, 30 is the loss limit.** Not an RBC change. |
| Final Front COs (Classic) | header Colin, Max, Eagle; text Eagle middle, Max, Kanbei | none | S053: Colin middle, Max, Eagle (also Sensei, Colin, Max); S054: Colin middle, Max and Eagle at the sides (Kanbei only on the west army) | **Resolved: Colin middle + Max + Eagle** (header, S053, S054). S052's text pick has no backing. Objective: kill the Deathray with a bomber (S053, S054). Challenge keeps S052's Grit, Drake, Max (GBA hard has none). |
| Final Front objective | unclear | none | S053 and S054 both end by destroying the Deathray | **Resolved: destroy the Deathray.** |
| Danger Times Nine | 10-day limit, win by 9 | 9 | S053 "ten days", 100 Speed | Remaining: S053's "ten days" is probably the mission limit; keep 9. No GBA derivation. |
| Neotanks?! (Classic) enemy CO | header Flak, text Lash | none | S053 Lash; S021 Lash | **Resolved: Lash** (3 sources). |
| Neotanks?! (Classic) days | 15 limit | 14 | S053 "15 days" (reads as the mission limit); S054 record 8 | Remaining but moot: use 14; the 8-day record leaves room either way. |
| Neotanks?! (Classic) CO | "choose Grit" | none | S053: Colin recommended; S054: Colin 8 days, Olaf or Grit 9 (cheaper units) | **Resolved: Colin** (S052's Challenge header already lists Colin). Grit and Olaf only cost one day. |
| Factory Blues (Classic) COs | header Grit + Max; text Colin + Max | 18 | S053: Colin (or Grit, Olaf) + Max (or Sami, Andy); S054: Colin, 8 days pending | **Resolved: Colin + Max** (S052 text, S053, S054). S052's header Grit matches its Challenge pick. S053's 16-day 100-Speed run fits 18, not Casual's 15. |
| Two Week Test scoring | survive 14 days | always 100/100/100 | S053 run: Technique 75, rank A (Speed and Power 100) | Remaining, **RBC change?** Probably: S010's free 100 is RBC-specific and GBA was not free. Treat as free but verify on the first clear; if not free, keep the front tank refreshed (S053 tip). Routing impact only if S010 is wrong. |
| Duty & Honor capture deadline | enemy could finish day 11 | 14 speed | S053: ten north-east captures complete on day 10 | Remaining: plan for day 10 until seen. |
| Tanks!!! Classic enemy | 12 medium tanks, 4 mechs, 4 recon | 8 limit | S053: 8 medium tanks, 4 mechs, 4 recon | Remaining, **RBC change?** possible (or S052 counted the hard roster). No routing effect; confirm in play. |
| Nature Walk your roster | 1 medium tank, 19 units | 15 | S053: 2 medium tanks, 20 units | Remaining, minor. |
| Neotanks?! silos | 8 | none | S053 table: 6 | Minor; S052's start-property table is explicit, S053's tables are not exhaustive. |
| Sea of Hope CO | Sensei | none | S021 (hard): Sensei, Kanbei's costs hurt the time limit; S053: Kanbei | **Resolved: Sensei** (S052 + S021). Kanbei is viable (S053). |
| Hunt's End COs | Sensei + Max | 21 | S053: Kanbei or Sonja or Sensei + Max or Sami or Andy; S054: Sonja, 11 days, Sami second | Remaining preference: all work. Sonja's battleship is the cheapest structure killer (S054); S052's Sensei + Max is RBC-tested. |
| Great Sea Battle COs | Eagle, Max, Sensei or Kanbei | 25 | S053: Eagle, Max or Sami, Kanbei (Sensei not recommended); S054 pending: Eagle, Sami, Sensei, 13 days | **Resolved: Sensei for speed** (S052, S054); Kanbei also works (S053). |
| Hot Pursuit COs | Grit middle, Andy left, Eagle right | 21 | S053: Grit middle (Andy, Drake sides); S054: Grit primary, Jess and Max suggested, others free (Kanbei third only) | **Resolved: Grit is the fixed CO**; the others are free. |
| Fog flags | silent on Sensei's Return, Drake's Dilemma; flags Nature Walk (Challenge), Danger Times Nine | none | S053 flags fog on Test of Time, Sensei's Return, Show Stopper, Drake's Dilemma (not on Nature Walk, Danger X9); S054 relies on sub vision in Drake's Dilemma | Treat Sensei's Return and Drake's Dilemma as fog (S053 + S054 hint); S053's headers are not exhaustive. Verify in play. |
| Showstopper stars | 5 | none | S053: 4 (other missions differ by a star too) | Ignore; star counts are not used for routing. |
| Drake's Dilemma days | none | 16 | S053 line "21 days, 100 Speed" but scores 100 + 30 + 81 = 211 vs stated 209 | Unusable; S010 16 stands (S054 record 8). |
| Sea for All plan | no naval units, battle copters | 8 | S054: cruiser + two fighters, 5 days | Not a conflict; two plans. S054 is faster. |
| Rank bands | none | A from 240 | S054: A 250-279 | S unchanged (280-300); irrelevant for S-rank. |
| Test of Time Challenge limit | not stated | 7 | none | Remaining: S010 7. |
| Orange Dawn Challenge 34*, Showstopper Challenge 38* | not stated | asterisks unexplained | S054 hard record for Orange Dawn is 15 | Use the number plus the 34+ rule; the 15-day record shows the large limit is not a trap. |

Speed derivations are in section 7.

S022 spot check: no extraction slips found against S052 for the limits above.

## 6. Gaps

- **Orange Star gating.** S052, S010, S053 and S054 do not say whether Liberation needs all of Flak Attack / Lash Out / Andy's Time / Test of Time cleared. Only GBA S021 (hard) says all four options had to be cleared. RBC's exact unlock graph, including how each army's later missions open after the first two (GBA S021: two cleared opens the next three), is unconfirmed. The owner's first playthrough or the S050/S051 pastes should settle it.
- **Replays.** No RBC source states that a cleared mission can be replayed to capture a missed lab city or to improve a score. GBA evidence (S054) treats repeats as normal and S010 keeps a score per map and difficulty; check on the first cleared mission.
- **CO and shop unlock rules in Challenge.** S010 gives mission names without mode. Whether a Challenge clear unlocks Colin, Sensei, Jess, Flak, Lash, Adder or Hawke is not stated. S053 lists the GBA unlocks (e.g. Olaf and Grit for clearing all Blue Moon maps) but those are GBA shop rules.
- **Formal win conditions.** Now settled from GBA: Andy's Time (destroy the Black Cannon), To The Rescue (destroy the four laser cannons), Final Front (destroy the Deathray), Rain of Fire, Reclamation, Silo Scramble, Showstopper and Navy vs Air (HQ capture works; S054). Still unstated: Border Skirmish, Toy Box, Duty & Honor, A Mirror Darkly (lose if an enemy stands on your HQ; S053), Hot Pursuit Challenge, and every Challenge-only mission.
- **Fog flags.** Border Skirmish (Challenge) and Test of Time (Challenge) rely on GBA S021; Sensei's Return and Drake's Dilemma on S053 (+ S054 hint); Showstopper is S053 + S021.
- **Per-mission S-rank limits** for the three Challenge-only missions and several Challenge missions rest on S010 alone; S053 and S054 do not cover them (S053's hard section is empty, S054's hard section covers six missions). S010's asterisks (Orange Dawn 34*, Showstopper 38*) are unexplained.
- **Neotank deployment inside missions.** S010 says Neotanks unlock per army after the lab mission; the exact in-mission rules for allies and for Challenge are not stated (S054 states it deploys no Neotanks in its records).
- **Challenge Hawke artwork, Reward Artwork 4, medals.** One source (S010).
- **Scoring thresholds** for Classic are now two sources (S010 + S054 GBA); the Challenge formulas (5% Power, 30% Technique) are S010 only.
- **GBA rules that may differ in RBC:** optional Flak Attack city (S054), Two Week Test scoring (S053), Sinking Feeling mini-cannons (S054; S052 silent), Duty & Honor deadline (day 10 vs 11).

## 7. GBA day-target cross-check (S010 Classic limit vs S054 and S053 GBA)

S054's figure is the earliest finish for a 300-point S rank on GBA normal (= RBC Classic); S053's figure is the author's own run, with its Speed score. A record at or under S010's limit is consistent. No mission contradicts S010: every S054 record is at or under the limit. Limits marked "= derived" are pinned exactly by a Speed score (limit L loses floor(100 x days over / (3L)) points).

| Mission | S010 Classic limit | S054 record | S053 own run | Verdict |
|---|---|---|---|---|
| Cleanup | 8 | 4 | 4 | agree; limit 8 = derived (S054 formula example) |
| Border Skirmish | 8 | 4 | 6 | agree |
| Orange Dawn | 6 | 4 | 5 | agree |
| Flak Attack | 8 | 3 | n/a | agree |
| Lash Out | 7 | 3 | 6 (7 max) | agree; 7-day limit also S052, S053 |
| Andy's Time | 12 | 7 | 11 | agree |
| Test of Time | 7 | 3 | 7 max | agree |
| Liberation | 15 | 6 (Max), 7 (Andy, Sami) | 13 | agree |
| Toy Box | 18 | 10 (with lab) | 16 | agree |
| Tanks!!! | 8 | 5 | 8 max | agree; 8 stated by S053 |
| Reclamation | 17 | 7 | 16 | agree |
| T Minus 15 | 15 | 9 | 14 | agree |
| Nature Walk | 15 | 6 | 8-9 | agree |
| Neotanks?! | 14 | 8 (Colin), 9 (Olaf, Grit) | 15 (reads as mission limit) | agree; S053's 15 matches S052's mission limit |
| Factory Blues | 18 | 8 pending | 16 at 100 Speed | agree; fits 18, not Casual 15 |
| Silo Scramble | 19 | 10 | 18 | agree |
| Show Stopper | 23 | 16 (with lab) | 24 days = 99 | agree; limit 23 = derived |
| Sensei's Return | 18 | 7 | 19 days = 99 | agree; limit 18 = derived |
| Duty & Honor | 14 | 10 | 14 | agree |
| A Mirror Darkly | 12 | none | 12 | agree (S053) |
| Foul Play | 12 | 6 | 10 | agree |
| Sea of Hope | 18 | none | none | not covered |
| The Hunt's End | 21 | 11 (Sonja) | none | agree |
| Sea Fortress | 8 | 4 | none | agree |
| Drake's Dilemma | 16 | 8 | inconsistent line | agree (S053's own line unusable) |
| Sinking Feeling | 15 | 11 (with lab) | 15, 17 max | agree; S053 "15" |
| To The Rescue | 11 | 5 | 6 | agree |
| Navy vs Air | 28 | 10 | 20 at 100 Speed | agree |
| Rain of Fire | 22 | 9 | 20 at 100 Speed | agree |
| Danger Times Nine | 9 | none | "ten days" | not covered; S053's 10 is the mission limit |
| Great Sea Battle | 25 | 13 pending | 25 at 100 Speed | agree |
| Hot Pursuit | 21 | 10 | 24 = 96, 32 = 83 | agree; limit 21 = derived (two data points) |
| Final Front | 25 | 9 | 26 = 99; text says 25 | agree; limit 25 = derived and stated |
| Two Week Test | 15 (always full) | none | survive 14 | scoring mismatch, see section 5 |

Challenge (S010 Challenge column vs S054 GBA hard records): Orange Dawn 34* vs 15, Andy's Time 17 vs 8 (9 with lab), Sea for All 8 vs 5, Duty & Honor 12 vs 11 (one day of slack), Sea Fortress 8 vs 3, Drake's Dilemma 16 vs 8; pending in S054: Tanks!!! 5 vs 8 and Liberation (Max) 9 vs 12. All consistent. No S053 hard data (template). The Challenge limits for the other missions have no GBA second source.

What this changes for routing:
- Hot Pursuit must finish by day 21, not 23; Final Front's S rank needs day 25 (30 is only the mission limit); Cleanup is 8 days.
- Final Front: Colin in the middle with a bomber on day 3, Max and Eagle at the sides, bomber kills the Deathray. Neotanks?! with Colin. Factory Blues with Colin + Max.
- Lab capture and S rank are compatible in all four lab missions (records include the lab). Capture the Flak Attack city anyway.
- Sensei's Return and Drake's Dilemma probably fog; Two Week Test's free 100 is unverified; Duty & Honor deadline is day 10.
- To The Rescue, Andy's Time, Final Front finish by destroying specific structures, not by routing.
