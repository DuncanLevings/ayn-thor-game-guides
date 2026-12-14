# Contest digest: Poffins, berries, Super Contest ribbons (Pokémon Platinum USA)

Scope: one Pokémon earning all 20 Super Contest ribbons (SY-27, AC-085) in post-game, plus scarves, the Feebas to Milotic step and the first-win accessories (AC-092). Local files only; nothing browsed. Original wording; arithmetic is mine.

Path shorthand: `D/` = `research/source-notes/cap/pokeplatinum/` (decompilation clone). `ROM` = `research/source-notes/rom/Pokemon - Platinum Version (USA) (Rev 1).nds` (a local ROM, read with `research/source-notes/tools/moves.js`; its output is saved as `research/source-notes/decomp-digest/rom-move-contest.json`, created for this digest). Settled earlier and reused: SY-18, SY-27 (`research/systems.md` lines 195-203 and 301-309), AC-085, AC-092, RT-27.

## Recommended plan (read this first)

- **Cook solo only, and only one berry per Poffin.** The Poffin House has no computer cooks; multi-berry pots exist only for a wireless group (Q1). Solo Poffins are weak and expensive in sheen, so do not build the main Pokémon from cooked Poffins.
- **Main Pokémon (neutral nature: Hardy, Docile, Serious, Bashful, Quirky): feed 12 vendor Poffins, then the free Mild Poffin LAST.** The sheen limit only refuses a Poffin when sheen is already 255, so the last Poffin can be any size. Mix of the 12 (Veilstone B1F, ₽6,400 each, ₽76,800): 4 Spicy-Sour, 3 Sweet-Bitter, 2 Dry-Sweet, 2 Dry-Bitter, 1 Dry-Sour, then the Mild (60/30/30/30/30). Result: Cool 188, Beauty 190, Cute 190, Smart 190, Tough 190, sheen 255 (Q3).
- **Hearts at Master with the matching scarf:** 555 to 557 points in every category = **6 hearts in all five** (7 needs 560). The best Master opponent is 6 hearts (5 in Smart), so the visual round is level with the best opponent; dress-up, dance and acting decide the win. Without the 13th-slot trick (13 plain vendor Poffins) the best is 491 to 509 = 5 hearts, so the Mild trick is worth a full heart.
- **Scarves: use throw-away helper Pokémon.** The Pastoria City north-east house gives each scarf once to the lead Pokémon when that stat is at least 200 (Q6). The main Pokémon cannot reach 200, so a helper needs 7 vendor Poffins per pair of adjacent colours (about ₽128,000 for all five: Q3.4). Put the helper in slot 1, talk once per scarf.
- **Normal, Great and Ultra are trivial** with these stats (Ultra tops out at 380 points). Feed everything first, then win the 20 contests in any order, but each category must go Normal, Great, Ultra, Master.
- **Acting round:** a move whose contest type equals the contest type adds one star of judge voltage; the two types opposite on the wheel remove one star; the two neighbours do nothing (Q4). Carry four moves of the contest's own type for that category. Per-move categories come from the ROM move table, not the decompilation text files.
- **Feebas:** about 5 to 6 vendor Dry Poffins reach Beauty 170 (Q7). Cheapest in money is berry cooking, but it depends on how fast the player stirs, which cannot be measured from files.
- **Open:** exact dress-up theme scoring (code not located), real stirring speed multiplier, wild berry drops. See the Open section.

## Q1. Cooking at the Hearthome Poffin House

- **Where it starts:** the Pokéfan woman at the counter, `D/res/field/maps/poffin_house/events.json` (object `PoffinCommon_PokefanF`) running `D/res/field/scripts/poffin_common.s:10-31`. Her menu offers Alone, In a group, Info, Exit. Alone runs `OpenPoffinCooking FALSE` (line 87), group runs `OpenPoffinCooking TRUE` (line 164). The group path saves the game and opens "become leader or join group" over DS wireless (lines 92-155; text `D/res/text/poffin_common.json:13-23`).
- **Solo means exactly one cook and one berry.** `D/src/overlay083/ov83_0223D150.c:25-31`: when not in a group the cook count is set to 1; in a group it is the number of connected players (up to 4, `CommSys_ConnectedCount`). The number of berries in the pot equals the cook count (each cook picks one: `ov83_0223FFD4` loops over `param3` = cook count, `D/src/overlay083/ov83_0223F7F4.c:659-697`).
- **No computer-controlled cooks.** The four room NPCs only talk (`D/res/field/maps/poffin_house/scripts.s:42-53`); the old man says more cooks make better Poffins and the school kid says she cooks with friends at the Wi-Fi Club (`D/res/text/poffin_house.json:20-42`). Nothing in the cooking overlay creates a simulated cook. So a one-player game cooks single-berry Poffins only.
- **What that does to the formula** (`ov83_0223FFD4`, lines 659-777 and `ov83_0223FFA8`, lines 644-657):
  1. Flavours = the berry's five numbers; subtract the next flavour in the ring (Spicy-Dry, Dry-Sweet, Sweet-Bitter, Bitter-Sour, Sour-Spicy); subtract the number of negative results from all five (lines 700-722).
  2. Scale = 1800 / T, where T is elapsed cooking time in 1/30 s ticks (line 734, `(20*30*3*1000)/T`). T is 1800 only if all three stirring phases time out (60 s), so that is the slowest case and gives x1; stirring faster raises it. Each phase ends at 16 spoon laps or 600 ticks (`ov83_0223FC58`, lines 392-425).
  3. Spills and burns subtract from every flavour (line 750); negatives become 0.
  4. Foul only if two identical berries were in a multi-berry pot or four or more flavours were negative (lines 703-728); a single berry can never be Foul that way. A pot that ends with nothing is Foul too (`D/src/poffin.c:127-132`).
  5. Smoothness = berry smoothness minus 1 (cook count 1; the "average minus cook count" rule), no stirring reduction because the reduction table entry for one cook is 0 (`Unk_ov83_02240598 = {0,1,5,10}`, lines 641-646), floor 15 (lines 756-763). Every obtainable berry has smoothness 20 or more, so the floor never matters solo.
  6. Level shown and Mild tag: type from the number of flavours, Mild if any flavour is 50 or more (`D/src/poffin.c:104-162`). The 99 cap is only on the displayed level (`poffin.c:175-225`); stored flavours can be higher.
- **Speed ceiling (derived, unmeasured):** maximum spoon speed 3640 gives about 19 ticks per lap (`ov83_0223F900`, lines 100-190 plus `D/src/math_util.c:201-205`), so 3 x 16 laps is about 930 ticks and the multiplier cannot exceed about x1.9. Real runs will be lower. This is why every cooked number below is quoted at x1 and, where it matters, at x1.5 as an assumption.
- **Poffin Case:** holds 100 (`MAX_POFFINS`; full case refuses cooking, `D/src/scrcmd.c:3252-3262`).

## Q2. Berry flavour and smoothness table

Data: each berry's JSON, `D/res/items/data/<name>_berry.json`, block `berryData` (about lines 32-44; fields spiciness, dryness, sweetness, bitterness, sourness, smoothness, `stageDuration` in hours per growth stage, `baseYield`). Format below: Spicy/Dry/Sweet/Bitter/Sour, smoothness. Cool=Spicy, Beauty=Dry, Cute=Sweet, Smart=Bitter, Tough=Sour.

| | | | |
|---|---|---|---|
| Aguav 0/0/0/15/0 s25 | Aspear 0/0/0/0/10 s25 | Babiri 25/10/0/0/0 s35 | Belue 10/0/0/0/30 s35 |
| Bluk 0/10/10/0/0 s20 | Charti 10/20/0/0/0 s35 | Cheri 10/0/0/0/0 s25 | Chesto 0/10/0/0/0 s25 |
| Chilan 0/25/10/0/0 s35 | Chople 15/0/0/10/0 s30 | Coba 0/10/0/15/0 s30 | Colbur 0/0/0/10/20 s35 |
| Cornn 0/20/10/0/0 s30 | Durin 0/0/0/30/10 s35 | Figy 15/0/0/0/0 s25 | Grepa 0/10/10/0/10 s20 |
| Haban 0/0/10/20/0 s35 | Hondew 10/10/0/10/0 s20 | Iapapa 0/0/0/0/15 s25 | Kasib 0/10/20/0/0 s35 |
| Kebia 0/15/0/0/10 s30 | Kelpsy 0/10/0/10/10 s20 | Leppa 10/0/10/10/10 s20 | Lum 10/10/10/10/0 s20 |
| Magost 0/0/20/10/0 s30 | Mago 0/0/15/0/0 s25 | Nanab 0/0/10/10/0 s20 | Nomel 10/0/0/0/20 s30 |
| Occa 15/0/10/0/0 s30 | Oran 10/10/0/10/10 s20 | Pamtre 0/30/10/0/0 s35 | Passho 0/15/0/10/0 s30 |
| Payapa 0/0/10/0/15 s30 | Pecha 0/0/10/0/0 s25 | Persim 10/10/10/0/10 s20 | Pinap 10/0/0/0/10 s20 |
| Pomeg 10/0/10/10/0 s20 | Qualot 10/0/10/0/10 s20 | Rabuta 0/0/0/20/10 s30 | Rawst 0/0/0/10/0 s25 |
| Razz 10/10/0/0/0 s20 | Rindo 10/0/0/15/0 s30 | Shuca 10/0/15/0/0 s30 | Sitrus 0/10/10/10/10 s20 |
| Spelon 30/10/0/0/0 s35 | Tamato 20/10/0/0/0 s30 | Tanga 20/0/0/0/10 s35 | Wacan 0/0/15/0/10 s30 |
| Watmel 0/0/30/10/0 s35 | Wepear 0/0/0/10/10 s20 | Wiki 0/15/0/0/0 s25 | Yache 0/10/0/0/15 s30 |

That is the 52 berries the game can give the player. **No source exists in the clone** for the other 12 (they appear only as held items of Frontier and Arcade opponents: `D/src/overlay104/battle_arcade.c:978-984`, `D/res/trainers/frontier/`): Liechi 30/10/30/0/0 s40, Ganlon 0/30/10/30/0 s40, Salac 0/0/30/10/30 s40, Petaya 30/0/0/30/10 s40, Apicot 10/30/0/0/30 s40, Lansat and Starf 30/10/30/10/30 s50, Enigma 40/10/0/0/0 s60, Micle 0/40/10/0/0 s60, Custap 0/0/40/10/0 s60, Jaboca 0/0/0/40/10 s60, Rowap 10/0/0/0/40 s60. Do not plan with them.

**Where the 52 come from (all from scripts or map events):**

- **Soil patches:** 118 patches on 30 maps, 4 per map (2 in Floaroma Town). Each patch starts with a fixed berry at game start (`D/include/data/berry_init.h:8-`, patch ids in `D/res/field/maps/<map>/events.json` key `berry_tree`). Maps: Eterna Forest outside, Fight Area (Hondew x2, Pomeg x2), Floaroma, Fuego Ironworks outside, Pastoria City, Resort Area, Solaceon, Routes 205 north and south, 206 to 215, 218, 221, 222, 224 to 226, 228 to 230. After the first harvest any berry can be replanted. Examples of what first grows: Figy on Route 218 and Solaceon; Wiki on Routes 210 north, 215, 222; Mago on Routes 215, 221, 222; Aguav on Routes 210 north, 213, 222; Iapapa on Routes 211 east and 213; Grepa on Routes 211 east, 229, 230 and the Resort Area; Hondew on Fight Area, Routes 221, 228; Pomeg on Fight Area, Routes 214, 226; Qualot on Resort Area, Routes 222, 226, 229; Kelpsy on Fuego Ironworks, Routes 225, 230. (Computed from `berry_init.h` and the events files, which list each patch's starting berry.)
- **Berry Master's house, Route 208:** one random berry a day from the 26 Cheri to Tamato (everything from Cheri through Tamato in item order; `D/res/field/maps/route_208_house/scripts.s:18-30`). Also mulch (SY-18).
- **Floaroma Town flower shop:** one a day from Cheri, Chesto, Pecha, Rawst, Aspear (`D/res/field/maps/flower_shop/scripts.s:14-24`).
- **Pastoria City south-west house:** one a day from the 17 resist-berry types Occa through Chilan, which includes Charti, Kasib, Haban, Colbur (`D/res/field/maps/pastoria_city_southwest_house/scripts.s:13-22`).
- **Amity Square follower pickup (about 1 in 5 pickups is an item, not an accessory; `amity_square/scripts.s:272-285`):** Magost 20 percent, Cornn, Rabuta, Nomel 15 percent each, Spelon, Pamtre, Watmel, Durin, Belue 7 percent each (lines 298-346). This is the only source of Spelon, Pamtre, Watmel, Durin, Belue, Cornn, Magost, Rabuta, Nomel.
- **Veilstone Department Store B1F berry counter:** sells Figy, Wiki, Mago, Aguav, Iapapa (`D/include/data/mart_items.h:211-217`; item price field 20 each, shop markup not read). Pal Park lobby also hands out berries from the Cheri to Tamato range (`pal_park_lobby/scripts.s:630-730`; the condition was not read).
- Growth: a berry takes `stageDuration` hours per stage and yields `baseYield` x watering rating (1 to 5) (`D/src/berry_patches.c:34-100`).

## Q3. Recipes

### 3.1 What a solo cooked Poffin is worth (Poffin from one berry, x1 speed, no spills; sheen cost = smoothness)

| Condition (flavour) | Berry | Poffin flavours | Sheen cost | Note |
|---|---|---|---|---|
| Cool (Spicy) | Spelon (Amity) | Spicy 19, Dry 9 | 34 | strongest Spicy |
| Cool | Figy (shop, Route 218) | Spicy 14 | 24 | easiest to farm |
| Beauty (Dry) | Pamtre (Amity) | Dry 19, Sweet 9 | 34 | |
| Beauty | Wiki (shop) | Dry 14 | 24 | |
| Cute (Sweet) | Watmel (Amity) | Sweet 19, Bitter 9 | 34 | |
| Cute | Mago (shop) | Sweet 14 | 24 | |
| Smart (Bitter) | Durin (Amity) | Bitter 19, Sour 9 | 34 | |
| Smart | Aguav (shop) | Bitter 14 | 24 | |
| Tough (Sour) | Belue (Amity) | Sour 19, Spicy 9 | 34 | |
| Tough | Iapapa (shop) | Sour 14 | 24 | |
| Pair, cheap sheen | Pomeg / Qualot / Hondew / Grepa / Kelpsy | 8 + 8 (Spicy-Bitter, Spicy-Sweet, Dry-Bitter, Sweet-Sour, Dry-Sour) | 19 | best flavour per sheen, still low |

Derivation (Spelon): flavours 30/10/0/0/0, ring differences 20/10/0/0/-30, one negative so subtract 1 from each: 19/9/-1/-1/-31, negatives to 0 = 19 Spicy, 9 Dry; smoothness 35 - 1 = 34. Multiply the flavours by the speed factor (up to about x1.9, assume x1.3 to x1.5 for a good stir). Nature changes each flavour by x1.1 (liked) or x0.9 (disliked), rounded down per Poffin (`D/src/applications/poffin_case/main.c:29-55` table, `465-510` use).

### 3.2 Why cooking cannot make the Master Pokémon

Vendor Poffin: 64 flavour for 20 sheen = 3.2 per sheen. Best cooked solo: 16 for 19 (0.84; about 1.3 at x1.5), or 28 for 34 (0.82). Only about 14 Poffins fit before sheen refuses (255 / 19 = 13.4). Fourteen cooked Poffins at x1.5 give about 14 x 24 = 336 flavour in total, roughly 67 per stat: score 67 + (67 + 67 + 255) / 2 = 261, under the first Master heart (320). Cooked Poffins are useful only for helpers (3.4) and Feebas (Q7).

### 3.3 Best possible single Pokémon (brute force over every mix of the ten vendor pairs, all 25 natures)

Facts used: stats and sheen stop at 255 (`poffin_case/main.c`, `pokemon_summary_screen/main.c:2163-2176` refuses at sheen 255), score = primary + (neighbour 1 + neighbour 2 + sheen) / 2 in integer arithmetic, then x110 / 100 with the colour's own scarf (`D/src/overlay017/ov17_0223F118.c:285-300`), hearts = thresholds met (`D/src/unk_02094EDC.c:931-960`; Master 320, 360, 400, 440, 480, 520, 560, 600).

| Plan | Poffins | Stats Cool/Beauty/Cute/Smart/Tough, sheen | Score with scarf | Hearts |
|---|---|---|---|---|
| **A. 12 vendor then Mild, neutral nature** | 4 Spicy-Sour, 2 Dry-Sweet, 2 Dry-Bitter, 1 Dry-Sour, 3 Sweet-Bitter, then Mild | 188/190/190/190/190, 255 | 555, 556, 557, 557, 556 | 6/6/6/6/6 |
| B. same with a Quiet nature (likes Dry, dislikes Sweet): 3 Spicy-Sour, 1 Dry-Sweet, 3 Dry-Bitter, 2 Dry-Sour, 3 Sweet-Bitter, then Mild | 13 | 156/243/139/222/190, 255 | 550, 569, 548, 565, 556 | 6/7/6/7/6 |
| C. 13 vendor, neutral | 4 Spicy-Sour, 2 Dry-Sweet, 2 Dry-Bitter, 2 Dry-Sour, 3 Sweet-Bitter | 128/192/160/160/192, 255 | 491, 509, 509, 509, 509 | 5 each |

Arithmetic for plan A, Cool: 188 + (190 + 190 + 255) / 2 = 188 + 317 = 505; x1.10 = 555 (6 hearts, 7 needs 560). Sheen: 12 x 20 = 240, still under 255 so the Mild (smoothness 40) is accepted and sheen caps at 255. The Mild must go last. Without scarves plan A is 505 to 507 = 5 hearts; with the matching scarf 6.

Why 6 hearts in all five is the ceiling for this recipe: 7 hearts needs 560 / 1.10, so a raw score of 510, so 2 x stat + 127 >= 510, so every stat at 192 or more (960 in total). Twelve vendor Poffins plus the Mild give 948 flavour, 12 short, and a nature can move flavour between stats but the brute force found no nature that lifts the lowest category above 555 (best alternative 548). So plan A is the best balanced result; plan B trades the lowest categories for two sevens (Beauty, Smart).

Wheel reminder: Cool next to Beauty and Tough; Beauty next to Cool and Cute; Cute next to Beauty and Smart; Smart next to Cute and Tough; Tough next to Smart and Cool.

Free Mild Poffin: the Rich Boy in the Contest Hall lobby, once, needs the Poffin Case (`D/res/field/maps/contest_hall_lobby/scripts.s:271-336`, flag `RECEIVED_CONTEST_HALL_LOBBY_MILD_POFFIN`; contents 60/30/30/30/30, smoothness 40, line ~330). Vendor Poffins: `veilstone_store_b1f/scripts.s:193-274` (₽6,400 each, no purchase limit seen).

### 3.4 Helper Pokémon for scarves (they only need 200 in a stat)

Helpers never enter a contest, so their sheen does not matter except that it stops feeding at 255. Vendor pair Poffin gives 32 per flavour (35 if the nature likes it, rounded down).

- Helper 1: 7 Spicy-Dry = Cool 224, Beauty 224 (Red and Blue scarves). ₽44,800.
- Helper 2: 7 Sweet-Bitter = Cute 224, Smart 224 (Pink and Green). ₽44,800.
- Helper 3: Tough needs 7 Sour pair Poffins (224) or 6 with a Sour-liking nature (6 x 35 = 210). ₽38,400 to ₽44,800. Cheaper: add 6 Bitter-Sour to helper 1 if it has a Relaxed or Lax nature (12 + the 7: 13 Poffins, sheen 260 so the 13th is still accepted): Sour 6 x 35 = 210. Total for all five scarves about ₽128,000 to ₽134,400.
- Cooked alternative for helpers: Spelon x8 gives only 152 Spicy at x1 (stops after 8 because sheen passes 255), so it needs a speed factor of about x1.3 or more to hit 200 (per Poffin rounded down: 19 x 1.3 = 24, 8 x 24 = 192, still short; x1.4 gives 26 and 208). Figy x11 at x1 = 154, needs about x1.3 too. Not guaranteed, so use vendor Poffins unless the owner measures their stir speed.

## Q4. Acting round: which move attributes matter

- **How the game scores a move's type** (`D/src/overlay017/ov17_02243AC4.c:12-18, 46-55`; applied at `D/src/overlay017/ov17_02245F14.c:314-345`): a 5x5 matrix of the contest type against the move's contest type: same type +10, wheel neighbours 0, the two types opposite -10. Each judge has a voltage meter (units of 10, max 50 = five stars). A move of the right type adds one star to the judge it was aimed at; a wrong-type move removes one star only if the meter is above 0; a neighbour type changes nothing. At five stars the move scores 5 hearts, or 8 if that judge is the head judge (lines 336-345; matches SY-27). A "move effect" label (`D/generated/move_contest_effects.txt`: 24 effects such as Double next turn, Steal voltage, First performance advantage, No voltage down) adds extra rules; the labels are names only, their exact behaviour was not read from code.
- **Where each move's category is:** decomp code reads it from the ROM move table (`D/src/move_table.c:75-77`, `MOVEATTRIBUTE_CONTEST_TYPE`; entry layout `D/include/move_table.h:5-24`, contest type is byte 13, contest effect byte 12 of the 16-byte entry). The decomp does **not** ship that table as text (the file `pl_waza_tbl.narc` is in the ROM), so I read the ROM directly: `research/source-notes/decomp-digest/rom-move-contest.json` (move to [category, effect]), made by `research/source-notes/tools/moves.js`. Counts: Cool 110, Beauty 91, Cute 68, Smart 114, Tough 86 (469 moves). Sanity check against well-known values: Thunderbolt Cool, Flamethrower Beauty, Psychic Smart, Tackle Tough, Protect Cute all match.
- **Good easy examples (TM or HM, every one is a normal TM in `D/res/items/data/tmNN.json`):**

| Category | Moves (source) |
|---|---|
| Cool | Thunderbolt (TM24), Dragon Claw (TM02), Aerial Ace (TM40), Shock Wave (TM34), Focus Blast (TM52), Dark Pulse (TM79) |
| Beauty | Ice Beam (TM13), Flamethrower (TM35), Energy Ball (TM53), Silver Wind (TM62, 2 hearts when voltage up), Surf (HM03), Swords Dance (TM75, doubles next turn) |
| Cute | Return (TM27), Shadow Claw (TM65), Attract (TM45), Protect (TM17), Swagger (TM87), Facade (TM42) |
| Smart | Psychic (TM29), Shadow Ball (TM30), Calm Mind (TM04, doubles next turn), Dragon Pulse (TM59, 2 hearts when voltage up), Grass Knot (TM86, same), Flash Cannon (TM91) |
| Tough | Earthquake (TM26), Sludge Bomb (TM36), Stone Edge (TM71, 2 hearts when voltage up), Rock Slide (TM80), Waterfall (HM07), Strength (HM04) |

  A typical post-game Pokémon needs four moves in the contest's own category (no mixing helps because the neighbour types give 0 and the opposite two take a star away). The Pokémon must know at least 2 moves to enter (SY-27).

## Q5. Dress-up round and first-win accessories

- **Allowances and hearts:** 5, 10, 15, 20 accessories by rank (`D/src/overlay022/ov22_02255D44.c:1451-1475`, function `ov22_02257580`), hearts per SY-27 and S111. **The theme-matching score itself was not found** in the clone: the dress-up app is overlay 22, the scoring app is `VisualCompetitionScoring_*` in `D/src/overlay017/ov17_0223CB1C.c:118-290`, which hands numbers to opaque `unk_` fields. Treat the matching rules as coming from S111 until a deeper read is done (Open).
- **First-win accessory** (`D/src/contest.c:1321-1418`, called at `D/res/field/scripts/contests.s:808`, paid at lines 822-834, only on the official-contest return path): if the player's placement is first, the reward is one accessory chosen by category and rank, and it is paid only if the Fashion Case can hold one more (`D/src/unk_020298BC.c:338-353`: non-unique accessories stop at the per-type maximum; unique ones, such as the stages, can be held once). The code has no "have I won this before" test, so in practice every win pays until the case refuses; the unique rewards only pay once. Table:

| Category | Normal | Great | Ultra | Master |
|---|---|---|---|---|
| Cool | Red Barrette | Red Balloons | Top Hat | Gold Pedestal |
| Beauty | Blue Barrette | Blue Balloons | Silk Veil | Glass Stage |
| Cute | Pink Barrette | Pink Balloon | Lace Headdress | Flower Stage |
| Smart | Green Barrette | Green Balloons | Professor Hat | Cube Stage |
| Tough | Yellow Barrette | Yellow Balloons | Heroic Headband | Award Podium |

  These 20 count toward AC-092 (SY-27, AC-092 line 298).

## Q6. Scarves

- **Where:** the Ace Trainer in the **Pastoria City north-east house**, `D/res/field/maps/pastoria_city_northeast_house/scripts.s:9-30` (menu), `128-165` (checks). She checks the **first non-Egg Pokémon in the party**. One scarf per conversation, in the order Cool (Red), Beauty (Blue), Cute (Pink), Smart (Green), Tough (Yellow), skipping scarves already given; a category counts when that Pokémon's stat is **200 or more**. Each scarf has its own received flag, so each is given once. After all five she says she is out. Lines 32-125 show each give-script (bag-full check, flag set).
- **Effect:** holding Red/Blue/Pink/Green/Yellow = x1.10 on Cool/Beauty/Cute/Smart/Tough; the colour of an adjacent category = x1.05 (`ov17_0223F118.c:241-282`). Swap the scarf per category.
- Timing: needs only Pastoria City access, so it can be done before Hall of Fame; the helper approach in 3.4 avoids needing 200 on the main Pokémon.

## Q7. Feebas to Milotic (Beauty 170)

- Rule (SY-18): Feebas evolves on level-up with Beauty 170 or more. Poffin gain per stat is flavour x nature factor, capped at 255.
- **Fastest by Poffins:** Dry gives Beauty. A vendor Spicy-Dry, Dry-Sweet, Dry-Bitter or Dry-Sour Poffin adds 32 Beauty (35 with a Dry-liking nature: Modest, Mild, Quiet, Rash). 6 Poffins = 192 (₽38,400), or 5 with a Dry-liking nature = 175 (₽32,000). If the free Mild Poffin were spent here it adds 30 (33 liked): 4 vendor + Mild = 173, but the Mild is better kept for the main Pokémon. Sheen is irrelevant for Feebas (6 x 20 = 120).
- **Fastest by cooking:** Pamtre (Dry 19 + Sweet 9, sheen 34) and Wiki (Dry 14, sheen 24) would need 9 and 13 Poffins to reach 170 at x1, but sheen stops them at 8 and 11 Poffins (152 and 154 Beauty at x1). Cooking only works if the stir factor is about x1.12 or more. Use vendor Poffins unless money is short.
- Feebas's own level-up must happen after reaching 170.

## Open (not settled from local files)

1. **Dress-up theme scoring** (how accessories match the theme, point values): not located; the dress-up app is `D/src/overlay022/ov22_02255D44.c` (allowances found) and scoring display `ov17_0223CB1C.c`. Checked: overlay 22 and 17 grep for theme, accessory, score; text bank `D/res/text/contest_visual_competition.json` (dialogue only). Use S111 until the overlay data tables are read. Re-tried 2026-12-13: Bulbapedia Visual Competition and Accessory pages now return 403 to the agent; Serebii diamondpearl/accessories.shtml has a 12-theme table (themes Bright, Colourful, Created, Festive, Flexible, Gaudy, Intangible, Natural, Relaxed, Shapely, Sharp, Solid; each accessory rated high, good or low per theme) but only about the first 26 rows were readable and the rating icons could not be tied to theme columns reliably, so nothing from it is used in steps. Steps keep general advice (fit the theme, use the full allowance); a lost contest is simply re-entered.
2. **Real stirring speed factor:** derived ceiling about x1.9 (Q1). Not measurable from files. It affects only cooked Poffins (helpers, Feebas).
3. **Contest effect behaviour** (First performance advantage, etc.): only labels (`D/generated/move_contest_effects.txt`); their numeric effect on hearts was not read.
4. **Wild held berries and Pickup:** `res/pokemon/*` was only partly searched (no JSON per species with a berry item matched); Pickup table `D/include/data/pickup.h` not searched for berries. Treat the 52 above as the guaranteed sources.
5. **Pal Park lobby berry prize condition** (`pal_park_lobby/scripts.s:630-730`) not read; the Veilstone berry shop price not read (`item price 20` is the base price).
6. **Sheen cannot be lowered** is from SY-18 (no code path found); nothing in this digest contradicts it.
7. **Opponent strength after the Hall of Fame** (extra Fantina/Johanna/Jasmine) and dance/acting totals needed to win: SY-27 only, not decoded.
