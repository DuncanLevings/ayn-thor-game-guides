# To confirm — Disgaea 5 Complete

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

> **Owner rule (2026-12-07):** time estimates are never flagged `verify` and aren't tracked here. Rates live in `rates.md` as budgets; only factual unknowns (mechanics, mod behaviour, device tests) belong in this file. Timing-only entries were removed.
>
> **Owner rule (2026-12-07, second):** team readiness ("can your team clear this at your stars and mod") is never flagged `verify` either. Every fight already says what to do if it goes badly. Readiness-only entries were removed and mixed ones trimmed to their factual part.

## Open


### 000-setup-cd5e (device test only)
- **Question**: Does CD5E's modified `disgaea5.exe` run under Proton on the Steam Deck?
- **Tried**: device-compat.md SD-12; the CD5E thread [S18] has no Linux notes, and no Proton report was found.
- **Blocked**: none. Only a run on the device can answer this.

### overlord-skill-animations (device test)
- **Question**: Is Overlord Edition V3 what makes skill animations always skip, and does the quest hint's button still let a skipped skill count as watched?
- **Seen 2026-12-18**: on the Deck with V3, animations always skip and the effects setting has no effect (owner).
- **Tried**: the V3 loader ini files and changelog have no animation or speed option; the only documented change is that imported characters' specials have no animations. The Reddit V3 thread [S5] reports no global skip.
- **Unchecked**: one battle with the launch option cleared (mod off); one skill watched with the hint's button, then the Data Shop list checked.

### 095-records-2-index (finite 100%?)
- **Question**: Does the Netherworld index have a finite 100%, and how does the Data Shop show it?
- **Tried**: Library plus English/Japanese follow-up (2026-12-08), [S81] active-index discussion, and local RenamonFOX trophy entry. The latter conflicts with the 99 cap by claiming 100 simultaneous worlds. No denominator or terminal display established; individual-world research % is separate.
- **Blocked**: none. Record the exact Data Shop label and value. A stalled expedition batch is not proof of completion.

### 099-records-3-gaps (watched-skill 100%)
- **Question**: Can the watched-skill list reach 100%, and under CD5E how far short does it stop?
- **Tried**: Library plus English/Japanese follow-up (2026-12-08), [S82] Baal-room discussion, and the actual CD5E 1.2 author changelog [S18]. Playable Overloads removed, enemy Overloads retained; removed Evilities cannot supply a missing-animation count. No completed counter found.
- **Blocked**: none. Record missing entries as well as percentage for each setup. Denominator/reachable-animation comparison and live counter remain unchecked.

### 159-records-9-carnage-joke (Carnage joke-weapon sources)
- **Question**: Where does each Carnage joke weapon come from (quest reward, Item World drop, shop)?
- **Tried**: Recovered 45 named Carnage reward sources from existing Draken70, MasterVG782 and RenamonFOX captures; full checklist and evidence strength in records-follow-up-2026-12-08.md. Several rows are single-source; TV Broke labels its reward only TV, and Meat Shank has a reward-label disagreement.
- **Blocked**: none. Remaining: corroboration, TV reward version, complete item-list comparison and mod quest-table checks. Route now lists all 45 named rewards plus the TV lead as a bottom-screen list, instead of recommending unsourced random drops/shops.

### 060-unique-innocents-3-continue / 061-unique-innocents-4-continue (CD5E unique pool)
- **Question**: Under CD5E, which unique Innocents remain in the boss-unlock pool, and does the count match the expected 45 (46 less Caregiver)?
- **Tried**: same evidence as 058 (SpeedBump 3.3, GG unique list, wiki mechanics, CD5E author changelog). The changelog removes Caregiver "hopefully"; no source lists the live CD5E pool. Decoded CD5E HABIT.dat (2026-12-17) marks record 207 (Caregiver) removed and keeps the other 45 unique records in the Item God block; the live pool is still unobserved.
- **Blocked**: none. Record the carrier's actual unlock options under CD5E and any name missing from the 46.

### 165-records-10-count (item list 100%)
- **Question**: Can the item list reach 100%, and is round 9's Carnage joke-weapon quest list complete?
- **Tried**: records.md sources, the 2026-12-08 records follow-up (45 named Carnage quest rewards from three guides). No source reports a finished list or compares the rewards against the game's item data.
- **Blocked**: none. Record the final percentage and every entry still empty.

## Parked (2026-12-07)

Low priority: the owner parked these. They won't be chased by research or relay; note the answer if play happens to show it. Steps keep their `verify` flags.

### 011-episode-6-sea-angel (Corpses for Still Challenging)
- **Question**: Do the two Corpses on 5-3 count as Rabbits for the random quest "Still Challenging" (defeat 2 Rabbits)?
- **Tried**: Draken70 lists them as "Rabbit Corpse"; godzillahomer's roster gives their class as Corpse Rabbit, a separate class from the Rabbit (Pvt. Rabbit) [S73]. Follow-up searches [S78] found no observed counter test or documented quest-target matching rule. MasterVG782's "Corpse (Rabbit)" roster label does not establish whether the quest counts them.
- **Blocked**: none. Test: accept the quest, replay 5-3 and watch the counter; the step gives an Item World fallback.

### 026-final-prep-bonuses (Bonus List display)
- **Question**: How does the Bonus List's top slot look once a map's One Time Bonus has been claimed?
- **Tried**: settled the rest [S73]: an unclaimed bonus stays on offer for every replay (RenamonFOX 1-1 notes; MasterVG782 trophy guide), about 80 story maps have one (Draken70 stage list), Fillers raise the gauge. Follow-up English and Japanese searches [S78] found no description of the claimed state. A blank slot, replacement reward or check mark remains unconfirmed.
- **Blocked**: none. Test: open the Bonus List on a map whose bonus you already took and note what the top slot shows.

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

### 000-setup-switching (device test only)
- **Question**: Does the game keep its picture, sound and controls after the Deck sleeps and wakes?
- **Settled 2026-12-18**: sleep and wake with Disgaea running work (owner check on the Deck).
- **Earlier, 2026-12-17**: R4 brings the guide up and returns to the game, with the game paused and resumed by the Game Guides Switcher plugin (owner check on the Deck).
- **Tried**: Valve's Deck report [S88], ProtonDB summary [S89] and the 2022 Deck thread [S90]; none covers overlays or sleep for this title.
- **Blocked**: ProtonDB report text and PCGamingWiki were not fetchable (JS-rendered / 403). Only a run on the device can settle it.

### data-01 (base-game data values) — resolved 2026-12-17
The owner installed the Steam base game (data.md D03). `nispack.cjs` unpacked its `Database_0.dat`; `gen.cjs` now takes base values from it. 129 resolved fields were corrected in data/ (data.md → Base install check); 0 provisional fields remain. No step text depended on a changed value.

### data-02 (Professional Innocent; hb:11-innocents, 173-big-damage-prep) — resolved 2026-12-17
Professional settled as critical **damage** (2026-12-17): the base `HABIT.dat` record 28 says only "Inflict Criticals upon attack" (the ailment-chance wording, cap 100), but CD5E's changelog lists "Fixed 'Professional' Innocent's discription", its own record 28 reads "Increases damage of critical attacks", and its Innocent notes say four 25-stacks reach "maximum critdamage"; [S10] (Celestial Hell curry build), [S67] and [S11e] all say critical damage. Handbook 11 and 173 already say damage; no text change. The Innocent card now states it.

### 000-setup-container — retired 2026-12-13
- The step was GameNative-only (Odin 3 Portal). The Steam Deck uses Steam's default Proton (device-compat.md SD-02); the step is deprecated.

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

### 000-setup-overlord — 2026-12-17
The Overlord V3 hook loads under Proton on the Deck with `WINEDLLOVERRIDES="dinput8=n,b" %command%`: Return to Stage Select showed up on the Give Up screen (owner check). The step's done condition now points there.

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
**Correction 2026-12-18 (owner, on the Deck):** the three class entries were not in the shop list on the first visit; they appeared after creating the Cleric and Magician at the Recruiter. Step moved after `001-episode-1-starter-team`.
Kunoichi, Sorcerer and Celestial Hostess are claimed in the Special Content Shop ("can now be recruited"), then created at the Recruiter. Sources: DLC_ShopDataBase.dat, plus Gamer Guides class pages ("head to the DLC NPC").

### 001-episode-1-cd5e-shop — 2026-12-06
The six CD5E characters are free and listed by name in the Special Content Shop (SPC_Shop.dat: Pure Flonne, Tyrant Valvatorez, "Rozalin?", Awakened Killia, Awakened Usalia, Pricurry), replacing six Prinnys; three Helper Prinnys remain. Sources: CD5E changelog ("replaced Prinnys") and the CD5E SPC_Shop.dat. (Corrected 2026-12-06: an earlier read of the older DLC_ShopDataBase.dat suggested Prinny labels.)

## Phase mod checks (2026-12-07)

### 046-first-9999-stat-checks
- **Question**: Observed equipment/buff/reincarnation stat components for the active mod?
- **Tried**: RF10.16, Wiki MT5, GG What's Next/MT5, endgame audit tests. Sources give the method but no controlled results; mod hooks need observation.
- **Blocked**: none. Log level-1/9999 stats, class mastery, quality/bonus points, gear/aptitudes, Evilities/squad, buff setup and mod. Do not infer additive growth from uncontrolled changes.

### 048-cd5e-stat-caps-growth / 048-cd5e-stat-caps-extracts
- **Question**: Current-mastery growth, CD5E capture/farm times and reliable separation of earlier extracted-stat gains in the live UI?
- **Tried**: official local1.2 changelog, existing mod/rate research, RF squads, GG/MVG growth/capture, Wiki extracted-stat pool. No exact mod timing or documented dedicated pool display. Detailed cap table resolves2M despite older2.5M prose; Licensed Caregiver retained at2slots.
- **Blocked**: none. Keep fixed-level naked before/after stats and a ledger of actual consumable gains. Final missing500k growth target is carried to051 after mastery; do not guess a contribution from gear.

### 051-class-master-1-master / 051-class-master-1-growth
- **Question**: CD5E symbol class-proficiency result, Overlord imported subclass entries, exact full-team rate and observed growth components?
- **Tried**: RF quest/Alchemy/boost/squad sections, GG/MVG mastery instructions, Wiki Workshop Intern, captured mod-author changes and existing reports. Author removes symbol EXP/HL but available notes do not separate class proficiency; no controlled exact-team mod test.
- **Blocked**: none. Pilot one symbol with before/after meter, fall back to real enemy kills if no gain. Record actual subclass entries and growth setup/known pool components; do not invent a menu or additive growth.

### 052-trapezohedron-search
- **Question**: CD5E's efficient Carnage Arcadia access without Eryngi Fluid?
- **Tried**: MVG p03, GG What's Next/Maximizing Item World, SpeedBump 1.4, RF stealing/quest/item sections, captured CD5E author changes. Sources establish the vanilla Soup shortcut and the rank 39/level 80 theft; no mod substitute.
- **Blocked**: none. CD5E uses the retained Carnage Eclair and loot exploration. Record what route found an Arcadia.

### 053-carnage-line-2-dragon-fang / dark-testament
- **Question**: Counter effects and status protection under the active mod?
- **Tried**: D70 p03, MVG p04, GG sections, Wiki Charm Vaccine and captured mod changes. MVG Bastet proximity prose conflicts with its ranged recommendation; exact trigger not asserted.
- **Blocked**: none. Inspect effects and note what protection the mod offers.

### 054-class-master-2-supports / imports
- **Question**: Remaining support-role mastery time, and actual imported subclass entries under Overlord?
- **Tried**: MVG ClassMaster trophy, GG support/achievement sections, author imported-recruit data, existing051 method and mod notes. No matching targeted timing or captured live subclass list. Imports remain the same carried check from051.
- **Blocked**: none. Record actual selectable entries/ranks, current mastery and elapsed time; do not infer six-tier families from recruit names.

### 055-weapon-mastery-setup / collector / attackers
- **Question**: Exact counter/meter behavior and time on active setup? (CD5E Softening Aura tier settled 2026-12-17 by CD5E Skill.dat: Demon Chara World, 1 slot.)
- **Tried**: RF counters/quests, D70 costs, Wiki quest/Innocent tables, R06 counter-rate report; new full-visible-main PC discussion[S79]; localCD5E authorchangelog. ForcedCounter tier2/2slots, SofteningAura1slot confirmed but no explicit tier. No matching mod timer.
- **Blocked**: none. Pilot both allyHP and masterybar, use ordinary enemy attacks if safety/passives unavailable; record learnedtier, type, Instructorvalue, CheatShop and elapsedtime. GenericGenius transitions keep ten-category collection on one character.

### 056-support-build-passives / alchemy / test
- **Question**: Actual mod rotation/replacementskill behavior and setup time, including CWofferings and Mana/prisoners?
- **Tried**: GG/MVG supportrotation, RF skilllevels/passives, D70Explorer, bills and directlocalCD5Echangelog. Celestia learners/no-scroll/scaling and EvilEyecommon/tier2 are settled; no documented guaranteedextraaction replacement is used.
- **Blocked**: none. Test normalcompletedbattle without rerolls; record actual effects, costs, activepassives and missingofferings. Earlier “which replacement gives extraaction” is not a prerequisite of this ordinaryturnCD5Eplan.

### 057-carnage-line-3-scorching-flame / toto-bunny / castle / fortress
- **Question**: Observed CD5E blast immunity? (Acquisition tier settled 2026-12-17 by CD5E Skill.dat: Demon Chara World, 1 slot, 500 Mana.)
- **Tried**: D70 p03 complete rosters/chain, MVG p04 and GG map sections, D70/RF detailedEvility entries, directlocalCD5Echangelog. EvadeDanger retained1slot but no tier; HeavyStance tier3/2slots/value10 confirmed. No controlled live-mod blast test.
- **Blocked**: none. Record learnedtier, deployedprotection and observedimmunity; deferCastle until safe, retainrequiredclear. Timing75m budget excludes unmeasured acquisition.

### 058-unique-innocents-1-farm
- **Question**: Live OverlordKing unlock frequency, CD5E applicable pool and carrier farming time?
- **Tried**: full SpeedBump3.3, GG unique introduction/list, Wiki unique mechanics, RFAlchemy and mod-author notes. Method/count for vanilla settled; no exact mod runtime yield/time. Author Caregiver removal is qualified in the changelog.
- **Blocked**: none. Record one carrier's actual options, boss floors/kills, King awards, mod and elapsedtime. ExpectedCD5E45 excludes Caregiver; do not assume the draft2xfactor is measured.

### 065-baal-call-of-hell
- **Question**: Under CD5E, what is the actual entry damage, and can a team clear without Overloads, curry or a Foot Soldier Squad?
- **Tried**: MVG p05, GG Celestial Hell, RF 1.351, wiki objective; bill prices decoded (settled). CD5E Evility values not decodable (no layout).
- **Blocked**: none. Record entry damage, HP and result under CD5E.
