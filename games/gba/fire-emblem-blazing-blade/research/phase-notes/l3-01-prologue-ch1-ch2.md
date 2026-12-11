# Phase notes: l3-01-prologue-ch1-ch2

Research pass 2026-12-11 for Run 3's opening (Lyn's tale, Hard, set up to feed Hector Hard Mode). Local sources plus the decompilation event scripts. **Reuses** `l1-01-prologue-ch1-ch2.md` (maps, units, enemy and boss stats, items) and `l2-01-prologue-ch1-ch2.md` (Hard differences, power-on sequence, normal Prologue plan, Ch1/Ch2 Hard plans, funds rules); this file adds only what Run 3 changes. Sources: S001 A Girl from the Plains, Footsteps of Fate, Sword of Spirits, A Glimpse in Time, The Distant Plains, Siblings Abroad, Rankings; S003 The Tactician, inventory pages, Calculations; S005 Update-01, -07, -08, -11; decomp ch00.c, ch01.c, ch02.c (Units group table); handbook 02, 03, 06, 08, 11, 12, 16; research/missables.md MS-01, MS-02; systems.md SYS-04.

## Run 3 file and setup

- Run 3 = **file 3** on the unpatched game (Lyn Hard l3, then Hector Hard hh on the same file); with FE7 Plus it's **Run B on file 2** (handbook 02 "The runs"). File number goes in variants.
- Hector's tale and Hector Hard Mode: unlocked by Run 2's Hector Normal clear (handbook 11 Unlocks; unlocks belong to the cartridge). Under Plus every tale and difficulty is open from the start (mods.md MOD-01; handbook 11 variant).
- Tactician: compulsory when the file starts with Lyn's tale (SYS-01). Birth month **April → Thunder** (S003 The Tactician month chart), matching **Hector** and **Serra** (l1-01 notes, FEW affinities). +1 hit and +1 avoid per tactician star for matching units (S003). The tactician must be present for Afa's Drops at the end of 23H (SYS-04; S003).
- Fresh start (Close Content → Load Content) before New Game, as in l2-01, so the optional Prologue power-on sequence is available (owner ruling 2026-12-10; state.md).

## What Run 3 is for (brief; handbook 02; missables.md)

- **Nils level 7 by the end of Lyn's tale** (MS-02): opens 19xxH A Glimpse in Time together with Kishuna defeated in 19xH (S001 A Glimpse in Time: "Nils must have reached level 7 in Lyn's tale"; S001 The Distant Plains: "level 7 or greater by the end of the chapter"). Nils joins in Ch7, so nothing for him in this phase.
- **Lyn's-tale assets ≥ 33,000 G** at the end → White Gem when Lyn rejoins in 16H (MS-01; S001 Noble Lady of Caelin; S003 Starting Items).
- **No rank target.** No turn pressure (S005 Update-08: a max-ranked Lyn's tale and Nils Lv7 don't fit together; that's why l2 and l3 are separate runs).
- Levels and classes carry into Hector's tale; items and gold don't (handbook 02; h1-01 notes).
- Who joins Hector's tale and when (stages.md; skeleton-coverage recruit lines): Matthew 11H, Serra/Dorcas 12H, Erk 14H, Lyn/Sain/Kent/Florina/Wil 16H, Lucius 17H, Rath 22H. Wallace returns only on the **Lloyd** branch (S001 A Grim Reunion; l2-04 notes); Run 3 takes **Linus** (brief; `hh-19-ch24-defeat-linus`), so Wallace never returns in this run. Feeding him EXP is wasted.
- Linus branch: Lyn + Eliwood + Hector combined level ≥ 50 at 24H (handbook 02 Branches; h1-01). So Lyn's Lyn's-tale level directly helps the hh branch: give her kills.
- Supports don't build in Lyn's tale (handbook 08 "Points don't build in Lyn's tale").
- S005 (an HHM player's Lyn Hard, same goals as Run 3) fed one cavalier (Sain, Lv19 before promotion), Florina and Lyn (+6 levels each), used the Knight Crest on Sain and the Angelic Robe on Florina, and still ended at 33,497 with extreme thrift (S005 Update-11). Its reasons: a promoted cavalier and a strong Florina make HHM's early maps far easier (S005 Update-11 point 4).

## Funds plan (reused from l2-01 funds budget and l1-02/l1-03/l1-04 income tables)

Full-value income, Hard (no Normal Ch1 sword), before any wear, with running total (S001 chapter pages; S003 inventory prices; decomp item lists):

- Prologue 1,060 (Lyn: Iron Sword 460, 2 Vulneraries 600) → 1,060
- Ch1 1,480 (Sain Iron Lance 360; Kent Iron Sword 460, Iron Lance 360, Vulnerary 300) → 2,540
- Ch2 300 (Glass's Vulnerary) → 2,840
- Ch3 3,290 (2,000 G village; Florina Slim Lance 450 + Vulnerary 300; Wil Iron Bow 540) → 6,130
- Ch4 870 (Iron Axe drop 270; Dorcas Hand Axe 300 + Vulnerary 300) → 7,000
- Ch5 1,920 (Iron Sword drop 460; Serra Heal 600 + Vulnerary 300; Erk Fire 560) → 8,460
- Ch6 18,130 (5,000 G from Rath; Angelic Robe 8,000; Armorslayer 1,260; 3 Door Keys 150 on Hard; Rath Short Bow 1,760 + Vulnerary 300; Matthew Iron Sword 460 + Lockpick 1,200) → 26,590
- Ch7 2,190 (Pure Water 900; Iron Lance drop 360; Nils Vulnerary 300; Lucius Lightning 630) → 28,780
- 7x 3,250 (Hammer 800; thief's Lockpick ≤1,200; 4 Vulneraries 1,200; Door Key 50) → 32,030
- Ch8 1,800 (Lancereaver) → 33,830
- Ch9 11,430 (Torch 500; Wallace Iron Lance 360, Iron Axe 270, Vulnerary 300, Knight Crest 10,000) → 45,260
- Ch10 8,000 (Energy Ring) → 53,260
- Plus Lyn's-tale starting gold (unknown in every local source; l1-01 open question). Treated as margin.

Decision for Run 3 (derived): use the **Knight Crest** (−10,000) on **Sain** in Ch10 before Lundgren (S001 Hard recommends a cavalier with the Lancereaver; a promoted cavalier carries into Hector's tale; S005 did the same). That leaves 43,260 at full value, so **about 10,000 G of wear** is affordable across the tale. Keep the Angelic Robe and the Energy Ring unused by default; Ch10's count step allows one of them (8,000 each) only if the counted assets are at least 41,000 before it's used. Never sell (selling halves worth; S005 Update-06). Buying is neutral (gold becomes item worth).

Per-use costs (price / uses, S003): Mani Katti 0; Iron Axe 6; Iron Lance 8; Iron Sword 10; Iron Bow 12; Fire 14; Slim Lance 15; Hand Axe 15; Lightning 18; Heal 20; Javelin 20; Armorslayer 70; Short Bow 80; Lockpick 80; Door Key 50; Vulnerary 100; Lancereaver 120.

Wear allowance per stretch (derived, to keep ≥ 33,000 with margin): Prologue–Ch5 ≤ 2,000; Ch6–7x ≤ 3,000 more; Ch8–9 ≤ 2,500 more; Ch10 ≤ 1,500 more. Total ≤ 9,000, leaving ≈1,260 + starting gold spare.

## Prologue (Hard)

- Same as l2-01: Lyn alone vs one Brigand and Batta on the gate; Batta never moves; two hits kill Lyn. Normal plan and power-on sequence as l2-01 (S001 Strategy). Under Plus the gate is stronger; use the normal plan (l2-01 notes; versions.md S1).
- No turn target in Run 3: the normal plan (7–9 turns) is fine. Lyn's 2 Vulneraries are 100 G of funds per use; Prologue is one of the few places a Vulnerary is clearly worth it.
- decomp ch00.c: Hard loads the same unit group as Normal (Units_Ch00_Initial for all four slots). Settles that Hard Prologue enemies equal the l1 data.

## Chapter 1 (Hard)

- As l2-01: Sain and Kent join; no free sword for Sain; Kent trades his Iron Sword. Four Brigands + Zugu (never moves). decomp ch01.c: same unit group on Hard.
- Run 3 kills: Lyn takes as many as is safe (Lv1, forest tiles), then Sain. Iron weapon wear is cheap (8–10 a swing).

## Chapter 2 (Hard)

- As l2-01: break the cracked west wall; Glass (Mercenary, throne) never moves; Sain's Iron Lance kills him in two rounds at base (S001). decomp ch02.c: same unit group on Hard.
- No turn target, so kill all five Brigands before seizing (EXP).
- Mani Katti given at the end; equip on Lyn from Ch3 (free to use). `chosen-one` is mapped only to l1/l2 steps (skeleton-coverage line 17): not repeated here.

## Open questions

- Starting gold: unknown (carried from l1-01). Margin only.
- Whether Reset Content reproduces the power-on state: as l2-01 (route uses Close/Load Content).
