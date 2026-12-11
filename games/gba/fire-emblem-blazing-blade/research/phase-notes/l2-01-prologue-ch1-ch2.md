# Phase notes: l2-01-prologue-ch1-ch2

Research pass 2026-12-11 for Run 2's Lyn Hard S-rank opening (Prologue, Ch1, Ch2). Local sources only. **Reuses** `l1-01-prologue-ch1-ch2.md` for map layout, units, enemy and boss stats, items and the `chosen-one` question; this file only adds what differs on Hard and what the S rank needs. Sources: S001 A Girl from the Plains, Footsteps of Fate, Sword of Spirits, Rankings, Random number generator, Difficulty; S002 part 45 (Lyn Hard); S003 Terrain data, The Tactician, inventory pages; S005 Update-01, -08, -11; V21; S014 (save menu / mode select); handbook 02, 03, 12, 16; versions.md; mods.md.

## Run 2 file and setup

- Run 2 = file 2 on the unpatched game: Lyn Hard (l2), then Hector Normal (h1) on the same file (handbook 02 "The runs"). With FE7 Plus it's **Run A on file 1**, and it stops after Lyn's tale (handbook 02, Plus variant). So the file number differs by setup: write it in variants.
- Lyn Hard and Hector's tale unlock after the first full clear (Run 1) (S001 Difficulty; research/stages.md; DF-02). Under the mod, every tale and difficulty is open from the start (mods.md MOD-01; handbook 16).
- New game flow: New Game → file → mode select (Lyn / Eliwood / Hector, with a Normal and a Hard line; Hard greyed until unlocked) (S014 savemenu_modeselect.c: per-lord difficulty text; savemenu.c `WriteNewGameSave(…, isDifficult, mode)`). Tactician profile is compulsory when starting from Lyn's tale (SYS-01; S003 The Tactician).
- Tactician month for this run: **March → Wind**, matching Lyn and Matthew (l1-01 notes, FEW affinities; S003 month chart). Bonus per star: +1 hit and +1 avoid for matching units (SYS-02; S001 Rankings Tactician's bonus).

## Lyn Hard: what changes from Normal (S001)

- No tutorials or scripted turns anywhere; the Prologue can be lost (S001 A Girl from the Plains; S002 p45).
- No visible enemy stat boost in Lyn's tale: the hidden Hard bonus applies only in Hector's tale (S001 Difficulty; l1-01 notes). So l1 enemy and boss stats stand.
- Ch1: Sain gets no Iron Sword; Kent can trade his (S001 Footsteps of Fate; S002 p45).
- Ch2: no forced house visits; start on the wall at once (S001 Sword of Spirits).

## S rank: how the Lyn's-tale rank is scored (S001 Rankings)

- Five categories: tactics (turns), survival (deaths), funds (assets), experience (EXP gained by all units), combat (share of battles won). Points 200/100/80/80/90 at 5★; overall S needs 550 = 5★ in every category (S001 Rankings "Overall").
- Survival 5★ = no recruited unit dies. Combat 5★ = at least 40% of battles won (S001). S002 p44: combat counts battles that end with the enemy dead, so chip attacks and enemy-phase exchanges that kill nobody drag it down.
- Tactics, experience and funds: each chapter has its own target; the targets of every chapter played are **summed**, and the tale's totals are compared against them (S001). So turns saved on one map cover another.
- Lyn's tale has its own targets; Hard differs only for Ch1 funds and 7x funds (S001 Rankings tab 1).
- Defend maps count one extra turn: Ch4 (7 turns) counts as 8 (S001).
- Assets = gold + each item's buy price × remaining uses / max uses (S001 Rankings). Selling halves worth (S005 Update-06).

5★ targets, Lyn's tale (Hard where it differs), with running sums for the S-rank route (Prologue–10 with 7x):

| Chapter | Turns (sum) | EXP (sum) | Assets |
|---|---|---|---|
| Prologue | 5 (5) | 100 (100) | 848 |
| Ch1 Hard | 7 (12) | 200 (300) | 1,184 |
| Ch2 | 7 (19) | 200 (500) | 240 |
| Ch3 | 7 (26) | 300 (800) | 2,632 |
| Ch4 | 8 (34) | 450 (1,250) | 216 |
| Ch5 | 4 (38) | 250 (1,500) | 1,168 |
| Ch6 | 7 (45) | 250 (1,750) | 14,424 |
| Ch7 | 6 (51) | 350 (2,100) | 1,752 |
| Ch7x Hard | 7 (58) | 450 (2,550) | 3,560 |
| Ch8 | 7 (65) | 500 (3,050) | 1,440 |
| Ch9 | 8 (73) | 650 (3,700) | 1,144 |
| Ch10 | 12 (85) | 450 (4,150) | 6,400 |

- Totals: **85 turns or fewer, 4,150 EXP or more, 35,008 G of assets or more** at the end of the tale (sum computed here from S001's table; matches l1-04 notes).
- In-game check: S001 says the running overall rank shows in the Fortune-Tactician window at preparations, but Fortune (Hannah) only starts in Ch14 (S001 augury notes on every Lyn page). So during Lyn's tale the player tracks turns by hand. Unchecked whether the tactician window without Hannah shows the rank in Lyn's tale (S003 says it "appears once you've reached a certain stage").

## Funds budget for the S rank (derived)

- Full-value income Prologue–Ch10 with 7x, Hard (no Normal Ch1 sword): Prologue–Ch5 8,460; Ch6 18,130 (5,000 G, Robe 8,000, Armorslayer 1,260, 3 Door Keys 150 on Hard, Rath and Matthew's kit 3,720); Ch7 2,190; 7x ≈3,250; Ch8 1,800; Ch9 11,430 (incl. Knight Crest 10,000); Ch10 8,000. ≈ **53,260** plus unknown starting gold (l1-02, l1-03, l1-04 notes; S003 prices).
- S005's thrifty Hard run measured 51,739 before Ch10's wear, 33,497 at the end after using the Knight Crest and Angelic Robe (S005 Update-11): its total wear was only ≈2,000.
- So for 35,008: using the Crest (−10,000) leaves ≈8,000 for all wear (weapon uses, staff uses, Vulneraries, Door Keys). Using the Crest and one 8,000 item leaves ≈250: not viable. Using none leaves ≈18,000.
- Route decision: use the Knight Crest on Sain or Kent in Ch9 (S001 A Grim Reunion recommends a cavalier on Hard; a promoted cavalier carries into Hector's tale, while Wallace doesn't appear in Run 2's Linus branch per S002 p45), keep the Angelic Robe and Energy Ring unused, and spend ≤ ~8,000 on wear. The White Gem (33,000) is then automatic.
- Per-use costs worth knowing (price / uses, S003 inventory): Mani Katti 0; Iron Lance 8; Iron Sword 10; Iron Bow 12; Fire 14; Lightning 18; Slim Lance 15; Hand Axe 15; Javelin 20; Heal 20; Hammer 40; Armorslayer 70; Short Bow 80; Lockpick 80; Torch 100; Vulnerary 100; Lancereaver 120.
- S005 Update-11: its Ch10 shows that a thrifty Lyn's tale still leaves about 1,500 margin with two big items used, consistent with the above.

## Prologue (Hard)

- Same map, Lyn alone vs one Brigand and Batta (l1-01 notes).
- **Power-on RNG sequence (S001 Strategy):** "when doing a hard reset (i.e. turning off the console and then turning it back on)" the GBA FE games start the RNG at the same position. From a hard reset: turn 1 Lyn 3 tiles up and 2 left (the Brigand can't reach her); turn 2 five tiles west, ignore the Brigand, which attacks and **hits** her; turn 3 attack Batta, and Lyn always dodges his counter; enemy phase Batta attacks and misses, the Brigand attacks Lyn and dies; turn 4 Lyn kills Batta and levels up (HP, Str, Spd, Lck); turn 5 seize. Five turns = the 5★ target. S001 adds that RNG knowledge can carry a full Lyn Hard S rank.
  - Owner ruling 2026-12-10: not an exploit; route it if the player can reproduce the start state (state.md).
  - What a "hard reset" means on the device: a power cycle. In RetroArch, **Close Content → Load Content** starts the emulated GBA from power-on, which is a power cycle. Whether the **Reset Content (R3)** core restart reproduces it isn't stated in any local source (S001 RNG page covers other games' seeding only; S014 capture doesn't include the RNG init). So the route uses Close/Load Content, not R3.
  - The sequence's wording says "starting this map from a hard reset". Whether menus between power-on and the map (new-game setup, Restart Chapter) consume random numbers isn't stated; S001's own wording implies a normal start works. The route gives the sequence as an option with a normal fallback (brief), no verify.
  - Under FE7 Plus the gate is stronger (+30 avoid instead of +20; versions.md S1; S003 terrain: US gate Avo 20, Def 3, heals 10%), which changes Lyn's hit chances, so the sequence can't be assumed: Plus uses the normal plan.
- **Normal plan (derived from S001 stats, S003 terrain and the GBA formulas in handbook 04):**
  - Lyn Lv1: 16 HP, Str 4, Skl 7, Spd 9, Lck 5, Def 2 (S003 Base Stats); Iron Sword Mt 5, Hit 90 (S003 Swords).
  - Brigand (20 HP, Str 5, Def 3, Spd 2) hits Lyn for 10 (5 + 8 − 1 triangle − 2); Lyn hits it for 7 and doubles: 14 a round, so it dies in her second round. Its displayed hit on her is about 40 on plains.
  - Batta on the gate: Def 3 + 3 = 6, avoid 3×2 + 2 + 20 = 28. Lyn does 4 a hit, twice per round (8). The gate heals him 10% (2 HP) each turn. He hits her for 10, displayed hit about 40.
  - Two hits kill Lyn (20 > 16). Batta never moves, so she can step out of his reach to heal with a Vulnerary (+10).
  - S002 p45 suggestion: stand next to Batta without attacking, let him attack on the enemy phase and counter, heal when hit. Each enemy phase is one exchange: 8 damage to him if both her hits land.
- Funds: start 1,060 G of items (l1-01). Each Vulnerary use costs 100 of assets. 5★ Prologue assets 848 (S001).
- Freeze bug (resetting after Batta's death while Lyn talks) is listed for Normal's scripted tutorial (S001 Trivia). Not stated for Hard; keep the warning anyway (costs nothing).

## Chapter 1 (Hard)

- S001 Hard plan: turn 1 Lyn wounds and Kent finishes the nearby Brigand, Sain heads north-east; turn 2 Kent trades his Iron Sword to Sain; Lyn takes the southern bandits from forest tiles, Sain and Kent the northern ones and Zugu. 4–5 turns when played well (S001). Target 7.
- S005 Update-01 (Hard, max ranking prep): Sain killed almost everything with lances, Lyn and Kent held back; Zugu never moves.
- Funds note: Lyn's Mani Katti isn't here yet (Ch2 end), so Lyn's kills cost Iron Sword uses (10 each) until Ch3.
- EXP: give kills to Lyn, Sain and Kent evenly; all Lv1. Target 200.

## Chapter 2 (Hard)

- S001 plan (Hard can start it on turn 1): rescue Lyn and drop her on forest or a fort in reach of the Brigand north of the cracked wall; Lyn wounds it, Kent finishes; Sain weakens the wall, then breaks it next turn; Kent and Lyn handle the southern Brigands as they come; Kent rescues Sain and drops him in front of Glass with an Iron Lance; Sain kills Glass in two rounds at base stats. Lyn seizes (S001 Sword of Spirits).
- Glass is a Mercenary (sword), so Sain's lance is at a triangle disadvantage; S001 still says Sain's Iron Lance kills him in two rounds at base stats (about 9 a hit in the l1 plan). Sain holds Kent's Iron Sword from Ch1 too; the lance does more because of Sain's Str and the lance's might, per S001.
- Wall: S002 took three of Kent's turns; S001 has Sain take two turns. HP not in sources.
- Target 7 turns, 200 EXP, 240 assets (just Glass's Vulnerary + whatever).
- `chosen-one` on the Mani Katti scene (l1-01 notes; open question there). Unlocks per RA account: if Run 1 earned it, nothing to do (under Plus there's no Run 1).

## Open questions

- Whether RetroArch's Reset Content (R3) reproduces the power-on RNG state: not in local sources. Route uses Close Content → Load Content instead. Not flagged (the fallback plan covers it).
- Whether the menus between power-on and the Prologue (title screen idle demo, file creation, tactician entry, Restart Chapter) burn random numbers: not stated. Advice: go straight through without idling; if the sequence deviates (Brigand reaches her on turn 1, or Batta's turn-3 counter hits), switch to the normal plan.
- Starting gold for Lyn's tale: still unknown (l1-01).
- Fortune-Tactician window availability in Lyn's tale: unconfirmed; the guide gives running turn sums to track by hand.
