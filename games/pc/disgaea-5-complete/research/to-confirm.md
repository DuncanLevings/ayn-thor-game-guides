# To confirm — Disgaea 5 Complete

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

### 019-episode-11-prep (difficulty calibration)
- **Question**: Does the approved hybrid increase to 7★ keep Episode 11 comfortable after the optional First Trial levelling?
- **Tried**: the three Episode 11 walkthroughs describe default-strength enemies; difficulty.md synthesizes the owner's 5–10★ story preference but no source tests this exact team/mod at 7★. Step retains 6★ if Episode 10 was difficult, or 5★ when levelling was skipped.
- **Blocked**: none. Only play on the owner's team/setup can calibrate this target.

### 000-setup-overlord (device test only)
- **Question**: Does Overlord V3's `dinput8.dll` hook load under GameNative on the Thor (proton arm64ec + FEXCore)?
- **Tried**: the install route and DLL override are confirmed from GameNative 1.4.1's source [S38]. No report of this mod running under GameNative or Winlator was found.
- **Blocked**: none. Only a run on the device can answer this.

### 000-setup-cd5e (device test only)
- **Question**: Does CD5E's modified `disgaea5.exe` run under GameNative on the Thor?
- **Tried**: the file replacement is confirmed from GameNative's source [S38]. No report of CD5E under GameNative was found.
- **Blocked**: none. Only a run on the device can answer this.

## Parked (2026-12-07)

Low priority: the owner parked these. They won't be chased by research or relay; note the answer if play happens to show it. Steps keep their `verify` flags.

### 017-innocent-setup-statisticians / 017-innocent-setup-managers (timing)
- **Question**: How long do the first two separate subdued parents of each type take at this story point, for each mod setup?
- **Tried**: [S57] dedicated Innocent guides, RenamonFOX farming notes, Wiki farm rules, existing rates.md/[S25] late-game reports, and the author mod notes [S6][S18]. Follow-up research [S78] found no matching first-pair measurement for vanilla, Overlord V3 or CD5E. Search blocks are explicitly budgets (25m and 20m), not expected yields.
- **Blocked**: none. Record elapsed time, the four parent values, active mod setup, Hunter Team squad level and carrier route; save unfinished searches for later and continue the story.

### 011-episode-6-sea-angel (Corpses for Still Challenging)
- **Question**: Do the two Corpses on 5-3 count as Rabbits for the random quest "Still Challenging" (defeat 2 Rabbits)?
- **Tried**: Draken70 lists them as "Rabbit Corpse"; godzillahomer's roster gives their class as Corpse Rabbit, a separate class from the Rabbit (Pvt. Rabbit) [S73]. Follow-up searches [S78] found no observed counter test or documented quest-target matching rule. MasterVG782's "Corpse (Rabbit)" roster label does not establish whether the quest counts them.
- **Blocked**: none. Test: accept the quest, replay 5-3 and watch the counter; the step gives an Item World fallback.

### 026-final-prep-bonuses (Bonus List display)
- **Question**: How does the Bonus List's top slot look once a map's One Time Bonus has been claimed?
- **Tried**: settled the rest [S73]: an unclaimed bonus stays on offer for every replay (RenamonFOX 1-1 notes; MasterVG782 trophy guide), about 80 story maps have one (Draken70 stage list), Fillers raise the gauge. Follow-up English and Japanese searches [S78] found no description of the claimed state. A blank slot, replacement reward or check mark remains unconfirmed.
- **Blocked**: none. Test: open the Bonus List on a map whose bonus you already took and note what the top slot shows.

### 029-statisticians-1-multiply / 030-statisticians-2-supports (rate only)
- **Question**: How long does one 900 stack take with this setup, for each mod branch?
- **Tried**: [S25] gives a few hours for several stacks, without enough initial conditions to derive one stack's rate. The follow-up searches [S78] add no matching measurement. The multiplier is resolved below: ×4 with the maxed squad alone, ×8 on Innocent Route.
- **Blocked**: none. Time one stack, recording initial parents, squad level, route and mod setup.

### 034-levels-1000-mt (rate)
- **Question**: How long do the Fourth Trial Bears take from Lv 300 to Lv 1,000 with 900 Statisticians and rising stars?
- **Tried**: rates.md, Gamer Guides post-game prep [S74], Draken70 [S19], and follow-up timing searches [S78]. The existing 1–3 h estimate derives from a different Lv 1,000→9,600 report; it is not a measured Lv 300→1,000 rate. New MT4-or-MT5 and Soda-method reports have different or incomplete setups and cannot establish this timing.
- **Blocked**: none. Time one session and record the active mod setup, Cheat Shop EXP allocation, star settings used and number of clears.

Follow-up pass (2026-12-07): targeted searches found no exact early-parent, quest-counter, claimed-slot or Fourth Trial timing evidence. See [the seven-check report](follow-up-checks-2026-12-07.md) for searches, rejected timing comparisons and sources. The parked checks above retain their gameplay notes for incidental confirmation; no blocked sources remain from this pass.

### 005-item-world-intro-gate-key
- **Question**: After several cleared floors, does Give Up keep the run's item levels? Where does re-entry start after a Give Up or a wipe? (Innocent Town and Mr. Gency Exit keep progress; a wipe rolls back to before the visit: settled [S42].)
- **Tried**: Gamer Guides Item World pages, the Steam Mr. Gency Exit thread, the game's string table (Skip Gate, "Item leveled up", Give Up texts); relay R10 [S41] read the r/Disgaea D5 Item World wiki and both GameFAQs walkthroughs: all silent on this. Codex check [S42]: no source covers Give Up after progress. Owner check 2026-12-07 [S54]: a Reddit thread says a Game Over returns you to the state at your last Item World entry, but it doesn't name Give Up.
- **Blocked**: none. Test: note item level and floor, clear a few floors, then compare Give Up, defeat and Gency on reloads of the same save.

### hb:15-curry (second homemade curry)
- **Question**: Does creating a new homemade curry replace or reset one that's aging?
- **Tried**: relay R12 [S46] and its follow-up [S47]: buying a menu curry doesn't interrupt the aging one; nothing covers a second homemade curry. Owner check 2026-12-07 [S54]: two GameFAQs board threads support one aging batch at a time and a new batch aging while an eaten curry's buff lasts; neither covers replacing an uneaten aging batch or a reset to one day.
- **Blocked**: none known. Test: with one aging at a known age, start creating another and see whether the shop warns or cancels ("Canceling your original curry order" is in the game's text). The route avoids it, so it isn't route-critical.

### hb:09-reincarnation (bonus-point cap)
- **Question**: What is the upper limit on bonus points from stored levels in Disgaea 5? (The curve itself is settled: see Resolved.)
- **Tried**: relay R11 and its follow-up [S43]; the Japanese D5 wiki [S53] says there is an upper limit but gives no value, and some of its table boundaries are inconsistent.
- **Blocked**: Draken70 (security check). Test: note the bonus points offered on later reincarnations against the unit's stored levels. Not route-critical until the post-game cycles.

## Resolved

### hb:25-overlord-edition, 028-postgame-setup-overlord-recruits — 2026-12-07
Overlord's own `custom_wishes.txt` gates plus the PC flag database [S76]: 399 = Episode 3 cleared, so Stella/Rutile open at the start of Episode 4. 17127 = Dark Knight rank 1 unlocked, so Battle Suit opens after completing Black Knight (Wrestler, Lady Samurai and Ninja each Rank 2). It has no fixed episode gate. Handbook and step corrected; verify removed, along with the unsupported Carnage/Baal checks.

### 029-statisticians-1-multiply (multiplier only) — 2026-12-07
The squad list's ×4 includes the normal ×2 subdue; Innocent Route doubles that to ×8. RenamonFOX sections 4.00/5.00, Gamer Guides [S74], Fandom [S11i] and [S78] agree once their setups are distinguished. Handbook and step clarified. Verify remains for timing only.

### 036-challenge-stages-1-icic-hell — 2026-12-07
Gamer Guides' lift-and-throw method is independently corroborated by RenamonFOX's Freedom! entry and Complete-version forum posts [S77]: after the second enemy turn, lift on player turn 3 from the space without No Lifting, then throw to explode the Prinny. The caster/knockback method is a separate solution, not a prerequisite. Step now uses one coherent lift-and-throw sequence; verify removed.

### 016-episode-9-teamwork (corrected) — 2026-12-07
**Supersedes the earlier "Normal Team Attack" entry below.** The PC Steam achievement page (fetched 2026-12-07) and MasterVG782's trophy guide both say a Combo Skill; Draken70 says story Combo Skills open at the start of Episode 9 [S73]. The step now uses Killia + Seraphina's Cryo Heartbreaker.

### 016-episode-9-combo — 2026-12-07
Story Combo Skills all open at the start of Episode 9 (Draken70 Combo section); DLC pairs work from recruitment [S73]. `verify` removed; the step now lists the story pairs.

### 014-episode-8-legendary-chests — 2026-12-07
MasterVG782 [S73]: reach the last Gelatin ship (by warp or the chains) and take the purple warp to the two green chests; RenamonFOX agrees the purple warp leads to them. The unit needn't come back: it can wait there while the rest finish the map. `verify` removed.

### 002-episode-2-class-quests (corrected) — 2026-12-07
**Supersedes the entry further down.** RenamonFOX calls the any-item hand-in for "Pranking Footsteps" a release bug; the quest wants a stolen item [S73]. Under the no-bugs rule the step now steals one with a Stealing Hand (Item Shop, 30 HL, range 2).

### 004-episode-3-map-3-1 (Poison Vaccine) — 2026-12-07
Poison Vaccine is a common Evility learned at the Skill Shop (200 Mana, 1 slot; Draken70 Common Evilities), not a Netherworld Effect [S73]. Phases 004 and 005 corrected.

### 016-episode-9-succubus — 2026-12-07
Strange Feelers: item rank 10, Weapon Shop Product Rank 4, list price 18,000 (90,000 for five before discounts). Draken70 Monster Weapons ATK and the Wiki Monster (Physical) table independently agree [S56]; step verify removed.

### 016-episode-9-teamwork — 2026-12-07 (superseded, see the corrected entry above)
Normal Team Attack, confirmed by the achievement text and both GameFAQs trophy sections [S56]. Removed the Alliance/Team Attack workaround and verify from the achievement step. Skill-specific timing belongs to the separate optional Combo introduction above.

### hb:09-reincarnation (bonus points from stored levels) — 2026-12-07
Stored levels add points in steps, not at a fixed rate; past 186,000 stored levels the step shrinks from 900 levels per point to 50 per point beyond 1,556,050. About 250,000 stored levels give +272 (282 with Genius), which replaces the NeoGAF "250,000 gives 220". D5 exceeds the old +200 limit. Source: Japanese D5 wiki, reincarnation section [S53], owner-supplied.

### 014-episode-8-legendary-chests (Warp timing) — 2026-12-07
A Warp needs the unit to stay on the panel through a turn boundary; it doesn't move as it steps on. The purple panel appears to be at the bow of the final Blue Gelatin ship (medium confidence, visual). Source: PS4 gameplay video [S54]. Still open: the way back from the chest area, and a Steam check of the panel position.

### 011-episode-6-sea-angel — 2026-12-07
Random quest "Still Challenging" (from Ep 1): defeat 2 Rabbits, reward Wannabe Curry, which counts as a %-heal item for Living Conditions (Draken70 random-quest table; RenamonFOX quest entries). Random quests regenerate after each clear, so it may not be on offer every visit. Via the R13 follow-up [S49] (owner-supplied).

### 011-episode-6-class-quests — 2026-12-07
Chimera Problems needs 3 INT monster weapons (Draken70 quest table and RenamonFOX agree; the Gamer Guides "4" is outvoted). Medal of Unworth: Weapon Shop, Product Rank 0, 80 HL. Via relay R13 [S48]. Sea Angel moved to its own step.

### 009-episode-5-curry — 2026-12-07
Buying a menu (stock) curry doesn't interrupt the homemade curry brewing; a guide recommends stock curry for single battles while it brews. Via the R12 curry follow-up [S47] (owner-supplied). Step reworded; `verify` removed.

### 009-episode-5-class-quests — 2026-12-07
Fairy Dust: Item Shop, Product Rank 0, 40 HL; cures all ailments (Draken70 Consumables; Disgaea Wiki D5 Consumables). Via relay R12 [S46].

### 008-growth-1-reincarnate — 2026-12-07
Cost: 100 Mana doubling per earlier reincarnation (cap 999,999) plus a class-dependent quality price; quality bonus points −5 to 10; Genius keeps weapon mastery and skill levels in full; EXP and Mana lost; skills, spells, non-native Evilities, class mastery, Revenge Shard and Extract stats kept; aptitude +5% per reincarnation up to +25% (1% for generics changing class or rank); generics can change class, rank and species. Disgaea Wiki "Reincarnation (Term)", a Japanese D5 guide (shiyo.info), r/Disgaea, NeoGAF, via the R11 follow-up [S44]. The step now has the player note the quality prices on screen.

### 008-growth-1-classes — 2026-12-07
Ranks open through class mastery (class proficiency), earned by fighting, breaking objects and using support magic; a unit ranks up on its own, and once any unit reaches a rank it can be created at that rank. Thresholds for ranks 2–6 per class group from the Disgaea Wiki "Class Proficiency" D5 table; RenamonFOX agrees on how it works. Via relay R11 [S43].

### 007-episode-4-class-quests — 2026-12-06
Sardine, Angel Cake and Gold Bar have no shop Product Rank (Draken70 item lists; Disgaea Wiki: "AS5/AS7" are Alchemy Squad levels, post-game). Angel Cake: quest "1 HL Savings" (hold 100,000 HL, from Episode 3); Gold Bar: follow-up "A Little Effort" (hold 1,000,000 HL) (RenamonFOX; the quest records match in the Overlord and CD5E databases). Sardine: random Bonus List prize on 1-1 (a GameFAQs board report). Via Codex [S42].

### 004-episode-3-class-quests — 2026-12-06
Unopened Soda: Item Shop, Product Rank 0, 40 HL (item rank 1 is a different field). ATK monster weapons from Product Rank 0: Paw Gloves 80 HL. Sources: Draken70 item lists (Consumables; Monster Weapons ATK) and the Disgaea Wiki D5 item and weapon tables, via Codex [S40].

### 004-episode-3-iron-fist — 2026-12-06
The base Punch (Life Support Unit level 3) is Square on PlayStation (Gamer Guides, PlayStationTrophies, RenamonFOX), so Xbox X: the left face button, printed Y on a stock Thor (Nintendo-style printing). Same NPC repeatedly is fine. Via Codex [S40]. The step tells the player to follow the game's prompt if they've remapped.

### 002-episode-2-base-chests — 2026-12-06
On the table in Seraphina's room; beside Pleinair (the Strategy Assembly NPC); at the foot of the stairs from the Innocent Shop. Source: the Draken70 GameFAQs walkthrough, Episode 2 (Switch listing), via Codex [S39]; Ludo uses the same landmarks. Gamer Guides' landmarks weren't mapped one-to-one, so the step uses Draken70's and gives no compass directions.

### 002-episode-2-class-quests — 2026-12-06 (superseded, see the corrected entry above)
"Pranking Footsteps" accepts any item; no stealing is needed. Sources: RenamonFOX GameFAQs walkthrough, Gamers Heroes side-quest guide, Gamer Guides Imp page, via Codex [S39]. The quest record is byte-identical in the Overlord and CD5E Quest.dat. (The Stealing Hand is sold from Product Rank 0, 30 HL, range 2, but isn't needed.)

### 002-episode-2-geo-master — 2026-12-06
Six symbols, bottom to top: red Move +1, green Move +1, blue Ally Boost +50%, yellow Move +1, purple Move +1, Null EXP +50%. The stair panels are all cyan; the symbols start on plain landings. Move each onto nearby cyan stairs in the same order, Null last at the top, keep an enemy alive, then break the red one from the Base Panel. Sources: RenamonFOX section 1.027, Gamer Guides trophy guide, and Drake's video (inspected), via Codex [S39]. Resolves relay R09.

### 000-setup-container — 2026-12-06
GameNative 1.4.1 labels, by tab: General → Wine Version and Exec Arguments; Emulation → FEXCore Version (the 64-bit emulator row follows the Wine build); Graphics → DX Wrapper; Controller → Use Steam Input; Advanced → Processor Affinity. Source: Codex check of GameNative's source code [S38].

### 000-setup-skip-intro — 2026-12-06
Export Files and Import Files are in the game's GameNative menu, with an AppData / Roaming shortcut and Replace existing files (off by default). Sources: GameNative 1.4.1 source [S38]. The config path and the SkipMovie fix are also given in another Thor owner's GameNative report and NIS America's 2019 Steam announcement (both via [S38]).

### 000-setup-overlord (install route) — 2026-12-06
Manage Nexus Mods → Import → Import mod from device takes local zips and folders, with a placement preview, Custom placement and Apply mod. WINEDLLOVERRIDES goes on the Environment tab; GameNative's own docs describe this. Source: [S38]. Whether the hook runs is still open (above).

### 000-setup-cd5e (install route) — 2026-12-06
Import Files replaces files of any type when Replace existing files is ticked; each import goes to one folder. Source: [S38]. Whether the executable runs is still open (above).

### 000-setup-options — 2026-12-06
Voice Language is in the Options list after Auto-Scroll Speed and before BGM Volume, with Japanese and English values. The game's string table (StringListDataBase.dat, decoded from the CD5E `database_0.dat`) and the executable's `VoiceLanguage` config key confirm it.

### 001-episode-1-dlc-units — 2026-12-06
The Special Content Shop's **Receive** list is free (each entry shows Received or Not Received). It holds Girl Laharl, Nisa, Metallia, Magical Prinny, eight Helper Prinnys, the eight scenarios, Gift of Hell (1,000,000 HL), the Weapon Starter Set (9 weapons) and Pleinair (after her three bills). Sources: SPC_Shop.dat (the Complete shop table), DLC_ShopDataBase.dat and StringListDataBase.dat decoded from the CD5E `database_0.dat`, plus TV Tropes (the Complete edition's 1 million HL bag).

### 001-episode-1-dlc-classes — 2026-12-06
Kunoichi, Sorcerer and Celestial Hostess are claimed in the Special Content Shop ("can now be recruited"), then created at the Recruiter. Sources: DLC_ShopDataBase.dat, plus Gamer Guides class pages ("head to the DLC NPC").

### 001-episode-1-cd5e-shop — 2026-12-06
The six CD5E characters are free and listed by name in the Special Content Shop (SPC_Shop.dat: Pure Flonne, Tyrant Valvatorez, "Rozalin?", Awakened Killia, Awakened Usalia, Pricurry), replacing six Prinnys; three Helper Prinnys remain. Sources: CD5E changelog ("replaced Prinnys") and the CD5E SPC_Shop.dat. (Corrected 2026-12-06: an earlier read of the older DLC_ShopDataBase.dat suggested Prinny labels.)

## Phase 038 timing checks (2026-12-07)

### 038-extracts-1-hundred / 038-extracts-1-farm
- **Question**: Time to 100 physical captures, then time and stat yield for three ordinary Sandcano farm clears, for each active mod setup?
- **Tried**: RF squads, capture quests and 10.41; D70 quests and challenge roster; GG challenges/trophy notes; MasterVG782 trophy notes; Wiki squads/Innocents; existing rates and mod author notes. The matching yield report is about 25 Megaphone prisoners per clear, without a time or extracted-stat total.
- **Blocked**: none. Record capture-skill successes separately from surrenders, squad levels, elapsed time, mod and extract values. Achievement routing uses physical captures, so surrender-credit disagreement does not block progress.

### 039-carnage-key-item-god-floors (timing)
- **Question**: How long is the first fresh low-rank floor-100 portal rush at 0★, by mod setup?
- **Tried**: D70 Carnage instructions, MVG Carnage opening, RF Item World routing, GG Item World Overview and rates.md. A prepared Diver-skipping report is a different setup.
- **Blocked**: none. Record starting item/floor/level, Divers used, mod and elapsed time. The 60m traversal allocation is a budget.

### 040-carnage-key-chara-world-unlock / 040-carnage-key-chara-world-victory
- **Question**: First-chain board-clear times and Overlord combat readiness for the owner's trained attacker, by mod setup?
- **Tried**: RF section 6.00 and task entries, D70 p03/p11, MVG p03/p05, all three GG Chara World pages, rates.md and mod notes. No matching first-clear timing or exact team calibration. Existing aptitude-grind timings describe a different task.
- **Blocked**: none. Note entry costs, modes already unlocked, unit/gear/mod, failed runs and elapsed time. Super Overlord's disputed earliest unlock is not required for this key.

### 041-carnage-key-research-key / 041-carnage-key-research-hundred
- **Question**: Expedition time and battle count to Rank 35 and 100 discoveries on the owner's setup?
- **Tried**: RF 8.30 and quests, GG services/Carnage/trophies, existing research rates and mod notes. Methods established, no matching rate.
- **Blocked**: none. Record researcher levels, selected world ranks, mod, battle count and elapsed time. Continue expeditions alongside the route.

### 042-carnage-key-final-trial-clear
- **Question**: Actual first-clear readiness and elapsed time on the owner's team/mod, including 100000 Mana bill preparation?
- **Tried**: RF Final Trial, D70 p03/p04/p16, GG Martial Training and existing rates. Mechanics agree; no matching timed setup.
- **Blocked**: none. Record level, stats/gear, mod and attempts; 60m is a budget. To be confirmed while playing

### 043-special-battles-1-challenger / 043-special-battles-1-assassin
- **Question**: Team readiness and time at selected stars/mod?
- **Tried**: D70 p03, MVG p03, RF quests, GG Unlocking Carnage. Default rosters/tactics agree; no matching timed setup.
- **Blocked**: none after owner flexible-difficulty clarification. Record stars, gear, team and elapsed time.

### 044-special-battles-2-winners / 044-special-battles-2-harbinger
- **Question**: Clear time and team readiness at chosen stars/mod?
- **Tried**: D70 p03, MVG p03, GG Unlocking Carnage, RF quest entries and existing rate notes. Default method corroborated, no matching timed team setup.
- **Blocked**: none. Record stars, gear, team, mod and elapsed time. Knights are called Diamond by D70 and Emerald by MVG/GG; generic Armor Knight wording avoids relying on the disputed tier.

### 045-carnage-dimension-laughter / god-return / overture
- **Question**: Team readiness and first-clear time at selected stars/mod?
- **Tried**: D70 p03 full arc, MVG p03, GG Carnage Area, bills/mod notes. Default mechanics agree; no matching timed mod setup.
- **Blocked**: none. Record gear/stats, stars, mod, attempts and elapsed time; 90m is a budget.

### 046-first-9999-level / 046-first-9999-stat-checks
- **Question**: First board-kill readiness/time and observed equipment/buff/reincarnation stat components for the active team/mod?
- **Tried**: RF10.16, Wiki MT5, GG What's Next/MT5, existing rates and endgame audit tests. Sources establish the method and broad reports but no exact team trial; mod hooks require observations.
- **Blocked**: none. Log level1/9999 stats, class mastery, quality/bonus points, gear/aptitudes, Evilities/squad, buff setup, mod and elapsed time. Do not infer additive growth from uncontrolled changes.

### 047-stat-cycle-attackers / 047-stat-cycle-supports
- **Question**: Time and observed growth stats for current-mastery team members with the actual Elite Four level/mod?
- **Tried**: RF/Wiki Elite Four, GG/MVG mastery-growth instructions, existing batch reports. Prepared full-mastery reports do not measure this earlier checkpoint.
- **Blocked**: none. Record mastery, squad level, gear, class/quality, level1/9999 stats and elapsed time. Full10M cap run is explicitly deferred until mastery051.

### 048-cd5e-stat-caps-growth / 048-cd5e-stat-caps-extracts
- **Question**: Current-mastery growth, CD5E capture/farm times and reliable separation of earlier extracted-stat gains in the live UI?
- **Tried**: official local1.2 changelog, existing mod/rate research, RF squads, GG/MVG growth/capture, Wiki extracted-stat pool. No exact mod timing or documented dedicated pool display. Detailed cap table resolves2M despite older2.5M prose; Licensed Caregiver retained at2slots.
- **Blocked**: none. Keep fixed-level naked before/after stats and a ledger of actual consumable gains. Final missing500k growth target is carried to051 after mastery; do not guess a contribution from gear.

### 049-carnage-line-1-blood-parch / spirit-interment / poisondise / demunshroom
- **Question**: Which early stages can the current pre-mastery team clear, at what stars and elapsed time?
- **Tried**: full D70 p03 rosters/chain transitions and GG Carnage Quest Line1 sections, existing growth/mod notes. Sources advise mastery/stat preparation; no matching current-team/mod trial.
- **Blocked**: none. Defer unmanageable fights until mastery/gear, retaining all four required clears; record stars, stats/gear, mod and time.

### 050-extracts-10m-farm
- **Question**: Fastest productive farm and five-unit completion time on the actual team/mod, including earlier shared-pool gains?
- **Tried**: MVG p03, GG What's Next, RF10.40–10.42, Wiki extract notes, recorded optimized reports and mod notes. Prepared setups differ; no exact first-team measurement or dedicated UI pool display established.
- **Blocked**: none. Compare productive Asagi/Bear clears including interrogation; record extract values and fixed-level naked deltas. Full mastery051 now precedes this block in the manifest.

### 051-class-master-1-master / 051-class-master-1-growth
- **Question**: CD5E symbol class-proficiency result, Overlord imported subclass entries, exact full-team rate and observed growth components?
- **Tried**: RF quest/Alchemy/boost/squad sections, GG/MVG mastery instructions, Wiki Workshop Intern, captured mod-author changes and existing reports. Author removes symbol EXP/HL but available notes do not separate class proficiency; no controlled exact-team mod test.
- **Blocked**: none. Pilot one symbol with before/after meter, fall back to real enemy kills if no gain. Record actual subclass entries and growth setup/known pool components; do not invent a menu or additive growth.

### 052-trapezohedron-search / arcadia / steal
- **Question**: CD5E's efficient Arcadia access without EryngiFluid, and actual search/levelling/steal time by team/mod?
- **Tried**: MVG p03, GG What's Next/MaximizingItemWorld, SpeedBump1.4, RF stealing/quest/item sections, D70 Hand prices and captured CD5E author changes. Sources establish vanillaSoup shortcut and rank39/level80 theft; no equally fast mod substitute or controlled timing.
- **Blocked**: none. CD5E uses retainedCarnageEclair/loot exploration with explicit uncertainty; do not invent missingEvility or replacementgear stats. Record itemrank/floor/level, stars, stats, attemptedHands and elapsedtime.

### 053-carnage-line-2-icic-hell / dragon-fang / sandcano / dark-testament
- **Question**: Actual readiness/time at chosen stars/mod, and retained status protection/counter behavior?
- **Tried**: D70 p03 rosters/chain, MVG p04 complete four-map sections, GG corresponding sections, Wiki CharmVaccine and captured mod changes. No controlled matching team report. MVG Bastet proximity prose conflicts with its ranged recommendation; exact trigger not asserted.
- **Blocked**: none. Inspect effects, record stars/team/gear/mod and time; use documented ranged/ailment-management approach.

### 054-class-master-2-supports / imports
- **Question**: Remaining support-role mastery time, and actual imported subclass entries under Overlord?
- **Tried**: MVG ClassMaster trophy, GG support/achievement sections, author imported-recruit data, existing051 method and mod notes. No matching targeted timing or captured live subclass list. Imports remain the same carried check from051.
- **Blocked**: none. Record actual selectable entries/ranks, current mastery and elapsed time; do not infer six-tier families from recruit names.

### 055-weapon-mastery-setup / collector / attackers
- **Question**: Exact counter/meter behavior and time on active setup; CD5E SofteningAura acquisition tier?
- **Tried**: RF counters/quests, D70 costs, Wiki quest/Innocent tables, R06 counter-rate report; new full-visible-main PC discussion[S79]; localCD5E authorchangelog. ForcedCounter tier2/2slots, SofteningAura1slot confirmed but no explicit tier. No matching mod timer.
- **Blocked**: none. Pilot both allyHP and masterybar, use ordinary enemy attacks if safety/passives unavailable; record learnedtier, type, Instructorvalue, CheatShop and elapsedtime. GenericGenius transitions keep ten-category collection on one character.

### 056-support-build-passives / alchemy / test
- **Question**: Actual mod rotation/replacementskill behavior and setup time, including CWofferings and Mana/prisoners?
- **Tried**: GG/MVG supportrotation, RF skilllevels/passives, D70Explorer, bills and directlocalCD5Echangelog. Celestia learners/no-scroll/scaling and EvilEyecommon/tier2 are settled; no documented guaranteedextraaction replacement is used.
- **Blocked**: none. Test normalcompletedbattle without rerolls; record actual effects, costs, activepassives and missingofferings. Earlier “which replacement gives extraaction” is not a prerequisite of this ordinaryturnCD5Eplan.

### 057-carnage-line-3-scorching-flame / toto-bunny / castle / fortress
- **Question**: Active-mod readiness/times; CD5E EvadeDanger acquisition tier and observed blast immunity?
- **Tried**: D70 p03 complete rosters/chain, MVG p04 and GG map sections, D70/RF detailedEvility entries, directlocalCD5Echangelog. EvadeDanger retained1slot but no tier; HeavyStance tier3/2slots/value10 confirmed. No controlled live-mod blast test.
- **Blocked**: none. Record learnedtier, deployedprotection and observedimmunity; deferCastle until safe, retainrequiredclear. Timing75m budget excludes unmeasured acquisition.

### 058-unique-innocents-1-farm
- **Question**: Live OverlordKing unlock frequency, CD5E applicable pool and carrier farming time?
- **Tried**: full SpeedBump3.3, GG unique introduction/list, Wiki unique mechanics, RFAlchemy and mod-author notes. Method/count for vanilla settled; no exact mod runtime yield/time. Author Caregiver removal is qualified in the changelog.
- **Blocked**: none. Record one carrier's actual options, boss floors/kills, King awards, mod and elapsedtime. ExpectedCD5E45 excludes Caregiver; do not assume the draft2xfactor is measured.

### 062-carnage-line-4-flowerful / gorgeous / dark-demise
- **Question**: Clear readiness/time at selected stars on the active team/mod?
- **Tried**: D70 p03 complete rosters/transitions, MVG p04 full matching narrative, GG CarnageQuestLine3, RF finalquest rewards/FatalSlash. Default method agrees; no matching live-mod timing. RabbitSPD inversion resolved using detailedRF/MVG, not left uncertain.
- **Blocked**: none. Record stars, stats/gear, protection, mod and elapsedtime; three25m allocations are budgets.

### 063-evil-god-void-dark
- **Question**: Can the active team/mod burst Carnage Void Dark in one cycle (two with 20 units) at the chosen stars, and how long does it take?
- **Tried**: D70 p03 roster/rewards, MVG p04 Evilities/lure/burst plan, GG final-battle notes, RF Tea/throw-back cycle; bill prices decoded from Overlord and CD5E WishDataBase (settled). No matching modded clear or timing.
- **Blocked**: none. Record finisher stats, buffs, stars, mod, boss HP shown in prep, cycles used and elapsed time. If one burst falls short, return after more item work.

### 064-aptitude-1-miss-evil / runs
- **Question**: Runs until Miss Evil first appears; actual per-run aptitude gain and elapsed time per attacker to 300% on the active mod.
- **Tried**: GG/RF/D70 Chara World rules, R06 F5.7/F5.8 (about 2 h per unit), mod notes; bill cost decoded (settled).
- **Blocked**: none. Record starting aptitudes, runs, Rods used, Miss Evil runs, Mana spent and time.

### 065-baal-call-of-hell
- **Question**: Does the standard Comet Disaster/Murmur + Squad Attack burst clear at the chosen stars and mod, and how long does it take? Under CD5E, what is the actual entry damage, and can the team survive and clear without Overloads?
- **Tried**: MVG p05, GG Celestial Hell, RF 1.351, wiki objective; bill prices decoded (settled). CD5E Evility values not decodable (no layout).
- **Blocked**: none. Record entry damage, HP, attacker stats, Impact Charge stacks, stars, mod and result.

### 066-weapon-1-level (and later weapon/Trapezohedron level rounds)
- **Question**: Real time per 150 item levels at the chosen stars, per mod (CD5E Wormhole especially).
- **Tried**: SpeedBump per-floor levels and 3–8 h per Carnage item; GG routine. No per-round timing.
- **Blocked**: none. Record floors cleared, stars, levels gained, time; the first CD5E round sets the real CD5E factor.

### 077-item-mastery-1-legendary / pie
- **Question**: How many room floors until the Legendary Weapon room and the Pie Master Bar appear?
- **Tried**: S22 §1.2 room list (25 rooms), Explorer +20% each, D70 p05 rooms, GG/S41 trophy notes. Mastery requirement disputed (40 vs 100) but the collector has 100 in all types, so it doesn't matter.
- **Blocked**: none. Record floors and time per room found.

### 081-records-measure-session
- **Question**: Real fill rate of the item list, watched-skill list and Netherworld index per session, and whether 100% is reachable.
- **Tried**: records.md (S25 threads, S22, S11c quests); no source times any list or confirms 100%.
- **Blocked**: none. This phase measures it; the owner's numbers set the records round count.
