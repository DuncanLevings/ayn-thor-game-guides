# Coverage research — Pokémon Platinum (DS, US)

Researched 2026-12-13 for the 100% inventory (Stage 2). Everything is paraphrased. Source IDs S040–S069 are listed at the end. Items marked **verify** need confirming in play and belong in `to-confirm.md`. Corrections made on 2026-12-13 (batch 3) from the decompilation (S001) are marked "[S001]" in place and explained in "Correction 2" at the end.

Scope reminder (from `intake.md`): story and post-game; the National Pokédex as far as one cartridge allows; every Battle Frontier gold print; every Trainer Card star; every legendary; the RetroAchievements set as checklist content only.

## 1. RetroAchievements

**Result: the achievement list could not be obtained. Do not guess titles.**

What was established [S040]:
- Platinum (DS) has a RetroAchievements presence, split into a base set plus subsets. A web search surfaced individual achievement pages (retroachievements.org/achievement/...), which are not readable by automated tools (Cloudflare 403). I did not try to get around that.
- The base set contains at least two catch achievements: "Knowledge Is Power" (5 points: capture Uxie in the cave at Lake Acuity) and a Giratina catch achievement. Nothing else about the base set's size or contents was returned.
- A "Professor Oak Challenge" subset shows 188 achievements in page footers (goal: collect all 90 Pokémon currently available and earn the Relic Badge). A "Shiny Pokémon" subset also exists (example: catch a wild shiny Absol). These subset items are not base-set items; the Oak Challenge text looks like a different-game name leaking into the page footer, so treat the 188 figure as unreliable until seen first-hand. **verify**
- Exophase mirrors the set (about 101 achievements per the search snippet, e.g. find a shiny, fully furnish a Secret Base) but returned HTTP 403 to automated fetch, so the list is not captured.
- The RA guides wiki clone (`RetroAchievements/guides.wiki`, 447 files) contains no Pokémon Platinum, Diamond, Pearl or HeartGold page. Only a Pokémon FireRed guide and other-platform pages exist.

Open gap (owner paste request): the base-set achievement list (title, description, points) for Pokémon Platinum Version (US), plus whether the subsets (Oak Challenge, Shiny) should be in scope. The owner can copy the table from the game's RA page in a normal browser and paste it into a file under `source-notes/`. Until then the guide's RA checklist stays empty; do not invent entries.

## 2. Pokédex

### 2.1 Method and totals

The obtainable set was built from the PokeAPI per-version encounter data for Platinum (wild, gift, gift egg, static, roaming, honey tree, NPC trade, Feebas tile fishing; this data already includes Poké Radar, swarms, Great Marsh, Trophy Garden and GBA-slot encounters) [S069], then checked against Serebii's availability pages [S041–S054]. Evolution and breeding were then added by rule: any species reachable by level, stone, item, happiness, beauty or move evolution from an obtainable species is obtainable; any pre-evolution/baby of an obtainable species is obtainable by breeding.

| Result | Count |
|---|---|
| Species 1-493 | 493 |
| **Obtainable in Platinum alone (one cartridge, one chosen starter line, no trade, no GBA slot, no event)** | **377** |
| Excluded | 116 (groups A-E below: 56 + 31 + 14 + 9 + 6) |

Counting note: the script first reported 397 because its evolution step also added Gen 5+ species (ids above 493) and counted all three starter lines. After limiting to ids 1-493 the set is 383, and removing the two starter lines the player does not pick (6 species, group E) gives 377. The full 377 list is at the end of this file.

### 2.2 Methods that add Pokémon (earliest point)

| Method | Pokémon | Earliest point / condition | Source |
|---|---|---|---|
| Starter | Turtwig, Chimchar or Piplup line: pick one from the briefcase at the start; the other two lines are not available in-game (group E) | Start of game | S069 |
| Gift Pokémon | Eevee (Hearthome, from Bebe, Lv 20); Porygon (Veilstone, Lv 25); fossils Omanyte, Kabuto, Aerodactyl, Lileep, Anorith and **one of** Cranidos or Shieldon (fossils are dug only in the Underground and revived at the Oreburgh Mining Museum; the Trainer ID parity decides which of the Skull or Armor Fossil can be dug) [S001] | Eevee after Hearthome; fossils after the Explorer Kit (Eterna) and the National Dex for all but the parity fossil | S043, S069 |
| Gift egg | Togepi (from Cynthia after the Eterna Galactic Building events), Riolu (from Riley after Iron Island) | Mid story | S043 |
| NPC trades | Abra, Chatot, Haunter, Magikarp (in-game trades, two-way swap with an NPC) | Various towns | S069 |
| Static encounters (non-legendary) | Drifloon (Lv 15, Fridays, Valley Windworks), Rotom (Lv 20, Old Chateau TV, evenings), Giratina (Distortion World); Spiritomb (Lv 25) is **excluded** (needs 32 Underground player contacts) [S001] | Story/post-game | S044, S069 |
| Honey trees | Wurmple, Combee, Aipom, Burmy, Cherubi, Heracross, Munchlax (Munchlax rare, depends on SID) | Honey from Floaroma Meadow after the Galactic grunt event; trees on routes 205-222 and some dungeons; tree Pokémon appears after about 6 hours | S051 |
| Feebas | Feebas (tile fishing, Mt Coronet area lakes) | Mid game | S069 |
| Swarms | 22 species by location (Doduo, Zigzagoon, Cubone, Larvitar, Phanpy, Dunsparce, Snubbull, Spoink, Drowzee, Delibird, Voltorb, Farfetch'd, Skitty, Natu, Makuhita, Krabby, Spinda, Beldum, Pinsir, Corsola, Electrike, Slakoth) | National Dex, daily swarm from the rival's sister in Sandgem | S046 |
| Poké Radar only | 31 species by wild encounter (exact list in systems.md SY-12; the 32 below and the "extras" were wrong) (Nidoran both, Sentret, Sunkern, Hoppip, Slowpoke, Baltoy, Stantler, Smeargle, Kirlia, Tauros, Miltank, Bagon, Tyrogue, Grimer, Swellow, Poochyena, Piloswine, Nidorina, Nidorino, Flaaffy, Mankey, Primeape, Torkoal, Venonat, Venomoth, Togepi, Wobbuffet, Aron, Mareep, Nincada, Loudred, plus Skorupi-type extras) | Poké Radar from Rowan after the Sinnoh Dex is complete | S047 |
| Trophy Garden | 16 species rotate daily, two at a time (Clefairy, Jigglypuff, Meowth, Chansey, Ditto, Eevee, Cleffa, Igglybuff, Marill, Azurill, Plusle, Minun, Castform, Bonsly, Mime Jr, Happiny) | National Dex, Mr. Backlot's mansion on Route 212 | S048 |
| Great Marsh | 27 species, some only after National Dex (Arbok needs FireRed in the slot; Paras, Exeggcute, Kangaskhan, Shroomish, Gulpin, Carvanha, Kecleon, Drapion, Toxicroak need National Dex) | Pastoria; marsh visits | S049 |
| Roaming | Mesprit, Cresselia, Articuno, Zapdos, Moltres (location tracked with the Pokétch marking map) | See section 5 | S045 |
| Breeding | Baby Pokémon and pre-evolutions of every obtainable species (Pichu, Cleffa, Igglybuff, Togepi, Tyrogue, Smoochum, Elekid, Magby, Wynaut, Azurill, Budew, Chingling, Bonsly, Mime Jr, Happiny, Munchlax, Riolu, Mantyke etc.) | Day Care in Solaceon Town (not Route 209) [S001] | S069 |
| Evolution by item, level, happiness, move or location | Magnezone, Probopass, Leafeon, Glaceon, Gliscor, Weavile, Togekiss, Yanmega, Tangrowth, Lickilicky, Mamoswine, Roserade, Honchkrow-line not included | Specific places or items | S069 |

Sinnoh Dex completion is a story prerequisite for the Poké Radar and National Dex features (see 2.4).

### 2.3 Excluded list, grouped by reason

Groups (56 + 31 + 14 + 9 + 6 = 116):

**A. Not in Platinum at all; only by Pal Park (GBA game), trade or other cartridge (56)** — matches Serebii's "missing" page exactly [S042]:
1 Bulbasaur, 2 Ivysaur, 3 Venusaur, 4 Charmander, 5 Charmeleon, 6 Charizard, 7 Squirtle, 8 Wartortle, 9 Blastoise, 150 Mewtwo, 151 Mew, 152–160 Johto starter lines, 198 Murkrow, 200 Misdreavus, 243 Raikou, 244 Entei, 245 Suicune, 249 Lugia, 250 Ho-Oh, 251 Celebi, 252–260 Hoenn starter lines, 328 Trapinch, 329 Vibrava, 330 Flygon, 366 Clamperl, 367 Huntail, 368 Gorebyss, 380 Latias, 381 Latios, 382 Kyogre, 383 Groudon, 384 Rayquaza, 385 Jirachi, 386 Deoxys, 429 Mismagius, 430 Honchkrow, 431 Glameow, 432 Purugly, 434 Stunky, 435 Skuntank.
Reason: Gen I–III species and Gen IV species not placed in Platinum; need a GBA game via Pal Park, or trading from Diamond/Pearl/HeartGold/SoulSilver.

**B. Need a GBA cartridge in the DS second slot (31)** [S050]: Caterpie line (10–12), Weedle line (13–15), Ekans, Arbok, Sandshrew, Sandslash, Vulpix, Ninetales, Growlithe, Arcanine, Pineco, Forretress, Shuckle, Teddiursa, Ursaring, Lotad line (270–272), Seedot line (273–275), Sableye, Mawile, Zangoose, Seviper, Lunatone, Solrock. The Great Marsh Arbok also needs FireRed. Excluded: the owner's setup has no GBA slot.

**C. Need trade evolution with no in-game alternative (14)**: Alakazam, Machamp, Golem, Gengar (also GBA-slot only in the wild), Politoed, Slowking, Scizor, Kingdra, Porygon2, Porygon-Z, Rhyperior, Electivire, Magmortar, Dusknoir. Steelix is an exception: it appears in the wild, so it stays obtainable. Their pre-evolutions are obtainable (Kadabra, Machoke, Graveler, Haunter via NPC trade, Poliwhirl, Slowpoke, Scyther, Seadra, Porygon, Rhydon, Electabuzz, Magmar, Dusclops).

**D. Event-only or event-gated (9)**: Regirock, Regice, Registeel (their Platinum caves require the 2008 movie Regigigas), Regigigas (needs the three Regis; and the Regis need the event Regigigas), Manaphy (egg from Pokémon Ranger, not in game), Phione (bred from Manaphy), Darkrai (Member's Card, Canalave inn), Shaymin (Oak's Letter, Route 224), Arceus (Azure Flute, Spear Pillar) [S043, S044, S051, S052, S053]. None can be obtained by in-game means. Nothing about them was found that works without the event items, but this is consistent across both Serebii and PokeAPI.

**E. Starter lines not chosen (6)**: the two Sinnoh starter lines the player does not pick (Turtwig/Grotle/Torterra, Chimchar/Monferno/Infernape or Piplup/Prinplup/Empoleon, whichever two are not chosen). Platinum gives only one; the others need trade or another save [S069]. Which three are excluded depends on the choice; the owner's pick is a route decision.

Not counted: Rotom's appliance forms (Heat/Wash/Frost/Fan/Mow need the Secret Key, a past distribution) and Giratina Origin/Shaymin Sky forms (not separate Pokédex entries) [S054].

### 2.4 Pokédex completion in-game

- **Sinnoh Pokédex diploma and National Dex unlock**: see all 210 Sinnoh Dex entries (seen, not caught) [S058, S068]. Manaphy counts as one of the 210. It can only be marked seen by reading the book on the desk in Mr. Backlot's mansion main room (Route 212). Unown (Solaceon Ruins, only the deepest room) and Rotom (Old Chateau TV, 8 pm onwards) are also commonly missed. Reward: Professor Rowan gives the Poké Radar and the National Dex when the Sinnoh Dex is complete (Oak appears). The National Dex opens swarms, Pal Park (unusable without GBA), the Battle Zone/Fight Area post-game, and the later legendary events.
- **National Dex diploma** (given by a person in the Valor Lakefront hotel): own all species except 11: Mew, Lugia, Ho-Oh, Celebi, Jirachi, Deoxys, Phione, Manaphy, Darkrai, Shaymin and Arceus [S068]. That is 482 owned. Reaching 482 needs species from groups A–C above, so **the National diploma is not achievable on one cartridge**. Everything obtainable alone still counts toward the in-game count.

## 3. Battle Frontier

Location: north of the Fight Area, accessible after the Hall of Fame [S055, S062]. Five facilities, each with a Frontier Brain who appears only in the Single Battle challenge. First Brain win gives the silver print, the second win the gold print; each Brain win pays 20 BP. Prints are held on the Frontier Record (upgraded Vs. Recorder). Win streaks are counted per Pokémon team in the Hall; a Brain battle is the 21st/49th (or 50th/170th) win. Fights give no experience or money; Pokémon met do not enter the Pokédex.

| Facility | Brain | Silver print | Gold print | Format and notes | Source |
|---|---|---|---|---|---|
| Battle Tower | Tower Tycoon Palmer | 21st consecutive single win (Palmer after 20 wins) | 49th consecutive single win (Palmer after 48 wins) | Rounds of 7; Single (3v3), Double (4v4), Multi, Wi-Fi; Level 50. Gold team is legendaries (Heatran, Regigigas, Cresselia) | S056, S067 |
| Battle Factory | Factory Head Thorton | 21 | 49 | Rental Pokémon; Level 50 or Open Level; swap one after each win. Thorton uses rentals too. **US Platinum Rev 0 and Rev 1 bug**: Thorton uses the opposite team set at the 49th (Lv 50) / 21st (Open) battle | S066, S057 |
| Battle Arcade | Arcade Star Dahlia | 21 | 49 | 3v3, roulette applies events before every battle; held items removed; Dahlia's teams are fixed (gold includes Zapdos, Blaziken, Togekiss) | S065 |
| Battle Castle | Castle Valet Darach | 21 | 49 | Pokémon are not healed between fights; Castle Points (CP) buy healing/scouting; may skip battles from the gold stage for 50 CP (Serebii); gold team includes Entei | S064, S056 |
| Battle Hall | Hall Matron Argenta | 50 total wins | 170 total wins | 10 battles per round, one Pokémon (two in Doubles, same species), chosen opponent type with ranks 1-10 (17 types × 10 ranks = 170); the Pokémon must stay the same for the streak; Pokémon level 30 or higher | S063 |

Rules for all: 3v3 singles in rounds of 7 (Hall: 10); a banned list excludes Mewtwo, Mew, Lugia, Ho-Oh, Celebi, Kyogre, Groudon, Rayquaza, Jirachi, Deoxys, Rotom forms, Dialga, Palkia, Giratina, Phione, Manaphy, Darkrai, Shaymin, Arceus (and eggs) [S062]. Soul Dew and Griseous Orb are effectively nullified.

BP basics [S062]: BP are earned per set of wins (more for longer streaks and Brains: 20 BP each). Spent at the Exchange Service Corner: vitamins 1 BP each; Rare Candy 48 BP; Power items 16 BP; held items such as Choice Band/Scarf, Focus Sash, Scope Lens, Muscle Band, Razor Claw/Fang 48 BP; TMs 32–80 BP (Toxic, Thunder Wave, Will-O-Wisp, Attract, Aerial Ace, Brick Break, Bulk Up, Calm Mind, X-Scissor, Shadow Ball, Energy Ball, Sludge Bomb, Dragon Pulse, Stone Edge, Earthquake). A Scratch-Off corner sells 1 BP cards for berries and a Nugget.

Print count: 5 silver + 5 gold = 10 prints; **gold prints = 5 required for the owner's "every gold print"**.

## 4. Trainer Card stars

Stars on the Sinnoh card (levels: Normal, Cobalt, Bronze, Silver, Gold, Black) [S060, S059, S061]. Per Bulbapedia, the five conditions are:

1. Record in the Hall of Fame (defeat the Champion). Earliest: after Cynthia.
2. Complete the National Pokédex: own all species except Mew, Lugia, Ho-Oh, Celebi, Jirachi, Deoxys, Phione, Manaphy, Darkrai, Shaymin, Arceus (482 owned). **Not possible on one cartridge** (needs Pal Park/trade).
3. Win one Master Rank Super Contest. Earliest: Super Contests (Hearthome) after clearing earlier ranks; needs a Pokémon with high condition stats.
4. Obtain the Platinum flag in the Underground: capture 50 flags in the Underground flag game against other players [S061]. **Requires other players (wireless).** Serebii describes the same step as capture-the-flag with others [S059].
5. Win 100 Battle Tower battles in a row.

Notes: Serebii's order differs (it lists contest, Underground, Pokédex, Tower in a different order and calls the first card Red/Blue). Conflict is only presentation, not conditions. Stars can be earned in any order [S059]. Under the owner's scope, stars 2 and 4 are **unreachable on one cartridge without another player/GBA**; star 4 could be done with a second DS or a Wi-Fi/Local-wireless partner via emulator; flag it for an owner decision. Star 3 (Master Rank Super Contest) feeds nothing else. Star 5 (100 straight Tower wins) is fully in-game.

## 5. Legendaries and one-time Pokémon

Levels from [S044, S045, S069] and checked against the decompilation [S001] (`StartLegendaryBattle`/roamer data; see stages.md). **Respawn rule [S001 `res/field/maps/pokemon_league_hall_of_fame/scripts.s:123-144`]:** each new Hall of Fame entry brings back any uncaught Dialga, Palkia, Azelf, Uxie, Giratina, Heatran (once Buck at the Battleground has been spoken to) and Regigigas (National Dex on), and any Mesprit, Cresselia, Articuno, Zapdos or Moltres that was knocked out (a roamer that merely fled and still roams is not reset). So none of these is lost for good; a miss costs another Elite Four run. Nothing here needs `verify`.

| Pokémon | Where / how | Level | Prerequisite | Notes |
|---|---|---|---|---|
| Giratina (Altered; Origin only while the Griseous Orb is held) | End of Distortion World | 47 | Story (Team Galactic finale) | Origin Forme with the orb inside Distortion World; leaves as Altered otherwise. Save first; soft-reset candidate for nature/IVs |
| Uxie | Lake Acuity cave | 50 | After Giratina; Rock Climb (Icicle Badge) | Static; respawns after each Hall of Fame if not caught [S001] |
| Azelf | Lake Valor cave | 50 | After Giratina | Static; respawns after each Hall of Fame if not caught [S001] |
| Mesprit | Lake Verity cave then roams | 50 | After Giratina | Flees on first meeting, tracked with Pokétch marking map; respawns after a Hall of Fame only if it was knocked out [S001] |
| Dialga | Spear Pillar (blue portal) | 70 | Hall of Fame, talk to Cynthia's grandmother in Celestic Town, bring the Adamant Orb from Mt. Coronet 4F. **No National Dex needed** [S001 `celestic_town_north_house`, `mt_coronet_6f`; stages.md ST-43] | Static; respawns after each Hall of Fame if not caught [S001] |
| Palkia | Spear Pillar (pink portal) | 70 | Same, with the Lustrous Orb | Static; respawns like Dialga [S001] |
| Heatran | Stark Mountain, after Charon is arrested | 50 | National Dex, Stark Mountain story | Static; bring Dusk Balls; respawns after a Hall of Fame if uncaught and Buck was spoken to [S001] |
| Regigigas | Snowpoint Temple basement | 1 | Regirock, Regice, Registeel in party | **Unobtainable alone**; see exclusions |
| Cresselia | Full Moon Island | 50 | National Dex; the Canalave ship; sailor event | Flees and roams after first talk; respawns after a Hall of Fame only if knocked out [S001] |
| Articuno / Zapdos / Moltres | Roam Sinnoh | 60 each | National Dex, visit Oak in Eterna after Pal Park visit | Roamers; Pokétch marking map; each respawns after a Hall of Fame only if knocked out [S001] |
| Regirock / Regice / Registeel | Route 228 / Mt. Coronet exit to Route 216 / Iron Island | 30 | Event Regigigas in party | Excluded |
| Darkrai | New Moon Island | 50 | Member's Card event | Excluded |
| Shaymin | Flower Paradise | 30 | Oak's Letter event | Excluded |
| Arceus | Spear Pillar | 80 | Azure Flute event | Excluded |
| Rotom | Old Chateau (TV, 8 pm onward) | 20 [S001] | Story, Eterna Forest | Appliance forms need the Secret Key event |
| Spiritomb | Route 209 Hallowed Tower static | 25 [S001] | Odd Keystone plus 32 Underground contacts with other players | **Excluded on one cartridge** (see Correction) |
| Drifloon | Valley Windworks, Fridays | 15 [S001] | Story (after Mars) | Not legendary |

Soft reset candidates (permitted by the owner): Giratina, Uxie, Azelf, Mesprit (first fight only), Dialga, Palkia, Heatran, Cresselia (first meeting), Articuno/Zapdos/Moltres (roamers, harder; save before first encounter), Rotom, Drifloon.

## 6. Other completion records (outside the stated scope unless noted)

- Pokétch apps: 24 apps, collected through the game (outside scope).
- Seals and Ball Capsule decorations, Secret Base furnishings (the RA set mentions fully furnishing a Secret Base; if the RA checklist is added, this would enter scope).
- Underground: spheres, traps, flags; flags feed star 4 (needs other players).
- Contest ribbons across Normal/Great/Ultra/Master ranks and categories; Master Rank in any Super Contest feeds star 3.
- Hall of Fame entries (first one feeds star 1).
- Battle Frontier prints feed the owner's "every gold print" scope only; they do not feed a Sinnoh star (that was an Emerald rule).
- Wi-Fi Plaza, Mystery Gift, Pal Park, Union Room: all unusable or event-dependent.
- Pokémon with the Origin/Sky forms: obtainable form changes, not extra dex entries.

## Open gaps

1. RA base-set list not captured (owner paste).
2. Obtainable total: settled in "Correction 2": 382 in coverage.json with all three starter lines, 376 with one starter line, **374 once the unavailable fossil line is dropped** (same as the RetroAchievements catch-all). Re-derived from S001, no longer depends on PokeAPI.
3. Starter lines: confirm in play that only one starter can be obtained in-game.
4. Per-species wild locations not enumerated here; do per phase.
5. (Settled) Re-spawn rules: see section 5 [S001].
6. (Settled) Rotom Lv 20, Spiritomb Lv 25, Drifloon Lv 15; the Odd Keystone no longer matters because Spiritomb is excluded.
7. Whether star 4 (flags) can be done alone (single DS) — no; needs another player.

## Sources

| ID | URL | Title | Accessed | Covers |
|---|---|---|---|---|
| S040 | https://github.com/RetroAchievements/guides.wiki ; web search results pointing at retroachievements.org/achievement/168719, /91490 etc.; https://www.exophase.com/game/pokemon-platinum-version-retro/achievements/ | RA guides wiki clone (no Platinum page); RA achievement pages (not fetched); Exophase (HTTP 403) | 2026-12-13 | RA set status and the two known achievement names |
| S041 | https://www.serebii.net/platinum/exclusives.shtml | Platinum exclusives | 2026-12-13 | Platinum-only wild Pokémon and forms |
| S042 | https://www.serebii.net/platinum/missing.shtml | Missing Pokémon | 2026-12-13 | 56 species not in game |
| S043 | https://www.serebii.net/platinum/gift.shtml | Gift Pokémon | 2026-12-13 | Eevee, Porygon, Togepi egg, Riolu egg |
| S044 | https://www.serebii.net/platinum/legends.shtml | Legendary Pokémon | 2026-12-13 | Legendary locations/levels/prereqs, event legends |
| S045 | https://www.serebii.net/platinum/roaming.shtml | Roaming Pokémon | 2026-12-13 | Roamers |
| S046 | https://www.serebii.net/platinum/swarms.shtml | Swarming Pokémon | 2026-12-13 | Swarm species per route |
| S047 | https://www.serebii.net/platinum/pokeradar.shtml | Poké Radar Pokémon | 2026-12-13 | Radar-only species |
| S048 | https://www.serebii.net/platinum/trophygarden.shtml | Trophy Garden | 2026-12-13 | Garden species |
| S049 | https://www.serebii.net/platinum/greatmarsh.shtml | Great Marsh | 2026-12-13 | Safari species |
| S050 | https://www.serebii.net/platinum/gbainsertion.shtml | GBA Insertion | 2026-12-13 | GBA-slot-only species |
| S051 | https://www.serebii.net/platinum/honeytrees.shtml ; https://www.serebii.net/platinum/regigigas.shtml | Honey Trees; Regi Factor | 2026-12-13 | Honey tree species; Regigigas event requirement |
| S052 | https://www.serebii.net/platinum/arceus.shtml | Arceus Factor | 2026-12-13 | Arceus event |
| S053 | https://www.serebii.net/platinum/rotom.shtml | Rotom Factor | 2026-12-13 | Rotom forms need Secret Key |
| S054 | https://www.serebii.net/platinum/battlefrontier.shtml | Battle Frontier | 2026-12-13 | Facility overview |
| S055 | https://www.serebii.net/platinum/frontierbrains.shtml | Frontier Brains | 2026-12-13 | Brain streak numbers and teams |
| S056 | https://www.serebii.net/platinum/battletower.shtml | Battle Tower | 2026-12-13 | Tower formats and Palmer |
| S057 | https://www.serebii.net/platinum/battlefactory.shtml ; /battlecastle.shtml | Battle Factory; Battle Castle | 2026-12-13 | Factory rental rules, Castle |
| S058 | https://www.serebii.net/platinum/nationaldex.shtml | The National Pokédex | 2026-12-13 | Dex requirement, commonly missed species |
| S059 | https://serebii.net/diamondpearl/trainercard.shtml | DP Trainer Card | 2026-12-13 | Star conditions (Serebii wording) |
| S060 | https://bulbapedia.bulbagarden.net/wiki/Trainer_Card_level | Trainer Card level | 2026-12-13 | Sinnoh star conditions |
| S061 | https://bulbapedia.bulbagarden.net/wiki/Sinnoh_Underground | Underground | 2026-12-13 | Platinum flag (50 flags) |
| S062 | https://bulbapedia.bulbagarden.net/wiki/Battle_Frontier_(Generation_IV) | Battle Frontier (Gen IV) | 2026-12-13 | Prints, banned list, BP shop |
| S063 | https://bulbapedia.bulbagarden.net/wiki/Battle_Hall | Battle Hall | 2026-12-13 | Hall rules, 50/170 wins |
| S064 | https://bulbapedia.bulbagarden.net/wiki/Battle_Castle | Battle Castle | 2026-12-13 | Castle rules, 21/49 |
| S065 | https://bulbapedia.bulbagarden.net/wiki/Battle_Arcade | Battle Arcade | 2026-12-13 | Arcade rules, 21/49 |
| S066 | https://bulbapedia.bulbagarden.net/wiki/Battle_Factory_(Generation_IV) | Battle Factory (Gen IV) | 2026-12-13 | Factory rules, Thorton US bug |
| S067 | https://bulbapedia.bulbagarden.net/wiki/Battle_Tower_(Sinnoh) | Battle Tower (Sinnoh) | 2026-12-13 | Palmer 21/49 |
| S068 | https://bulbapedia.bulbagarden.net/wiki/Diploma | Diploma | 2026-12-13 | Sinnoh (see 210) and National (482) diploma rules |
| S069 | https://github.com/PokeAPI/pokeapi/tree/master/data/v2/csv (encounters, encounter_slots, pokemon_species, pokemon_evolution) | PokeAPI CSV data | 2026-12-13 | Platinum encounter table by method |

## Appendix: the 377 obtainable species (national numbers)

Note (batch 3): this list is the original PokeAPI-based one. It still contains Spiritomb (442) and both fossil lines; see Correction 2 for the true totals (376 with one starter line, 374 after the fossil parity).

16 Pidgey, 17 Pidgeotto, 18 Pidgeot, 19 Rattata, 20 Raticate, 21 Spearow, 22 Fearow, 25 Pikachu, 26 Raichu, 29 Nidoran♀, 30 Nidorina, 31 Nidoqueen, 32 Nidoran♂, 33 Nidorino, 34 Nidoking, 35 Clefairy, 36 Clefable, 39 Jigglypuff, 40 Wigglytuff, 41 Zubat, 42 Golbat, 43 Oddish, 44 Gloom, 45 Vileplume, 46 Paras, 47 Parasect, 48 Venonat, 49 Venomoth, 50 Diglett, 51 Dugtrio, 52 Meowth, 53 Persian, 54 Psyduck, 55 Golduck, 56 Mankey, 57 Primeape, 60 Poliwag, 61 Poliwhirl, 62 Poliwrath, 63 Abra, 64 Kadabra, 66 Machop, 67 Machoke, 69 Bellsprout, 70 Weepinbell, 71 Victreebel, 72 Tentacool, 73 Tentacruel, 74 Geodude, 75 Graveler, 77 Ponyta, 78 Rapidash, 79 Slowpoke, 80 Slowbro, 81 Magnemite, 82 Magneton, 83 Farfetch’d, 84 Doduo, 85 Dodrio, 86 Seel, 87 Dewgong, 88 Grimer, 89 Muk, 90 Shellder, 91 Cloyster, 92 Gastly, 93 Haunter, 95 Onix, 96 Drowzee, 97 Hypno, 98 Krabby, 99 Kingler, 100 Voltorb, 101 Electrode, 102 Exeggcute, 103 Exeggutor, 104 Cubone, 105 Marowak, 106 Hitmonlee, 107 Hitmonchan, 108 Lickitung, 109 Koffing, 110 Weezing, 111 Rhyhorn, 112 Rhydon, 113 Chansey, 114 Tangela, 115 Kangaskhan, 116 Horsea, 117 Seadra, 118 Goldeen, 119 Seaking, 120 Staryu, 121 Starmie, 122 Mr. Mime, 123 Scyther, 124 Jynx, 125 Electabuzz, 126 Magmar, 127 Pinsir, 128 Tauros, 129 Magikarp, 130 Gyarados, 131 Lapras, 132 Ditto, 133 Eevee, 134 Vaporeon, 135 Jolteon, 136 Flareon, 137 Porygon, 138 Omanyte, 139 Omastar, 140 Kabuto, 141 Kabutops, 142 Aerodactyl, 143 Snorlax, 144 Articuno, 145 Zapdos, 146 Moltres, 147 Dratini, 148 Dragonair, 149 Dragonite, 161 Sentret, 162 Furret, 163 Hoothoot, 164 Noctowl, 165 Ledyba, 166 Ledian, 167 Spinarak, 168 Ariados, 169 Crobat, 170 Chinchou, 171 Lanturn, 172 Pichu, 173 Cleffa, 174 Igglybuff, 175 Togepi, 176 Togetic, 177 Natu, 178 Xatu, 179 Mareep, 180 Flaaffy, 181 Ampharos, 182 Bellossom, 183 Marill, 184 Azumarill, 185 Sudowoodo, 187 Hoppip, 188 Skiploom, 189 Jumpluff, 190 Aipom, 191 Sunkern, 192 Sunflora, 193 Yanma, 194 Wooper, 195 Quagsire, 196 Espeon, 197 Umbreon, 201 Unown, 202 Wobbuffet, 203 Girafarig, 206 Dunsparce, 207 Gligar, 208 Steelix, 209 Snubbull, 210 Granbull, 211 Qwilfish, 214 Heracross, 215 Sneasel, 218 Slugma, 219 Magcargo, 220 Swinub, 221 Piloswine, 222 Corsola, 223 Remoraid, 224 Octillery, 225 Delibird, 226 Mantine, 227 Skarmory, 228 Houndour, 229 Houndoom, 231 Phanpy, 232 Donphan, 234 Stantler, 235 Smeargle, 236 Tyrogue, 237 Hitmontop, 238 Smoochum, 239 Elekid, 240 Magby, 241 Miltank, 242 Blissey, 246 Larvitar, 247 Pupitar, 248 Tyranitar, 261 Poochyena, 262 Mightyena, 263 Zigzagoon, 264 Linoone, 265 Wurmple, 266 Silcoon, 267 Beautifly, 268 Cascoon, 269 Dustox, 276 Taillow, 277 Swellow, 278 Wingull, 279 Pelipper, 280 Ralts, 281 Kirlia, 282 Gardevoir, 283 Surskit, 284 Masquerain, 285 Shroomish, 286 Breloom, 287 Slakoth, 288 Vigoroth, 289 Slaking, 290 Nincada, 291 Ninjask, 292 Shedinja, 293 Whismur, 294 Loudred, 295 Exploud, 296 Makuhita, 297 Hariyama, 298 Azurill, 299 Nosepass, 300 Skitty, 301 Delcatty, 304 Aron, 305 Lairon, 306 Aggron, 307 Meditite, 308 Medicham, 309 Electrike, 310 Manectric, 311 Plusle, 312 Minun, 313 Volbeat, 314 Illumise, 315 Roselia, 316 Gulpin, 317 Swalot, 318 Carvanha, 319 Sharpedo, 320 Wailmer, 321 Wailord, 322 Numel, 323 Camerupt, 324 Torkoal, 325 Spoink, 326 Grumpig, 327 Spinda, 331 Cacnea, 332 Cacturne, 333 Swablu, 334 Altaria, 339 Barboach, 340 Whiscash, 341 Corphish, 342 Crawdaunt, 343 Baltoy, 344 Claydol, 345 Lileep, 346 Cradily, 347 Anorith, 348 Armaldo, 349 Feebas, 350 Milotic, 351 Castform, 352 Kecleon, 353 Shuppet, 354 Banette, 355 Duskull, 356 Dusclops, 357 Tropius, 358 Chimecho, 359 Absol, 360 Wynaut, 361 Snorunt, 362 Glalie, 363 Spheal, 364 Sealeo, 365 Walrein, 369 Relicanth, 370 Luvdisc, 371 Bagon, 372 Shelgon, 373 Salamence, 374 Beldum, 375 Metang, 376 Metagross, 387 Turtwig, 388 Grotle, 389 Torterra, 396 Starly, 397 Staravia, 398 Staraptor, 399 Bidoof, 400 Bibarel, 401 Kricketot, 402 Kricketune, 403 Shinx, 404 Luxio, 405 Luxray, 406 Budew, 407 Roserade, 408 Cranidos, 409 Rampardos, 410 Shieldon, 411 Bastiodon, 412 Burmy, 413 Wormadam, 414 Mothim, 415 Combee, 416 Vespiquen, 417 Pachirisu, 418 Buizel, 419 Floatzel, 420 Cherubi, 421 Cherrim, 422 Shellos, 423 Gastrodon, 424 Ambipom, 425 Drifloon, 426 Drifblim, 427 Buneary, 428 Lopunny, 433 Chingling, 436 Bronzor, 437 Bronzong, 438 Bonsly, 439 Mime Jr., 440 Happiny, 441 Chatot, 442 Spiritomb, 443 Gible, 444 Gabite, 445 Garchomp, 446 Munchlax, 447 Riolu, 448 Lucario, 449 Hippopotas, 450 Hippowdon, 451 Skorupi, 452 Drapion, 453 Croagunk, 454 Toxicroak, 455 Carnivine, 456 Finneon, 457 Lumineon, 458 Mantyke, 459 Snover, 460 Abomasnow, 461 Weavile, 462 Magnezone, 463 Lickilicky, 465 Tangrowth, 468 Togekiss, 469 Yanmega, 470 Leafeon, 471 Glaceon, 472 Gliscor, 473 Mamoswine, 475 Gallade, 476 Probopass, 478 Froslass, 479 Rotom, 480 Uxie, 481 Mesprit, 482 Azelf, 483 Dialga, 484 Palkia, 485 Heatran, 487 Giratina, 488 Cresselia

## Correction (2026-12-13, batch 2)

- **Spiritomb (442) is not obtainable on one cartridge.** Its Route 209 encounter checks a counter of at least 32 (S001 `res/field/maps/route_209/scripts.s:65`), and that counter only rises when the player talks to a different player in the Underground over wireless (S001 `src/underground/player.c` ~237). Moved to excluded in `coverage.json`. Obtainable total: **376** (plus the two unchosen starter lines until Stage 3 picks the starter). The RetroAchievements catch-all says 374 (S070); the remaining difference of 2 is still open.

## Correction 2 (2026-12-13, batch 3): 374 versus 376, respawns, levels

Evidence is the decompilation [S001, commit 518e406] unless stated.

- **Corrections applied above:** Dialga and Palkia need no National Dex (Hall of Fame, the Celestic elder and the orbs are enough). Static legendaries and knocked-out roamers respawn after each Hall of Fame (section 5). Rotom Lv 20, Spiritomb Lv 25, Drifloon Lv 15. The Day Care is in Solaceon Town. The Poké Radar-only list is 31 species, not 32. Fossils come only from the Underground.
- **Independent re-derivation of the Pokédex total.** I rebuilt the obtainable set from S001 alone: every map's encounter table (158 maps, the GBA-slot lists left out), the Great Marsh and honey-tree lists, statics, gifts and NPC trades (Abra, Chatot, Haunter and Magikarp each need Machop, Buizel, Medicham and Finneon, all obtainable), then closed it over evolution (trade evolutions blocked) and breeding (each species' `offspring`) using every `res/pokemon/<species>/data.json`. The result equals coverage.json's non-excluded species exactly (382 with all three starter lines; Spiritomb already excluded) apart from Feebas and Milotic (the Mt. Coronet B1F rod table has its own format; `res/pokemon/feebas/data.json` confirms Milotic needs Beauty 170) and the two fossil lines. So **382 minus the six unchosen starters = 376**.
- **The 2-species gap.** Both fossil lines are counted in 376 (Cranidos, Rampardos; Shieldon, Bastiodon) but a save can only get one. Skull and Armor Fossils exist only as Underground dig results and Mining Museum inputs (no gift, trade, wild or shop source in S001), and the dig weights make the **Armor Fossil (Shieldon line) possible only for even Trainer IDs and the Skull Fossil (Cranidos line) only for odd ones** (`src/underground/mining.c:623-640`: Armor 0 odd, 25 even before the National Dex and 0 odd, 12 even after; Skull the reverse). The ID that counts is the ID No. on the Trainer Card (`src/trainer_info.c:94`, `src/applications/trainer_case/card_text.c:197`); only its last digit's parity matters. One line of the two is therefore impossible: 376 - 2 = **374, which is the RetroAchievements catch-all** (S070). Both numbers are right: 376 counts both lines, 374 is what any one cartridge can reach. No other discrepancy was found; Rotom forms, Shaymin, Darkrai, Arceus, Manaphy and the unchosen starters are not involved.
- **coverage.json entries that should change** (not edited here): `dex-408-cranidos` and `dex-409-rampardos` become excluded when the new game's Trainer ID is **even**; `dex-410-shieldon` and `dex-411-bastiodon` become excluded when it is **odd**. Reason text: "Only the Skull/Armor Fossil that matches the save's Trainer ID parity can be dug; this line is unavailable on this save". Until Stage 3 starts the new game the ID is unknown, so either decide at that point or keep both with a conditional note and make the fossil step choose by the Trainer Card. The Trainer Card also shows the ID, so the check is trivial.
- **Trainer Card contest star (section 4, star 3 there).** It is set only by winning an official (not link) Master Rank Super Contest in any one category (`src/contest.c:1553-1557`, `src/trainer_case.c:128`); the Pokémon must first win the lower three ranks in that same category (`src/applications/party_menu/main.c:1127-1160`). Details in systems.md SY-27.
