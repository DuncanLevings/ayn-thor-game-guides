# Endgame — Pokémon Platinum (US)

What "strongest possible state" means in this pack, and the efficient route to it. Written 2026-12-13, original wording. Systems it relies on are in `systems.md` (SY-xx); budgets are in `rates.md` (RT-xx). Source IDs: S001 to S069 in `source-manifest.md` / `coverage-research.md`; S071 to S087 in `systems.md`; S088 to S089 at the end of this file. S001 paths are in the private decompilation capture. Owner scope from `intake.md`: max difficulty = Battle Style Set only, no self-imposed rules, sensible levelling (never brute-force overlevelling); 100% = story + post-game, obtainable National Dex, every Frontier **gold** print, every **reachable** Trainer Card star, every legendary that one cartridge can give; breeding and EV/IV work are **optional skippable** grinds; soft-resetting one-time Pokémon is allowed as optional skippable steps.

Plain summary: there is no level 100 target and no required "perfect" team. The game's last real tests are the five Frontier Brains, so the endgame is **a six-Pokémon Level 50 Frontier team that can win streaks of 49 (and 100 for a star) under Set rules**, plus finishing the Pokédex and collection goals. Every part of that team's polish (EV spread, IVs, natures) is optional and skippable with a stated cost.

---

## EG-01 What the final state contains

1. **Story and post-game cleared:** Hall of Fame (Cynthia), Team Galactic arc including Stark Mountain, Distortion World, National Dex obtained (Oak), Fight Area opened.
2. **Legendaries (every one one cartridge can give):** Giratina (story), Uxie, Mesprit, Azelf, Heatran, Cresselia, Dialga, Palkia, Articuno, Zapdos, Moltres. Excluded for cause: Regirock, Regice, Registeel, Regigigas (need the 2008/09 event Regigigas), Darkrai, Shaymin, Arceus, Manaphy, Phione (events), Spiritomb (needs 32 other players), Mew/Lugia/etc. (other games). See `coverage-research.md` section 5 and SY-17.
3. **Battle Frontier:** the **gold print of all five facilities**: Battle Tower, Battle Factory, Battle Arcade, Battle Castle, Battle Hall (silver prints come on the way). SY-20.
4. **Trainer Card stars the cartridge can give: 3 of 5.** Hall of Fame; a Battle Tower streak of 100 (any mode); a Master Rank Super Contest win. The National Dex star and the Underground Platinum-flag star cannot be earned alone (EG-12).
5. **Pokédex:** every species one cartridge can give (about 376 to 377; see EG-13).
6. **Strongest team state (optional polish):** six Level 50-ready Pokémon with up to 252/252/4 EVs, 31 IVs in the stats that matter and a fitting nature (EG-03 to EG-07). Skipping any of that polish does not block a print; it lowers the odds per streak, and the step's fallback says what to do instead (try again, use Factory rentals, use a different Pokémon).

## EG-02 The Frontier ruleset every team must satisfy

(From SY-20; code: S001 `src/pokemon.c:4986` banlist, `src/scrcmd_battle_tower.c:125` duplicate check, `src/overlay104`, `include/constants/battle_frontier.h`.)

- **Six Pokémon at most in the party; three are picked per Single battle** (Tower: three of your team, Double four). Hall uses **one** Pokémon (two in Doubles, same species). Factory: rentals only.
- **No duplicate species, no duplicate held items** in the picked team (Tower check). Eggs are not allowed.
- **18 banned species:** Mewtwo, Mew, Lugia, Ho-Oh, Celebi, Kyogre, Groudon, Rayquaza, Jirachi, Deoxys, Dialga, Palkia, Giratina, Phione, Manaphy, Darkrai, Shaymin, Arceus; Rotom's appliance forms also banned (S003). **Allowed:** Heatran, Cresselia, Uxie, Mesprit, Azelf, Articuno, Zapdos, Moltres.
- **Level 50 mode** (the default for prints) scales every Pokémon down to 50; **Open Level** lets opponents match your highest level (not needed). Castle and Arcade are fixed at 50 in the code (`CASTLE_MAX_LEVEL`, `ARCADE_MAX_LEVEL`).
- **Set battles only.** No EXP, money or Pokédex entries; items you hold are restored after battle.
- **Opposing Pokémon are fully EV-trained** (510 EVs spread over their 2 to 3 flagged stats) with **IVs that rise with the trainer's number**: roughly 3, 6, 9, 12, 15, 18, 21 for the earlier trainer bands and 31 for the highest (S001 `src/battle_tower.c:966`, `src/battle_tower_trainers.c:340`). The Brain sets are exact (SY-20).

## EG-03 Stat targets for a Level 50 Frontier Pokémon

Level 50 stat formula (SY-02): HP = floor((2*base + IV + floor(EV/4)) / 2) + 60; other stats = floor((2*base + IV + floor(EV/4)) / 2) + 5, then x1.1 or x0.9 for nature.

- **EV target: 252 / 252 / 4 (510 total).** At Level 50, 252 EVs = +31 stat points; 4 EVs = +1. Never put EVs past 252 in a stat (the 255 cap in the code buys nothing more). Vitamins stop at 100 EVs per stat.
- **IV target: 31** in the stats the Pokémon relies on. At Level 50, 31 IV = +15 points over 0 IV. 31 in Speed matters most (it decides who moves first); Attack IV can stay random on pure special attackers, Speed IV can be low on Trick Room sets. Hidden Power's type comes from IVs (S085/S087 mechanics list).
- **Nature target:** +10 percent in the main attacking stat (or Speed), -10 percent in the unused attacking stat. Examples: Adamant (+Atk -SpA) or Jolly (+Spe -SpA) for physical attackers; Modest (+SpA -Atk) or Timid (+Spe -Atk) for special attackers; Bold/Calm for bulky ones. A neutral nature loses 10 percent of the main stat but is not a blocker.
- **Worked numbers (neutral nature unless stated; base from S001 species data):**

| Pokémon | HP (252 EV) | Atk 252 EV, + nature / neutral | Speed 252 EV, neutral | Speed 0 EV 31 IV |
|---|---|---|---|---|
| Garchomp (108/130/95/80/85/102) | 215 | 200 / 182 | 154 | 122 |
| Metagross (80/135/130/95/90/70) | 187 | 205 / 187 | 122 | 90 |
| Cresselia (120/70/120/75/130/85) | 227 | 134 / 122 | 137 | 105 |
| Heatran (91/90/106/130/106/77) | 198 | 156 / 142 | 129 | 97 |

  (Each missing 252 EVs costs 32 points: Garchomp HP 183 instead of 215. Each missing 31 IV costs a further 15: Garchomp Speed 107 with 0 EV and 0 IV against 122 with 31 IV and 154 with both.)
- **What matters most per stat point cost:** vitamins to 100 EVs are almost free (1 BP each), so the first 100 EVs in two stats cost 20 BP per Pokémon (EG-05). IVs and natures can only come from luck or breeding, so they are the optional part.

## EG-04 Choosing the six: constraints and a shortlist

- **Principles (recommendation, from the rules above):** (1) at least one very fast attacker in each damage class; (2) at least one bulky Pokémon with recovery or Leftovers for the Castle and long streaks; (3) cover all 17 types between the six, because the Hall asks for each type; (4) avoid shared 4x weaknesses (two Dragon/Flying or Dragon/Ground picks both fear Ice); (5) avoid Pokémon the Brains punish (Palmer's gold team hits with Heatran Explosion, Cresselia Ice Beam, Regigigas Stone Edge/Earthquake).
- **Shortlist from what one cartridge can give** (base stats HP/Atk/Def/SpA/SpD/Spe, abilities, S001 species data). Where each is found is for `stages.md`; the column gives the route-relevant gate.

| Pokémon | Base stats | Ability | Gate |
|---|---|---|---|
| Garchomp (Dragon/Ground) | 108/130/95/80/85/102 | Sand Veil | Gible from the Wayward Cave secret part (S003); evolves at Lv 24 (Gabite) and Lv 48 (S001 species data); 4x weak to Ice |
| Tyranitar (Rock/Dark) | 100/134/110/95/100/61 | Sand Stream | Larvitar swarm (after National Dex); Lv 30 Pupitar, **Lv 55** Tyranitar, so it must be levelled past 50 before it can be used |
| Metagross (Steel/Psychic) | 80/135/130/95/90/70 | Clear Body | Beldum swarm (after National Dex); Lv 20 Metang, Lv 45 Metagross |
| Salamence (Dragon/Flying) | 95/135/80/110/80/100 | Intimidate | Bagon via Poké Radar; Lv 30 Shelgon, Lv 50 Salamence |
| Dragonite (Dragon/Flying) | 91/134/95/100/100/80 | Inner Focus | Dratini from Mt. Coronet 4F by Super Rod; Lv 30 Dragonair, **Lv 55** Dragonite |
| Heatran (Fire/Steel) | 91/90/106/130/106/77 | Flash Fire | Stark Mountain static, Lv 50 |
| Cresselia (Psychic) | 120/70/120/75/130/85 | Levitate | Roamer after Fullmoon Island, Lv 50 |
| Zapdos / Moltres / Articuno | 90/90/85/125/90/100 etc. | Pressure | Roamers (Oak event), Lv 60 |
| Uxie / Mesprit / Azelf | 75/75/130/75/130/95 etc. | Levitate | Lakes, Lv 50 |
| Lucario (Fighting/Steel) | 70/110/70/115/70/90 | Steadfast / Inner Focus | Riolu egg (Riley, Iron Island); happiness evolution |
| Gallade (Psychic/Fighting) | 68/125/65/65/115/80 | Steadfast | Ralts, Dawn Stone |
| Togekiss (Normal/Flying) | 85/50/95/120/115/80 | Serene Grace | Togepi egg (Cynthia), happiness then Shiny Stone |
| Roserade (Grass/Poison) | 60/70/55/125/105/90 | Natural Cure | Budew breeding (Roselia, Shiny Stone) |
| Milotic (Water) | 95/60/79/100/125/81 | Marvel Scale | Feebas + Beauty, SY-18 |
| Gyarados (Water/Flying) | 95/125/79/60/100/81 | Intimidate | Magikarp (many spots) |
| Magnezone (Electric/Steel) | 70/70/115/130/90/60 | Magnet Pull / Sturdy | Magnemite, Mt. Coronet level-up |
| Weavile / Gliscor / Mamoswine | strong, fragile | various | Razor Claw/Fang (BP shop 48), Ancientpower tutor (8 shards) |
| Blissey / Snorlax | bulky | Natural Cure / Thick Fat | Happiny/Chansey, Munchlax (honey tree only, RT-24) |
| Staraptor / Infernape / Empoleon / Torterra | 475 to 534 | various | The starter line you chose |

  Not available on one cartridge: Alakazam, Gengar, Machamp, Golem, Scizor, Rhyperior, Electivire, Magmortar, Dusknoir, Porygon2/Z, Swampert, Blaziken, Flygon (see SY-07 and SY-24).
- **A sample default team** (recommendation to refine at the Stage 3 checkpoint; any substitution is fine): Garchomp or Tyranitar (physical), Metagross (physical, steel), Heatran (special, fire/steel; Flash Fire answers Fire), Cresselia (bulk, Psychic), Gyarados or Milotic (water; Intimidate/Marvel Scale), and a fast special attacker (Zapdos or Togekiss). It covers Dragon, Steel, Ground, Fire, Water, Electric, Psychic, Rock, Dark, Flying and Normal; Ice, Grass, Poison, Fighting and Ghost coverage comes from TMs (Ice Beam on Cresselia, Shadow Ball (BP TM30), Energy Ball (BP TM53), Sludge Bomb (BP TM36), Close Combat/Brick Break). This is a starting point, not a requirement.
- **Move sourcing for the above (all in this game):** TMs from the BP shop (SY-21: TM71 Stone Edge, TM26 Earthquake, TM30 Shadow Ball, TM04 Calm Mind, TM08 Bulk Up, TM61 Will-O-Wisp, TM73 Thunder Wave, TM06 Toxic, TM81 X-Scissor, TM53 Energy Ball, TM36 Sludge Bomb, TM59 Dragon Pulse); tutors by shards (SY-10: Superpower, Outrage, Earth Power, Iron Head, Aqua Tail, Heat Wave, Gunk Shot, Seed Bomb, Zen Headbutt, Ice/Fire/Thunder Punch, Knock Off, Sucker Punch, Trick, Icy Wind, Swift, Helping Hand, Synthesis, Magnet Rise, Ancientpower); special tutors: Draco Meteor (Wilma, Route 210) needs happiness 255; starter ultimates (Route 228) need a final-stage starter at 255; Move Relearner (Heart Scale) for forgotten level-up moves; Move Deleter for HMs.

## EG-05 Resources to buy or collect (the shopping list)

All BP numbers are per item from the shop table in S001 (`src/scrcmd_battle_tower.c:466`).

- **Vitamins:** 20 BP per Pokémon (10 vitamins in each of two stats). For a team of six: 120 BP. Vitamins only work below 100 EVs in a stat and 510 in total, so **use them before any battle EVs** on that Pokémon.
- **Power items:** one of each item is enough because they can be moved: Power Weight (HP), Bracer (Atk), Belt (Def), Lens (SpA), Band (SpD), Anklet (Speed) at 16 BP each, 96 BP for all six. Buy only the types the team trains.
- **Macho Brace** (free, Pastoria City) as the alternative double-EV item; do not stack it with a Power item (one item slot).
- **Choice Band/Scarf, Focus Sash, Muscle Band, Scope Lens, Razor Claw/Fang** at 48 BP; Choice Specs is **not** sold in the BP shop (Celestic Town per S003). Leftovers (Victory Road basement, S003), Life Orb (Stark Mountain, S003) and Sitrus/Lum berries cost nothing.
- **TMs:** use only the moves the six need; 32 to 80 BP each (SY-21). A full team might need 4 to 6 TMs: about 300 BP. Many useful TMs are free elsewhere (Earthquake in Wayward Cave, Stone Edge in Victory Road; SY-10).
- **Shards:** 8 per tutor move; 304 for all 38. A team usually needs about 6 to 10 tutor moves: 48 to 80 shards (colours per move in S001 `res/pokemon/move_tutors.json`).
- **Heart Scales:** 1 per relearned move.
- **Total BP plan (rough):** vitamins 120 + Power items 96 + Choice/other items 150 + TMs 300 = about 670 BP. A clean 49-streak with a 21-streak silver on the way pays about 54 to 69 BP per facility plus the Hall's 102 BP for the full 170 (RT-20). The Tower alone beyond 49 pays 7 BP per round. So the BP economy supports vitamins and key items first and TMs later; any gap is closed by extra runs, not by shortcuts.

## EG-06 Building each Pokémon: the efficient order

1. **Acquire and evolve it** at the level where the story needs it (not later than the Frontier unlock; Level 50 is all Frontier needs, so evolve early and level to about 50 on the route).
2. **Vitamins to 100 EVs** in the first stat, 100 in the second (BP, after the Frontier unlocks). If a Pokémon was already trained by battle, use vitamins only on stats still under 100.
3. **Battle EVs** to 252 in the two stats (RT-10 to RT-12): Power item and, if present, Pokérus; the Pokémon must receive EXP (as a participant or an Exp. Share holder), and Pokémon at level 100 gain none.
4. **Last 4 EVs** into HP (or any stat) if EVs are still free; optional.
5. **Moves** (TMs, tutors, relearner), **held item** (no duplicates in the picked team), **Hidden Power type** only if IVs are bred.
6. **Verification:** Pokétch Counter counts defeats; the Summary screen's stat graph shows the effect only indirectly. The Effort Ribbon woman in Sunyshore checks the lead Pokémon for max EVs (cosmetic confirmation).
7. **Friendship:** Pokémon with happiness moves/evolutions (Lucario, Togekiss; Draco Meteor and starter ultimates) should be raised before the Frontier phase because Frontier battles give no EXP and happiness only changes from leveling/walking/gym fights (SY-05).

## EG-07 Optional polish: IVs and natures

- **Skippable.** What it grants: +up to 15 points per stat at Level 50, and a +10 percent main stat. If skipped: use the first natures/IVs you got; accept slightly higher risk in streaks; prefer Factory rentals for that facility.
- **Static and gift Pokémon (one-time):** soft reset until acceptable (SY-28, RT-26): Heatran, Cresselia, Uxie, Azelf, Mesprit, the three birds, Eevee gift, Porygon gift, Togepi/Riolu eggs (the eggs' nature and IVs are fixed when you receive them, so reset before taking the egg), fossils (reset before choosing to revive).
- **Bred Pokémon:** Everstone on the female parent or Ditto, 50 percent nature; IVs inherit 3 from parents (SY-06). Needs parents with good IVs; each generation improves the pool. RT-13 to RT-15 give the budget.
- **Wild catches:** catch many (Gible, Larvitar, Beldum, Bagon) and keep the best nature; no IV filter except by breeding.
- **Hidden Power:** only matters if a team member wants a specific type; IVs set it.

## EG-08 The five gold prints: requirements and plan

Order recommended below follows BP efficiency and rule fit, not game menu order.

1. **Battle Factory (rental) first for BP:** it needs **no team**; rentals scale to Level 50; it pays the most BP per round (5, 5, 5, 5, 7, 7, 8, 9; S001 `battle_factory.c:527`). Gold at the 49th win; Brain Thorton uses rentals too. Known bug: in US Rev 0/1 Thorton uses the wrong team set at the 49th (Lv 50) / 21st (Open) battle (S066); harmless to rules but note it if the Brain looks odd. Swap one rental after each win to fix a weakness.
2. **Battle Tower (Single):** your Level 50 team; gold at 49th win vs Palmer (Heatran / Cresselia / Regigigas, SY-20); silver at 21st vs Palmer (Rhyperior / Milotic / Dragonite). The same facility also holds the **100-streak star** (EG-12).
3. **Battle Arcade:** items removed, roulette each battle; gold at the 49th vs Dahlia (Blaziken / Togekiss / Zapdos). Blue panels help you, red help the opponent, grey affect both (S003 WE011-016, S065).
4. **Battle Castle:** Castle Points (up to ~30 per battle) buy healing, PP, opponent previews, a free skip (50 CP) and **-5 level for the opponent (15 CP)**; gold at 49th vs Darach (Empoleon / Gallade / Entei, two variants each) (S003, S064). Pokémon are not healed between fights, so bring bulk and recovery.
5. **Battle Hall:** one Pokémon for 170 total wins (17 types x 10 ranks), 10 battles per round, **do not change the Pokémon between rounds**; silver at 50, gold at 170 vs Argenta (random Pokémon). Choose the opponent type each battle; face the types your Pokémon beats first. Best pick: a bulky Pokémon with a reliable damage move and recovery (Cresselia, Blissey, Metagross, Heatran). (S063, S003, S001 `battle_frontier.h`.)
- **Failure policy (owner):** a loss ends that streak; there is no zero-loss rule; retry from the Frontier counter after the usual blackout/Pokémon Center loop, never by save-state tricks. The steps will say "soft reset (L + R + Start + Select) and reload the in-game save" only for Pokémon-quality retries (EG-07), not for lost battles.

## EG-09 Efficient route to the endgame state (outline)

The detailed order lives in phases; this is the dependency order that makes the endgame cheap.

1. **During the story (before the Hall of Fame).** Reach Exp. Share (35 species seen, SY-03); Amulet Coin (Amity Square); Vs. Seeker (Route 207); Macho Brace (Combee x2, from honey trees, optional); Dowsing and Marking Map (Pokétch); Explorer Kit (Eterna); TMs for the team; catch the main team's raw material in order of availability (see `stages.md`). Do the happiness-based evolutions on the way (SY-05).
2. **Hall of Fame.** Then National Dex: finish the 210 "seen" (SY-24), talk to Oak: Poké Radar, swarms, Trophy Garden dailies, Great Marsh extras. Unlocks Fight Area (SY-20) and Pal Park (unusable).
3. **Money loop (optional).** Amulet Coin + E4 rematches (RT-19) pays for Poké Balls, Dusk/Quick Balls, Heart Scale and Poffin shopping.
4. **Stark Mountain quest, Heatran** (Café sequence, SY-22); Top Trainer Café daily fights and the rival's weekend fight are a source of EXP/money while you wait.
5. **Fight Area / Frontier.** Frontier Pass; start the **Factory** and **Tower** runs with the team you have; buy **vitamins** with the first BP; build EV spreads (RT-10 to RT-12) once the team exists.
6. **Legendaries.** Order that suits the route: Uxie/Azelf/Mesprit (needs Rock Climb; S003), Cresselia (Fullmoon Island), the three birds (Oak in Eterna), Dialga and Palkia (Spear Pillar after both orbs), Heatran. All have soft-reset options (RT-26). Dialga, Palkia and Giratina are not Frontier-legal; the rest are.
7. **Breeding, Radar and honey (Pokédex).** Do the Dex fills (RT-21 to RT-24) in parallel with waiting steps: honey trees need 6 hours, so slather, play, return.
8. **Prints.** Tower 49 and Factory 49 with the early team; Arcade, Castle, Hall with the finished team; Tower to 100 for the star last.
9. **Last items.** Trainer Card (3 stars, EG-12); Contest Master (RT-27); the Pokédex clean-up; optional Resort House furniture.

## EG-10 Legendary and key-item one-offs (what each gives the endgame)

- **Heatran** (Lv 50): Frontier-legal special attacker; Magma Storm in S001 data. Dusk Ball in the cave (SY-08).
- **Cresselia** (Lv 50, roams): bulk and Psychic coverage; the Lunar Wing it leaves on Fullmoon Island is taken to the sick boy in Canalave (S002).
- **Uxie, Mesprit, Azelf** (Lv 50): all fully Frontier-legal; Mesprit's nature/IVs are set when it starts roaming (soft-reset before the lake meeting). Azelf is a fast attacker.
- **Articuno, Zapdos, Moltres** (Lv 60, roam): strong Frontier members; Zapdos is also Dahlia's gold team.
- **Dialga, Palkia** (Lv 70): banned in the Frontier, but part of the 100% legendary list and Pokédex.
- **Giratina** (Lv 47 in the story): banned in the Frontier; the Griseous Orb (Turnback Cave) is a collectible (SY-25).
- **Rotom** (Lv 20, Old Chateau at night): usable in the Frontier in its base form only (Secret Key is an event). Optional.
- **Master Ball** (Galactic HQ, lottery): keep for a roamer if a soft-reset line does not suit.

## EG-11 Post-game items worth fetching (collectibles and boosters)

- **Boosters and held items:** Leftovers (Victory Road basement; E4 rematch drops are not guaranteed), Choice Band/Scarf (BP), Life Orb (Stark Mountain), Razor Claw (Route 224), Razor Fang (Route 214, Route 225), Protector/Dubious Disc/Up-Grade/Reaper Cloth (only for trade evolutions; collect only for completeness), Lax/other incense (baby Pokémon breeding), Dawn/Dusk/Shiny Stones (Route 225 etc.).
- **Plates (16)** from the Underground or maps (SY-17), only useful for Arceus (excluded): collect only for completeness.
- **Griseous Orb, Adamant Orb, Lustrous Orb:** key items in the post-game chain.
- **Rare Candies:** many on routes; also 48 BP. Not needed for Frontier (level 50).

## EG-12 Trainer Card stars: the reachable three

Star conditions are in code (S001 `src/trainer_case.c:104`, SY-30).

1. **Hall of Fame** (game completed): free with the story.
2. **Battle Tower streak of 100 or more in any mode:** single, double, multi, link multi or Wi-Fi each have their own counter; any counter at 100 gives the star. Single is the same mode as the Palmer prints (the Brain battles at 21 and 49 are part of the streak). Multi (with an NPC partner: Riley, Marley, Cheryl, Buck or Mira per S003) is a possible alternative; its difficulty was not measured here. Streak 50 to 100 means rounds 8 to 14 at maximum opponent IVs. Plan it last with the finished team (RT-23 budget). The BP for rounds beyond 49 is 7 per round in Single.
3. **Master Rank Super Contest win in any one category** (Cool, Beauty, Cute, Smart or Tough): needs Poffin-fed condition and good appeals (SY-27, S079); budget RT-27. Ranks are Normal, Great, Ultra, Master (S079).
4. **Not reachable on one cartridge:** (a) National Dex star: needs 482 caught (SY-24); the guide records this as an excluded item. (b) Underground Platinum-flag star: capturing 50 flags needs other players (S001 `src/underground/player.c:470`).

## EG-13 Pokédex end state (summary)

- Coverage research's obtainable total is **377** species; **Spiritomb** (442) needs 32 first-time talks with other connected players in the Underground (S001 `src/underground/player.c:237`, `res/field/maps/route_209/scripts.s:63`), so the single-cartridge total is **376**. Flag for the owner/coverage owner: Spiritomb should move to the excluded list ("needs other players"). **Munchlax** and therefore **Snorlax** come only from honey trees (1 percent per slather on one of four trees chosen by your Trainer ID; RT-24), and **Heracross** also comes only from honey trees; there is no Snorlax in the wild in this game.
- **Seen vs caught:** the story needs 210 seen; the in-game Sinnoh diploma needs the same; the National diploma needs caught 482 (unreachable).
- **Dex fillers by method:** Radar (SY-12, S047), swarms (SY-13, S046), Trophy Garden (SY-16, S048), Great Marsh (SY-15, S049), honey trees (SY-14, S051), breeding/gifts/fossils/eggs (SY-06, SY-17).

## EG-14 Optional "luxury" end state

Not required for 100%: Resort House furniture (SY-29), contest ribbons, all Pokétch apps (25; 2 are event-only), all seals, 1,000 Pokémon boxes, all berries. Listed only so the owner can add steps; the pack's scope excludes them.

---

## Sources added in this file

| ID | URL | Title | Accessed | Covers |
|---|---|---|---|---|
| S088 | `cap/pokeplatinum/res/pokemon/<species>/data.json` (501 species fetched from the S001 repository via `git show`) | Species data (base stats, EV yields, held items, hatch cycles, egg groups, abilities, growth rate) | 2026-12-13 | Team shortlist, EV yields, hatch cycles |
| S089 | `cap/pokeplatinum/res/trainers/frontier/data` and `pokemon` | Frontier trainer and Brain sets | 2026-12-13 | Brain teams, rules |

Private copies: species data saved as `source-notes/cap/species/*.json` (not committed; restore with `git show HEAD:res/pokemon/<species>/data.json` in the S001 clone). Frontier trainer data is already part of the S001 capture.
