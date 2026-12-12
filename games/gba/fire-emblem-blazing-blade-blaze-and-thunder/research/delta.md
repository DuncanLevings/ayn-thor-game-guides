# Delta map — Blaze and Thunder v2.3 vs vanilla

Every area of the base pack (`../../fire-emblem-blazing-blade/research/`, "V:" below) is listed as **unchanged**, **changed**, **new**, **removed** or **open**, with this hack's own evidence. "Not in the changelog" is never evidence of unchanged (`research-and-sourcing.md` → Version groups).

Sources (`source-manifest.md`):
- **P01**: the itch page and patch.
- **P02**: the author's FEU thread, the only changelog. Posts before V2 (December 2025) describe older builds.
- **P03**: the patched ROM read in place. It wins every conflict.

Claim IDs are `BT-*`. Private detail with ROM addresses: `source-notes/rom-code.md` (code), `rom-data.md` (tables), `rom-events.md` (events), `rom-enemies.md` (armies). Per-chapter detail: `chapters.md`.

**Documentation note (BT-00).** The hack has no design document and no walkthrough. The author's posts list intentions, several from older builds, so every route-relevant claim was read from the v2.3 ROM. Where the ROM and the author disagree, the ROM wins and the row says so. The disagreements:
- Lyn Hard bonus is +2 to +5, not +3 to +10.
- 19xx needs Nils Lv 4, not 5.
- 11H Another Journey and The Berserker stay Hector-only.
- Wire is still a Knight.
- No tactician Emblem gifts were found.
- Support growth is not doubled.

## Build and method

- **BT-01 Patch.** UPS patch on the clean US ROM. The output checksum matches the patch's own target CRC (`2b59a944`). The ROM is 18,626,168 bytes, header unchanged (P01, P03).
- **BT-02 Soft reset unchanged.** No byte differs below 0x4364, so `SoftResetIfKeyCombo` and its 0x0303 key literal are vanilla (P03). V:DC-04 holds.
- **BT-03 Sound Room unchanged.** The table at 0xCE4D28 and its 12 code references are identical (P03). V:SYS-17 holds, and tracks 99–100 still need the GameCube link (excluded).
- **BT-04 Layout.** The chapter, asset, character and class tables are at vanilla addresses. The item and text tables are repointed. 38 of the 208 code blocks below 0xD0000 differ, and the new code sits above 0x1000000 (P03). Battle and growth formulas were therefore read from the code (BT-05), not assumed.
- **BT-05 Code rules** (rom-code.md):
  - **Hit**: one random number, so the shown hit is the true chance. Shown hit is held between 1 and 99.
  - **Weapon triangle**: ±10 hit and ±1 damage (vanilla ±15 hit).
  - **Doubling**: needs an attack-speed lead of 5 or more (vanilla 4).
  - **Crit**: deals (Attack − Defence) + Attack, instead of 3× damage.
  - **Crit bonus**: Swordmaster, Berserker and now Blade Lord get +30 (vanilla +15).
  - **Effectiveness**: 3× might. Legendary weapons, Wyrmslayer and the Dragon Axe stay at 2× (P03; P02 post 27).
  - **Weapon ranks**: FE6 thresholds (D 51, C 101, B 151, A 201, S 251). A unit can hold more than one S rank.
  - **Hard Mode Bonus**: applies on every Hard mode to red units only, including event-loaded and recruitable enemies. It is per chapter (chapters.md). Each point is one extra auto-level on the class growths, which now include Luck. Normal mode gets none. Promoted enemies on Normal count 14 earlier levels (vanilla 9).
  - **Stealing**: the thief's Speed must be at least the target's. Consumables can always be stolen. A weapon needs the thief's Skill to be at least its weight; staves need no check, and being equipped doesn't matter. Bosses keep everything except consumables, and unsellable items can't be stolen. Matthew and Legault keep Steal after promotion.
  - **Modes**: a fresh save forces Lyn Normal with no mode select. Clears unlock the rest. The author's unlock save opens everything (device-compat BT-DC4).
- **BT-06 Enemy armies** for every chapter id and mode, read from the ROM (`rom-enemies.md`). Lyn Hard has its own arrangements, AI, waves and weather. Hector mode's reinforcements arrive at the start of the enemy phase and act at once ("ambush spawns"). Details are in chapters.md.
- **BT-07 Events** (`rom-events.md`): chapter flow, recruits, gifts and villages. Loss conditions are unchanged in every chapter, including Pent, Ninian, Nils, Farina and the protect-NPC maps.
- **BT-08 Data tables** (`rom-data.md`): items, classes, characters and shops.

## Area table

| Area | Status | Blaze and Thunder | Evidence |
|---|---|---|---|
| Modes and unlocks (V:DF-01–DF-04) | **changed** | A fresh file forces Lyn Normal. Eliwood clears unlock the other lords and Lyn and Eliwood Hard. Hector Hard needs a Hector Normal clear (or more than 4 clears). The author's **Unlocked Modes Save** makes everything selectable from the start. Casual Mode doesn't exist. | BT-05, P01 |
| Hard Mode Bonus (V:DF-05–07) | **changed** | On all Hard modes. Lyn Hard +2 to +5 (vanilla none). Eliwood and Hector Hard share one table: +5 from Ch 11 to Noble Lady, rising to +12 from Valorous Roland/The Berserker to Light part 1, then +5 on the dragon. Vanilla is +5 flat on Hector Hard only. | BT-05 |
| Lyn Hard (V:DF-05) | **changed** | A real mode: HMB plus Hard-only enemy positions, AI, waves and weather (Ch 7 fog, Ch 8 rain on turns 3–4 and 8–11). | BT-06, P02 post 41 |
| Reinforcements | **changed** | **Hector mode** (Normal and Hard): 238 waves arrive at enemy-phase start and act at once. Eliwood Normal keeps player-phase arrivals. Eliwood Hard gets some enemy-phase waves through entries shared by all Hard modes. Talons Alight's waves are rebuilt. 32x's Hector-only waves fire in every mode. Hector Hard has no added waves, but retimed ones with higher levels. | BT-06, BT-07 |
| Chapter flow (V:stages) | **changed** | Eliwood mode now plays **15H Talons Alight** and **25H Crazed Beast** as main chapters, and can reach **19xx** and **32x**. Eliwood keeps Valorous Roland; Hector keeps 11H and The Berserker. Full lists are in chapters.md. | BT-07 |
| 19xx A Glimpse in Time (V:MS-02) | **changed** | Either mode. It needs **Nils Lv 4+** (vanilla 7), Kishuna defeated in 19x, and Yes at the prompt. ROM: threshold `cmp #6` → `cmp #3`. | BT-07 |
| Pale Flower of Darkness (V:stages Branches) | **changed** | Still two maps chosen by an EXP comparison. Dart joins the Jerme-side group, and Canas replaces Renault on the Kenneth side. **Harken in Eliwood mode, Karel in Hector mode**, both by talk on turn 10. The vanilla chest/door count only decides whether he arrives red or green. | BT-07 |
| Four-Fanged Offense (V:stages Branches) | **changed** (recruits) | Branch rule unchanged (lords' total level under 50 gives Lloyd, 50+ gives Linus). **Wallace in Eliwood mode only, Geitz in Hector mode only, in both maps.** Village flags fixed in v2.3. | BT-07, P02 posts 57–58 |
| Karla (V:missables) | **changed** | Hector mode only. First possible in **New Resolve**, then either Four-Fanged map, then 31x. Each time she needs **Bartre deployed as a Warrior Lv 5+**, then his talk and the scripted fight. Only one attempt per run: after the first fight, no later chapter loads her. | BT-07 |
| Leila | **new** | Playable in **Lyn's tale only**, replacing Matthew there. She joins at a Ch 6 village and never joins the main story. Her class is a new female Thief: Move 6, can't promote, Speed growth 0, Sword A. Matthew still joins the main story as vanilla. | BT-07, BT-08 |
| Other recruits | **unchanged** | Every other recruit's chapter and condition matches clean, including Farina, whose event scripts are byte-identical. The author's Farina fix isn't visible in events. | BT-07 |
| Lyn's-tale carry-over, gems (V:MS-01) | open | Event rules unchanged. Item prices changed (BT-08), so asset totals differ. The gem bands weren't traced. | BT-08 |
| Classes and promotion (V:SYS-25–26) | **changed** | FE6-style promotion gains for most classes. Knight Lord and Great Lord +1 move. Blade Lord Bow C and the +30 crit bonus. Great Lord Sword C. Eliwood's Lord uses **lances (D) and swords (E)**. Knights gain Axe E. Generals gain Sword E and Axe D. Hero Crest and Earth Seal also take Brigands and Pirates. Merlinus's wagon has Move 6. | BT-08 |
| Playable units | **unchanged** (mostly) | Bases, growths, affinities and support data unchanged (the author confirms). Rank changes: Eliwood Lance C / Sword E, Oswin Axe E, Wallace Axe C. Leila is new. | BT-08 |
| Weapons (V:SYS-22–24) | **changed** | Mostly FE6 hit rates, plus FE6 tome weights and uses. The Rapier is replaced by **Torm Hast** (Eliwood-only lance, 9 Mt / 75 hit / 10 crit). Fenrir has 1–3 range. Bolting and Purge need A rank. Sol Katti is 16 Mt / 80 hit / 0 crit with 20 uses. Brave weapons are cheaper. 18 new unsellable items exist, but only Honorslayer appears (in an enemy inventory). The one-S-rank rule is gone. | BT-05, BT-08 |
| Shops and secret shops (V:SYS-19, 29) | **changed** | Shops rewritten in 15 chapters. Door Key from Ch 14, Chest Key from Noble Lady. Blades are in armories. Physic is first sold in Dragon's Gate's secret shop. Sleep and Berserk are in Kinship's Bond's secret shop. The Four-Fanged armory sells silver weapons and its secret shop the Earth Seal. **The last secret shop sells all nine stat boosters**, and no longer the Fell Contract, Ocean Seal or staves. Never sold: Warp, Rescue, Silence, Hammerne, Fortify. Dark tomes are mostly not sold, but Flux is still sold at Badon and in Battle Preparations. | BT-08, BT-07 |
| Treasure and one-offs | **changed** | The Warp village moved to New Resolve, the Rescue chest to Kinship's Bond. The Dragon's Gate chest holds the Wind Sword. Living Legend's hidden item is an Earth Seal. Other chests changed (Restore, Orion's Bolt, 10,000 G). Heaven Seal gifts unchanged. Per-chapter list in chapters.md. | BT-07 |
| Tactician (V:SYS-01–05) | **unchanged** | The author's Emblem gifts (pre-V2 posts) are not in v2.3: no give command or inventory holds them, no new code calls the item-giving functions, the tactician code is byte-identical, and the item getters were only repointed (no Emblem buffs). Afa's Drops unchanged. | BT-07, BT-08 |
| Supports (V:SYS-11–15) | **changed** (range) | Support range is now **3 tiles**. Growth per turn, partner lists and starting values are vanilla. Still none in Lyn's tale. The author's "×2 growth" isn't in v2.3. | BT-05 |
| Fog, weather (V:SYS-33–34) | **changed** | Vision: 13x 3→4, Dread Isle 3→5 and 19xx 3→4 in the table, but each opening resets vision to 3 and 2 (`VCWF`, both ROMs), so play is unchanged, New Resolve 3→4, the Lloyd map 3→5, Battle Before Dawn 3→0 with vision 4 set on turn 1. Living Legend's fog and sandstorm now also apply on Eliwood Hard. Lyn Hard Ch 7 fog and Ch 8 rain. | BT-05, BT-07 |
| Rankings (V:SYS-06–10) | **changed** | The rank tables get a 0–3 mode index (Lyn/Eliwood Normal, Hard, Hector Normal, Hector Hard). P02 says "proper rankings" for the added Eliwood chapters. Scoring values weren't decoded; rankings aren't in the 100% scope. | BT-05 |
| Arenas (V:SYS-30) | unchanged | Arena chapters unchanged by events; New Resolve keeps its original arena (vanilla SYS-30 lists 21H; the hack keeps map layouts, and a village still gives the arena hint). Payouts not traced. | BT-07 |
| Endings, extended epilogue (V:SYS-18, MS-04) | unchanged (events) | 19xx still sets the same flags; the epilogue code isn't in the changed blocks. | BT-07 |
| Saves (V:DC-15) | **unchanged** | Three files plus suspend; save code vanilla. | BT-05 |
| QoL | **new** | Select on the map shows all enemy ranges, and on the stat screen shows growth rates. HP bars on the map. Effective-weapon and crit warnings (P01). No animation toggle on L. | BT-05, P01 |
| Boss AI | **changed** | Bosses on non-seize maps move (P02, except Ursula). Vaida approaches at random (P02 post 60). Bosses get +1 Str/Res and +2–3 Skl/Spd in their personal bases. | BT-08, P02 |

## Bugs and fixes

- **BT-B1 Four-Fanged Offense (Linus) on Hard** looped forever at the start before the v2.0 hotfix (P01 devlog 2025-12-12). Fixed in v2.3. Nothing to route around.
- **BT-B2 Village flags** in New Resolve and both Four-Fanged maps conflicted with the Karla events before 2026-10-15 (P02 post 58). Fixed: v2.3 moves them to free flags (BT-07).
- **BT-B3 Swordslayer vs Leila.** The new female Thief reuses the female Myrmidon class slot, so a Swordslayer is technically effective against her. Only matters if an enemy carries one in Lyn's tale (rom-data.md).
- No exploit-class behaviour found. Stealing every consumable from bosses and buying stat boosters in the final secret shop are intended systems (the author's stated design).
