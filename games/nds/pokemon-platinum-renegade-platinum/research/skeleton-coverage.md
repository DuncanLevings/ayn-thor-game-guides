# Skeleton coverage map — Pokémon Renegade Platinum

Generated at Stage 3 (2026-12-13) by `source-notes/tools/skeleton.cjs`. Maps every `coverage.json` item to its **planned** step ID; `coverage.json` gets the real `steps` in Stage 4. Pokédex entries go to their earliest source: the phase that first visits the area (`delta.md` RD-33 tables), moved later when the method needs Surf (s17), the Good Rod (s11), the Old Rod (s20) or the Super Rod (s24); earlier water goes to `s18-surf-backtrack` or `x06-rod-tour`. Gifts and legendaries go to their event phase (RD-20 to RD-24), evolution-only species to `dx03`/`dx04` unless their family is first met later.

## Time totals (budgets; see rates notes in the gate presentation)

- Setup: 50m
- Story: 37h00
- Mid-game legendaries and side trips: 6h15
- Post-game story and legendaries: 15h25
- Pokédex fills and Arceus: 9h15
- Berries: 1h00
- Shiny legendary: 9h00
- Frontier team and League rematches: 9h05
- Battle Frontier: 20h10
- Super Contest: 3h35
- Challenge achievements (Battleground, League, Marathon): 30h30
- Level 100: 6h00
- Wrap-up: 1h00
- **Total: 149h05** across 123 phases; phases made only of optional steps: 105h45
- Phases over 90 minutes: s24-snowpoint

## Achievements and collectibles

- `coal-it-a-day` → `s02-oreburgh-roark`
- `the-strongest-ore` → `s02-oreburgh-roark`
- `lush-forest` → `s05-eterna-route-216-gardenia`
- `burning-the-garden` → `s05-eterna-route-216-gardenia`
- `platinum-relic` → `s09-fantina-fantina`
- `no-scares-from-phantoms` → `s09-fantina-fantina`
- `lumps-of-cobble` → `s13-maylene-maylene`
- `black-belt` → `s13-maylene-maylene`
- `marshy-fen` → `s15-pastoria-wake`
- `crashing-waves` → `s15-pastoria-wake`
- `back-to-the-mines` → `s22-byron-byron`
- `netherite-pickaxe` → `s22-byron-byron`
- `frosty-icicles` → `s25-candice-candice`
- `candice-who` → `s25-candice-candice`
- `beacon-in-sight` → `s29-sunyshore-volkner`
- `do-you-know-thunderbolt` → `s29-sunyshore-volkner`
- `menacing-piano` → `s32-pokemon-league-cynthia`
- `fear-the-garchomp` → `s32-pokemon-league-cynthia`
- `rocking-out` → `m01-battleground-rock-fight`
- `that-grass-looks-greeneer` → `m02-battleground-grass-fight`
- `ghost-and-ghouls` → `m03-battleground-ghost-fight`
- `fighting-to-the-death` → `m04-battleground-fighting-fight`
- `water-is-life` → `m05-battleground-water-fight`
- `made-of-steel` → `m06-battleground-steel-fight`
- `iced-out` → `m07-battleground-ice-fight`
- `electric-sensation` → `m08-battleground-electric-fight`
- `totally-normal` → `m09-battleground-normal-fight`
- `poisonous-relationship` → `m10-battleground-poison-fight`
- `sky-flight` → `m11-battleground-flying-fight`
- `edgy-and-dark` → `m12-battleground-dark-fight`
- `charizard-is-now-a-dragon` → `m13-battleground-dragon-fight`
- `hisui-region` → `m14-battleground-sinnoh-fight`
- `adventure-companions` → `m15-battleground-fully-fight`
- `endurance-run` → `k01-battle-marathon-marathon`
- `the-true-renegade` → `k01-battle-marathon-challenge`
- `now-featuring-rayquaza` → `l01-league-rematch-1-run`
- `don-t-bug-me` → `n01-league-bug-run`
- `feet-on-the-ground` → `n02-league-ground-run`
- `that-s-fire-bro` → `n03-league-fire-run`
- `mob-psychic-100` → `n04-league-psychic-run`
- `fairy-dust` → `n05-league-fairy-run`
- `bring-your-legendary-to-work-day` → `n06-league-legendary-run`
- `this-is-where-babies-come-from` → `s01-twinleaf-to-jubilife-jubilife`
- `rgb-palette` → `s01-twinleaf-to-jubilife-kanto-starters`
- `souls-and-hearts` → `s03-floaroma-windworks-johto-starters`
- `back-to-your-roots` → `s02-oreburgh-hoenn-starters`
- `new-sprouts` → `s01-twinleaf-to-jubilife-radar-briefcase`
- `marine-reptilian` → `s15-pastoria-lapras`
- `uneven-genes` → `s01-twinleaf-to-jubilife-eevee-bike`
- `porygon-did-nothing-wrong` → `s06-galactic-eterna-chateau-porygon`
- `prehistoric-treasures` → `s05-eterna-route-216-eterna`
- `champion-s-favorite` → `s02-oreburgh-steven`
- `horse-for-a-seal` → `s02-oreburgh-spheal-trade`
- `cherry-for-a-scorpion` → `s03-floaroma-windworks-skorupi-trade`
- `ice-for-a-parrot` → `s05-eterna-route-216-eterna`
- `fish-for-a-german-fish` → `p05-fight-area-foppa-trade`
- `glowing-painting` → `s06-galactic-eterna-chateau-gengar`
- `tomb-of-the-spirits` → `s11-route-209-solaceon-spiritomb`
- `it-doesn-t-bite` → `s07-cycling-road-wayward-gabite`
- `permafrost-plumage` → `x02-legendary-birds-articuno`
- `thunderstorm-flap` → `x02-legendary-birds-zapdos`
- `flaming-wings` → `s30-victory-road-moltres`
- `recombined-genes` → `p09-mewtwo-deoxys-mewtwo`
- `ancestor-of-all` → `x04-mythicals-mew-jirachi-mew`
- `bolt-of-lightning` → `x03-legendary-beasts-raikou`
- `passion-of-magma` → `x03-legendary-beasts-entei`
- `embodiment-of-the-north-winds` → `x03-legendary-beasts-suicune`
- `guardian-of-the-seas` → `p12-lugia-ho-oh-lugia`
- `sacred-flame` → `p12-lugia-ho-oh-ho-oh`
- `forest-guardian` → `x05-celebi-celebi`
- `rock-golem` → `x07-regis-regirock`
- `ice-golem` → `x07-regis-regice`
- `steel-golem` → `x07-regis-registeel`
- `refracting-light` → `p11-latis-weather-trio-latias`
- `jet-plane` → `p11-latis-weather-trio-latios`
- `primordial-sea` → `p11-latis-weather-trio-kyogre`
- `desolate-land` → `p11-latis-weather-trio-groudon`
- `dragon-ascent` → `p11-latis-weather-trio-rayquaza`
- `wish-maker` → `x04-mythicals-mew-jirachi-jirachi`
- `space-virus` → `p09-mewtwo-deoxys-deoxys`
- `bringer-of-knowledge` → `x01-lake-trio-uxie`
- `bringer-of-emotion` → `x01-lake-trio-mesprit`
- `bringer-of-willpower` → `x01-lake-trio-azelf`
- `time-controller` → `p03-dialga-palkia-dialga`
- `parallel-world` → `p03-dialga-palkia-palkia`
- `magma-storm` → `p08-heatran-battleground-heatran`
- `master-of-the-titans` → `s24-snowpoint-regigigas`
- `draconic-antimatter` → `s28-distortion-world-giratina`
- `lunar-blessing` → `p10-cresselia-darkrai-cresselia`
- `take-heart` → `dx05-phione-dex-check-phione`
- `prince-of-the-sea` → `s10-route-212-north-manaphy-egg`
- `pitch-black-nightmare` → `p10-cresselia-darkrai-darkrai`
- `the-sky-warrior` → `p02-route-224-shaymin-shaymin`
- `the-original-one` → `a03-arceus-arceus`
- `gotta-catch-em-all-renegade-platinum` → `dx05-phione-dex-check-dex-check`
- `1-512` → `x09-shiny-legendary-1-resets`
- `berry-nice` → `x08-berries-berries`
- `signature-items` → `dx05-phione-dex-check-item-fanatic`
- `tower-tycoon` → `f03-tower-silver-streak`
- `no-gimmicks-champ` → `f04-tower-gold-streak`
- `no-missing-content` → `f17-tower-100-3-streak`
- `factory-head` → `f01-factory-silver-streak`
- `save-me-rngoddess` → `f02-factory-gold-streak`
- `hall-matron` → `f10-hall-2-streak`
- `fame-conqueror` → `f14-hall-6-streak`
- `castle-valet` → `f07-castle-silver-streak`
- `royal-king` → `f08-castle-gold-streak`
- `arcade-star` → `f05-arcade-silver-streak`
- `we-gaming` → `f06-arcade-gold-streak`
- `print-tower-silver` → `f03-tower-silver-streak`
- `print-tower-gold` → `f04-tower-gold-streak`
- `print-factory-silver` → `f01-factory-silver-streak`
- `print-factory-gold` → `f02-factory-gold-streak`
- `print-arcade-silver` → `f05-arcade-silver-streak`
- `print-arcade-gold` → `f06-arcade-gold-streak`
- `print-castle-silver` → `f07-castle-silver-streak`
- `print-castle-gold` → `f08-castle-gold-streak`
- `print-hall-silver` → `f10-hall-2-streak`
- `print-hall-gold` → `f14-hall-6-streak`
- `star-hall-of-fame` → `s32-pokemon-league-cynthia`
- `star-national-dex` → `dx05-phione-dex-check-dex-check`
- `star-super-contest` → `c03-contest-ultra-master-master`
- `star-underground-flag` → excluded: Needs flags captured from other players over local wireless; impossible on one cartridge
- `star-battle-tower` → `f17-tower-100-3-streak`

## Pokédex (493, none excluded)

| # | Species | Planned step | Source |
|---|---|---|---|
| 1 | Bulbasaur | `s01-twinleaf-to-jubilife-kanto-starters` | event |
| 2 | Ivysaur | `dx04-evolutions-2-catch` | evolve Bulbasaur (level) |
| 3 | Venusaur | `dx04-evolutions-2-catch` | evolve Ivysaur (level) |
| 4 | Charmander | `s01-twinleaf-to-jubilife-kanto-starters` | event |
| 5 | Charmeleon | `dx04-evolutions-2-catch` | evolve Charmander (level) |
| 6 | Charizard | `dx04-evolutions-2-catch` | evolve Charmeleon (level) |
| 7 | Squirtle | `s01-twinleaf-to-jubilife-kanto-starters` | event |
| 8 | Wartortle | `dx04-evolutions-2-catch` | evolve Squirtle (level) |
| 9 | Blastoise | `dx04-evolutions-2-catch` | evolve Wartortle (level) |
| 10 | Caterpie | `s03-floaroma-windworks-catch` | wild |
| 11 | Metapod | `s12-veilstone-catch` | honey |
| 12 | Butterfree | `s14-routes-214-213-catch` | honey |
| 13 | Weedle | `s03-floaroma-windworks-catch` | wild |
| 14 | Kakuna | `s12-veilstone-catch` | honey |
| 15 | Beedrill | `s04-eterna-forest-catch` | honey |
| 16 | Pidgey | `s01-twinleaf-to-jubilife-catch` | wild |
| 17 | Pidgeotto | `s11-route-209-solaceon-catch` | honey |
| 18 | Pidgeot | `dx04-evolutions-2-catch` | evolve Pidgeotto (level) |
| 19 | Rattata | `s01-twinleaf-to-jubilife-catch` | wild |
| 20 | Raticate | `s06-galactic-eterna-chateau-catch` | wild |
| 21 | Spearow | `s02-oreburgh-catch` | wild |
| 22 | Fearow | `s17-celestic-catch` | wild |
| 23 | Ekans | `s16-route-212-south-catch` | wild |
| 24 | Arbok | `s16-route-212-south-catch` | wild |
| 25 | Pikachu | `s10-route-212-north-catch` | wild |
| 26 | Raichu | `dx03-evolutions-1-catch` | evolve Pikachu (use_item) |
| 27 | Sandshrew | `s03-floaroma-windworks-catch` | wild |
| 28 | Sandslash | `p05-fight-area-catch` | wild |
| 29 | Nidoran♀ | `s01-twinleaf-to-jubilife-catch` | wild |
| 30 | Nidorina | `s14-routes-214-213-catch` | wild |
| 31 | Nidoqueen | `dx03-evolutions-1-catch` | evolve Nidorina (use_item) |
| 32 | Nidoran♂ | `s01-twinleaf-to-jubilife-catch` | wild |
| 33 | Nidorino | `s14-routes-214-213-catch` | wild |
| 34 | Nidoking | `dx03-evolutions-1-catch` | evolve Nidorino (use_item) |
| 35 | Clefairy | `s05-eterna-route-216-catch` | wild |
| 36 | Clefable | `s27-spear-pillar-catch` | radar |
| 37 | Vulpix | `s11-route-209-solaceon-catch` | wild |
| 38 | Ninetales | `dx03-evolutions-1-catch` | evolve Vulpix (use_item) |
| 39 | Jigglypuff | `s08-route-208-hearthome-catch` | wild |
| 40 | Wigglytuff | `dx03-evolutions-1-catch` | evolve Jigglypuff (use_item) |
| 41 | Zubat | `s02-oreburgh-catch` | wild |
| 42 | Golbat | `s08-route-208-hearthome-catch` | wild |
| 43 | Oddish | `s03-floaroma-windworks-catch` | wild |
| 44 | Gloom | `s10-route-212-north-catch` | wild |
| 45 | Vileplume | `dx03-evolutions-1-catch` | evolve Gloom (use_item) |
| 46 | Paras | `s04-eterna-forest-catch` | wild |
| 47 | Parasect | `s15-pastoria-catch` | wild |
| 48 | Venonat | `s04-eterna-forest-catch` | wild |
| 49 | Venomoth | `s14-routes-214-213-catch` | radar |
| 50 | Diglett | `s02-oreburgh-catch` | wild |
| 51 | Dugtrio | `s14-routes-214-213-catch` | wild |
| 52 | Meowth | `s11-route-209-solaceon-catch` | wild |
| 53 | Persian | `dx04-evolutions-2-catch` | evolve Meowth (level) |
| 54 | Psyduck | `s01-twinleaf-to-jubilife-catch` | wild |
| 55 | Golduck | `s17-celestic-catch` | Surf |
| 56 | Mankey | `s07-cycling-road-wayward-catch` | wild |
| 57 | Primeape | `p05-fight-area-catch` | wild |
| 58 | Growlithe | `s01-twinleaf-to-jubilife-catch` | wild |
| 59 | Arcanine | `dx03-evolutions-1-catch` | evolve Growlithe (use_item) |
| 60 | Poliwag | `s01-twinleaf-to-jubilife-catch` | Old Rod |
| 61 | Poliwhirl | `x06-rod-tour-catch` | Super Rod |
| 62 | Poliwrath | `dx03-evolutions-1-catch` | evolve Poliwhirl (use_item) |
| 63 | Abra | `s02-oreburgh-catch` | wild |
| 64 | Kadabra | `s12-veilstone-catch` | wild |
| 65 | Alakazam | `dx03-evolutions-1-catch` | evolve Kadabra (trade) |
| 66 | Machop | `s02-oreburgh-catch` | wild |
| 67 | Machoke | `s17-celestic-catch` | wild |
| 68 | Machamp | `dx03-evolutions-1-catch` | evolve Machoke (trade) |
| 69 | Bellsprout | `s03-floaroma-windworks-catch` | wild |
| 70 | Weepinbell | `s10-route-212-north-catch` | wild |
| 71 | Victreebel | `dx03-evolutions-1-catch` | evolve Weepinbell (use_item) |
| 72 | Tentacool | `s18-surf-backtrack-catch` | Surf |
| 73 | Tentacruel | `s18-surf-backtrack-catch` | Surf |
| 74 | Geodude | `s02-oreburgh-catch` | wild |
| 75 | Graveler | `s14-routes-214-213-catch` | wild |
| 76 | Golem | `dx03-evolutions-1-catch` | evolve Graveler (trade) |
| 77 | Ponyta | `s02-oreburgh-catch` | wild |
| 78 | Rapidash | `s12-veilstone-catch` | wild |
| 79 | Slowpoke | `s04-eterna-forest-catch` | wild |
| 80 | Slowbro | `dx04-evolutions-2-catch` | evolve Slowpoke (level) |
| 81 | Magnemite | `s03-floaroma-windworks-catch` | wild |
| 82 | Magneton | `s18-surf-backtrack-catch` | wild |
| 83 | Farfetch'd | `s04-eterna-forest-catch` | honey |
| 84 | Doduo | `s01-twinleaf-to-jubilife-catch` | radar |
| 85 | Dodrio | `s18-surf-backtrack-catch` | wild |
| 86 | Seel | `s27-spear-pillar-catch` | Surf |
| 87 | Dewgong | `s26-galactic-hq-catch` | Surf |
| 88 | Grimer | `s16-route-212-south-catch` | wild |
| 89 | Muk | `s16-route-212-south-catch` | radar |
| 90 | Shellder | `s03-floaroma-windworks-catch` | Old Rod |
| 91 | Cloyster | `x06-rod-tour-catch` | Super Rod |
| 92 | Gastly | `s06-galactic-eterna-chateau-catch` | wild |
| 93 | Haunter | `s06-galactic-eterna-chateau-catch` | wild |
| 94 | Gengar | `dx03-evolutions-1-catch` | evolve Haunter (trade) |
| 95 | Onix | `s02-oreburgh-catch` | wild |
| 96 | Drowzee | `s12-veilstone-catch` | wild |
| 97 | Hypno | `s12-veilstone-catch` | wild |
| 98 | Krabby | `s18-surf-backtrack-catch` | Old Rod |
| 99 | Kingler | `s29-sunyshore-catch` | Super Rod |
| 100 | Voltorb | `s03-floaroma-windworks-catch` | wild |
| 101 | Electrode | `s20-canalave-catch` | wild |
| 102 | Exeggcute | `s03-floaroma-windworks-catch` | honey |
| 103 | Exeggutor | `dx03-evolutions-1-catch` | evolve Exeggcute (use_item) |
| 104 | Cubone | `s02-oreburgh-catch` | wild |
| 105 | Marowak | `s30-victory-road-catch` | wild |
| 106 | Hitmonlee | `dx04-evolutions-2-catch` | evolve Tyrogue (level_atk_gt_def) |
| 107 | Hitmonchan | `dx04-evolutions-2-catch` | evolve Tyrogue (level_atk_lt_def) |
| 108 | Lickitung | `s12-veilstone-catch` | wild |
| 109 | Koffing | `s16-route-212-south-catch` | wild |
| 110 | Weezing | `s16-route-212-south-catch` | radar |
| 111 | Rhyhorn | `s02-oreburgh-catch` | wild |
| 112 | Rhydon | `s21-iron-island-catch` | wild |
| 113 | Chansey | `s11-route-209-solaceon-catch` | wild |
| 114 | Tangela | `s03-floaroma-windworks-catch` | honey |
| 115 | Kangaskhan | `s15-pastoria-catch` | wild |
| 116 | Horsea | `s17-celestic-catch` | Old Rod |
| 117 | Seadra | `s27-spear-pillar-catch` | Super Rod |
| 118 | Goldeen | `s03-floaroma-windworks-catch` | Old Rod |
| 119 | Seaking | `x06-rod-tour-catch` | Super Rod |
| 120 | Staryu | `s01-twinleaf-to-jubilife-catch` | Old Rod |
| 121 | Starmie | `s29-sunyshore-catch` | Super Rod |
| 122 | Mr. Mime | `s20-canalave-catch` | wild |
| 123 | Scyther | `s12-veilstone-catch` | wild |
| 124 | Jynx | `s24-snowpoint-catch` | wild |
| 125 | Electabuzz | `s20-canalave-catch` | wild |
| 126 | Magmar | `s18-surf-backtrack-catch` | wild |
| 127 | Pinsir | `s12-veilstone-catch` | wild |
| 128 | Tauros | `s12-veilstone-catch` | wild |
| 129 | Magikarp | `s01-twinleaf-to-jubilife-catch` | Old Rod |
| 130 | Gyarados | `s26-galactic-hq-catch` | Super Rod |
| 131 | Lapras | `s15-pastoria-lapras` | event |
| 132 | Ditto | `s14-routes-214-213-catch` | wild |
| 133 | Eevee | `s01-twinleaf-to-jubilife-eevee-bike` | event |
| 134 | Vaporeon | `dx03-evolutions-1-catch` | evolve Eevee (use_item) |
| 135 | Jolteon | `dx03-evolutions-1-catch` | evolve Eevee (use_item) |
| 136 | Flareon | `dx03-evolutions-1-catch` | evolve Eevee (use_item) |
| 137 | Porygon | `s06-galactic-eterna-chateau-porygon` | event |
| 138 | Omanyte | `s07-cycling-road-wayward-fossils` | event |
| 139 | Omastar | `dx04-evolutions-2-catch` | evolve Omanyte (level) |
| 140 | Kabuto | `s07-cycling-road-wayward-fossils` | event |
| 141 | Kabutops | `dx04-evolutions-2-catch` | evolve Kabuto (level) |
| 142 | Aerodactyl | `s07-cycling-road-wayward-fossils` | event |
| 143 | Snorlax | `s29-sunyshore-catch` | honey |
| 144 | Articuno | `x02-legendary-birds-articuno` | event |
| 145 | Zapdos | `x02-legendary-birds-zapdos` | event |
| 146 | Moltres | `s30-victory-road-moltres` | event |
| 147 | Dratini | `s05-eterna-route-216-catch` | Old Rod |
| 148 | Dragonair | `s27-spear-pillar-catch` | Super Rod |
| 149 | Dragonite | `dx04-evolutions-2-catch` | evolve Dragonair (level) |
| 150 | Mewtwo | `p09-mewtwo-deoxys-mewtwo` | event |
| 151 | Mew | `x04-mythicals-mew-jirachi-mew` | event |
| 152 | Chikorita | `s03-floaroma-windworks-johto-starters` | event |
| 153 | Bayleef | `dx04-evolutions-2-catch` | evolve Chikorita (level) |
| 154 | Meganium | `dx04-evolutions-2-catch` | evolve Bayleef (level) |
| 155 | Cyndaquil | `s03-floaroma-windworks-johto-starters` | event |
| 156 | Quilava | `dx04-evolutions-2-catch` | evolve Cyndaquil (level) |
| 157 | Typhlosion | `dx04-evolutions-2-catch` | evolve Quilava (level) |
| 158 | Totodile | `s03-floaroma-windworks-johto-starters` | event |
| 159 | Croconaw | `dx04-evolutions-2-catch` | evolve Totodile (level) |
| 160 | Feraligatr | `dx04-evolutions-2-catch` | evolve Croconaw (level) |
| 161 | Sentret | `s01-twinleaf-to-jubilife-catch` | wild |
| 162 | Furret | `dx04-evolutions-2-catch` | evolve Sentret (level) |
| 163 | Hoothoot | `s01-twinleaf-to-jubilife-catch` | wild |
| 164 | Noctowl | `s11-route-209-solaceon-catch` | honey |
| 165 | Ledyba | `s03-floaroma-windworks-catch` | wild |
| 166 | Ledian | `p06-resort-routes-catch` | wild |
| 167 | Spinarak | `s03-floaroma-windworks-catch` | wild |
| 168 | Ariados | `p06-resort-routes-catch` | wild |
| 169 | Crobat | `dx04-evolutions-2-catch` | evolve Golbat (level_happiness) |
| 170 | Chinchou | `s03-floaroma-windworks-catch` | Old Rod |
| 171 | Lanturn | `x06-rod-tour-catch` | Super Rod |
| 172 | Pichu | `s10-route-212-north-catch` | wild |
| 173 | Cleffa | `s05-eterna-route-216-catch` | wild |
| 174 | Igglybuff | `s10-route-212-north-catch` | wild |
| 175 | Togepi | `s10-route-212-north-catch` | wild |
| 176 | Togetic | `p06-resort-routes-catch` | wild |
| 177 | Natu | `s05-eterna-route-216-catch` | wild |
| 178 | Xatu | `p02-route-224-shaymin-catch` | wild |
| 179 | Mareep | `s04-eterna-forest-catch` | wild |
| 180 | Flaaffy | `s29-sunyshore-catch` | wild |
| 181 | Ampharos | `dx04-evolutions-2-catch` | evolve Flaaffy (level) |
| 182 | Bellossom | `dx03-evolutions-1-catch` | evolve Gloom (use_item) |
| 183 | Marill | `s04-eterna-forest-catch` | wild |
| 184 | Azumarill | `s18-surf-backtrack-catch` | Surf |
| 185 | Sudowoodo | `s18-surf-backtrack-catch` | wild |
| 186 | Politoed | `dx03-evolutions-1-catch` | evolve Poliwhirl (trade_with_held_item) |
| 187 | Hoppip | `s04-eterna-forest-catch` | wild |
| 188 | Skiploom | `dx04-evolutions-2-catch` | evolve Hoppip (level) |
| 189 | Jumpluff | `dx04-evolutions-2-catch` | evolve Skiploom (level) |
| 190 | Aipom | `s03-floaroma-windworks-catch` | honey |
| 191 | Sunkern | `s03-floaroma-windworks-catch` | wild |
| 192 | Sunflora | `dx03-evolutions-1-catch` | evolve Sunkern (use_item) |
| 193 | Yanma | `s04-eterna-forest-catch` | radar |
| 194 | Wooper | `s03-floaroma-windworks-catch` | wild |
| 195 | Quagsire | `s15-pastoria-catch` | wild |
| 196 | Espeon | `dx04-evolutions-2-catch` | evolve Eevee (level_happiness_day) |
| 197 | Umbreon | `dx04-evolutions-2-catch` | evolve Eevee (level_happiness_night) |
| 198 | Murkrow | `s04-eterna-forest-catch` | wild |
| 199 | Slowking | `dx03-evolutions-1-catch` | evolve Slowpoke (trade_with_held_item) |
| 200 | Misdreavus | `s04-eterna-forest-catch` | wild |
| 201 | Unown | `s11-route-209-solaceon-catch` | wild |
| 202 | Wobbuffet | `s26-galactic-hq-catch` | radar |
| 203 | Girafarig | `s14-routes-214-213-catch` | wild |
| 204 | Pineco | `s02-oreburgh-catch` | radar |
| 205 | Forretress | `s18-surf-backtrack-catch` | wild |
| 206 | Dunsparce | `s08-route-208-hearthome-catch` | radar |
| 207 | Gligar | `s07-cycling-road-wayward-catch` | wild |
| 208 | Steelix | `s21-iron-island-catch` | wild |
| 209 | Snubbull | `s11-route-209-solaceon-catch` | wild |
| 210 | Granbull | `dx04-evolutions-2-catch` | evolve Snubbull (level) |
| 211 | Qwilfish | `s21-iron-island-catch` | Old Rod |
| 212 | Scizor | `dx03-evolutions-1-catch` | evolve Scyther (trade_with_held_item) |
| 213 | Shuckle | `s14-routes-214-213-catch` | wild |
| 214 | Heracross | `s04-eterna-forest-catch` | honey |
| 215 | Sneasel | `s05-eterna-route-216-catch` | wild |
| 216 | Teddiursa | `s05-eterna-route-216-catch` | wild |
| 217 | Ursaring | `s27-spear-pillar-catch` | wild |
| 218 | Slugma | `s07-cycling-road-wayward-catch` | wild |
| 219 | Magcargo | `p07-stark-mountain-catch` | wild |
| 220 | Swinub | `s05-eterna-route-216-catch` | wild |
| 221 | Piloswine | `s24-snowpoint-catch` | wild |
| 222 | Corsola | `s18-surf-backtrack-catch` | Old Rod |
| 223 | Remoraid | `s08-route-208-hearthome-catch` | Old Rod |
| 224 | Octillery | `s29-sunyshore-catch` | Super Rod |
| 225 | Delibird | `s05-eterna-route-216-catch` | radar |
| 226 | Mantine | `s18-surf-backtrack-catch` | Surf |
| 227 | Skarmory | `s17-celestic-catch` | wild |
| 228 | Houndour | `s01-twinleaf-to-jubilife-catch` | radar |
| 229 | Houndoom | `dx04-evolutions-2-catch` | evolve Houndour (level) |
| 230 | Kingdra | `dx03-evolutions-1-catch` | evolve Seadra (trade_with_held_item) |
| 231 | Phanpy | `s02-oreburgh-catch` | wild |
| 232 | Donphan | `s27-spear-pillar-catch` | wild |
| 233 | Porygon2 | `dx03-evolutions-1-catch` | evolve Porygon (trade_with_held_item) |
| 234 | Stantler | `s02-oreburgh-catch` | radar |
| 235 | Smeargle | `s08-route-208-hearthome-catch` | wild |
| 236 | Tyrogue | `s05-eterna-route-216-catch` | radar |
| 237 | Hitmontop | `dx04-evolutions-2-catch` | evolve Tyrogue (level_atk_eq_def) |
| 238 | Smoochum | `s05-eterna-route-216-catch` | wild |
| 239 | Elekid | `s03-floaroma-windworks-catch` | wild |
| 240 | Magby | `s07-cycling-road-wayward-catch` | wild |
| 241 | Miltank | `s12-veilstone-catch` | wild |
| 242 | Blissey | `dx04-evolutions-2-catch` | evolve Chansey (level_happiness) |
| 243 | Raikou | `x03-legendary-beasts-raikou` | event |
| 244 | Entei | `x03-legendary-beasts-entei` | event |
| 245 | Suicune | `x03-legendary-beasts-suicune` | event |
| 246 | Larvitar | `s02-oreburgh-catch` | wild |
| 247 | Pupitar | `dx04-evolutions-2-catch` | evolve Larvitar (level) |
| 248 | Tyranitar | `dx04-evolutions-2-catch` | evolve Pupitar (level) |
| 249 | Lugia | `p12-lugia-ho-oh-lugia` | event |
| 250 | Ho-Oh | `p12-lugia-ho-oh-ho-oh` | event |
| 251 | Celebi | `x05-celebi-celebi` | event |
| 252 | Treecko | `s02-oreburgh-hoenn-starters` | event |
| 253 | Grovyle | `dx04-evolutions-2-catch` | evolve Treecko (level) |
| 254 | Sceptile | `dx04-evolutions-2-catch` | evolve Grovyle (level) |
| 255 | Torchic | `s02-oreburgh-hoenn-starters` | event |
| 256 | Combusken | `dx04-evolutions-2-catch` | evolve Torchic (level) |
| 257 | Blaziken | `dx04-evolutions-2-catch` | evolve Combusken (level) |
| 258 | Mudkip | `s02-oreburgh-hoenn-starters` | event |
| 259 | Marshtomp | `dx04-evolutions-2-catch` | evolve Mudkip (level) |
| 260 | Swampert | `dx04-evolutions-2-catch` | evolve Marshtomp (level) |
| 261 | Poochyena | `s01-twinleaf-to-jubilife-catch` | wild |
| 262 | Mightyena | `s12-veilstone-catch` | wild |
| 263 | Zigzagoon | `s01-twinleaf-to-jubilife-catch` | wild |
| 264 | Linoone | `s12-veilstone-catch` | wild |
| 265 | Wurmple | `s03-floaroma-windworks-catch` | wild |
| 266 | Silcoon | `s07-cycling-road-wayward-catch` | honey |
| 267 | Beautifly | `s04-eterna-forest-catch` | radar |
| 268 | Cascoon | `s07-cycling-road-wayward-catch` | honey |
| 269 | Dustox | `s04-eterna-forest-catch` | radar |
| 270 | Lotad | `s02-oreburgh-catch` | wild |
| 271 | Lombre | `s16-route-212-south-catch` | wild |
| 272 | Ludicolo | `dx03-evolutions-1-catch` | evolve Lombre (use_item) |
| 273 | Seedot | `s02-oreburgh-catch` | wild |
| 274 | Nuzleaf | `s10-route-212-north-catch` | honey |
| 275 | Shiftry | `dx03-evolutions-1-catch` | evolve Nuzleaf (use_item) |
| 276 | Taillow | `s04-eterna-forest-catch` | wild |
| 277 | Swellow | `s11-route-209-solaceon-catch` | honey |
| 278 | Wingull | `s01-twinleaf-to-jubilife-catch` | wild |
| 279 | Pelipper | `s14-routes-214-213-catch` | wild |
| 280 | Ralts | `s03-floaroma-windworks-catch` | wild |
| 281 | Kirlia | `s08-route-208-hearthome-catch` | wild |
| 282 | Gardevoir | `dx04-evolutions-2-catch` | evolve Kirlia (level) |
| 283 | Surskit | `s01-twinleaf-to-jubilife-catch` | wild |
| 284 | Masquerain | `s18-surf-backtrack-catch` | Surf |
| 285 | Shroomish | `s03-floaroma-windworks-catch` | honey |
| 286 | Breloom | `s15-pastoria-catch` | wild |
| 287 | Slakoth | `s03-floaroma-windworks-catch` | honey |
| 288 | Vigoroth | `s12-veilstone-catch` | honey |
| 289 | Slaking | `dx04-evolutions-2-catch` | evolve Vigoroth (level) |
| 290 | Nincada | `s04-eterna-forest-catch` | wild |
| 291 | Ninjask | `dx04-evolutions-2-catch` | evolve Nincada (level_ninjask) |
| 292 | Shedinja | `dx04-evolutions-2-catch` | evolve Nincada (level_shedinja) |
| 293 | Whismur | `s02-oreburgh-catch` | wild |
| 294 | Loudred | `s14-routes-214-213-catch` | wild |
| 295 | Exploud | `dx04-evolutions-2-catch` | evolve Loudred (level) |
| 296 | Makuhita | `s03-floaroma-windworks-catch` | wild |
| 297 | Hariyama | `s30-victory-road-catch` | wild |
| 298 | Azurill | `s01-twinleaf-to-jubilife-catch` | wild |
| 299 | Nosepass | `s05-eterna-route-216-catch` | wild |
| 300 | Skitty | `s08-route-208-hearthome-catch` | wild |
| 301 | Delcatty | `s29-sunyshore-catch` | radar |
| 302 | Sableye | `s07-cycling-road-wayward-catch` | wild |
| 303 | Mawile | `s07-cycling-road-wayward-catch` | wild |
| 304 | Aron | `s02-oreburgh-catch` | wild |
| 305 | Lairon | `s21-iron-island-catch` | wild |
| 306 | Aggron | `dx04-evolutions-2-catch` | evolve Lairon (level) |
| 307 | Meditite | `s05-eterna-route-216-catch` | wild |
| 308 | Medicham | `s27-spear-pillar-catch` | wild |
| 309 | Electrike | `s03-floaroma-windworks-catch` | wild |
| 310 | Manectric | `s18-surf-backtrack-catch` | wild |
| 311 | Plusle | `s03-floaroma-windworks-catch` | radar |
| 312 | Minun | `s03-floaroma-windworks-catch` | radar |
| 313 | Volbeat | `s04-eterna-forest-catch` | wild |
| 314 | Illumise | `s04-eterna-forest-catch` | wild |
| 315 | Roselia | `s03-floaroma-windworks-catch` | radar |
| 316 | Gulpin | `s15-pastoria-catch` | wild |
| 317 | Swalot | `s15-pastoria-catch` | wild |
| 318 | Carvanha | `s15-pastoria-catch` | Old Rod |
| 319 | Sharpedo | `x06-rod-tour-catch` | Super Rod |
| 320 | Wailmer | `s14-routes-214-213-catch` | Old Rod |
| 321 | Wailord | `s29-sunyshore-catch` | Super Rod |
| 322 | Numel | `s07-cycling-road-wayward-catch` | wild |
| 323 | Camerupt | `p06-resort-routes-catch` | wild |
| 324 | Torkoal | `s07-cycling-road-wayward-catch` | radar |
| 325 | Spoink | `s07-cycling-road-wayward-catch` | wild |
| 326 | Grumpig | `p05-fight-area-catch` | wild |
| 327 | Spinda | `s14-routes-214-213-catch` | radar |
| 328 | Trapinch | `s02-oreburgh-catch` | wild |
| 329 | Vibrava | `p06-resort-routes-catch` | wild |
| 330 | Flygon | `dx04-evolutions-2-catch` | evolve Vibrava (level) |
| 331 | Cacnea | `s14-routes-214-213-catch` | wild |
| 332 | Cacturne | `p06-resort-routes-catch` | wild |
| 333 | Swablu | `s05-eterna-route-216-catch` | wild |
| 334 | Altaria | `s17-celestic-catch` | radar |
| 335 | Zangoose | `s08-route-208-hearthome-catch` | wild |
| 336 | Seviper | `s08-route-208-hearthome-catch` | wild |
| 337 | Lunatone | `s05-eterna-route-216-catch` | wild |
| 338 | Solrock | `s05-eterna-route-216-catch` | wild |
| 339 | Barboach | `s03-floaroma-windworks-catch` | Old Rod |
| 340 | Whiscash | `x06-rod-tour-catch` | Super Rod |
| 341 | Corphish | `s02-oreburgh-catch` | Old Rod |
| 342 | Crawdaunt | `x06-rod-tour-catch` | Super Rod |
| 343 | Baltoy | `s07-cycling-road-wayward-catch` | wild |
| 344 | Claydol | `p06-resort-routes-catch` | wild |
| 345 | Lileep | `s07-cycling-road-wayward-fossils` | event |
| 346 | Cradily | `dx04-evolutions-2-catch` | evolve Lileep (level) |
| 347 | Anorith | `s07-cycling-road-wayward-fossils` | event |
| 348 | Armaldo | `dx04-evolutions-2-catch` | evolve Anorith (level) |
| 349 | Feebas | `s27-spear-pillar-catch` | Old Rod |
| 350 | Milotic | `dx04-evolutions-2-catch` | evolve Feebas (level_beauty) |
| 351 | Castform | `s10-route-212-north-catch` | radar |
| 352 | Kecleon | `s12-veilstone-catch` | radar |
| 353 | Shuppet | `s06-galactic-eterna-chateau-catch` | wild |
| 354 | Banette | `s11-route-209-solaceon-catch` | wild |
| 355 | Duskull | `s06-galactic-eterna-chateau-catch` | wild |
| 356 | Dusclops | `s11-route-209-solaceon-catch` | wild |
| 357 | Tropius | `s15-pastoria-catch` | wild |
| 358 | Chimecho | `s05-eterna-route-216-catch` | wild |
| 359 | Absol | `s12-veilstone-catch` | radar |
| 360 | Wynaut | `s01-twinleaf-to-jubilife-catch` | radar |
| 361 | Snorunt | `s05-eterna-route-216-catch` | wild |
| 362 | Glalie | `s24-snowpoint-catch` | wild |
| 363 | Spheal | `s27-spear-pillar-catch` | Surf |
| 364 | Sealeo | `s26-galactic-hq-catch` | Surf |
| 365 | Walrein | `dx04-evolutions-2-catch` | evolve Sealeo (level) |
| 366 | Clamperl | `s18-surf-backtrack-catch` | Old Rod |
| 367 | Huntail | `x06-rod-tour-catch` | Super Rod |
| 368 | Gorebyss | `x06-rod-tour-catch` | Super Rod |
| 369 | Relicanth | `s17-celestic-catch` | Old Rod |
| 370 | Luvdisc | `s18-surf-backtrack-catch` | Old Rod |
| 371 | Bagon | `s17-celestic-catch` | wild |
| 372 | Shelgon | `s17-celestic-catch` | wild |
| 373 | Salamence | `dx04-evolutions-2-catch` | evolve Shelgon (level) |
| 374 | Beldum | `s02-oreburgh-steven` | event |
| 375 | Metang | `s08-route-208-hearthome-catch` | wild |
| 376 | Metagross | `dx04-evolutions-2-catch` | evolve Metang (level) |
| 377 | Regirock | `x07-regis-regirock` | event |
| 378 | Regice | `x07-regis-regice` | event |
| 379 | Registeel | `x07-regis-registeel` | event |
| 380 | Latias | `p11-latis-weather-trio-latias` | event |
| 381 | Latios | `p11-latis-weather-trio-latios` | event |
| 382 | Kyogre | `p11-latis-weather-trio-kyogre` | event |
| 383 | Groudon | `p11-latis-weather-trio-groudon` | event |
| 384 | Rayquaza | `p11-latis-weather-trio-rayquaza` | event |
| 385 | Jirachi | `x04-mythicals-mew-jirachi-jirachi` | event |
| 386 | Deoxys | `p09-mewtwo-deoxys-deoxys` | event |
| 387 | Turtwig | `s01-twinleaf-to-jubilife-radar-briefcase` | event |
| 388 | Grotle | `dx04-evolutions-2-catch` | evolve Turtwig (level) |
| 389 | Torterra | `dx04-evolutions-2-catch` | evolve Grotle (level) |
| 390 | Chimchar | `s01-twinleaf-to-jubilife-starter` | event |
| 391 | Monferno | `dx04-evolutions-2-catch` | evolve Chimchar (level) |
| 392 | Infernape | `dx04-evolutions-2-catch` | evolve Monferno (level) |
| 393 | Piplup | `s01-twinleaf-to-jubilife-radar-briefcase` | event |
| 394 | Prinplup | `dx04-evolutions-2-catch` | evolve Piplup (level) |
| 395 | Empoleon | `dx04-evolutions-2-catch` | evolve Prinplup (level) |
| 396 | Starly | `s01-twinleaf-to-jubilife-catch` | wild |
| 397 | Staravia | `s10-route-212-north-catch` | wild |
| 398 | Staraptor | `dx04-evolutions-2-catch` | evolve Staravia (level) |
| 399 | Bidoof | `s01-twinleaf-to-jubilife-catch` | wild |
| 400 | Bibarel | `s08-route-208-hearthome-catch` | wild |
| 401 | Kricketot | `s01-twinleaf-to-jubilife-catch` | wild |
| 402 | Kricketune | `s12-veilstone-catch` | wild |
| 403 | Shinx | `s01-twinleaf-to-jubilife-catch` | wild |
| 404 | Luxio | `s29-sunyshore-catch` | wild |
| 405 | Luxray | `dx04-evolutions-2-catch` | evolve Luxio (level) |
| 406 | Budew | `s03-floaroma-windworks-catch` | wild |
| 407 | Roserade | `dx03-evolutions-1-catch` | evolve Roselia (use_item) |
| 408 | Cranidos | `s07-cycling-road-wayward-fossils` | event |
| 409 | Rampardos | `dx04-evolutions-2-catch` | evolve Cranidos (level) |
| 410 | Shieldon | `s07-cycling-road-wayward-fossils` | event |
| 411 | Bastiodon | `dx04-evolutions-2-catch` | evolve Shieldon (level) |
| 412 | Burmy | `s01-twinleaf-to-jubilife-catch` | wild |
| 413 | Wormadam | `s12-veilstone-catch` | honey |
| 414 | Mothim | `s12-veilstone-catch` | honey |
| 415 | Combee | `s04-eterna-forest-catch` | honey |
| 416 | Vespiquen | `s18-surf-backtrack-catch` | honey |
| 417 | Pachirisu | `s03-floaroma-windworks-catch` | wild |
| 418 | Buizel | `s04-eterna-forest-catch` | wild |
| 419 | Floatzel | `s14-routes-214-213-catch` | wild |
| 420 | Cherubi | `s03-floaroma-windworks-catch` | honey |
| 421 | Cherrim | `s16-route-212-south-catch` | honey |
| 422 | Shellos | `s04-eterna-forest-catch` | wild |
| 423 | Gastrodon | `s14-routes-214-213-catch` | wild |
| 424 | Ambipom | `dx04-evolutions-2-catch` | evolve Aipom (level_know_move) |
| 425 | Drifloon | `s03-floaroma-windworks-catch` | wild |
| 426 | Drifblim | `s17-celestic-catch` | wild |
| 427 | Buneary | `s04-eterna-forest-catch` | wild |
| 428 | Lopunny | `dx04-evolutions-2-catch` | evolve Buneary (level_happiness) |
| 429 | Mismagius | `dx03-evolutions-1-catch` | evolve Misdreavus (use_item) |
| 430 | Honchkrow | `dx03-evolutions-1-catch` | evolve Murkrow (use_item) |
| 431 | Glameow | `s11-route-209-solaceon-catch` | wild |
| 432 | Purugly | `s11-route-209-solaceon-catch` | radar |
| 433 | Chingling | `s05-eterna-route-216-catch` | wild |
| 434 | Stunky | `s07-cycling-road-wayward-catch` | wild |
| 435 | Skuntank | `s18-surf-backtrack-catch` | wild |
| 436 | Bronzor | `s05-eterna-route-216-catch` | wild |
| 437 | Bronzong | `s27-spear-pillar-catch` | wild |
| 438 | Bonsly | `s11-route-209-solaceon-catch` | wild |
| 439 | Mime Jr. | `s11-route-209-solaceon-catch` | wild |
| 440 | Happiny | `s10-route-212-north-catch` | wild |
| 441 | Chatot | `s14-routes-214-213-catch` | wild |
| 442 | Spiritomb | `s11-route-209-solaceon-spiritomb` | event |
| 443 | Gible | `s07-cycling-road-wayward-catch` | wild |
| 444 | Gabite | `s30-victory-road-catch` | wild |
| 445 | Garchomp | `dx04-evolutions-2-catch` | evolve Gabite (level) |
| 446 | Munchlax | `s03-floaroma-windworks-catch` | honey |
| 447 | Riolu | `s02-oreburgh-catch` | wild |
| 448 | Lucario | `dx04-evolutions-2-catch` | evolve Riolu (level_happiness_day) |
| 449 | Hippopotas | `s14-routes-214-213-catch` | wild |
| 450 | Hippowdon | `p06-resort-routes-catch` | wild |
| 451 | Skorupi | `s15-pastoria-catch` | wild |
| 452 | Drapion | `s15-pastoria-catch` | wild |
| 453 | Croagunk | `s04-eterna-forest-catch` | wild |
| 454 | Toxicroak | `s15-pastoria-catch` | wild |
| 455 | Carnivine | `s15-pastoria-catch` | wild |
| 456 | Finneon | `s01-twinleaf-to-jubilife-catch` | Old Rod |
| 457 | Lumineon | `x06-rod-tour-catch` | Super Rod |
| 458 | Mantyke | `s18-surf-backtrack-catch` | Surf |
| 459 | Snover | `s05-eterna-route-216-catch` | wild |
| 460 | Abomasnow | `s24-snowpoint-catch` | wild |
| 461 | Weavile | `s24-snowpoint-catch` | wild |
| 462 | Magnezone | `dx04-evolutions-2-catch` | evolve Magneton (level_magnetic_field) |
| 463 | Lickilicky | `dx04-evolutions-2-catch` | evolve Lickitung (level_know_move) |
| 464 | Rhyperior | `dx03-evolutions-1-catch` | evolve Rhydon (trade_with_held_item) |
| 465 | Tangrowth | `dx04-evolutions-2-catch` | evolve Tangela (level_know_move) |
| 466 | Electivire | `dx03-evolutions-1-catch` | evolve Electabuzz (trade_with_held_item) |
| 467 | Magmortar | `dx03-evolutions-1-catch` | evolve Magmar (trade_with_held_item) |
| 468 | Togekiss | `dx03-evolutions-1-catch` | evolve Togetic (use_item) |
| 469 | Yanmega | `dx04-evolutions-2-catch` | evolve Yanma (level_know_move) |
| 470 | Leafeon | `dx04-evolutions-2-catch` | evolve Eevee (level_moss_rock) |
| 471 | Glaceon | `dx04-evolutions-2-catch` | evolve Eevee (level_ice_rock) |
| 472 | Gliscor | `dx03-evolutions-1-catch` | evolve Gligar (level_with_held_item_night) |
| 473 | Mamoswine | `dx04-evolutions-2-catch` | evolve Piloswine (level_know_move) |
| 474 | Porygon-Z | `dx03-evolutions-1-catch` | evolve Porygon2 (trade_with_held_item) |
| 475 | Gallade | `dx03-evolutions-1-catch` | evolve Kirlia (use_item_male) |
| 476 | Probopass | `dx04-evolutions-2-catch` | evolve Nosepass (level_magnetic_field) |
| 477 | Dusknoir | `dx03-evolutions-1-catch` | evolve Dusclops (trade_with_held_item) |
| 478 | Froslass | `s24-snowpoint-catch` | radar |
| 479 | Rotom | `s06-galactic-eterna-chateau-rotom` | event |
| 480 | Uxie | `x01-lake-trio-uxie` | event |
| 481 | Mesprit | `x01-lake-trio-mesprit` | event |
| 482 | Azelf | `x01-lake-trio-azelf` | event |
| 483 | Dialga | `p03-dialga-palkia-dialga` | event |
| 484 | Palkia | `p03-dialga-palkia-palkia` | event |
| 485 | Heatran | `p08-heatran-battleground-heatran` | event |
| 486 | Regigigas | `s24-snowpoint-regigigas` | event |
| 487 | Giratina | `s28-distortion-world-giratina` | event |
| 488 | Cresselia | `p10-cresselia-darkrai-cresselia` | event |
| 489 | Phione | `dx05-phione-dex-check-phione` | event |
| 490 | Manaphy | `s10-route-212-north-manaphy-egg` | event |
| 491 | Darkrai | `p10-cresselia-darkrai-darkrai` | event |
| 492 | Shaymin | `p02-route-224-shaymin-shaymin` | event |
| 493 | Arceus | `a03-arceus-arceus` | event |
