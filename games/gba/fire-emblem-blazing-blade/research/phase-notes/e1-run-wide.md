# Phase notes: e1-run-wide

Research pass 2026-12-10 (sources used): S001 raw-Rankings.wiki, raw-Support.wiki, raw-Weapon_level.wiki, raw-Arena.wiki, raw-Class_change.wiki, raw-Secret_shop.wiki; S002 parts 38, 44, 75; S003 characters__supports, characters__base-stats, characters__recruitment, miscellaneous__item-locations, miscellaneous__calculations, inventory__items, miscellaneous__the-tactician, general__faq, miscellaneous__sound-room; S005 part 47 (War Room 31, weapon EXP), part 53 (Warp). Existing claims: SYS-03, 06–09, 11–16, 22–30; RT-03–05; CV-02, CV-05. Run-wide targets for **Eliwood's tale, Normal, Run 1** (Lloyd 23E, Kenneth 25E, Karel, every Eliwood side chapter).

## Tactician rank: A ("Expert Tactician") and S ("Grandmaster Tactician")

### Formula (S001 Rankings, FE7 section)
- Five categories, each scored 1–5★, then converted to points:

  | Category | 5★ | 4★ | 3★ | 2★ | 1★ |
  |---|---|---|---|---|---|
  | Tactics | 200 | 160 | 120 | 80 | 40 |
  | Survival | 100 | 75 | 55 | 35 | 15 |
  | Funds | 80 | 60 | 40 | 20 | 0 |
  | Experience | 80 | 60 | 40 | 20 | 0 |
  | Combat | 90 | 70 | 50 | 30 | 10 |

- Overall: **S ≥ 550** (all five at 5★; the maximum is 550), **A ≥ 450**, B ≥ 300, C ≥ 200, D ≥ 100.
- S002 part 44 describes it as an average of the stars ("all fives is an S"). That's consistent for S, but S001's point table is the precise rule.
- **Survival** (overall): 5★ = 0 deaths of recruited units; 4★ = 1, 3★ = 3, 2★ = 5. The per-chapter scale is stricter. Zero-loss play gives 5★ automatically.
- **Combat**: share of battles won. 5★ ≥ 40%, 4★ ≥ 35%, 3★ ≥ 25%, 2★ ≥ 15%. Losses aren't penalised directly. S002 reads "won" as a battle where the enemy dies.
- **Tactics / EXP / funds**: each chapter played adds its own requirement, and the totals are compared with your totals. So side chapters raise the bar and the potential together (S001; S003 FAQ).
  - Defend maps count one extra turn (SYS-09).
  - Arena and support-standing turns add turns (S001 Arena; S002 part 44: S002's Eliwood tactics rank "in the shitter because of arena/support grinding").
- **Funds** = gold + item worth. Worth = price × uses left / max uses (S001).
  - S002 part 44: 5★ Eliwood Normal "about 922,000". Getting there means not selling and not using the valuable S-rank weapons.
- Per-chapter ranks also feed tactician stars: 0–5 points per chapter, 12 points per star, max 10. Each star gives +1 dodge, and +1 hit/avoid to units sharing Mark's affinity (S001; S003; SYS-03).
- Tactics is worth double, so **A without perfect play** works like this. With survival 5★ (100) and combat 5★ (90) = 190, you need 260 more from tactics + funds + EXP:
  - tactics 5★ (200) + EXP or funds 4★ (60) = 450 → A;
  - or tactics 4★ (160) + EXP 5★ (80) + funds 3★ (40) = 470 → A;
  - or tactics 3★ (120) + EXP 5★ + funds 5★ (160) = 470 → A.

### Eliwood Normal per-chapter requirements (5★ / 4★ for turns; 5★ for EXP and assets) — S001 Rankings tab 2
| Ch | Turns 5★/4★ | EXP 5★ | Assets 5★ |
|---|---|---|---|
| 11 | 7/9 | 350 | 20,800 |
| 12 | 9/11 | 500 | 12,000 |
| 13 | 10/12 | 650 | 4,560 |
| 13x | 7/7 | 650 | 4,960 |
| 14 | 12/14 | 900 | 10,400 |
| 15 | 10/12 | 1,100 | 27,600 |
| 16 | 17/19 | 1,100 | 26,000 |
| 16x | 5/7 | 650 | 12,800 |
| 17 | 7/9 | 950 | 20,400 |
| 18 | 10/12 | 900 | 17,200 |
| 18x | 10/12 | 1,050 | 6,400 |
| 19 | 10/12 | 1,700 | 39,200 |
| 20 | 5/7 | 950 | 16,800 |
| 21 | 5/7 | 1,150 | 42,000 |
| 22 | 9/11 | 1,000 | 72,800 |
| 22x | 21/23 | 650 | 15,200 |
| 23 (Lloyd) | 13/15 | 1,750 | 32,400 |
| 24 | 11/11 | 1,000 | 58,800 |
| 25 (Kenneth) | 14/16 | 1,250 | 36,000 |
| 26 | 20/22 | 2,550 | 48,800 |
| 26x | 10/12 | 1,900 | 79,600 |
| 27 | 18/20 | 3,150 | 36,800 |
| 28 | 9/11 | 850 | 17,600 |
| 29 | 14/16 | 1,700 | 80,800 |
| 29x | 5/5 | 0 | 24,800 |
| 30 | 13/15 | 5,000 | 40,000 |
| Final 1 | 9/11 | 3,300 | 120,000 |
| Final 2 | 1/3 | 200 | 0 |

- **Totals for this run's chapter set** (summed by script from the table above):
  - Tactics: 5★ ≤ **291** turns, 4★ ≤ 341, 3★ ≤ 390, 2★ ≤ 439.
  - EXP: 5★ ≥ **36,900**, 4★ ≥ 35,550, 3★ ≥ 34,250.
  - Assets: 5★ ≥ **924,720**, 4★ ≥ 693,540, 3★ ≥ 462,360.
  - That matches S002's "about 922,000" for 5★ funds; S002 played the same branch set.
- Running 5★ turn totals at chapter ends, for pacing checks:
  - 11:7, 12:16, 13:26, 13x:33, 14:45, 15:55, 16:72, 16x:77, 17:84, 18:94, 18x:104
  - 19:114, 20:119, 21:124, 22:133, 22x:154, 23:167, 24:178, 25:192
  - 26:212, 26x:222, 27:240, 28:249, 29:263, 29x:268, 30:281, F1:290, F2:291
- Turn-requirement traps:
  - Defend/survive maps count +1 (SYS-09): **Ch24's requirement is 11 at every star level**, so it always misses its own 5★. Ch29 (14) is safe.
  - 29x is always 5 turns against a requirement of 5; whether it counts 6 is open.
  - Ch21 (5 turns) and Ch20 (5) are tight, but they're optional-objective maps.
  - Final part 2 is **1 turn**.
  - Every turn over in one chapter must be saved in another; the overall rank uses only the totals.
- The **funds** target is the hardest:
  - Keep the Final's seven S-rank drops unused (150,000 G at full uses).
  - Don't sell; avoid wasting high-value items.
  - Seals and crests hold value as assets.
  - Earth Seal from 30E's start, 30,000 G from 29x.
  - Arena winnings add gold (zero-loss bouts only, gate EXP-01).
- **EXP**: Ch30 (5,000) and Final 1 (3,300) are the big ones. Lv 20 units and Athos earn nothing. Farm reinforcements where turns allow (Ch29 defend map; Ch30 waves; S001 strategy notes).
- **Hard** totals differ (S001 tab 3). Not computed here: Run 1 is Normal.

### Seeing it
- Before a chapter: the **Fortune-Tactician** window at preparations shows tactician stars, and S001 says the overall rank too. It "appears once you've reached a certain stage" (S003 the tactician; S001 Overall).
- After the clear: main menu **Battle History**, per tale and difficulty, with category stars and the overall letter (S002 part 44). Unit battle records (battles/wins/losses) are on each unit's ending card and in their data after one clear (S001).
- The achievement text says "view the lord's battle record". Which screen RetroAchievements reads isn't knowable from local sources. Do both: Battle History for Eliwood Normal, plus Eliwood's personal record.

## Weapon S ranks ("Slasher" … "Enlightened")
- In the skeleton these map to the Hector Hard run (hh-28). These notes cover what one Eliwood Normal run can do.
- Thresholds (S003 Calculations; S005 part 47): E 1, D 31, C 71, B 121, A 181, **S 251** weapon EXP. **A→S needs 70.**
  - Most weapons give 1 per use. A few heavy ones give 2. A **kill doubles** it. Misses still count (S003 notes 1–2; S005).
  - No WEXP from Light Brand/Wind Sword ranged hits or Runesword, or when the weapon breaks.
  - Staves give larger amounts per cast (Heal 2, Mend 3, higher staves more) (S005 part 47).
  - Unpromoted units cap at A (S003 note 5).
- **One S rank per unit**, except Archsage and Dark Druid (SYS-22). Eight achievements need eight units unless an Archsage or Druid holds two.
- The S003 FAQ says staff S is pointless (no S staff), but staff S still exists as a rank, and "Support Artist" asks for it.
- Units that join already at A, so only 70 WEXP short (S003 base stats):
  - Sword: Karel (Ch25), Jaffar (Ch26x).
  - Lance: Marcus (two A ranks), Wallace (General, A lance; Lloyd branch), Vaida (two A ranks, Ch27).
  - Axe: Hawkeye (Ch22).
  - Bow: Louise (Ch24).
  - Anima and staff: Pent (Ch24).
  - Light and staff: Renault (Ch30, too late).
  - Isadora (Ch21) has one A.
- Plausible in one Normal run, with steady kills over the last 6–10 maps:
  - Louise (bow), Pent (anima or staff), Karel or Jaffar (sword), Hawkeye (axe), Marcus or Vaida (lance).
  - Light: Lucius or Serra as a Bishop, or Priscilla as a Valkyrie (staff).
  - Dark: needs Canas promoted to Druid. He's the only dark user besides Athos.
- **Athos joins with S in anima, light, dark and staff** (S003 base stats "S S S S"; S002 part 41). If the achievements check "a unit with an S rank, viewed", viewing Athos in Final part 1 could cover four (Elementalist, Enlightened, Shadowy Magics, Support Artist). Unverifiable locally: it depends on the RetroAchievements logic. Listed as a to-confirm lead.
- Arena: your weapon is the type with the most WEXP (S001 Arena). Whether arena hits grant WEXP isn't stated locally.

## Promotion items in Eliwood's tale (for the class-group achievements, mapped to e1-09)
- Groups (S003 inventory__items; all need Lv 10+):
  - Hero Crest: Fighter, Mercenary, Myrmidon.
  - Knight Crest: Cavalier, Knight.
  - Orion's Bolt: Archer, Nomad.
  - Elysian Whip: Pegasus Knight, Wyvern Rider.
  - Guiding Ring: Cleric, Mage, Monk, Shaman, Troubadour.
  - **Ocean Seal**: Pirate (50,000).
  - **Fell Contract**: Thief (50,000).
  - **Earth Seal**: any crest class (20,000).
  - **Heaven Seal**: Lyn, and Hector in Eliwood's tale.
- Where they are, Eliwood-tale numbers. S003 uses "A" for Linus and "B" for Lloyd in Ch23 (the Ocean Seal shop is Linus-only, SYS-19). This run is Lloyd (B):

  | Item | Sources this run |
  |---|---|
  | Hero Crest | 16E chest; 20E steal from Oleg; 22E desert; 25B chest (branch letter for 25 unconfirmed); **29E secret shop** |
  | Knight Crest | 16E chest; 21E enemy Cavalier drop (Normal); 24E steal from Cavalier; 29E secret shop (Wallace starts with one only in Lyn's 9) |
  | Orion's Bolt | 18E Uhai drop; 23E Lloyd branch: enemy Sniper (Normal only); 29E secret shop |
  | Elysian Whip | 20E north-east village; 26E enemy Bishop drop (Normal); 29E secret shop |
  | Guiding Ring | 17E enemy Shaman (Normal); 19E chest; 22E steal from Jasmine (Normal); 25A chest; 27E steal from Sniper (Normal); 29E secret shop |
  | Ocean Seal | **22E desert** (the only Lloyd-run source before 30E's secret shop) |
  | Fell Contract | **26xE Sonia drop**; 30E secret shop |
  | Earth Seal | 23E Lloyd branch: central village; 30E start; 30E secret shop |
  | Heaven Seal | 24E start (S003 ties it to Hawkeye being alive before 23E); 26E end |

- The **29E Warp-only secret shop sells all five crests** (10,000 each). It's a late fallback if a class-group promotion was missed before e1-09, but only if those achievements accept a promotion at any time.
- Promotion works from the preparations screen in FE7. HP doesn't refresh until a save and reset (S001 Class change).

## Supports (S003 Supports; S001 Support)
- Points: C 80, B 160, A 240.
  - Each pair has a starting value and gains a fixed amount **each turn they end/start adjacent, or while one rescues the other**.
  - Points stop at the next threshold until the conversation is held.
  - **Only one level per pair per map.**
  - Points from a non-survive map's last turn don't count.
  - Max **5 support levels per unit** (an A uses 3).
  - Supports don't exist in Lyn's tale. They need Talk on a map.
- Pent–Louise start at 241; their talks happen in 27E, 30E and Final part 2, in that order (SYS-15).
- **Eliwood–Ninian** 0 +5/turn:
  - C after 16 adjacent turns, B 32, **A 48**. Needs 3 maps minimum.
  - Ninian is in the party Ch20–27. A must be reached **before the end of 27E** for track 79 (S003 Sound Room).
  - It also gives the Ninian ending and lets Ninian stay (S001 Light part 2).
  - Level budget: Eliwood uses 3 for Ninian A; Ninian uses 3.
- **Lyn–Hector** 0 +3/turn:
  - C 27 adjacent turns, B 54, **A 80**. Needs 3 maps.
  - Both together from Ch15 on.
  - The A talk must happen on an earlier map. Then Talk in **29x** for **track 81** (S003; S002 part 75).
  - At a 5★ pace, Ch15 through Ch29 is about 210 turns, so they need to end adjacent roughly 40% of turns.
- **"Fight Together, Die Alone"** = any A support, then view the unit. The **Eliwood–Ninian A (by 27E) already satisfies it**, earlier than Lyn–Hector (coverage.json wording).
- **Five C supports on one unit** ("Make Friends and War"). Lyn, Hector, Eliwood and Ninian are tied up by the A supports above.
  - Adjacent turns to C = (80 − start) / rate, rounded up. Each pair counts separately, but one unit can stand next to up to four partners at once.
  - **Kent** (recommended): Sain 30+3 (17), Lyn 20+3 (20), Fiora 0+3 (27, from Ch18), Wallace 15+2 (33, Lloyd branch, from Ch23), Heath 0+2 (40, from Ch21).
    - Lyn's budget then: Hector A (3) + Kent C (1) = 4. OK.
  - **Florina** (alternative): Lyn 76+4 (1), Fiora 35+4 (12), Ninian 0+4 (20, Ch20–27 only), Hector 5+2 (38), Nino 0+2 (40, from Ch26).
    - Budgets: Lyn 4, Hector 4, Ninian 4. All OK.
  - Other units checked and rejected (too few partners in Eliwood's tale or too slow): Rebecca, Wil, Fiora, Priscilla, Nino, Matthew, Guy, Erk, Sain, Marcus, Lowen, Dart, Isadora.
    - Farina, Karla, Geitz and Harken aren't in this run.
  - Viewing: the coverage text is "view their support screen" (the unit's status page listing supports, or the post-clear support viewer; open).
- Point gain is per pair. Standing a unit between two partners feeds both.

## Arena (S001 Arena; S002 parts 39, 75; gate EXP-01)
- Eliwood arenas: **16xE, 20E, 23E (both branches), 29xE**.
- Your weapon type is the one with the most WEXP (ties: Iron Sword, Iron Lance, Iron Bow, Fire, Lightning, Flux). Enemy stats scale to your unit and ignore class bases and caps.
- Both sides get +10 avoid from the tile. Supports don't apply. Dancer-ring bonuses aren't seen by the arena enemy; the glitch that keeps them is excluded (EXP-06).
- **Yield with B** between rounds to escape a bout you'd lose (you lose the bet).
- **If a combatant's weapon runs out mid-bout the game freezes**: carry spare uses, or yield (S001).
- Arena turns hurt tactics, **except in 29x**, where the chapter is a fixed 5 turns anyway.
- Sound Room 86–88 come from the arena (S003).

## Sound Room and support library: when to check
- Sound Room, support viewer and Battle History are **main-menu extras after a tale is cleared** (S002 part 44). The planned "check the Sound Room" step belongs after the Eliwood clear.
- Track 95 needs the Eliwood clear; 97 needs 1–94; 98 is the extended epilogue (Hector); 99–100 are excluded (SYS-17).
- Support-gated tracks: **79** (Eliwood–Ninian A before the end of 27E; plays at the end of 28E) and **81** (Lyn–Hector A + Talk in 29x) (S003).

## Open questions
- **Tactics total**: S001's prose says 5★ needs "343 turns or less" for Eliwood Normal with no side chapters and the Lloyd/Kenneth branches. Summing S001's own table for that set gives **233**. The same sums reproduce S001's EXP (32,000) and funds (780,960) totals exactly, so the 343 figure looks wrong. Checked the table twice by script. Resolve in play with the Fortune-Tactician window.
- **Funds**: S002 reads it as end-of-game assets (about 922k). S001's wording ("requirements added together and compared") fits either end-of-game assets or a per-chapter sum. The S003 rankings page didn't capture (its tables load by script). To be confirmed in play from the preparations rank display.
- Whether 29x and defend maps count +1 turn on the final total (SYS-09 is stated for defend maps).
- Whether Athos's S ranks trigger the weapon-S achievements (RetroAchievements logic not available locally).
- Whether arena bouts grant weapon EXP (not stated locally).
- Ch25 "A/B" letters in S003 item-locations (which of Kenneth/Jerme is A) aren't pinned down. It only matters for the 25-branch Hero Crest/Guiding Ring chests.
