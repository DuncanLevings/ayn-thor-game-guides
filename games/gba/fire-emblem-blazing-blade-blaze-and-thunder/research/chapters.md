# Chapters — Blaze and Thunder v2.3 (differences from vanilla)

Per map: what Blaze and Thunder changes on the difficulty this guide plays (Lyn Hard, Eliwood Hard, Hector Hard). Everything not listed follows the vanilla research (`../../fire-emblem-blazing-blade/research/stages.md` and the phase notes). The hack doesn't change map layouts, objectives, loss conditions, or the turn and trigger of any recruit except those listed here (BT-07). So vanilla map knowledge carries over, with the armies below.

Sources: everything here is read from the v2.3 ROM (P03). Private detail with addresses is in `source-notes/rom-enemies.md` (armies per mode, clean vs hack) and `rom-events.md` (flow, waves, items). Chapter names and numbers are vanilla's. HMB = Hard Mode Bonus: hidden extra auto-levels on every red unit on Hard (BT-05). Levels shown in game don't include it. "Ambush" = a wave that arrives at the start of the enemy phase and acts at once.

## Chapter lists per mode (BT-07)

Brackets mark optional chapters.

- **Lyn:** unchanged. Prologue to 10, with 7x by the vanilla rule.
- **Eliwood:**
  - 11E → 12 → 13 → [13x] → 14 → **15H Talons Alight** (new in Eliwood) → 16 → 17 → [17x] → 18 → 19.
  - [19x: clear Dread Isle by turn 15, answer Yes] → [**19xx**: Nils Lv 4+, Kishuna defeated in 19x, Yes] → 20 → 21 → 22 → 23 → [23x Genesis].
  - Lloyd map (lords' total level under 50) or Linus map (50+) → **25H Crazed Beast** (new in Eliwood) → 26 → Kenneth map or Jerme map.
  - 28 → [28x Night of Farewells: vanilla rule] → 29 → **Valorous Roland** → 31 → [31x: Yes] → 32 → [**32x** (new in Eliwood): clear Victory or Death in 20 turns or fewer, Yes] → Final.
- **Hector:** 11H → the same as Eliwood from 12 on, except **The Berserker** instead of Valorous Roland.
- **Pale Flower map choice:** the Jerme map comes when Raven, Guy, Dorcas, Bartre and **Dart** together gained more EXP than Erk, Lucius, **Canas**, Priscilla and Serra. Otherwise it's the Kenneth map. Vanilla used Renault where the hack uses Canas, and had no Dart. Playing both tales lets the route see both maps.

## Lyn's tale (Lyn Hard)

Generic enemy levels stay 1–2 as in vanilla. Lyn Hard is harder through HMB and Hard-only events.

| Map | HMB | Hard changes | Leila / items |
|---|---|---|---|
| Prologue | +2 | One bandit moved at turn 1 | |
| 1 Footsteps of Fate | +3 | Extra enemy group (5 → 6 enemies); positions changed | |
| 2 Sword of Spirits | +3 | Positions changed at turn 1 | |
| 3 Band of Mercenaries | +3 | Positions changed; Migal is now a Fighter (Steel Axe) with new AI | |
| 4 In Occupation's Shadow | +3 | Carjiga a Fighter (Steel Axe), new AI; the turn 3 and 4–7 waves are ambushes on Hard | |
| 5 Beyond the Borders | +4 | Positions changed; boss AI changed | |
| 6 Blood of Pride | +4 | 10 starting enemies on Hard (vanilla 8; the earlier 17 counted the Normal and Hard groups together, l1-03 phase notes). Bool carries a Javelin and a larger bonus | **Leila joins** at the village where Matthew joined in vanilla. Matthew doesn't join in Lyn's tale |
| 7 Siblings Abroad | +4 | **Fog from turn 2 (vision 4), Hard only**; 13 enemies; Heintz adds Eclipse | |
| 7x The Black Shadow | +5 | Waves are ambushes on Hard | Leila takes Matthew's deploy slot |
| 8 Vortex of Strategy | +4 | **Rain on turns 3–4 and 8–11, Hard only**; Yogi adds a Hand Axe | |
| 9 A Grim Reunion | +5 | Extra ambush waves on turns 3, 4 and 5–6; Wallace uses a Hard group | |
| 10 The Distant Plains | +5 | Extra ambush wave on turns 8–9; Lundgren carries a Spear instead of a Javelin | |

## Eliwood's tale (Eliwood Hard) and Hector's tale (Hector Hard)

The two tales share chapter ids, so they share HMB values. "Gen." is the base level of generic unpromoted enemies, before HMB: E for Eliwood Hard, H for Hector Hard, and one number where both match. The vanilla figure follows "was". Promoted generics restart at level 1.

| Map (E/H) | HMB | Gen. E / H (was) | Hack changes | Waves |
|---|---|---|---|---|
| 11E Taking Leave | +5 | | Groznyi is a Mercenary (Iron Blade) | |
| 11H Another Journey | +5 | | unchanged | |
| 12 Birds of a Feather | +5 | 2–3 / 2–5 (1–3 / 1–5) | | Hector: ambush |
| 13 In Search of Truth | +5 | 2–4 / 3–5 | Boies adds a Steel Axe | Hector: ambush |
| 13x The Peddler Merlinus | +5 | 3 | Fog vision 4 (was 3) | Hector: ambush |
| 14 False Friends | +5 | 4 (2–3) | Erik: Honorslayer + Body Ring (drops the ring). **Door Key buyable from here** | Eliwood Hard: three ambush entries; Hector: ambush |
| **15H Talons Alight** (both tales) | +5 | 5–6 | Rebuilt: 16 enemies; Sealen carries and drops a **Dragonshield**; chest **Restore** (was Mend) | Eliwood player phase, Hector ambush (turns 2–7) |
| 16 Noble Lady of Caelin | +5 | 6 / 6–7 (≈4) | Bauker Lv 18 with a Javelin (E), Lv 8 (H). **Chest Key buyable**, Blades in armories | ambush (H) |
| 17 Whereabouts Unknown | +6 | 7–8 / 7–10 | Chest **Orion's Bolt** (was Hero Crest) | ambush (H) |
| 17x The Port of Badon | +6 | 7–17 | Damian adds a Steel Lance | ambush (H) |
| 18 Pirate Ship | +6 | 8 (≈6) | | ambush (H) |
| 19 The Dread Isle | +7 | 9–12 (≈6) | Uhai drops a **Hero Crest** (was Orion's Bolt). Table fog 5, but the opening likely resets it to 3 | ambush (H) |
| 19x Imprisoner of Magic | +7 | 9–10 | | ambush (H) |
| **19xx A Glimpse in Time** (both tales) | +7 | E: 9, Teodor Lv 6 promoted / H: 9–20, Teodor Lv 17 | Eliwood mode uses its own, lighter army. Fog table 4, the opening likely sets 2 | |
| 20 Dragon's Gate | +8 | 10 / 10–15 (≈7) | Chest **Wind Sword** (was Blue Gem). Physic in the secret shop | ambush (H), including Legault's arrival |
| 21 New Resolve | +8 | 11 / 11–14 (≈7–9) | Two promoted generics. Oleg: Silver Axe (E), Killer Axe + Steel Bow (H). Village **Warp** (was Restore). Fog 4. **Karla** possible (Hector) | ambush (H) |
| 22 Kinship's Bond | +8 | 12 (≈8) | Promoted generics Lv 3. Chest **Rescue** (was 10,000 G). Sleep and Berserk in the secret shop | ambush (H) |
| 23 Living Legend | +9 | 13 (≈9) | Promoted generics. Hidden item **Earth Seal** (was Ocean Seal). **Fog and sandstorm now also on Eliwood Hard** | ambush (H) |
| 23x Genesis | +9 | 13 | | ambush (H) |
| 24 Four-Fanged (Lloyd) | +9 | 14–15 (≈10) | Lloyd: Light Brand + **Fell Contract**. Fog 5. Wallace (E) / Geitz (H) / Karla (H). Armory: silver weapons. Secret shop: Earth Seal | ambush (H) |
| 24 Four-Fanged (Linus) | +9 | 14 (10) | Same recruits as the Lloyd map. Hard start loop fixed in v2.3 | ambush (H) |
| **25H Crazed Beast** (both tales) | +10 | E: 11–15, 27 enemies / H: 15, 38 enemies | Pascal adds a Knight Crest on Hector Hard. (P02's "Vaida approaches at random" is a boss-AI note: Vaida is not in this map's army) | player phase in both modes |
| 26 Unfulfilled Heart | +10 | 16 (≈11) | Promoted generics Lv 7 | ambush (H) |
| 27 Pale Flower (Kenneth map) | +10 | 17 (12) | New boss-flagged Black Fang units (one drops Speedwings) | ambush (H) |
| 27 Pale Flower (Jerme map) | +10 | 17 (12) | | ambush (H) |
| 28 Battle Before Dawn | +11 | 18 (≈13) | **New boss Maxime** (Paladin, Silver Lance). Nino and Jaffar start red (scripted). Fog: vision 4 from turn 1. Chest **10,000 G** (was Rescue) | ambush (H) |
| 28x Night of Farewells | +11 | 18 (14) | Sonia uses her own Sage class ("Sorcerer") and drops the Fell Contract | ambush (H) |
| 29 Cog of Destiny | +11 | 19 (14) | Village **Fortify** (was Warp) | player phase in every mode (hh-26 phase notes) |
| 30E Valorous Roland | +12 | 20 (10) | Promoted generics up to Lv 20 | |
| 30H The Berserker | +12 | 20 (≈12) | | |
| 31 Sands of Time | +12 | 20 (15) | | ambush (H) |
| 31x Battle Preparations | +12 | | unchanged; Karla (H) if not met earlier | |
| 32 Victory or Death | +12 | 20, promoted 20 | Limstella uses her own Sage class | ambush (H) |
| **32x The Value of Life** (both tales) | +12 | promoted 20 | Eliwood: Generals, Swordmasters, Snipers, Heroes. Hector: 16 Berserkers. Former Hector-only waves now in both | player phase |
| Final: Light part 1 | +12 | promoted 20 | | |
| Final: Light part 2 | +5 | | The dragon is an "Arch Dragon" (renamed) | |

## Open

- The exact Hard positions, waves and turns per map are in the private notes. The phase passes read them per map.
- Whether New Resolve's map has an arena: map data, not read (the author's Karla post suggests it).
- In-play fog in Dread Isle and 19xx, where the opening sets vision itself.
