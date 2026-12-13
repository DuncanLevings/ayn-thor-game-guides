# Systems — Pokémon Platinum (US)

Handbook outline for the Platinum group (vanilla, Renegade Platinum, Platinum Redux share this file; hacks record differences in their own `delta.md`). Written 2026-12-13 in original wording. Source IDs: S001 to S069 are in `source-manifest.md` and `coverage-research.md`; S071 to S087 and S110 to S112 are listed at the end of this file. S001 paths are inside the private decompilation capture (commit 518e406).

Reading guide: the player has never played a Pokémon game, so SY-01 to SY-08 teach the basics first. Each section gives what the system is, when it unlocks (stage names from `stages.md` / the walkthrough notes), the numbers, how to use it efficiently, and its evidence. Efficiency advice is a recommendation unless a rate is cited. Nothing here recommends emulator save states or rewind.

Version scope: vanilla Platinum (US). The cartridge's own data is the authority (S001); walkthrough notes S002/S003 supply unlock points; Serebii pages (S041 to S087) supply the dedicated per-system reads.

Clock note: every time-based system below (day/night, daily events, swarms, honey trees, Pokérus, berries, egg-cycle special dates) follows the emulated console clock, which is the Steam Deck's clock (device-compat.md PD-05).

Legend for "Dedicated source": the source read for that system beyond the walkthroughs.

---

## SY-01 Battle basics (types, categories, damage, status, abilities, items)

- **What it is.** Turn-based fights where each Pokémon has up to 4 moves, a level, six stats, one or two types, one ability and an optional held item.
- **Types.** 17 types in Gen IV (Normal, Fire, Water, Electric, Grass, Ice, Fighting, Poison, Ground, Flying, Psychic, Bug, Rock, Ghost, Dragon, Dark, Steel). Effectiveness multiplies per defending type: 2x, 0.5x, 0x, so dual types give 4x, 2x, 1x, 0.5x, 0.25x or 0x. Gen IV detail the handbook must state: **Steel resists Ghost and Dark** (S001 `src/battle/battle_lib.c` type table, ~line 2493 to 2501).
- **Physical vs special.** Each move has its own category (physical uses Attack/Defense, special uses Sp. Atk/Sp. Def), not decided by type any more. Status moves do no damage.
- **Damage.** Roughly ((2*level/5+2) * power * attack / defense / 50 + 2) * STAB * type multiplier * random 85 to 100 percent [S085]. **STAB** (same-type attack bonus) is 1.5x when the move's type matches a user type. A critical hit doubles damage; the base critical chance is 1 in 16, 1 in 8 at +1 stage, 1 in 4 at +2, 1 in 3 at +3, 1 in 2 at +4 (S001 `src/battle/battle_lib.c` `sCriticalStageRates`).
- **Stat stages.** Moves such as Swords Dance raise or lower a stat by stages, up to +6 and -6; they reset on switching out.
- **Status.** Burn (damage each turn, halves physical damage), poison and bad poison (damage each turn), paralysis (slower, can fail to move), sleep (cannot act for a few turns), freeze (cannot act until thawed), plus confusion and flinching. Several statuses also help capture (SY-08).
- **Abilities.** Passive effect, one per Pokémon, chosen by the species' ability slots and the Pokémon's personal value (not changeable in Platinum). Notable for the guide: Intimidate, Pickup (SY-19), Flame Body / Magma Armor (SY-06), Compound Eyes (SY-19), Levitate, Sturdy.
- **Held items.** One per Pokémon. Examples that matter later: Exp. Share (SY-03), Lucky Egg (SY-03), Amulet Coin (SY-19), Macho Brace and Power items (SY-04), Soothe Bell (SY-05), Everstone (SY-06, SY-07), Choice Band/Scarf, Focus Sash, Leftovers, Lum Berry. Wild Pokémon hold items: 50 percent common, 5 percent rare, 45 percent none; a Compound Eyes lead raises that to 60/20/20 (S001 `src/pokemon.c:4675`).
- **Battle styles.** Singles, doubles and tag battles. The Options menu has Battle Style: Shift/Set; the pack plays **Set** (`difficulty.md` DF-03). Frontier battles are always Set.
- **When it unlocks.** From the first battle (Lake Verity cutscene starter pick; first trainer battle on Route 201).
- **Efficient use.** Teach type matchups with the Pokétch Move Tester (SY-11), which arrives with the 7th badge, and the type list in `handbook/`. Prefer attackers whose best move is STAB and super effective; in Set mode, plan your next Pokémon before the opponent's can switch.
- **Dedicated source.** S085 (damage), S001 (type table, critical stages, status code). No dedicated Platinum "battle" source beyond that; the type chart itself is core knowledge and is verified against the code table.

## SY-02 Stats, natures and IVs

- **Stat formula (S001 `src/pokemon.c:601` to `627`).** HP = (2*base + IV + EV/4) * level / 100 + level + 10. Other stats = (2*base + IV + EV/4) * level / 100 + 5, then the nature multiplier (x1.1, x0.9 or x1). Shedinja always has 1 HP.
- **IVs (individual values).** Hidden 0 to 31 per stat, fixed when a Pokémon is created (wild encounter, egg, gift); nothing in the game changes them. They set Hidden Power's type and power (S085 mechanics list). A 31 IV is worth 31 stat points over 0 IV at level 100 and 15 points at level 50 (the Frontier level); 252 EVs are worth 63 points at level 100 and 31 at level 50.
- **Natures.** 25 natures, set at creation: 20 raise one stat (not HP) by 10 percent and lower another by 10 percent; Hardy, Docile, Serious, Bashful and Quirky are neutral. List: Lonely +Atk -Def; Adamant +Atk -SpA; Naughty +Atk -SpD; Brave +Atk -Spe; Bold +Def -Atk; Impish +Def -SpA; Lax +Def -SpD; Relaxed +Def -Spe; Modest +SpA -Atk; Mild +SpA -Def; Rash +SpA -SpD; Quiet +SpA -Spe; Calm +SpD -Atk; Gentle +SpD -Def; Careful +SpD -SpA; Sassy +SpD -Spe; Timid +Spe -Atk; Hasty +Spe -Def; Jolly +Spe -SpA; Naive +Spe -SpD. [S001 `src/pokemon.c` `sNatureStatAffinities`; S087 for the 10 percent rule]
- **Ways to influence them.** Nature: Everstone breeding (SY-06), soft-resetting one-time Pokémon (SY-28), or catching until a good one appears. IVs: soft-reset, catching many, or breeding (SY-06). Neither is required to clear the story. Both are optional skippable grinds for the Frontier (`endgame.md`).
- **Dedicated source.** S001 (formula, nature table); S087 (natures page, breeding page); IV mechanics S085/S081 list pages.

## SY-03 Experience, levelling, Exp. Share, Lucky Egg

- **What it is.** A Pokémon that takes part in a won fight gets experience (EXP); at each threshold it levels up (learns moves, may evolve). Max level 100. Level growth speed depends on the species' **growth rate**: Erratic 600,000 EXP total at L100, Fast 800,000, Medium Fast 1,000,000, Medium Slow 1,059,860, Slow 1,250,000, Fluctuating 1,640,000 [S082; per-species rate is `exp_rate` in the species data].
- **EXP per fainted opponent (S001 `src/battle/battle_script.c:2187`, `9685`).** Base amount = opponent's base EXP yield x opponent level / 7. That amount is divided by the number of your Pokémon that took part (all who entered the fight, even for one turn). **Trainer battles x1.5.** A Pokémon not originally yours (traded in) x1.5, or x1.7 from another language. **Lucky Egg x1.5** on the holder. Gen IV has no extra bonus or penalty for the level gap, so beating high-level opponents is simply worth more.
- **Exp. Share (Gen IV version).** A held item. If at least one of your Pokémon holds it, half of the EXP goes to the participants (split between them) and the other half is split between all holders, whether or not they fought. The item can be held by several Pokémon. A holder gets its share even if it never fought, and also gets the EV yield of every opponent that fainted (SY-04); a holder that did fight gets both halves. With one holder, the active Pokémon therefore get half as much as without the item. [S001 `src/battle/battle_script.c:2187` to `2245`]
- **When it unlocks.** Exp. Share: a scientist in the north gate of Route 206 gives it if you have **seen 35 species** (game data `res/field/maps/route_206_cycling_road_north_gate/scripts.s`; the notes disagree: S002 says 35, S003 says about 30; the script settles it as 35). Come back when the Pokédex "seen" count reaches 35. It is also a daily Jubilife TV lottery prize (S077). Lucky Egg: wild Chansey on Route 209 and Route 210 south hold it as a 5 percent rare item (20 percent with a Compound Eyes lead) (S001 species data `res/pokemon/chansey/data.json`, `src/pokemon.c:4675`; S077).
- **Efficient use.**
  1. Trainers beat wild encounters: x1.5 and fixed, known fights. Route levelling should come from the trainers the story already forces, plus the optional rematches in SY-23.
  2. Do not overlevel (owner rule). Aim for the lead Pokémon to be within a few levels of each gym leader's ace (decomp levels: Roark 14, Gardenia 22, Fantina 26, Maylene 32, Wake 37, Byron 41, Candice 44, Volkner 50; Elite Four 53 to 59, Cynthia 62) [`research/source-notes/decomp-digest/bosses.md`]. `rates.md` RT-01 holds the planning budget.
  3. Use Exp. Share to level a weak team member for free: give it to the Pokémon being trained, and fight with a strong lead. Remove it when everyone is close in level, because it halves what the active Pokémon gets.
  4. Rare Candy (+1 level) is a flat fix; BP shop sells it at 48 BP (SY-21). Not a primary levelling method.
  5. Frontier battles give no EXP (S054/S062). Frontier Level 50 mode scales every Pokémon down to level 50, so levelling past 50 only matters for the story, Open Level modes and the E4/Café rematch fights.
- **Dedicated source.** S082 (EXP page), S001 (code and data).

## SY-04 EVs, vitamins, Power items, Macho Brace and Pokérus

- **What EVs are.** Effort Values: hidden points a Pokémon gains from defeated opponents. Every 4 EVs in a stat adds 1 point at level 100 (0.5 per 4 EVs at level 50). **Caps: 255 per stat in the code, 510 total; 252 per stat is the useful limit** because 252/4 = 63 and 255/4 is also 63 (S001 `include/constants/pokemon.h:15-16`; S081). A Pokémon at level 100 no longer gains EVs.
- **Yield.** Each defeated species gives fixed EVs (usually 1, up to 3 for evolved or strong species). The yield list per species is in the species data, e.g. Gyarados and Seaking give 2 Attack, Golduck gives 2 Sp. Atk, Golbat and Floatzel give 2 Speed, Graveler and Steelix give 2 Defense, Tentacruel 2 Sp. Def, Quagsire 2 HP (S001 `res/pokemon/<species>/data.json`). Held by the Pokémon that gained EXP; an Exp. Share holder gets the full EVs too (S001 `BattleScript_CalcEffortValues`).
- **Order of operations in code.** Species yield, plus a Power item's +4 to its stat, then **x2 if the Pokémon has Pokérus (infected or cured)**, then **x2 if holding Macho Brace**, then clipped to the 510 total and 255 per-stat caps. So Power item + Pokérus is (yield + 4) x 2. [S001 `src/battle/battle_script.c:10214`]
- **Vitamins.** HP Up, Protein, Iron, Calcium, Zinc and Carbos each give +10 EVs to one stat, only while that stat is under 100 EVs and the total is under 510. They cost 9,800 in the Veilstone Department Store (2F), or **1 BP each** in the Battle Frontier shop (S001 `src/item_use_pokemon.c:22`, `src/scrcmd_battle_tower.c:466`; items data price 9800). Using vitamins first on an untrained Pokémon fills 100 per stat cheaply; battle EVs after that.
- **Power items.** Power Weight (HP), Bracer (Atk), Belt (Def), Lens (Sp. Atk), Band (Sp. Def), Anklet (Speed): +4 EVs in that stat per defeat; also halve the holder's Speed in battle. **16 BP each** in the Frontier (S001). [yield data item files `res/items/data/power_*.json`]
- **Macho Brace.** x2 EVs for the holder, halves Speed. Free from the boy in Pastoria City's middle house if you show him a male and a female Combee (decomp `res/field/maps/pastoria_city_middle_house/scripts.s`). Combee comes from honey trees (SY-14).
- **Pokérus.** Rare infection. After every non-link battle, 3 chances in 65,536 that a random party member catches it (S001 `src/pokemon.c:4146`, called from `battle_controller_player.c:4047`). Infectious for 1 to 4 days of real time, then "cured" but keeps doubling EVs permanently; a cured Pokémon cannot spread it. After each battle there is a 1 in 3 chance an infected Pokémon passes it to the neighbour(s) next to it in the party (`Pokemon_ValidatePokerus`). The Pokémon Center nurse mentions it, and the Summary screen shows a purple/smiley mark. Time passes with the real clock; store a carrier in the PC to keep it. [S086]
- **Effort Ribbon.** A woman in Sunyshore City's seal shop gives a ribbon if the first party Pokémon has maxed EVs (S003 [S009]). Cosmetic only.
- **Efficient use.** See `rates.md` RT-10 to RT-12: vitamins to 100 in two stats, Power item + Pokérus battle EVs for the rest, Exp. Share so low-level Pokémon also get EVs.
- **Dedicated source.** S081 (EV page), S086 (Pokérus), S001 (code).

## SY-05 Happiness (friendship)

- **What it is.** A hidden 0 to 255 value that affects Return/Frustration power (power = happiness / 2.5, max 102 for Return), some evolutions, and three Move Tutor-style rewards: Draco Meteor (Route 210 house, requires a Dragon-type at 255), the starter Ultimate moves (Route 228 north house, final-stage starter at 255), and the Footprint Ribbon (Route 213 house). [S001 `res/field/maps/route_210_grandma_wilma_house/scripts.s`, `route_228_north_house/scripts.s`]
- **Starting value.** The species' base happiness (most 70; Chansey/Happiny/Blissey 140; Beldum, Bagon, Larvitar, Dratini and similar 35) (S001 species data `base_friendship`). A Pokémon caught in a Luxury Ball gets +1 on every positive gain; a Pokémon hatched from an Egg gets +1 more on positive gains while it is on the map where it hatched; Soothe Bell makes positive gains x1.5 (S001 `src/pokemon.c:2662` to `2680`).
- **Gain and loss table (S001 `src/pokemon.c:2622`).** Values below 100 / 100 to 199 / 200 and above: level-up +5 / +3 / +2; beating a gym leader, Elite Four member or champion +3 / +2 / +1; learning a TM/HM +1 / +1 / 0; walking +1 / +1 / +1 on a 50 percent coin flip each time the walking check fires (the step interval is not in the code excerpt read; S083 gives 128 steps for later games, so treat it as about one point per 256 steps); fainting -1 each; fainting to an opponent 30+ levels higher, or surviving poison out in the field -5 / -5 / -10; winning a contest +3 / +2 / +1. Vitamins, Rare Candy and PP Up add +5 / +3 / +2; the six EV-lowering berries (Pomeg, Kelpsy, Qualot, Hondew, Grepa, Tamato) raise happiness as they lower EVs (items data `friendshipLow/Med/High`).
- **Evolves at 220 or more** (S001 `include/constants/pokemon.h:25`): Golbat to Crobat, Chansey to Blissey, Eevee to Espeon (day) or Umbreon (night), Pichu to Pikachu, Cleffa to Clefairy, Igglybuff to Jigglypuff, Azurill to Marill, Togepi to Togetic, Budew to Roselia (day), Munchlax to Snorlax, Riolu to Lucario (day), Buneary to Lopunny, Chingling to Chimecho (night). Lucario and Togetic are in the 100% list.
- **Where it is shown.** Pokétch Friendship Checker (woman in Eterna Pokémon Center), a Dr. Footstep-style house on Route 213 for the ribbon, and the Veilstone massage lady (daily, +happiness) (S072, S075).
- **Efficient use.** Do the happiness evolutions along the route (levelling, walking, gym wins). Keep Pokémon from fainting; use Soothe Bell (Pokémon Mansion on Route 212 per S077) on the Pokémon that need it. Transfer resets are n/a here.
- **Dedicated source.** S083 (happiness page, covers later games; the Gen IV numbers come from the code).

## SY-06 Breeding and the Day Care

- **What it is.** Two compatible Pokémon left at the Solaceon Town Day Care may produce an Egg that hatches into a level-1 baby of the mother's line. Optional: only needed for baby Pokémon in the Pokédex (Pichu, Cleffa, Igglybuff, Togepi, Tyrogue, Smoochum, Elekid, Magby, Wynaut, Azurill, Budew, Chingling, Bonsly, Mime Jr., Happiny, Munchlax, Mantyke; Riolu and Togepi also come as gifts) and for good IVs/natures/egg moves for the Frontier.
- **Unlocks.** Solaceon Town Day Care is on the route after Hearthome (mid-story; Pokétch Day-Care Checker is given there). Platinum's own Eggs: Togepi from Cynthia in Eterna City (after the Galactic Building) and Riolu from Riley (Iron Island). [S003, S002]
- **Rules (S001 `src/overlay005/daycare.c`).** Same egg group, opposite genders, or one parent is Ditto (only non-legendary, non-baby parents). No egg if either parent is in the Undiscovered group (babies and legendaries). Compatibility rolls once per 256 steps: **70 percent** (same species, different Trainer ID), **50 percent** (same species same ID, or different species different ID), **20 percent** (different species same ID, or Ditto with a same-ID partner), Ditto with a different-ID partner 50 percent. Everything you catch or hatch has your ID, so expect 50 percent for same species pairs and 20 percent for Ditto pairs. `Matchup Checker` (Pokétch) shows the tier with hearts (S072).
- **What the baby inherits.** Species: the lowest evolutionary stage of the mother (or the non-Ditto parent). **Nature**: if the female parent (or the Ditto) holds an **Everstone**, 50 percent chance the baby copies that nature (the check only looks at her item). **IVs**: 3 of 6 IVs copied from a random parent each; the three picks are drawn so that the first can be any stat, the second never HP, the third never HP or Defense (a Gen IV quirk, S001 `Egg_InheritIVs`, `RemoveIVIndexFromList`), the other 3 are random. **Moves**: level-1 moves of the baby, then level-up moves both parents know, then TM/HM moves the father knows, then egg moves the father knows (S003; S087).
- **Hatch time.** The egg counter is the species' `hatch_cycles` (data) in cycles of **255 steps** (230 steps on 12 calendar days). Flame Body or Magma Armor on any party Pokémon halves the cycle length (S001 `src/overlay005/daycare.c:793` area; S003). Examples: Magikarp 5, Togepi 10, Feebas 20, Riolu 25, Eevee 35, Gible/Bagon/Larvitar/Beldum/Dratini/Munchlax 40. The Pokétch Pedometer counts steps (S072).
- **Efficient use.** Optional. Use **Ditto** (Trophy Garden, SY-16) as the "mother" with an Everstone for repeatable natures. Flame Body / Magma Armor carriers in the wild: Magmar (Fuego Ironworks outside, after Surf), Slugma (Stark Mountain, post-game) (S001 digest); keep one in the party while walking. Walk or bike in a loop; steps taken anywhere count toward Day Care and hatching, so combine with other walking steps. See `rates.md` RT-13 to RT-15.
- **Pokédex and Frontier use.** Breeding is the only way to get baby species and to prepare 31-IV Frontier teams. It is optional and skippable; skipping leaves the baby Pokédex entries missing (they count toward the 377 in coverage-research).
- **Dedicated source.** S001 (daycare.c), S087 (breeding page), S075 (daily events list), S072 (Pokétch apps).

## SY-07 Evolution methods and trade evolutions

- **Methods in this game.** Level (fixed level); level with high happiness, day or night (SY-05); stone (Fire, Water, Thunder, Leaf, Moon, Sun, Shiny, Dusk, Dawn, Oval); held item on level-up at night (Sneasel with a Razor Claw becomes Weavile; Gligar with a Razor Fang becomes Gliscor); knowing a move (Ambipom: Double Hit; Yanmega, Mamoswine, Tangrowth: Ancientpower; Lickilicky: Rollout); location (Magneton to Magnezone and Nosepass to Probopass in Mt. Coronet; Eevee to Leafeon at the Moss Rock in Eterna Forest, Glaceon at the Ice Rock on Route 217); gender/stone (Kirlia male + Dawn Stone = Gallade, Snorunt female + Dawn Stone = Froslass); beauty (Feebas to Milotic, SY-18); Nincada also makes Shedinja (needs an empty party slot and a Poké Ball); Wurmple by personality; Burmy by gender (Wormadam by Trash/Plant/Sand cloak = area where it was caught; Mothim male).
- **Stones sources.** Underground (SY-17), hidden items, Pickup (Dusk/Shiny/Dawn Stone), Solaceon Ruins (Fire, Water, Thunder), Victory Road. [S002, S003, S073]
- **Trade evolutions** need a real trade with another save/system. Platinum gives **no in-game alternative** for any of them: an NPC trade gives you a different Pokémon and does not evolve what you hand over. The 14 species that need trades (Alakazam, Machamp, Golem, Gengar, Politoed, Slowking, Scizor, Kingdra, Porygon2, Porygon-Z, Rhyperior, Electivire, Magmortar, Dusknoir) are excluded from the obtainable Pokédex (`coverage-research.md` group C), and their trade items (Up-Grade, Dubious Disc, Protector, Electirizer, Magmarizer, Reaper Cloth) are merely collectible. [S069 evolution data; S001 `res/npc_trades`; S002/S003]
- **B cancels evolution** if pressed during the animation; Everstone blocks level-ups and stones (not trade). Pre-evolutions of trade-evolvers (Kadabra, Machoke, Graveler, Seadra...) remain valid team members and count for the Dex.
- **Efficient use.** Evolve right when the requirement is met unless a move is only learned before evolving (check the learnset). Use the Pokétch Friendship Checker for happiness evolutions.
- **Dedicated source.** S069 (evolution data), S073 (stone list in Underground), species data (S001). Level-by-level learnsets: S001 `res/pokemon/<species>/data.json`.

## SY-08 Catching Pokémon and balls

- **What it is.** After weakening a wild Pokémon (never a trainer's), throw a Ball; it may stay or break out.
- **Formula (S001 `src/battle/battle_script.c`, `BattleScript_CalcCatchShakes`).** A = species catch rate x ball modifier / 10, then x (3 x max HP - 2 x current HP) / (3 x max HP). Sleep or freeze x2, poison, burn or paralysis x1.5. If A is 255 or more the Pokémon is caught; otherwise four shake checks must all pass. A Master Ball always catches.
- **Ball multipliers.** Poké 1x, Great 1.5x, Ultra 2x, Safari 1.5x (Great Marsh), Net 3x vs Water or Bug types, Nest 1x to 3x (higher on low levels: (40 - level) / 10), Repeat 3x if the species is already caught, Timer 1x to 4x (+1 per turn, max 4x), **Dusk 3.5x** at night or in caves, Dive 3.5x on water terrain, Quick 4x on the first turn of the battle, Luxury 1x (happiness), Premier/Heal/Cherish 1x. Dusk Ball is 3.5x in the code (the walkthrough says 4x). [S001 same file; S003 is wrong on Dusk]
- **Where to buy.** Great Ball after the 3rd badge, Ultra Ball after the 6th, Dusk Ball in Pastoria and Solaceon, Quick Ball in Pastoria/Canalave after the Galactic event, Luxury Ball in Sunyshore, Repeat/Timer/Net/Nest in the Veilstone Department Store (S003 item notes; S076).
- **Efficient use.** For static legendaries and rare spawns use the soft-reset method (SY-28): save before the encounter, apply Sleep or False Swipe, throw Quick/Dusk Balls. For Pokédex fillers, a Repeat Ball after the first catch and a Net Ball for Bug/Water types speeds things up.
- **Shiny.** 1 in 8192 normally; the Radar chain odds in SY-12. Shiny hunting is outside the 100% scope and is not routed.
- **Dedicated source.** S001 (code), S003 balls list.

## SY-09 HMs and field moves

- **What they are.** Moves a Pokémon can use outside battle to clear obstacles. Each needs a badge, and the move must be on a party Pokémon. Gen IV HMs can be forgotten only at the **Move Deleter** (Canalave City, building on the right of the Mart) (S002, S003).
- **List, where learned, badge to use (badge from S001 `src/field_move_tasks.c`).**
  | HM | Where obtained | Badge to use |
  |---|---|---|
  | HM01 Cut | Cynthia, Eterna City | Forest (2nd) |
  | HM02 Fly | Galactic Warehouse, Veilstone | Cobble (4th) |
  | HM03 Surf | Celestic Town shrine (elder) | Fen (5th) |
  | HM04 Strength | Riley, Iron Island | Mine (6th) |
  | HM05 Defog | Solaceon Ruins treasure room | Relic (3rd) |
  | HM06 Rock Smash | Hiker at Oreburgh Gate | Coal (1st) |
  | HM07 Waterfall | Jasmine, Sunyshore City | Beacon (8th) |
  | HM08 Rock Climb | Outside a cabin on Route 217 | Icicle (7th) |
- **Other field moves.** Flash (TM70, Mt. Coronet or the Veilstone Dept. Store; lights dark caves), Dig (TM28; leaves a cave), Teleport, Sweet Scent, Secret Power (Underground base): **none of these needs a badge** (S001 `src/field_move_tasks.c`; S076).
- **Efficient use.** Keep one or two "HM mule" Pokémon (any Pokémon not in the main battle team, for example a Starly-line or Bidoof-line Pokémon, or Tropius from the Great Marsh) so the battle team keeps its four moves free. HMs cannot be forgotten except at the Move Deleter, so teach them to mules from the start. Surf, Strength, Rock Climb, Rock Smash, Defog and Waterfall are all still used in the post-game (Survival Area, Fight Area routes, Victory Road, Mt. Coronet orbs); Fly is the travel tool.
- **Dedicated source.** S076 (TM/HM page), S001 `src/field_move_tasks.c` (badge checks).

## SY-10 TMs, Move Tutors, Move Relearner and Move Deleter

- **TMs.** One-use discs in Gen IV (HMs are reusable). 92 TMs (TM01 to TM92) plus 8 HMs (S076). Locations: S076 table and S003's item lists; per-stage pickups are in `stages.md`. Key ones: TM26 Earthquake (Wayward Cave secret part, also Frontier 80 BP), TM71 Stone Edge, TM29 Psychic, TM35 Flamethrower, TM24 Thunderbolt, TM13 Ice Beam, TM75 Swords Dance (Game Corner prize), TM68 Giga Impact, TM91 Flash Cannon, TM92 Trick Room, TM76 Stealth Rock (Roark), TM51 Roost, TM09 Bullet Seed.
- **Move Tutors (infinite use, paid in shards).** Three tutors: **Route 212** (rainy-weather house), **Snowpoint City** (north-east house), **Survival Area** (house reached by Rock Climb from Route 226). Each move costs **8 shards in total**, in a fixed colour mix (Red/Blue/Yellow/Green); 38 moves, 304 shards total (Red 102, Blue 86, Yellow 58, Green 58). Moves per tutor, with colour mix, are in S001 `res/pokemon/move_tutors.json` and S071. Highlights: Route 212: Fire/Ice/Thunder Punch, Knock Off, Sucker Punch, Zen Headbutt, Air Cutter, Trick, Dive, Fury Cutter, Icy Wind, Ominous Wind, Vacuum Wave. Snowpoint: Helping Hand, Last Resort, Magnet Rise, Snore, Spite, Swift, Synthesis, Uproar. Survival Area: Superpower, Outrage, Earth Power, Iron Head, Aqua Tail, Seed Bomb, Gunk Shot, Heat Wave, Endeavor, Iron Defense, Ancientpower, Gastro Acid, Signal Beam, Bounce, Twister, Rollout, Mud-Slap. Shards come from the Underground, hidden items, wild/Pickup, the Great Marsh daily boy and the daily Shard giver (S073, S075, S003).
- **Special tutors.** Draco Meteor at Grandma Wilma's house on Route 210: any Dragon-type at happiness 255. Hydro Cannon / Frenzy Plant / Blast Burn for a final-stage starter at 255 happiness: house in the north of Route 228 (post-game). Both use the Pokémon's happiness only; no payment. [S001 scripts above]
- **Move Relearner.** Pastoria City, east house: relearn a forgotten level-up move for 1 Heart Scale; contest moves are listed separately (S001 `res/field/maps/pastoria_city_east_house/scripts.s`, `src/applications/move_reminder.c`).
- **Move Deleter.** Canalave City, removes any move including HMs.
- **Heart Scales** come from Underground, hidden items, Luvdisc and the daily Solaceon Reporter (S073, S075, S001 items).
- **Efficient use.** Pick moves per the planned team: a shard budget of 8 per move. Collect Dusk-free shards while doing other Underground/Great Marsh steps (`rates.md` RT-18).
- **Dedicated source.** S071 (tutors page), S001 `move_tutors.json`, S076 (TMs).

## SY-11 Pokétch

- **What it is.** Wrist-computer on the bottom screen with apps you swap between with the arrows. 25 apps; the first batch needs a trip through Jubilife to collect three clowns' coupons (S072, S003).
- **Apps and where each comes from (S072, S003):** Digital Clock, Calculator, Pedometer, Pokémon List (from the start); Memo Pad (President, 1st badge); Marking Map (President, 3rd badge; shows roamers and your position); Link Searcher (5th badge); Move Tester (7th badge; type matchup checker); Friendship Checker (Eterna Pokémon Center); Dowsing Machine (Dawn/Lucas, Route 207; finds hidden items); Berry Searcher (Route 208 Berry Master house); Day-Care Checker (Solaceon Day Care); Pokémon History (a Solaceon resident); Counter (Veilstone Department Store); Analog Clock (Celestic Town); Coin Flip (Valor Lakefront hotel); Calendar, Dot Artist, Roulette (Sunyshore scientist by showing Serious, Naive and Quirky natures); Trainer Counter (Pal Park, Oak, shows Radar chains); Kitchen Timer (show a Snorlax at Pal Park); Colour Changer (show a Kecleon); Matchup Checker (catch 5 Pokémon in one Great Marsh session); Stopwatch and Alarm Clock (Nintendo events only, unobtainable).
- **Efficient use.** Marking Map is mandatory for roamers (SY-28). Dowsing Machine finds the hidden items listed in `stages.md`. Counter (tally EV defeats) and Matchup Checker (breeding) save time. Radar chain tracking needs the Trainer Counter.
- **Dedicated source.** S072.

## SY-12 Poké Radar

- **What it is.** A key item that makes a patch of grass shake; walking into it starts a guaranteed encounter with that area's Radar species, including **Radar-exclusive species** that only appear this way (S001 tables: exactly 31 species by wild encounter: Nidoran♀, Nidoran♂, Nidorina, Nidorino, Sentret, Sunkern, Hoppip, Slowpoke, Baltoy, Stantler, Smeargle, Bagon, Miltank, Tauros, Tyrogue, Grimer, Swellow, Poochyena, Piloswine, Flaaffy, Mareep, Mankey, Primeape, Torkoal, Venonat, Venomoth, Togepi, Wobbuffet, Aron, Nincada, Loudred; several of these also arrive by evolution, breeding or gift).
- **Unlock.** From Professor Rowan in Sandgem after you have the **National Pokédex** (all 210 Sinnoh species seen), i.e. after the Hall of Fame (S002 Part 21, S003 WE000, S058).
- **Rules.** Cannot be used on the bicycle; needs **50 steps** to recharge after use. Using it on the same species again and again builds a chain. Use Repels to avoid unrelated encounters that break chains. A gently shaking patch is a common species, a hard shake a rarer one in the area table, and a sparkling patch is a shiny. [S003 WE023]
- **Chain odds (S001 `src/pokeradar.c`).** Four patches spawn each time, one in each of four rings around you. A patch continues the chain with a chance that depends on its ring: **88 percent in the outermost ring, 68, 48, and 28 percent in the innermost ring** after knocking the Pokémon out; +10 points (98/78/58/38) after catching it. Choose the outer patches. The shiny chance of each continuing patch is 1 in (8200 - 200 x chain length), bottoming at 1 in 200 from a chain of 40. The chain counter caps at 999. A non-Radar encounter, running or fleeing, or a different species breaks the chain.
- **Efficient use.** For the Dex, Radar-only species: use it for one-off encounters and fill with swarms (SY-13). Catching rather than defeating the Pokémon gives the higher chain odds.
- **Dedicated source.** S047 (Radar list), S001 (code), S003 WE023.

## SY-13 Swarms and daily events

- **Switching swarms on.** Needs the Hall of Fame and the National Dex. Talk to your rival's little sibling in the south-east house in Sandgem: the first talk turns swarms on for good (a flag), later talks name today's swarm and route. S001 `res/field/maps/sandgem_town_counterpart_house_1f/scripts.s:29-75`, `src/special_encounter.c:123`. Until you have done that first talk, no swarm appears anywhere.
- **The 22 swarms (S001 `src/overlay006/swarm.c`; species from each map's `encounters.json` "swarms").** Index: 0 Route 201 Doduo, 1 R202 Zigzagoon, 2 R203 Cubone, 3 R206 Larvitar, 4 R207 Phanpy, 5 R208 Dunsparce, 6 R209 Snubbull, 7 R214 Spoink, 8 R215 Drowzee, 9 R217 Delibird, 10 R218 Voltorb, 11 R221 Farfetch'd, 12 R222 Skitty, 13 R224 Natu, 14 R225 Makuhita, 15 R226 Krabby, 16 R227 Spinda, 17 R228 Beldum, 18 R229 Pinsir, 19 R230 Corsola, 20 Valley Windworks (outside) Electrike, 21 Eterna Forest Slakoth. All 22 species appear in no other wild table, so a swarm is the only wild source (checked against every map's tables, GBA-slot tables left out). Spinda (R227) and Beldum (R228) sit on routes with a lower grass encounter rate (10, the others 30), so budget more steps there.
- **What a swarm does.** The swarm species replaces land slots 0 and 1 on that one route: 20 percent each, 40 percent of grass encounters (S001 `src/overlay006/wild_encounters.c:195-205`, slot table `:820-849`). Grass only; surf and fishing are untouched. Levels are those of slots 0 and 1 on that route.
- **How the day's swarm is chosen.** The game keeps one saved 32-bit number and steps it once for every day that passed on the console clock (`src/unk_020559DC.c` daily handler, `src/record_mixed_rng.c`). Swarm index = that number mod 22; the Great Marsh species (SY-15) are read from other bits of the same number. Nothing the player does feeds it, so the swarm cannot be planned, only read from the sibling or the Jubilife TV news flash (`src/tv_segment.c:2245`). Any one swarm is a 1 in 22 draw per day (about 4.5 percent); waiting for one given species averages 22 days, waiting to have seen all 22 about 80 (coupon-collector arithmetic, a budget not a fact). The clock is the Deck's (PD-05); the guide never advises changing it.
- **Other daily/weekly events (S075).** Jubilife TV lottery (Master Ball top prize); free berries (Floaroma girl, Route 208 Berry Master, Pastoria west house, Great Marsh shard boy); Solaceon Reporter (Heart Scale + 3 Balls); Veilstone massage (happiness + accessories); Great Marsh binoculars (today's species); Trophy Garden butler (SY-16); Celestic Great Ball; Snowpoint trendy saying; Sunyshore seal market and Julia's ribbons; Grand Lake Hotel double battles; weekday Pokémon Center trainers (SY-23); Rival fight on Saturday/Sunday at the Café (SY-22); Mansion maid battles (5 maids); Resort Area massage and Ribbon Society.
- **Efficient use.** Plan swarm species for the Pokédex phases; check the sibling each day while doing something else. Daily gifts are small; only the shard/Heart Scale ones and the Great Marsh give goal progress.
- **Dedicated source.** S001, S046, S075.

## SY-14 Honey trees

- **What it is.** 21 honey trees. Numbering in S001 (`src/overlay005/honey_tree.c` `sHoneyTreeMapHeaderIDs`; the notes S003 list a few extra routes, the code list is used): 0 Route 205 south, 1 R205 north, 2 R206, 3 R207, 4 R208, 5 R209, 6 R210 south, 7 R210 north, 8 R211 east, 9 R212 north, 10 R212 south, 11 R213, 12 R214, 13 R215, 14 R218, 15 R221, 16 R222, 17 Valley Windworks (outside), 18 Eterna Forest (outside), 19 Fuego Ironworks (outside), 20 Floaroma Meadow. You slather one Honey on a bare tree, standing below it and facing north.
- **Mechanics (same file).** A slathered tree has a Pokémon ready from **6 hours to 24 hours** after slathering (the tree shows "encounter" once 6 hours have passed; bare again after 24 hours). The roll is made when you slather: normal trees give 70 percent the **common** table, 20 percent the **uncommon** table, 10 percent nothing. Slathering the same tree twice in a row has a 90 percent chance of keeping the same table. Within a table the six slots are weighted 40/20/20/10/5/5. The shake you see when you slather hints at the table: a Munchlax roll shakes 3 times 93 percent of the time, an uncommon roll shakes twice 75 percent of the time, a common roll shakes once 60 percent of the time, and a "nothing" roll does not shake 80 percent of the time (S001 `GetShakesFromGroup`, `honey_tree.c:228-290`).
- **Munchlax trees.** Exactly **four trees** are Munchlax trees; there the odds are 1 percent Munchlax, 9 percent nothing, 20 percent common, 70 percent uncommon. Which four: take the four bytes of the full 32-bit Trainer ID (the hidden Secret ID is the top half, so the owner cannot compute it from the Trainer Card), reduce each modulo 21, and bump any repeat by one (21 wraps to 0) until all four differ (S001 `honey_tree.c:385-410`). In play they show themselves by 3-shake slatherings (a Munchlax roll is rare, so many slatherings are needed). Honey: 10 from the Floaroma Meadow grunt event, then ₽100 each from the Floaroma Meadow stall; Combee with Honey Gather can also produce it.
- **Species (S001 `res/field/maps/encounters_honey_tree.json`).** Common table (slots 40/20/20/10/5/5): Combee, Wurmple, Burmy, Cherubi, Aipom, Aipom. Uncommon table: Burmy, Cherubi, Combee, Aipom, Aipom, **Heracross** (5 percent of that table: 1 percent per slather on a normal tree, 3.5 percent on a Munchlax tree). Rare table: Munchlax only. Combee (male and female) is the Macho Brace item chain (SY-04).
- **Efficient use.** Slather several trees on one pass (a Honey costs ₽100), then return after 6 hours of real time (do other steps meanwhile) and harvest the ones you pass. Munchlax trees double as the best Heracross trees. See `rates.md` RT-24.
- **Dedicated source.** S051, S001, S003 WE017.

## SY-15 Great Marsh (Safari)

- **What it is.** A Safari-style zone behind Pastoria City. Pay ₽500 at the gate house (Pastoria observatory gate 1F) for 30 Safari Balls; the game ends when the balls run out or after 500 steps (S001 `res/field/maps/pastoria_city_observatory_gate_1f/scripts.s:39-47`, `src/overlay005/field_control.c:925-945`). No battling: throw balls, Bait or Mud, or run. Catching 5 in one visit earns the Matchup Checker (SY-11) from the gate guard (same script, `:156-172`).
- **Unlock.** Reached from Pastoria City (story order in `stages.md`). Six areas (maps `great_marsh_1` to `great_marsh_6`); the lookout binoculars show what can appear in an area today, daily species included (`src/overlay006/great_marsh_binoculars.c`).
- **Fixed grass slots (S001 `great_marsh_N/encounters.json`, rate 35).** Wooper, Bibarel, Tropius, Quagsire, Yanma and Tangela in set slots, Lv 26 to 31 by area (areas 1 and 2 highest). Surf: Wooper and Quagsire only.
- **The daily species.** In every area, land slots 6 and 7 (5 percent each, 10 percent of encounters) are replaced by one species chosen per area for the day. The day's saved number (shared with the swarm choice, SY-13) is cut into 5-bit chunks, one per area, each indexing a 32-entry list (S001 `src/overlay006/great_marsh_daily_encounters.c`, list in `res/field/maps/encounters_great_marsh_lookout.json`). Before the National Dex the list is Wooper 15, Skorupi 5, Croagunk 4, Carnivine 3, Quagsire 2, Yanma 1, Tropius 1, Tangela 1 (out of 32). After the National Dex: Skorupi 5, Croagunk 4, Carnivine 3, Kecleon 2, Quagsire 2, Drapion 2, Kangaskhan 2, Paras 2, Exeggcute 2, Shroomish 2, Gulpin 2, Toxicroak 1, Yanma 1, Tropius 1, Tangela 1. Species found nowhere else in the Marsh: Carnivine, Skorupi, Toxicroak, Kecleon, Drapion, Kangaskhan, Paras, Exeggcute, Shroomish, Gulpin (Croagunk is also a wild-route species).
- **Efficient use.** Each area is its own draw on the same day, so check the binoculars first and spend your 30 balls in an area that shows the species you want (a visit costs ₽500 and ends at 500 steps, so do not wander). Use Bait for skittish species. A boy gives a shard each day.
- **Dedicated source.** S001, S049.

## SY-16 Trophy Garden and Mr. Backlot's mansion (Route 212)

- **What it is.** A garden behind the Route 212 mansion. The grass holds fixed species (Pichu Lv 21 to 22, Roselia 22 to 23, Staravia 22 to 24, Kricketune 23 at night, Pikachu 22 to 24; low encounter rate 10; S001 `res/field/maps/trophy_garden/encounters.json`). After the National Dex, **two** extra species can also appear, 5 percent each per encounter, at Lv 22 (the level of the two slots they replace; S003's 16 to 18 disagrees, S001 is used): `wild_encounters.c:209-228`.
- **How the two are chosen.** Speak to Mr. Backlot in the mansion office **once per day** and answer Yes twice. The game then draws one of 16 species (Clefairy, Jigglypuff, Meowth, Chansey, **Ditto**, Eevee, Cleffa, Igglybuff, Marill, Azurill, Plusle, Minun, Castform, Bonsly, Mime Jr., Happiny) that is not either of the two currently active; it becomes the first one and the old first one moves to second place (S001 `res/field/maps/pokemon_mansion_office/scripts.s:33-93`, `src/overlay006/trophy_garden_daily_encounters.c`). A new pair needs a fresh visit; skipping days leaves the old pair in place. Each draw picks one of the 14 species that are not already active, so a given species such as Ditto averages about 14 daily visits to come up (it then stays active for the next visit too).
- **Why it matters.** The **only** Ditto source in Platinum (needed for Ditto breeding), plus a Pokédex mini-hunt. The mansion's picture book shows Manaphy for the Sinnoh "seen" count (S058, S003; `pokemon_mansion_office/scripts.s:295-320`).
- **Dedicated source.** S001, S048.

## SY-17 Underground

- **What it is.** A DS-wireless feature that also works alone: Explorer Kit from the Eterna City Underground man (house in Eterna; S001 `eterna_city_underground_man_house/scripts.s:18-30`). You dig for items in the wall by touch (S073, S061).
- **Dig rules (S001 `src/underground/mining.c`).** A 13 by 10 grid; each session starts with a wall of 196 points: the pickaxe costs 4, the hammer 8 (so about 49 pickaxe taps or 24 hammer taps before the wall is gone and the dig ends). Each dig buries 2 to 4 treasures (exactly 3 on the very first dig) drawn by weight from the table below, plus rocks. Spheres are the commonest drops.
- **Weights.** Total weight is about 1,030 (before the National Dex) or about 1,000 to 1,033 (after). Per treasure drawn: spheres (all colours) 82 percent before the Dex, 63 to 64 after; shards and Heart Scales 8 to 10 percent; each plate about 0.1 percent (16 plates, each can only be dug once); Odd Keystone 0 before and 0.2 percent after. Evolution stones lean on the Trainer ID parity: odd IDs favour Sun, Thunder and Fire stones, even IDs favour Water, Leaf and Moon stones (weights in `mining.c:612-700`).
- **Fossils: parity of the visible Trainer ID decides one of them.** Before the National Dex the only fossil that can appear is the **Armor Fossil (Shieldon) if the ID No. on the Trainer Card is even, or the Skull Fossil (Cranidos) if it is odd**, at about 2.4 percent per treasure; the other of the two **cannot be dug at all**. After the National Dex, Helix, Dome, Claw, Root and Old Amber also appear (about 4.6 to 4.8 percent for all fossils together) and your parity fossil drops to about 1.2 percent per treasure. Arithmetic (mine, 3 treasures a dig): the parity fossil turns up in about 7 percent of digs before the Dex and about 3.5 percent after, so budget about 14 digs versus about 29. Revive them at the Oreburgh Mining Museum (needs the Explorer Kit; `mining_museum/scripts.s:28-80`; fossil-to-species table `src/scrcmd_fossil.c`). You may hold any number.
- **Needs another player.** Capture-the-Flag and the Platinum flag (50 flags), and the Spiritomb counter (**32 first-time talks with other connected players**): S001 `src/underground/player.c:237`, `res/field/maps/route_209/scripts.s:63`. So **Spiritomb and Trainer Card star 4 cannot be obtained on one cartridge**.
- **Efficient use.** Dig when you need shards or stones; the best shard sources are the daily Great Marsh boy and digging sessions after the Dex. A dedicated shard plan is `rates.md` RT-18. For the fossil, dig after the National Dex only if you already want the other fossils; otherwise the parity fossil is cheaper before it.
- **Dedicated source.** S073 (Serebii Underground), S061 (Bulbapedia Underground), S001.

## SY-18 Berries, Poffins and contest conditions

- **Berries.** Soft soil patches (in Floaroma Town, Fuego Ironworks, Pastoria City, the Resort Area, Solaceon Town and elsewhere; counts per place in S084) grow berries after watering with the Psyduck Pail (Floaroma Town, Sprayduck from S003 items). Mulch (200 each, Berry Master house on Route 208): Growth (faster, dries sooner), Damp (slower), Gooey (more regrowths), Stable (stays on the tree longer) (S084). Berries heal, cure status, reduce type damage, or (Pomeg, Kelpsy, Qualot, Hondew, Grepa, Tamato) lower EVs and raise happiness; Hondew/Pomeg are found in the Fight Area (S003 WE001). 50 berries planted is also the Wall Clock requirement for the Villa (SY-29).
- **Poffin Case and where Poffins come from.** The Case is free from the Pokémon Fan Club chairman in Hearthome (S001 `hearthome_city_pokemon_fan_club/scripts.s:24-40`, no condition in the script); it holds up to 100 Poffins. Cooking is at the Hearthome Poffin House. Ready-made: the Rich Boy at the Super Contest Hall lobby gives one free Mild Poffin (60/30/30/30/30, smoothness 40) once you hold the Case (`contest_hall_lobby/scripts.s:271-336`); the Veilstone Department Store B1F vendor sells ten two-flavour Poffins (Spicy-Dry, Spicy-Sweet, Spicy-Bitter, Spicy-Sour, Dry-Sweet, Dry-Bitter, Dry-Sour, Sweet-Bitter, Sweet-Sour, Bitter-Sour), each 32 and 32 in its two flavours and smoothness 20, **₽6,400 each**, one per purchase (`veilstone_store_b1f/scripts.s:155-391`).
- **Cooking rules (S001 `src/overlay083/ov83_0223F7F4.c:690-775`, `src/poffin.c`).** Each berry has five flavour numbers (Spicy, Dry, Sweet, Bitter, Sour) and a smoothness. The pot adds each flavour across the berries, subtracts the next flavour in that ring (Spicy minus Dry, Dry minus Sweet, Sweet minus Bitter, Bitter minus Sour, Sour minus Spicy), takes off the number of negative results from every flavour, then scales by how quickly you stirred and takes off the spill and burn counts. The Poffin is **Foul** if the same berry is used twice in a multi-berry pot, if four or more flavours came out negative, or if nothing is left. Otherwise: one flavour left is a single-flavour Poffin, two make a "X-Y" type (stronger first), three make Rich, four or five make Overripe, and any flavour of 50 or more tags it Mild. Smoothness is the berries' average minus the berry count, minus a stirring reduction of at most 10 on multi-berry pots, never below 15. Level shown is the strongest flavour, capped at 99.
- **What a Poffin does (S001 `src/applications/poffin_case/main.c:468-503`).** Flavours add to contest conditions: Spicy to Cool, Dry to Beauty, Sweet to Cute, Bitter to Smart, Sour to Tough. Smoothness adds to the Pokémon's **sheen**, friendship goes up by 1 if below 255, and every value stops at 255. The Pokémon's nature changes the flavours: the flavour matching its raised stat is x1.1 and the one matching its lowered stat x0.9 (Attack = Spicy, Defense = Sour, Speed = Sweet, Sp. Atk = Dry, Sp. Def = Bitter; Hardy, Docile, Serious, Bashful and Quirky are neutral). **A Pokémon with sheen 255 refuses more Poffins** (`pokemon_summary_screen/main.c:2163-2176`), and sheen cannot be lowered in the code read, so sheen is the budget: 13 vendor Poffins (13 x 20), 17 at the smoothness floor of 15.
- **Feebas to Milotic.** Feebas lives only on one of four fishing tiles in Mt. Coronet B1F's lake, reshuffled daily; it evolves by levelling up with the Beauty condition at 170 or more (S001 `res/pokemon/feebas/data.json`, `EVO_LEVEL_BEAUTY 170`; S003 OI005; Feebas detail in S002). The Beauty stat is the contest one, so Dry (and Spicy-Dry/Dry-Sweet) Poffins raise it. [S084]
- **Efficient use.** Berries and Poffins are optional comfort items; plant a few EV-lowering berries and Sitrus on the way, only if the route already passes the patches. Milotic is the only 100% evolution that needs conditions; a Master contest win (SY-27) is the other reason to cook.
- **Dedicated source.** S001 (cooking math, effects, vendors), S084 (berries), S110 (contest use).

## SY-19 Money and items (Amulet Coin, Pickup, Honey Gather, Game Corner, shops)

- **Prize money (S001 `src/battle/battle_script.c:3646`).** Trainer battle payout = level of the **last Pokémon in the trainer's party** x 4 x the trainer class multiplier (e.g. Youngster 4, Hiker 8, Cyclist 8, Ace Trainer 15, Veteran 20, Rich Boy 40, Gentleman and Socialite 50, Champion 50, Young Couple 16, Double Team 30) x2 for double battles (x1 for tag battles). Class table: S001 `include/data/trainer_class_prize_mul.h`.
- **Amulet Coin.** Hold it on any battling Pokémon: **double** prize money (and Pay Day coins). Found in Amity Square, Hearthome (needs a Pokémon in the "cute" list as lead; S002, S003, `res/field/maps/amity_square/events.json`).
- **Pokémon Lottery, Game Corner, Veilstone store.** Jubilife TV lottery: daily ID match; one prize per day (Ultra Ball, PP Up, Exp. Share, Max Revive, Master Ball for 1 to 5 matching digits) (S077, S002). The Veilstone Game Corner exists in the US game (coins are bought with money): its prize exchange sells TM10 Hidden Power, TM13 Ice Beam, TM24 Thunderbolt, TM35 Flamethrower, TM44 Rest, TM58 Endure, TM64 Explosion, TM68 Giga Impact, TM74 Gyro Ball, TM75 Swords Dance and, at 1,000 coins each, Silk Scarf, Wide Lens, Zoom Lens and Metronome (S003 item notes [S007]); S076 lists more Game Corner exchange TMs. Veilstone Department Store: TMs on 3F, vitamins on 2F, berries and Poffins on B1F, furniture on 4F.
- **Pickup.** Ability on Aipom, Ambipom, Linoone, Zigzagoon, Meowth, Munchlax, Pachirisu, Phanpy, Teddiursa: after each battle, a Pokémon with no item has a **1 in 10** chance to pick one up; the table slides by level band, with the top items (Rare Candy... at level 11 to 20; Max Elixir 3 percent and Leftovers/TM26 1 percent at level 91 to 100). Dusk/Shiny/Dawn Stone sit in the common table at higher bands. (S001 `include/data/pickup.h`, `battle_script.c:7790`; S003 OI004.)
- **Honey Gather.** Combee only: chance of Honey after a battle = 5 percent x (level band 1 to 10), so level 11 to 20 is 10 percent, capped at 50 percent (S001 `battle_script.c:7770`).
- **Efficient use.** Money is only a means. Big costs are Rare Candies (no), vitamins (use BP instead), Max Revives, Poké Balls for hunting, Resort House furniture (decorative, outside the 100% scope) and **Poffins**. A reasonable money plan is E4 and Café rematches (SY-22/23) with Amulet Coin, see RT-19.
- **Dedicated source.** S001 (prize and Pickup code), S077 (items), S075.

## SY-20 Battle Frontier

- **Unlock.** After the Hall of Fame: win the National Dex from Rowan/Oak, then board the south boatman at Snowpoint with Cynthia's blessing to the Fight Area; the first fight is a forced double battle with Volkner and Flint alongside your rival; talk to the Battle Park to get the Frontier Pass (stored in the Battle Recorder). Trainers on Routes 225 and 230 block leaving until the National Dex is obtained (S003 WE001, S016; S054). [S054, S062]
- **Five facilities, five Brains.** Each has its own record and a **silver print** (first win) and **gold print** (second win) from the facility's Frontier Brain (S055).
  | Facility | Silver (streak battle) | Gold | Brain |
  |---|---|---|---|
  | Battle Tower | 21st win in a row | 49th | Palmer |
  | Battle Factory | 21 | 49 | Thorton |
  | Battle Arcade | 21 | 49 | Dahlia |
  | Battle Castle | 21 | 49 | Darach |
  | Battle Hall | **50 wins in a row** | **170 wins in a row** (Singles only; a loss resets it) | Argenta |
  Streak numbers are fixed in the code (`include/constants/battle_frontier.h`: FACTORY/CASTLE/ARCADE silver 21, gold 49; HALL silver 50, gold 170). The Drayano note says 60 for Hall silver; the code says 50. Only the Singles challenge awards Hall prints (S001 `src/overlay104/frscrcmd_battle_hall.c:262-270`). [S001; S063; S003 WE011-016]
- **Rounds.** 7 battles per round (Hall: 10). A challenge can be saved and resumed (the code stores the streak). The Tower heals your team between battles; the Castle does not (use Castle Points, S003 WE011-016). Single mode is 3v3 (Hall: 1v1; Tower doubles 4v4), and **Brains appear only in Single mode** at the 21st and 49th battle (Hall: the 50th and 170th).
- **Rules (S001 `src/pokemon.c:4986`, `src/battle_regulation_validation.c`, S078).**
  - Level 50 mode: every Pokémon is scaled to level 50; Open Level mode: the opponents match your highest level (Tower, Factory, Hall; the Castle and Arcade are fixed at Level 50 in the code `CASTLE_MAX_LEVEL`/`ARCADE_MAX_LEVEL` 50).
  - **No two Pokémon of the same species and no two with the same held item** (`BT_FUNC_CHECK_DUPLICATE_SPECIES_AND_HELD_ITEMS`); eggs not allowed.
  - **Banned species (18):** Mewtwo, Mew, Lugia, Ho-Oh, Celebi, Kyogre, Groudon, Rayquaza, Jirachi, Deoxys, Dialga, Palkia, Giratina, Phione, Manaphy, Darkrai, Shaymin, Arceus (S001 `src/pokemon.c:4994`). Rotom's appliance forms are also banned (S003). Legal and relevant: Heatran, Cresselia, Uxie, Mesprit, Azelf, Articuno, Zapdos, Moltres.
  - All battles are Set mode. No EXP, money, or Dex entries; held items are consumed only for that battle (Factory uses rentals; Arcade removes items).
- **What opponents bring.** Opponents' IVs rise with their trainer number: IV values scale in steps from 3 up to 31 (S001 `src/battle_tower.c:966`), and each set spreads 510 EVs across its flagged stats (S001 `src/battle_tower_trainers.c:340`). Brains' sets (S001 `res/trainers/frontier/data` and `pokemon`):
  - Palmer silver: Rhyperior (Adamant, Focus Band; Rock Wrecker/Earthquake/Crunch/Roar), Milotic (Modest, Shell Bell; Surf/Ice Beam/Attract/Hypnosis), Dragonite (Adamant, Lum Berry; Dragon Claw/Aerial Ace/Thunder Wave/Dragon Dance). Palmer gold: Heatran (Quiet, Focus Sash; Magma Storm/Flash Cannon/Earth Power/Explosion), Cresselia (Modest, Leftovers; Psychic/Ice Beam/Signal Beam/Moonlight), Regigigas (Adamant, Brightpowder; Crush Grip/Earthquake/Stone Edge/Drain Punch).
  - Dahlia silver: Medicham, Ludicolo, Dusknoir; gold: Blaziken, Togekiss, Zapdos.
  - Darach silver: Empoleon, Staraptor, Houndoom (two move variants each); gold: Empoleon, Gallade, Entei (two variants each).
  - Thorton (Factory) and Argenta (Hall) use pools from the facility, not fixed sets.
- **BP income (S001 BP tables).** BP per round at the round's end (single mode); the Brain battle awards 20 BP. Tower: rounds 1 to 7+ give 3, 3, 4, 4, 5, 5, 7. Arcade: 2, 2, 2, 2, 4, 4, 5, 6. Castle: 3, 3, 4, 4, 5, 5, 7, 7. Factory: 5, 5, 5, 5, 7, 7, 8, 9. Hall rounds 1 to 18: 1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 6, 6, 8, 8, 10, 10, 12. Details of the round index at silver/gold in `rates.md` RT-20.
- **Battle Tower multi/wireless modes** need partners (Riley, Marley, Cheryl, Buck, Mira in the Double and Multi partner lists, S003 WE011) or other players; Wi-Fi is unavailable.
- **Efficient use.** Single mode in Tower, Castle, Arcade and Factory for the prints; Hall for 170 wins. Build a **dedicated Level 50 Frontier team** (see `endgame.md`). Use Factory rentals for the Factory prints (no team required). The Battle Recorder (Jubilife) stores records.
- **Dedicated source.** S054 to S057, S062 to S067, S078 (Serebii Tower and Frontier); S001 (all numbers).

## SY-21 Battle Points and the Frontier shop

- **BP.** The Frontier currency. Prices (S001 `src/scrcmd_battle_tower.c:466`, `src/overlay007/shop_menu.c:1338`): vitamins (HP Up, Protein, Iron, Zinc, Carbos, Calcium) 1 BP each; Power items, Toxic Orb, Flame Orb 16; White Herb, Power Herb 32; Brightpowder, Choice Band, Choice Scarf, Focus Band, Focus Sash, Scope Lens, Muscle Band, Razor Claw, Razor Fang, Rare Candy 48. TMs: TM06 Toxic, TM73 Thunder Wave, TM61 Will-O-Wisp, TM45 Attract 32; TM40 Aerial Ace, TM31 Brick Break 40; TM08 Bulk Up, TM04 Calm Mind 48; TM81 X-Scissor, TM30 Shadow Ball, TM53 Energy Ball 64; TM36 Sludge Bomb, TM59 Dragon Pulse, TM71 Stone Edge, TM26 Earthquake 80. (Choice Specs is sold in Celestic Town, not the BP shop, per S003.)
- **Scratch-off cards** (a third stall) pay in items; not tracked.
- **Efficient use.** Buy vitamins first (cheap); then Power items needed for EV training; then the Choice item for each attacker; TMs after. See `endgame.md` EG-05 for the full shopping list and `rates.md` RT-20.
- **Dedicated source.** S001 (price table), S078, S062.

## SY-22 Battleground and the Top Trainer Café, rival's weekend fight

- **Unlock.** After the Stark Mountain mission (Charon arrested, Heatran quest): talk to Buck at the locked house in the Survival Area; it becomes the Top Trainer Café (S003 WE010, WE020; S074). Buck's grandfather must also be talked to or Heatran will not appear (S002).
- **How it works.** Three or four of the 13 trainers appear each day, one fight each per day: 8 gym leaders and 5 partners (Cheryl, Mira, Riley, Marley, Buck). Teams of five at levels 61 to 66; (e.g. Roark ends Tyranitar 65). Full list in S074 and the decomp (S001 `bosses.md`). Win **50** Café trainers to unlock the Reception Set in the Resort House. [S003 WE020]
- **Weekend rival.** On Saturday and Sunday the rival battles outside the Café; levels start at 65 (his team ends with Pokémon around 65) and scale up to **85** with the E4 rematch count (S001 `bosses.md`: Survival Area 1 max 65, Survival Area 2 max 85). Trainer data decides what is active. [S003]
- **Efficient use.** A good source of EXP and money at ~Lv 61 to 66; use it only as part of the schedule, not as a standalone grind.
- **Dedicated source.** S074 (Serebii Café), S001.

## SY-23 Rematch systems (gym, Elite Four, Vs. Seeker, Pokémon Center battles)

- **Vs. Seeker.** Key item from the rival/Dawn on Route 207 (S001 `route_207/scripts.s`, flag level 1). Uses a 100-step battery: charge by walking 100 steps, then use it to make trainers in a 7-tile radius rematch-ready for the next 100 steps; each trainer has a 50 percent chance to be ready (S001 `src/overlay005/vs_seeker.c`: `VS_SEEKER_REMATCH_CHANCE 50`, `VS_SEEKER_MAX_NUM_ACTIVE_STEPS 100`). Rematch tiers unlock as you progress: 1 (item), 2 (Celestic Town), 3 (Spear Pillar), 4 (Hall of Fame), 5 (Stark Mountain). Higher tiers = stronger rematch teams, up to 6 rematches per trainer.
- **Gym leaders' rematches.** After the National Dex, each gym leader (Roark 65, Gardenia 65, Fantina 65, Maylene 66, Wake 65, Byron 65, Candice 65, Volkner 65 top level) can be rematched; Volkner and Flint are forced in the Fight Area first (S001 `bosses.md`; S003 WE019).
- **Elite Four rematch.** After the National Dex and the Volkner/Flint scene, rematch the Elite Four and Cynthia any time: same teams at +16 levels (Aaron 69, Bertha 71, Flint 73, Lucian 75, Cynthia 78). Better EXP and money (E4 class multiplier 30, Champion 50: about 8,300 to 9,000 each and 15,600 for Cynthia before an Amulet Coin) (S001 `bosses.md`, `trainer_class_prize_mul.h`; S003 WE019). 10 victories unlock the Piano in the Resort House.
- **Pokémon Center daily trainers (S001 `res/field/scripts/pokemon_center_daily_trainers.s`).** They appear only once you hold the Vs. Seeker (tier 1). Each trainer fights once per day (flag cleared at midnight, no item reward in the script, only prize money) and their team is the rematch tier of the highest Vs. Seeker level you have. Weekday (the Deck clock) decides the town:

  | Day | Grace (6 Clefairy) | Kinsey and Tevin (single each) | Lee | Roxy and Oli (double) | Ariel | Arturo |
  |---|---|---|---|---|---|---|
  | Sun | Snowpoint | Fight Area | Hearthome | Eterna | Resort Area | Pastoria |
  | Mon | Pastoria | Jubilife | Celestic | Eterna | Floaroma | Canalave |
  | Tue | Oreburgh | Hearthome | Pastoria | Eterna | Solaceon | Canalave |
  | Wed | none | Jubilife | Celestic | Veilstone | Resort Area | Pastoria |
  | Thu | Oreburgh | Jubilife | Pastoria | Veilstone | Floaroma | Sunyshore |
  | Fri | Pastoria | Hearthome | Celestic | Veilstone | Solaceon | Sunyshore |
  | Sat | Snowpoint | Fight Area | Hearthome | Eterna | Resort Area | Pastoria |

  First-tier and top-tier teams (levels from the S001 trainer data): Grace Clefairy x2 Lv 21 to x6 Lv 53; Kinsey Shinx and Drifloon 22 to Drifblim and Luxray 57; Tevin Mime Jr. and Machop 20/22 to Magneton x2, Mr. Mime and Machamp 54 to 57; Lee Mime Jr. 23 to Mr. Mime, Alakazam and Ambipom 56; Roxy and Oli Magnemite and Ralts 23 to Magnezone and Gardevoir 59 (a double battle: two able Pokémon needed, otherwise they refuse); Ariel Pichu and 2 Pikachu 19 to Pichu, Pikachu, Raichu 55; Arturo Kricketune 23 to 59. Because none gives items, they are only a money/EXP side loop.
- **Efficient use.** The E4 rematch is the single best money and EXP loop in the game after the story: one run is 5 fights. See `rates.md` RT-19. Gym leader rematches are 5-Pokémon teams at about Lv 65.
- **Dedicated source.** S001 (VS Seeker code, daily-trainer script), S075.

## SY-24 Pokédex, Pal Park, GBA slot and what one cartridge cannot do

- **Sinnoh Dex.** 210 species; "seen" counts for the Dex; the number you have **seen** gates Exp. Share (35) and the National Dex (210 seen, all Sinnoh) (S001 Pokédex code). Some species are only "seen" by a person (Manaphy via the Mr. Backlot picture book; Unown in the Solaceon Ruins innermost room; Rotom in the Old Chateau) (S058, S002, S003).
- **National Dex.** Professor Oak in Sandgem after the 210-seen condition. Opens swarms, Poké Radar, Trophy Garden dailies, Great Marsh extras, Pal Park, Fight Area and post-game legends. The **National Dex diploma** needs 482 caught (all but Mew, Lugia, Ho-Oh, Celebi, Jirachi, Deoxys, Phione, Manaphy, Darkrai, Shaymin, Arceus) (S001 `src/pokedex.c`), not achievable on one cartridge.
- **Pal Park (Route 221).** Imports GBA-cartridge Pokémon (Ruby, Sapphire, Emerald, FireRed, LeafGreen) via the DS second slot, 6 per day per game (S075). **GBA-slot encounters** (Ruby, Sapphire, Emerald, FireRed, LeafGreen) add 31 species (S050). Neither works in the owner's emulator setup, so Gen I to III-only species and the GBA-slot species are excluded (`coverage-research.md` groups A and B).
- **Excluded in the owner's 100%:** trade evolutions and their items (SY-07), Regirock/Regice/Registeel and Regigigas, Manaphy and Phione, Darkrai, Shaymin, Arceus (event-only), and Spiritomb (needs 32 other players, SY-17).
- **Dedicated source.** S058, S050, S001.

## SY-25 Distortion World and Turnback Cave

- **Story use.** The Distortion World is part of the Spear Pillar/Giratina story: platforms that move with arrow tiles, Strength boulders, you plus Cynthia chasing Cyrus (Cyrus's team 45 to 48) to Giratina (Lv 47) (S080). Giratina can be caught on the first visit; if it is defeated instead it appears again in Turnback Cave.
- **Post-game.** Turnback Cave opens after the Elite Four: randomised rooms, three pillars, a path to a second Distortion World area where the **Griseous Orb** is found (S003 WE036). Hold the Orb to keep Giratina in Origin Forme outside the Distortion World (the Orb is the only difference; the Frontier bans Giratina anyway).
- **Efficient use.** Do not retry rooms; the cave is optional; its only 100% item is the Orb (a collectible).
- **Dedicated source.** S080.

## SY-26 Day/night and the weekday calendar

- **Time bands (S001 `src/rtc.c:145`).** 0:00 to 3:59 late night, 4:00 to 9:59 morning, 10:00 to 16:59 day, 17:00 to 19:59 twilight (evening), 20:00 to 23:59 night. Encounter tables have separate day and night species (digest `enc day` and `enc night`); night evolutions (Umbreon, Chingling to Chimecho) and Rotom (Old Chateau, 20:00 to 03:59) depend on it.
- **Weekday events.** Drifloon on Fridays at Valley Windworks; Rival fight Saturday/Sunday; Pokémon Center trainers by weekday (SY-23); Sunyshore ribbons by weekday (S075); Joggers and policemen by time of day.
- **Efficient use.** The guide's step texts give a time-of-day or weekday plainly; the Deck's clock decides (PD-05).
- **Dedicated source.** S001 (rtc.c), S075.

## SY-27 Super Contests (Hearthome Contest Hall)

- **What they are.** Super Contests in the Hearthome Super Contest Hall: four ranks (Normal, Great, Ultra, Master) times five categories (Cool, Beauty, Cute, Smart, Tough), official contests with three computer opponents plus you and three judges. No badge or Hall of Fame check turned up in the receptionist and lobby scripts (S001 `res/field/scripts/contests.s`, `contest_hall_lobby`); a Hearthome resident walks you to the Hall on your first visit. Practice rooms and link contests give no ribbon progress; only the official receptionist counts for the Trainer Card star.
- **Entry rule.** The entrant must not be an Egg, must have HP, and must know at least 2 moves. For a rank, it needs at least as many ribbons **in that same category** as the rank's index: Normal 0, Great 1, Ultra 2, Master 3 (S001 `src/applications/party_menu/main.c:1127-1160`). So one Pokémon must win Normal, Great, Ultra, then Master in one category: four wins in a row of ranks, with a win needed in each.
- **Three rounds (S110, S111).** Visual: score in hearts = condition hearts (0 to 8) plus dress-up hearts (0 to 4). Dance: touch the four-button rhythm for 1 point per Good and 2 per Excellent (max 48, or 64 with four steps). Acting: four rounds of moves, each aimed at one of three judges; judge voltage rises one star for a move of the contest's type and falls for a wrong type; the fifth star pays +5 hearts (+8 from the head judge); spare hearts +3, +2, +1 or 0 by how many entrants chose the same judge; the same move cannot be repeated in a row (a few moves allow two uses). Each round's scores are rescaled so the best entrant gets 33, then added; the highest sum wins and a tie is broken at random (S110).
- **Condition hearts (S001 `src/overlay017/ov17_0223F118.c:285-300`, thresholds `src/unk_02094EDC.c:933-960`).** Score = primary condition + (the two neighbouring conditions + sheen) / 2, times 1.10 if the Pokémon holds the primary colour's scarf or 1.05 for a neighbour colour. The wheel: Cool (neighbours Beauty and Tough), Beauty (Cool, Cute), Cute (Beauty, Smart), Smart (Cute, Tough), Tough (Smart, Cool); scarves Red Cool, Blue Beauty, Pink Cute, Green Smart, Yellow Tough. Minimum score for 1 to 8 hearts: Normal 10 to 80 in steps of 10; Great 90 and 110 up to 230; Ultra 170, 200 up to 380; Master 320, 360, 400, 440, 480, 520, 560, 600. Dress-up (S111): the 60-second theme dress-up allows 5, 10, 15, 20 accessories by rank, for 0 to 4 pink hearts per rank (Master: 1 to 9 points = 1 heart, 10 to 19 = 2, 20 to 29 = 3, 30 to 40 = 4); accessories won on a first victory in each category and rank feed the next rank.
- **How strong the opponents are (S112).** Across the 20 Master Rank opponents the best condition result in a category is 6 hearts (5 for Smart); after the Hall of Fame one of Fantina, Johanna or Jasmine is added to every Master contest and the last five opponents of each rank join. Worked reference (arithmetic mine): with neutral nature and 13 vendor Poffins, 8 Spicy-Dry and 5 Spicy-Sour give Cool 255, Beauty 255, Tough 160, sheen 255 (cost ₽83,200, SY-18); a Master Cool contest scores 255 + (255 + 160 + 255) / 2 = 590, 7 hearts, and 649 with the Red Scarf, 8 hearts, ahead of every opponent in the visual round. Getting the dance and acting rounds right then decides the win. Hearts of all five conditions all at once cannot be done with vendor Poffins because sheen runs out first; cooked Poffins (flavour up to 99, smoothness floor 15) are the route for that.
- **What it feeds.** (1) **Trainer Card star 4 of 5:** a win in an official Master Rank contest in any one category sets the star flag (S001 `src/contest.c:1553-1557`, `src/trainer_case.c:128`; EG-12). (2) Contest ribbons: 5 categories x 4 ranks = 20 Super Contest ribbons per Pokémon. The RetroAchievements base set has "Obtain every Contest Ribbon on a single Pokémon" (S070, 3.55 percent unlock rate), which needs all 20 on one Pokémon; it is optional and not part of the star.
- **Efficient use.** Optional. Do the star late (post-game) once a strong Pokémon, scarf and Poffins exist; one category reaches the star in four contests. The 20-ribbon version is a long extra: add it only if the owner wants that achievement. RT-27 gives a planning budget.
- **Dedicated source.** S001, S110 (Bulbapedia Super Contest), S111 (Visual Competition), S112 (opponents), S079 (Serebii overview).

## SY-28 Legendary and one-time encounters (soft-reset handling)

- **What they are.** Single-use Pokémon: Giratina (mandatory story, Lv 47), Uxie/Azelf (Lv 50, static), Mesprit (roams), Heatran (Lv 50), Cresselia (roams, Lv 50), Dialga/Palkia (Lv 70), Articuno/Zapdos/Moltres (roam, Lv 60), gifts (Eevee Lv 20, Porygon Lv 25, fossils), eggs (Togepi, Riolu), Drifloon, Rotom (Lv 20, night), Spiritomb (excluded). Event-only (excluded): Regirock/Regice/Registeel, Regigigas, Manaphy, Darkrai, Shaymin, Arceus. [S044, S045, `coverage-research.md` section 5]
- **Soft-reset policy (intake).** Optional, skippable steps: save right before the encounter, check nature/IVs (via the Summary and the Pokétch/NPC checks the guide gives), and if not good soft reset (L + R + Start + Select, or the emulator core's Restart) and repeat. Never to undo a lost battle. Each step needs a concrete done condition and a fallback ("keep the first catch").
- **Roamers.** Mesprit, Cresselia, Articuno, Zapdos and Moltres roam after you meet them; the Pokétch **Marking Map** shows where. Use Mean Look/False Swipe/Sleep and Dusk/Quick Balls; Master Ball (Galactic HQ, lottery) can be used (S003, S044, S045). **Reset before the encounter that starts the roaming** (talking to Oak in Eterna for the three birds; the sailor on Fullmoon Island for Cresselia) because their stats are rolled at release (S003 WE027/WE028).
- **Heatran.** Needs the Café sequence first (SY-22) then the dark Back Room of Stark Mountain; bring Dusk Balls (S003 WE010, S044).
- **Dialga/Palkia.** National Dex not needed per S003 (but the Orbs and elder are); requires the Hall of Fame, both Orbs from Mt. Coronet (found in the water area on 4F), and Strength and Rock Climb; Dialga then Palkia are caught in sequence, both Lv 70 (S003 WE030, S002).
- **Respawn after each Hall of Fame (S001 `res/field/maps/pokemon_league_hall_of_fame/scripts.s:123-144`).** Every new Hall of Fame entry resets, if not yet caught: Dialga and Palkia (Spear Pillar), Azelf (Valor), Uxie (Acuity), Giratina (Turnback Cave), Heatran (only after you spoke to Buck at the Battleground) and Regigigas (only with the National Dex on; still excluded). Mesprit, Cresselia, Articuno, Zapdos and Moltres return only if they were knocked out (state 'defeated'), not if they fled and are still roaming. So a missed or fainted static is never lost, at the cost of another Elite Four run.
- **Efficient use.** Ten to thirty soft resets for a decent nature is plenty; RT-26 sets the budget. Catch rates (S003 OI006): birds 3, Heatran 3, Cresselia ~3, Uxie/Mesprit/Azelf 3, Dialga/Palkia 30, Giratina 3.
- **Dedicated source.** S044, S045 (Serebii legends and roamers), S001.

## SY-29 Resort Area villa (Resort House) and Ribbon Society

- **What it is.** The Resort Area is the post-game beach town past the Fight Area (routes 225 to 230, `stages.md` ST-49/ST-50). At the villa door a schoolboy gives you the house for free (S001 `res/field/maps/resort_area/scripts.s:105-140`) and the first entry gives the Table at ₽0. After that you order furniture from the schoolboy or the order form inside (`res/field/maps/villa/scripts.s:1558-1600`); delivery is immediate and there is no daily limit. The Ribbon Society mansion needs one Pokémon with 10 ribbons (S003 WE007).
- **Prices and conditions (S001 `villa/scripts.s:1687-1820` and `2070-2150`; conditions `src/overlay005/ov5_021F6454.c:741-820`).**

  | Furniture | Price | Needs |
  |---|---|---|
  | Table | free | first entry |
  | Big Sofa | 120,000 | none |
  | Small Sofa | 90,000 | none |
  | Bed | 187,000 | none |
  | Night Table | 58,000 | none |
  | TV | 220,000 | none |
  | Audio System | 160,000 | none |
  | Bookshelf | 150,000 | none |
  | Rack | 127,000 | none |
  | Houseplant | 120,000 | none |
  | PC Desk | 168,000 | none |
  | Music Box | 25,300 | Rack owned |
  | Pokémon Bust | 150,000 | at least 1 win in each of Battle Tower, Factory, Castle, Hall and Arcade |
  | Pokémon Bust (silver) | 150,000 | one silver print received from any Frontier Brain (print state at least 2) |
  | Piano | 146,700 | Hall of Fame entered 10 times |
  | Guest Set | 208,000 | 50 Battleground trainer battles started |
  | Wall Clock | 52,000 | 50 berries planted |
  | Masterpiece | 140,000 | 30 Eggs hatched |
  | Tea Set | 108,000 | Guest Set owned |
  | Chandelier | 120,000 | 300,000 steps |

  The earlier note that Statue 1 needs a silver print and Statue 2 all five facilities had them the wrong way round; the code above is used. The 20 pieces total **₽2,500,000**.
- **The achievement.** The RetroAchievements base set has "Buy every piece of furniture for your Resort Area Villa" (S070, 2.40 percent unlock rate); the script also counts it for the trainer score (`villa/scripts.s:1515-1519`). It needs the money plus the five count conditions: 10 Hall of Fame entries (the E4 rematch loop, SY-23), 50 Battleground battles, 50 berries planted, 30 Eggs hatched, 300,000 steps (the steps and Eggs come from the breeding walk, SY-06), one win in each Frontier facility and one silver print. Two of those (10 Hall of Fame entries, 300,000 steps) are the long poles.
- **Use.** Visitors are cosmetic (the rival, gym leaders, Cynthia with the Piano and so on arrive at random and are more likely as you own more furniture; `src/system_vars.c:376-417`). Nothing here is in the 100 percent scope except that achievement.
- **Dedicated source.** S001, S070, S003 notes (WE033).

## SY-30 Trainer Card, stars and diplomas

- **Trainer Card.** Gets a star for each of five conditions (S001 `src/trainer_case.c:104`): (1) game completed (Hall of Fame); (2) National Dex completed (482 caught, SY-24); (3) Battle Tower streak of **100** or more in any mode (single, double, multi, link multi or Wi-Fi); (4) Master Rank contest win in any of the five categories; (5) Platinum base flag in the Underground (50 flags, other players). Stars 2 and 5 cannot be reached with one cartridge; star 3 is a pure Frontier achievement; star 4 is Contest Master (SY-27).
- **Diplomas.** Sinnoh diploma (210 seen), National diploma (482 caught).
- **Efficient use.** See `endgame.md` EG-12.
- **Dedicated source.** S001, S060, S068.

## SY-31 Game options and menus

- **Options (S001 `src/game_options.c`, `include/constants/game_options.h`, menu `src/applications/options_menu.c`).** Six settings, default first:
  - Text speed: Normal (4 frames per letter), Slow (8), Fast (1). Link battles always use Fast.
  - Sound: Stereo or Mono.
  - Battle scene: On or Off. Off skips the move animations; link battles ignore it (`src/battle/battle_system.c:880-890`). Does not change rules or catching.
  - Battle style: Shift or Set. Set removes the free "change Pokémon?" prompt after you KO a trainer's Pokémon. The guide uses **Set**.
  - Button mode: Normal; Start = X; L = A.
  - Window frame: 20 frames, frame 1 default.
- **Not here:** Platinum has no difficulty setting (`difficulty.md` DF-01/DF-02).
- **Efficient use.** Set text speed to Fast, Battle scene to Off and Battle style to Set on day one; they save thousands of button presses over a 100 percent run and change no outcome.
- **Dedicated source.** S001.

---

## Systems without a dedicated source beyond the walkthroughs and code

- None open. SY-18, SY-27, SY-29 and SY-31 were brought to the level of the others from S001 data and S110 to S112 on 2026-12-13. Remaining gaps: the Dance and Acting scores a Master-rank win typically needs (sources describe them qualitatively; the opponents sit in S001 `src/unk_02094EDC.c` and its data, not decoded), and the exact berry flavour and smoothness numbers (S001 `src/berry_data.c`, not read; cooking use only needs the rules above).

## Sources added in this file (S071 to S087, S110 to S112)

| ID | URL | Title | Accessed | Covers |
|---|---|---|---|---|
| S071 | https://www.serebii.net/platinum/movetutors.shtml | Platinum Move Tutors | 2026-12-13 | Tutor locations, move lists |
| S072 | https://www.serebii.net/platinum/poketch.shtml | Pokétch | 2026-12-13 | 25 apps and unlocks |
| S073 | https://www.serebii.net/platinum/underground.shtml | Sinnoh Underground | 2026-12-13 | Items, fossils, flags |
| S074 | https://www.serebii.net/platinum/toptrainercafe.shtml | Top Trainer Café | 2026-12-13 | Café teams |
| S075 | https://www.serebii.net/platinum/dailyevent.shtml | Daily and weekly events | 2026-12-13 | Daily gifts, weekday trainers |
| S076 | https://www.serebii.net/platinum/tmhm.shtml | TMs and HMs | 2026-12-13 | TM/HM list and locations |
| S077 | https://www.serebii.net/platinum/items.shtml | Items | 2026-12-13 | Lucky Egg, Exp. Share, Amulet Coin, Soothe Bell locations |
| S078 | https://www.serebii.net/platinum/battletower.shtml ; https://www.serebii.net/platinum/battlefrontier.shtml | Battle Tower; Battle Frontier | 2026-12-13 | Tower modes, Brain teams, facilities |
| S079 | https://www.serebii.net/platinum/supercontests.shtml | Super Contests | 2026-12-13 | Contest structure |
| S080 | https://www.serebii.net/platinum/tornworld.shtml | Distortion World | 2026-12-13 | Distortion World, Turnback Cave |
| S081 | https://www.serebii.net/games/evs.shtml | Effort Values | 2026-12-13 | EV rules |
| S082 | https://www.serebii.net/games/exp.shtml | Experience | 2026-12-13 | Growth rates, Gen IV formula |
| S083 | https://www.serebii.net/games/happiness.shtml | Happiness | 2026-12-13 | Happiness basics (later-gen table) |
| S084 | https://www.serebii.net/games/berrygrowing.shtml | Berry growing | 2026-12-13 | Soil, mulch |
| S085 | https://www.serebii.net/games/damage.shtml | Damage calculation | 2026-12-13 | Damage formula, STAB |
| S086 | https://www.serebii.net/games/pokerus.shtml | Pokérus | 2026-12-13 | Pokérus basics |
| S087 | https://www.serebii.net/games/breed.shtml ; https://www.serebii.net/games/natures.shtml | Breeding; Natures | 2026-12-13 | Egg groups, compatibility rates, nature rule |
| S110 | https://bulbapedia.bulbagarden.net/wiki/Super_Contest | Pokémon Super Contest | 2026-12-13 | Rounds, scoring, rewards, post-game opponents (built-in browser) |
| S111 | https://bulbapedia.bulbagarden.net/wiki/Visual_Competition | Visual Competition | 2026-12-13 | Condition formula, hearts table, accessory counts (condition table cross-checked against S001) |
| S112 | https://bulbapedia.bulbagarden.net/wiki/List_of_Contest_opponents_(Generation_IV) | List of Contest opponents (Generation IV) | 2026-12-13 | Opponent condition hearts per rank (maximum read per category) |

Page-level evidence for S071 to S087 is the page itself (single-page captures kept privately under `source-notes/` only as extracted text during the session; not preserved). The Serebii "mechanics" pages describe later generations in places; every number used for Gen IV was checked against the decompilation (S001), and where they differ the code is used. Serebii fetched with curl and a browser User-Agent; no blocking was met.
