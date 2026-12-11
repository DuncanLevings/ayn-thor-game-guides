# Phase notes: eh-run-wide

Research pass 2026-12-11 (sources used): S001 raw-Rankings.wiki (tab 3, "Eliwood's and Hector's tales, Hard Mode", parsed by script), S003 miscellaneous__the-tactician, characters__base-stats; existing notes e1-run-wide.md, e1-09, h1-11, stages.md, difficulty.md (DF-06), systems.md (SYS-04, 09, 19, 27–29), coverage-notes.md (CV-01–10), skeleton-coverage.md. Run-wide targets for **Run 4, Eliwood's tale, Hard** (branch set: **Lloyd** 23E, **Jerme** 25E, **Harken**; every Eliwood side chapter).

## What the run is for

- **Without FE7 Plus:** optional (no achievement needs it: CV-03). File **1**, new game, which erases Run 1 (finished by then). Runs 1–3 already earned every achievement the eh steps carry, so achievement-only effort gets a "you can skip the extra effort if it unlocked in an earlier run" note.
- **With FE7 Plus:** required, file **3** (Run C, handbook 02). Runs l1, e1 and h1 are hidden, so these items have **no other visible step** and must be earned here (coverage check by script, 2026-12-11):
  - crossed-paths-with-eliwood (16E clear: moved 2026-12-11), dragons-gate-with-eliwood, sword-of-flame, world-savior-as-eliwood
  - the-white-wolf (Lloyd), warriors-strength (Jerme), royal-hero + recruit-harken, wayward-knight (Wallace, Lloyd branch), what-do-you-need (Lloyd-map secret shop)
  - drop-from-the-sky (**kill** Vaida, 24E)
  - expert-tactician, grandmaster-tactician (**S rank** in this tale)
  - make-friends-and-war (five C supports on one unit), fight-together-die-alone (any A support, viewed)
  - grow-big-and-strong + the six class-group promotions (so-you-wanna-be-a-hero-kid, super-magico, skylord, chivalry, my-ex-wife-still-misses-me, true-swashbuckler), what-a-cad (Thief), my-three-lords
- Everything else the eh stubs list is also covered by hh (both setups) or l2/l3, so in **both** setups an earlier run earned it: those steps get a plain skip note (no variant), e.g. Zoldam by turn 10, Eubans by turn 10, Mooncalves, desert items, Member Card and the 19E/21E/29E/30E shops, Hocus Pocus, Night of Farewells.
- **Ninis's Grace** (achievement) moved to Lyn's 7x (skeleton-coverage, 2026-12-11): the eh-07 step keeps its id as a prep step without the achievement, like e1-07.
- **Recruit Lyn's group** (`recruit-lyn` etc.) and other recruit collectibles: always tag them, as e1 does.

## Starting the file

- New game: pick the file, then **Eliwood** tale, **Hard**. When starting Eliwood's or Hector's tale the game offers to **skip** the tactician; making one is compulsory only for Lyn's tale (S003 the-tactician). **Create it**: Afa's Drops (end of 22x, SYS-04) and the tactician epilogue need it. Birth month: **June** (Anima affinity, Eliwood's), as l1-01.
- Lyn's tale skipped: Lyn's group joins at **default levels** (Lyn **Lv 4** Lord, Wil Lv 4, S003 base-stats Eliwood-tale rows), Lyn brings the **Blue Gem** (stages.md: skipped tale → Blue), Ninian arrives at Nils's default level, and Wallace isn't carried from Lyn's 9.
- Eliwood Hard vs Normal (DF-06): more enemies, some different items, smarter AI that goes for weak units, promoted auto-levelled enemies +19 effective levels, fewer deploy slots on many maps; bosses use the "Normal/Eliwood Hard" boss tab (same stats as Normal). Enemy stats per chapter: S001 tab "Eliwood Hard" (or "Hard" on two-tab pages) via `s001tab.js`.

## S rank (needed with FE7 Plus only)

Formula: e1-run-wide.md (S = 5★ in all five categories; per-chapter requirements summed, compared with your totals). **Eliwood's tale Hard** requirements (S001 Rankings tab 3; 5★ turns / 4★ turns / 5★ EXP / 5★ assets):

| Ch | Turns 5★/4★ | EXP 5★ | Assets 5★ |
|---|---|---|---|
| 11 | 8/10 | 450 | 20,800 |
| 12 | 8/10 | 550 | 12,000 |
| 13 | 12/14 | 750 | 3,600 |
| 13x | 7/7 | 700 | 4,800 |
| 14 | 10/12 | 850 | 10,000 |
| 15 | 7/9 | 1,100 | 24,800 |
| 16 | 18/20 | 1,100 | 25,200 |
| 16x | 10/12 | 700 | 12,800 |
| 17 | 11/11 | 1,450 | 11,200 |
| 18 | 10/12 | 1,100 | 12,800 |
| 18x | 10/12 | 1,000 | 19,600 |
| 19 | 16/18 | 2,100 | 41,200 |
| 20 | 9/11 | 1,200 | 23,200 |
| 21 | 11/11 | 1,700 | 36,000 |
| 22 | 9/11 | 1,200 | 88,800 |
| 22x | 25/27 | 650 | 15,200 |
| 23 (Lloyd) | 11/13 | 1,650 | 29,200 |
| 24 | 11/11 | 1,500 | 49,600 |
| 25 (Jerme) | 25/27 | 2,250 | 35,600 |
| 26 | 15/17 | 1,800 | 57,200 |
| 26x | 28/30 | 2,250 | 75,200 |
| 27 | 20/22 | 3,650 | 28,800 |
| 28 | 10/12 | 850 | 13,200 |
| 29 | 11/11 | 2,050 | 36,000 |
| 29x | 5/5 | 0 | 24,800 |
| 30 | 15/20 | 6,150 | 40,400 |
| Final 1 | 8/10 | 2,800 | 120,000 |
| Final 2 | 2/3 | 200 | 0 |

- **Totals (script):** turns 5★ ≤ **342**; EXP 5★ ≥ **41,750**; assets 5★ ≥ **872,000**.
- **Running 5★ turn totals** at chapter ends: 11:8, 12:16, 13:28, 13x:35, 14:45, 15:52, 16:70, 16x:80, 17:91, 18:101, 18x:111, 19:127, 20:136, 21:147, 22:156, 22x:181, 23:192, 24:203, 25:228, 26:243, 26x:271, 27:291, 28:301, 29:312, 29x:317, 30:332, F1:340, F2:342.
- Traps: fixed-length maps where the 4★ column equals 5★ (17, 21, 24, 29, 29x) are survive/defend or fixed maps. Defend maps count +1 (SYS-09): **24E (11) always counts 12**, one over; 29x likewise may count 6. 17E and 21E end early on the boss kill (Zoldam / Eubans by turn 10), which banks turns. Spare turns bank, so 22x (25), 25 Jerme (25) and 26x (28) are where the slack comes from.
- Funds: never sell; take every village and chest; keep gems, seals, the Final's S-rank weapons unused; the promotion items used for the achievements cost value (accepted: they're required). Arena turns count against tactics except in 29x.
- EXP: kill most enemies; Hard's EXP formula has no Normal-mode softening for over-levelled units (DF-09), so spread kills to lower-level units.
- Without FE7 Plus there's no turn pressure: the S-rank lines live in `:::variant{when="mod:fe7-plus"}` blocks.

## Branches (same plan in both setups)

- **Chapter 23 → Lloyd:** Lyn + Eliwood + Hector total **level 49 or less** after 22x ends (e1-09 notes; read time unconfirmed, safe rule). Start: Eliwood 1, Hector 1 (joins 12E), Lyn 4 (15E) = 6, so 43 levels of room across Ch11–22x. The lords take only kills a step names (bosses they must kill, last hits when nobody else can). Promote the lords **after** 23 starts (Heaven Seals: 24E start and 26E end, e1-run-wide).
- **Chapter 25 → Jerme:** EXP earned **in this tale** by **Guy, Dorcas, Bartre, Raven** must be **greater** than by **Erk, Serra, Priscilla, Lucius** (tie → Kenneth). Staff EXP counts for the magic side (h1-01 plan step, h1-11 notes). Plan: the physical four take every kill they safely can from the moment each joins (Dorcas/Bartre 11E, Guy 13E, Raven 16E); Erk and Lucius are benched or used only for chip-free kills that nobody else can take; Serra/Priscilla heal only when needed, use Vulneraries/Elixirs on the front line where possible. Canas (Shaman), Pent, Nino, Ninian don't count: use them freely.
- **Harken (Jerme map):** Harken arrives on **turn 10** from the east if **fewer than four doors** have been opened by the end of turn 9; four or more brings Karel instead (h1-11 notes; S001 Jerme). Talk to him with Eliwood (Eliwood's-tale talker list: recheck in S001 Jerme NPC data).
- **Vaida:**
  - With FE7 Plus: **kill** her in 24E and clear: `drop-from-the-sky` (step `eh-09-ch23-ch24-kill-vaida-and-clear`, `when="mod:fe7-plus"`). A Vaida killed in 24E never appears in 27E (skeleton-coverage).
  - Without: don't kill her in 24E; recruit her in 27E with Eliwood (`eh-12-ch27-ch28-recruit-vaida`, `when="!mod:fe7-plus"`). Under FE7 Plus hh-25 recruits her, so nothing is lost.

## Supports

- **Eliwood–Ninian A** before the end of 27E (Ninian's last map): 0 + 5 per adjacent turn → C 16, B 32, A 48 adjacent turns; one level per map, so three maps (20E–27E). Gives `fight-together-die-alone` (any A support, then view the unit) and Ninian's ending. Eliwood spends 3 of his 5 support levels; he takes no other A. Eliwood–Hector: C and B are fine, never A.
- **Five C supports on one unit (`make-friends-and-war`): Kent** — Sain 30+3 (17 adjacent turns), Lyn 20+3 (20), Fiora 0+3 (27, from 18E), Wallace 15+2 (33, Lloyd branch, from 23E), Heath 0+2 (40, from 21E). View on Kent's status page in 29E (eh-13). Lyn's budget: Kent C (1) — free otherwise. Fallback: Florina (Lyn, Fiora, Ninian, Hector, Nino), e1-run-wide.
- **Lyn–Hector A is not needed in this run**: the achievement is the Eliwood–Ninian A, and track 81 is either earned in Run 1 or unlocked with FE7 Plus. The stub step `eh-13-ch29-ch29x-lyn-and-hector-talk-a-support` is dropped.

## Promotions (achievements, both setups; skip notes without FE7 Plus)

- Groups and items: e1-run-wide.md "Promotion items in Eliwood's tale". All need Lv 10+, the unit **deployed** (promote on the preparations screen or mid-map with the item). Chivalry: Cavalier/Knight after Chapter 10 (any Eliwood-tale promotion qualifies).
- Suggested owners (outside the Jerme four unless noted):
  - Cavalier/Knight → **Lowen** or **Kent** (Knight Crest, 16E chest)
  - Archer/Nomad → **Rebecca** or **Wil** (Orion's Bolt, 18E Uhai drop)
  - Pegasus Knight → **Florina** or **Fiora** (Elysian Whip, 20E north-east village)
  - Mage/Cleric/Monk/Shaman/Troubadour → **Canas** (Guiding Ring, 19E chest; Canas doesn't count for the branch)
  - Mercenary/Myrmidon/Fighter → **Guy**, **Dorcas**, **Bartre** or **Raven** (Hero Crest, 16E chest; promotion doesn't stop their EXP counting)
  - Pirate → **Dart** (Ocean Seal, 22E desert)
  - Level 20 → whoever reaches Lv 20 first with a crest available (not Merlinus)
  - Thief → **Matthew** or **Legault** (Fell Contract, 26x Sonia drop) in 27E preparations: `what-a-cad` on the eh-12 Cog of Destiny step (as e1-12)
  - Three lords → eh-12 (as e1-12), after Chapter 23 has started
- Hard can change drops (DF-06): each phase writer checks the item sources for its chapters in the Eliwood Hard tab and the decomp before relying on them.

## Other run-wide points

- **Afa's Drops** at the end of 22x with the tactician present (SYS-04).
- **Merlinus** joins after 13x. `moving-convoy` belongs to hh; here deploy him only where the convoy helps, and treat his defeat as a reset (handbook 03).
- **Secret shops:** 19E (two, Member Card stolen there), 21E, 23E Lloyd map (`what-do-you-need`), 29E (needs Warp, from the 27E south-west village), 30E (SYS-19, SYS-29).
- **Arena:** 16x, 20E, 23E, 29x (e1-run-wide). Only 29x is free of turn cost.

## Open questions

- When the lord-level total is read for Chapter 23 (carried from e1-09).
- Whether 29x counts 6 turns.
- Whether the funds category compares end-of-tale assets or a sum per chapter (carried from e1-run-wide).
