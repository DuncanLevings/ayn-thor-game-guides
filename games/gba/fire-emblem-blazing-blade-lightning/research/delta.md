# Delta map: The Lightning Hack v1.0 (Apr 2026, LEM-HMB) vs vanilla

Every area of the base pack (`../../fire-emblem-blazing-blade/research/`, "V:" below) is listed as **unchanged**, **changed**, **new**, **removed** or **open**, with this hack's own evidence. "Not in the changelog" is never evidence of unchanged (`research-and-sourcing.md` → Version groups).

Sources (`source-manifest.md`):
- **P01**: the patch archive and its credits file.
- **P02**: the author's FEU thread, the only changelog.
- **P03**: the patched ROM, read in place. It wins every conflict.

Claim IDs are `LT-*`. Private detail with ROM addresses: `source-notes/rom-code.md` (code), `rom-data.md` (tables), `rom-events.md` (events), `rom-enemies.md` (armies). Per-chapter detail is in `chapters.md`.

**Documentation note (LT-00).** The hack has no design document and no third-party walkthrough. The author's posts list intentions, and every route-relevant claim was read from the ROM. Where the ROM and the author disagree, the ROM wins:
- **"Twice as fast" supports.** Per-turn support gains are doubled in the data, capped at 8 a turn. Eliwood–Ninian goes 5 → 8, not 10.
- **"Karel can talk to Karla, Bartre +10/5 still needed."** The ROM checks Bartre deployed as a **Warrior at Lv 5+**, as vanilla. A Fighter at Lv 10 doesn't count.
- **"Hard Mode Bonuses in Lyn/Eliwood Hard".** These use the vanilla bonus per chapter (+3 in Lyn's chapters, +5 from Ch 11). There is no new table.
- **"Vanilla items removed or made unavailable"** (P02 post 1). The Swordslayer, Dragon Axe, poison lance/axe/bow, Fell Contract and Emblem weapon slots were all reused as new items. Item 0x98 has Magic +2 data but nothing in the game gives it out.

## Build and method

- **LT-01 Patch.** The LEM-HMB UPS patch is applied to the clean US ROM. The output CRC32 `c5d69bf1` matches the patch's own target CRC. The ROM is 22,278,900 bytes, header unchanged (P01, P03). The base patch differs only by the two Hard Mode bonus checks (rom-code.md §0).
- **LT-02 Soft reset unchanged.** `SoftResetIfKeyCombo` and its key literal are vanilla. V:DC-04 holds (rom-code.md §1).
- **LT-03 Sound Room.** The song table moved to 0x09000600 but is byte-identical (100 tracks). The heard-flag checks are removed, so **all 100 tracks are open from the start**, 99 and 100 included. The Sound Room is always in Extras, and Bonus Claim is gone (rom-code.md §8 and corrections).
- **LT-04 Layout.**
  - The character, chapter and asset tables are at vanilla addresses.
  - The class table moved to 0x09010D04 and grew to 145 entries (0x64–0x90 are new).
  - The item table moved to 0x0900EBA8, with 167 entries.
  - The text table moved, and two new Magic tables were added (rom-data.md Method).
  - 65 of the 208 code blocks below 0xD0000 differ, so the rules were read from the code (LT-05).
- **LT-05 Code rules** (rom-code.md):
  - **Strength/Magic split.** Units have a separate Magic stat. A weapon with the magic flag adds **Magic and hits Resistance at any range**: tomes, plus Light Brand, Runeblade, Levin Sword, Wind Edge, Flame Lance, Bolt Axe, Radiant Bow and Flametongue. Every other weapon adds Strength and hits Defence. Staff healing, staff accuracy and staff reach use Magic.
  - **Unchanged from vanilla.**
    - Hit uses two random numbers. Shown hit runs 0–100. Doubling needs an attack-speed lead of 4.
    - Crits deal ×3. The physical triangle is ±15 hit / ±1 damage.
    - Weapon rank thresholds stay D 31, C 71, B 121, A 181, S 251, and the one-S-rank rule stays.
  - **Magic triangle.** When both fighters hold weapons from the hack's magic groups, a ±10 hit / ±1 damage triangle replaces the type table: anima beats light, light beats dark, dark beats anima. The groups include the magic swords, lances, axes and bow. There is no fire/thunder/wind triangle.
  - **Crit bonus +30** (vanilla +15) for Swordmasters, Berserkers, Halberdiers, **Blade Lord (Lyn once promoted) and Snipers**. Lyn's unpromoted Lord class (0x02) has no crit flag; only the unused display variant 0x05 does (rom-data §4, corrected at Stage 4).
  - **S rank** gives +10 hit and +10 crit (vanilla +5/+5).
  - **Effectiveness.** The 38 listed effective weapons multiply might **×3**: every bow, the slayer and reaver-type weapons, the legendary weapons, the dragon-slaying weapons, Galecut and Holyspike. Anything else with an effectiveness list stays ×2.
  - **EXP.**
    - Staff, dance and steal EXP are 15 (vanilla 10).
    - Weapon EXP per use is 2 for most weapons (3 for slim/short weapons, 4 for Bolting and Purge), so ranks come in about half the uses.
    - Magic swords now earn weapon EXP.
  - **Vulnerary heals 15** (vanilla 10). Mounted female Aid is 25 − Con.
- **LT-06 Enemy armies** (rom-enemies.md):
  - Counts, positions, reinforcement groups and turns are **identical to vanilla** in Lyn Hard, Eliwood Hard and Hector Hard for every chapter.
  - Changes are class swaps, weapons, a few levels and drops (chapters.md).
- **LT-07 Events** (rom-events.md):
  - The chapter flow, branch rules, loss conditions, fog, weather, chests and hidden items are byte-identical apart from item renames.
  - Changes: the 19xx Nils threshold, two recruit talks, two Lyn village gifts, Hard deploy counts, the Casual Mode prompt and one new secret shop.
- **LT-08 Data tables** (rom-data.md): items, classes, characters, promotion lists and shops.

## Area table

| Area | Status | The Lightning Hack | Evidence |
|---|---|---|---|
| Modes and unlocks (V:DF-01–DF-04) | **changed** | A fresh save offers **every mode and every Hard option, Hector Hard included**. Tutorials are off and the opening is skipped. No unlock save is needed. Text speed defaults to Fast. | LT-05 (rom-code §8) |
| Casual Mode | **new** | A one-time Yes/No at the start of Eliwood's and Hector's Ch 11 (not in Lyn mode). Yes means fallen units retreat instead of dying. **Under zero-loss the answer is No.** | LT-07, rom-code §8 |
| Hard Mode Bonus (V:DF-05–07) | **changed** | LEM-HMB applies the bonus on **every Hard mode** to red units, including event-loaded ones. The values are vanilla: **+3 in Lyn's chapters, +5 from Ch 11**. Vanilla gave it only on Hector Hard. Bonus levels now also raise Magic. Luck is still not auto-levelled. | LT-01, rom-code §0, §3 |
| Lyn Hard (V:DF-05) | **changed** | Same armies as vanilla Lyn Hard, plus the +3 bonus on every red unit. | LT-06 |
| Eliwood Hard | **changed** | Same armies as vanilla Eliwood Hard, plus the +5 bonus. | LT-06 |
| Deployment slots (Hard) | **changed** | Eliwood and Hector Hard (one shared list) gain 1–2 slots in 12 chapters from Noble Lady of Caelin on. Normal, Lyn and other chapters are unchanged. Table in chapters.md. | LT-07, rom-code §10 |
| Chapter flow (V:stages) | **unchanged** | Every chapter-change and branch command matches vanilla. That includes the Hector-only chapters, the Lloyd/Linus level test, the Pale Flower test, and the 19x, 23x, 28x, 31x and 32x rules. | LT-07 |
| 19xx A Glimpse in Time (V:MS-02) | **changed** | Hector mode. It needs **Nils Lv 5+** (vanilla 7), Kishuna defeated in 19x, and Yes. ROM: `cmp #6` → `cmp #4` at 0x7D252. Kishuna's Magic Seal class has −2 Spd and Def (P02 post 15). | LT-07 |
| Fiora (V:missables) | **changed** | Dread Isle, either tale. She arrives on turn 2 as before. **Florina or Eliwood** can talk to her (two chances); the first talk recruits. She joins as a **Falcoknight Lv 1** (Light Brand, Flame Lance). | LT-07 |
| Karla (V:missables) | **changed** | Hector's 31x only, as vanilla. She appears only if **Bartre is deployed as a Warrior Lv 5+** (unchanged). New: if Karel was recruited in Pale Flower, **Karel's talk recruits her with no duel**. Bartre's duel still works. If Bartre loses the duel, Karel's talk opens again. | LT-07 |
| Other recruits | **unchanged** (conditions) | Every other recruit's chapter, turn and condition matches vanilla. **Class changes:** Wallace a General (Lv 1, both his Lyn's-tale and main-story joins), Sain a Jouster, Renault a Warmonk (Axe A, Staff A). Several starting inventories changed (chapters.md). | LT-07, LT-08 |
| Classes and promotion (V:SYS-25–26) | **changed** | 45 new class slots, renames, and every caster's Str moved to Magic. Lord classes gain Move. Cavaliers are sword-only and the new Jouster is the lance cavalry. Thieves promote with the Ocean Seal or the Master Seal (the old Earth Seal); the Fell Contract is gone. Assassins can steal. Dancer and Bard count as promoted. Full list in rom-data §4, §6. | LT-08 |
| Playable units | **changed** | New Magic bases and growths for every unit. Casters had their Str moved to Magic. Fiora, Wallace, Ursula (enemy), Renault, Sain and Erik changed class. Weapon-rank rewrites for Kent, Lowen, Oswin, Priscilla, Bartre, Marcus, Isadora and others. Most bases and growths, all affinities and support partners are unchanged. | LT-08 (rom-data §5) |
| Weapons (V:SYS-22–24) | **changed** | One shared use count per material. New items: knives (thief-only, 1–2 range), magic swords, lances, axes and bow, anti-cavalry Hunter Bow, anti-armour Cleave Bow, Galecut, Thoron (B-rank anima, Mt 11; no brave flag in the item table, corrected at Stage 4), Holyspike, Nebula (1–3), Demon, Carreau (poison). Short Bow has 1 range. Several renames (Zanbato, Ridersbane, Poleaxe, Wide Spear, Hatchet, Armorspear). The final-map S weapons are replaced by FE8-style legendaries, all effective against the dragon. Removed: poison lance/axe/bow, Dragon Axe, Swordslayer, the Emblem weapons. | LT-08 (rom-data §3) |
| Stat boosters (V:SYS-29) | **changed** | Secret Book Skl **+4** and Divine Icon Lck **+4** (vanilla +2). Energy Ring Str +2 **and Mag +2**. **There is no obtainable Magic booster** (item 0x98 has the data but no source). Booster sources follow vanilla events, except the Lyn Ch 10 village, which now gives a Master Seal instead of the Energy Ring (Lyn's-tale Wallace carries that ring). | LT-07, LT-08, rom-code corrections |
| Shops and secret shops (V:SYS-19, 29) | **changed** | Most armories and vendors are rewritten for the new weapons. **A new secret shop in 31x Battle Preparations** at the top-left corner sells the four Brave weapons, the Delphi Shield and the Iron Rune. It is fenced in, so **only a flier holding the Member Card can use it**. The Victory or Death secret shop no longer sells the Fell Contract or Ocean Seal: it sells the Master Seal, Fimbulvetr, Aura, Fenrir, Warp, Rescue, Elixir and staves. The Sands of Time secret shop adds the Ocean Seal, Runeblade, Bolting, Purge and Eclipse. | LT-08 (rom-data §7), rom-events follow-up |
| Treasure and one-offs | **changed** (two gifts) | Chests and hidden items are the same ids as vanilla (some renamed). Changed gifts: Lyn Ch 8 village gives the **Swordreaver** (was Lancereaver), Lyn Ch 10 village the **Master Seal** (was Energy Ring). The Heaven Seal gifts and the Victory or Death Earth/Master Seal gift are unchanged. | LT-07 |
| Enemy drops | **changed** | New: Cleave Bow (In Search of Truth), Holyspike (Imprisoner of Magic), Hunter Bows (7x, False Friends), and Sonia's **Ocean Seal** (was Fell Contract). Renamed weapons elsewhere. | LT-06 |
| Bosses | **changed** | Class changes: Erik Jouster, Uhai Wayfarer, Linus and Kaim Champions, Vaida Dracoknight, Ursula Battlemage (with Levin Sword), Nergal Arch Druid. Lloyd, Linus and Jerme have Magic for their magic swords (P02 post 36). Weapons upgraded on several bosses. | LT-06, LT-08 |
| Tactician (V:SYS-01–05) | unchanged (events) | No tactician events changed (flow and event commands identical). | LT-07 |
| Supports (V:SYS-11–15) | **changed** | Points are gained within **3 tiles** (vanilla: adjacent). Every pair's per-turn gain is doubled, capped at 8. Partners, thresholds, the per-unit cap and the Lyn's-tale lockout are unchanged. | LT-05 (rom-code §4) |
| Fog, weather (V:SYS-33–34) | unchanged | The chapter table and every vision and weather command are identical. | LT-07 |
| Rankings (V:SYS-06–10) | unchanged | `IsDifficultMode` and the rank tables are vanilla. Rankings aren't in scope. | rom-code §8 |
| Arenas (V:SYS-30) | unchanged (events) | Location entries are identical. | LT-07 |
| Endings, extended epilogue (V:SYS-18, MS-04) | unchanged (events) | 19xx sets the same flags, and the ending scripts are unchanged. | LT-07 |
| Saves (V:DC-15) | **changed** (format) | Still 32 KiB SRAM, three files plus suspend. Units are packed differently to hold Magic, so **vanilla saves don't work** with this ROM. | rom-code §9 |
| QoL | **new** | Select toggles the enemy danger zone, where stationary enemies show only their attack reach. HP bars on the map, a heal-amount preview, battle stats with animations off, and holding L as a battle starts to swap the animation setting. Fast text. | P01, rom-code §12–13 |
| Fixed growths | n/a | Only in the `[FG]` patches. The guide uses random growths (intake). | P01 |

## Bugs and fixes

- **LT-B1 Aion's Bolting freeze in 19x.** The early build froze when an enemy mage targeted a unit inside Kishuna's seal with animations on. It was fixed in the 2026-03-11 build (P02 posts 9–10). v1.0 (Apr 2026) carries the updated Melee And Magic Fix. Nothing to route around.
- **LT-B2 Pascal unarmed** (Crazed Beast). Fixed 2026-03-15 (P02 posts 16–19). The ROM gives Pascal Sword C and Lance A.
- **LT-B3 Magic swords on bosses with no Magic.** Fixed 2026-04-19: Lloyd, Linus and Jerme now have Magic (P02 posts 35–36; rom-data §5b).
- **LT-B4 Item 0x98.** Magic +2 data with no source and the leftover name "5,000 G". It's an unused item, not an exploit.
- **LT-B5 Hard events in Normal.** `GotoIfyDifficulty` now always takes the Hard branch, so Hard-only event content also plays on Normal. It has no effect on a Hard run.
- No exploit-class behaviour found. Casual Mode is an intended option that zero-loss declines. The 31x flier shop and stealing are intended systems.
