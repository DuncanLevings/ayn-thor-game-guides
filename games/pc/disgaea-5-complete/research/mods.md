# Mods — what each changes, and how they combine

> **Owner decision (2026-12-06):** the guide supports **vanilla, Overlord V3 and CD5E**. Overlord and CD5E are never combined. D5 Mod Kit and Unleashed are dropped (notes on them below are kept for reference only). Steam achievements still unlock under these mods (owner-confirmed).

*Superseded by the owner decision above: three setups (vanilla, Overlord V3, CD5E). The compatibility notes below are kept for reference.* The guide does this with `when` conditions (one step ID when the outcome is the same, `:::variant` for how-to differences). But some combinations **can't be installed together**, because the mods replace or hook the same files. Those pairs get `conflictsWith` in `game.json`, so the app warns when they're toggled together.

## How each installs (the deciding factor)

| Mod | Install mechanism | Files touched | Source |
|---|---|---|---|
| **Classic Disgaea 5 Enhanced** (iHaku) v1.2, May 2019 | Copy two replacement files over the game's (zip, "installation instructions.txt"). Uninstall: delete them and verify the game files in Steam | `disgaea5.exe` and `Data/Database/database_0.dat` | [S18] |
| **Overlord Edition** (Cryswar/Aryuto) V3, Aug 2026 | `dinput8.dll` proxy loader + `d5_runtime_core.dll` + `plugins/*.dll`; config in `mods/_loader/*.ini`; loose file overrides | Loose overrides of `Database_0` tables: `char`, `charPersonal`, `charhelp`, `Skill`, `magic`, `item`, `HABIT`, `Quest`, `WishDataBase`, `Curry`, `AttackMap`, `StringListDataBase`, `SugorokuMapSetting`, voice/sound; vanilla exe hooked at runtime (needs a recent exe build) | [S5][S6] |
| **D5 Mod Kit** (eraser4521) v1.5.8 | Installer patches `disgaea5.exe` and adds `d5auto.dll`/`d5core.dll`; backs up originals; "Restore original game" button; warns about other installed kit/package mods | exe, database tables (via its editors), outfits/sprites/music | [S2] |
| **Disgaea Unleashed** (ninakoru) | Copy over two whole files; no loader | `disgaea5.exe`, `Data/Database/Database_0.dat` | [S1][S4] |

## Compatibility matrix (inferred from mechanisms; every cell **verify**)

| | CD5E | Overlord | Mod Kit | Unleashed |
|---|---|---|---|---|
| **CD5E** | — | ✗ both rewrite the same data tables; Overlord's hooks may not match CD5E's exe | ✗ Mod Kit expects a stock or Mod Kit-managed exe | ✗ both replace exe/database; last one wins |
| **Overlord** | ✗ | — | ? both hook/patch the exe and change database tables; the most plausible pair to coexist | ✗ Unleashed's exe may break Overlord's hooks; Overlord's loose `Database_0` overrides would mask Unleashed's rows. Overlord V3 already raises caps to the same values Unleashed uses. |
| **Mod Kit** | ✗ | ? | — | ✗ replaced exe likely fails the kit's game check |
| **Unleashed** | ✗ | ✗ | ✗ | — |

**Superseded**: the owner dropped Mod Kit and Unleashed (decision above), so no combination tests are needed. Overlord and CD5E are never combined; `conflictsWith` marks that pair.

## Changes by mod, mapped to systems and route

### Classic Disgaea 5 Enhanced [S18] (the mod's own changelog, v1.0 + 1.1 + 1.2)
A post-game rebalance: fewer shortcuts, harder Item World, more distinct classes. The author says it's aimed at players who go deep into the post-game.

**Setup rules**
- **A new save file is required.** Many changes don't apply to old saves, and old saves can crash on Evilities. So a CD5E run is a fresh run from Episode 1.
- The new Special Content Shop characters arrive holding monster weapons: **unequip them, or the game can softlock**.
- Renames and translation fixes apply to the English text only.

**100% impact (coverage.json updated)**
- **Curry is disabled.** The Curry Shop NPC opens a different menu. **"Aren't You Tired Of It…?" can't be earned** → `when: !mod:classic-enhanced`.
- **Overloads are removed from playable characters** (enemies keep theirs). **"Switching to Overload!" can't be earned** → `when: !mod:classic-enhanced`. The "I Wanna Learn …'s Overload!" bills are out of reach.
- **The Caregiver unique Innocent is removed** (the author adds "hopefully") → `when: !mod:classic-enhanced`; *verify in game*.
- **6 new Special Content Shop characters** replace the DLC Prinnys there: Pure Flonne, Tyrant Valvatorez, Rozalin (marked "?" by the author), Awakened Killia, Awakened Usalia, Pricurry. They're in coverage under `mod:classic-enhanced`. Their shop condition and price aren't stated → owner check.
- Steam achievements still unlock under mods (owner). So both curry and Overload achievements could be earned in a short **vanilla** run before the CD5E save starts (owner question in gate.md).

**Bills**
- Out of reach: Overload bills, the 20-unit dispatch bill, Prinny Day and Asagi Day. The dispatch bills up to 15 stay.
- "Condense Fragments of Power" and "Magic Extract" cost 0 Mana (they still need the vote).

**Caps (route targets change)**
| | Vanilla | CD5E |
|---|---|---|
| Base stat cap | 10M (HP 1B) | 500k (HP 50M) |
| Extracted-stat cap | 10M (HP 1B) | 2M (HP 200M) |
| Item base-stat cap | 100k (HP 20M) | 250k (HP 50M) |
| Item max-stat cap | 2.5M (HP 500M) | 5M (HP 1B) |
| Character stat limit | 100B HP / 100M others | unchanged |
- The author says max stats still land near 99M with 300% aptitude and mastery 100, but you need better items. Martial Training and reincarnation stat grinds cap out quickly; **Item World becomes the main stat source**.
- Stat boosts from all sources are capped at +50% in total. Elemental and weapon resistances are capped at 50 per character.

**Item World**
- Enemies (except bosses and Mystery Rooms) have 1.5× HP and 1.25× DEF/RES/SPD. In vanilla it's 0.25× and 0.5×, so that's 6× HP and 2.5× defences (v1.2 fixed an overshoot to 2× / 1.5×).
- Every class and tier appears at every Item World level. Higher levels drop the lower tiers.
- Geo-symbol EXP and HL are removed.
- Innocents: weapons and armour roll almost only status / status-immunity Innocents; Professionals move to glasses, belts and orbs; treasures carry hybrid and "special" Innocents (Statisticians etc.) and no stats. Resistance Innocents cap at 50; status Innocents cap at 50 per type; status-immunity stacks to 100 but works only up to 50; Professional stacks cap at 25 (100 per character).
- Item buffs: belts, glasses, boots and especially Muscles get big base-stat buffs. Rank 40+ fist/bow/gun buffed. Hercules armour and R40+ weapons are real gear again (no longer trap-like). Treasure items lose their stats. Axes no longer lower HIT. Orbs slightly nerfed.

**Skills and Evilities**
- **Land Decimator is gone** (replaced by Wormhole, nerfed to 80% base). Every vanilla Item World plan built on Land Decimator needs a CD5E variant.
- Squad Attack 35% (was 100%). Stat buff/debuff magic re-scaled (max +50% / −50%; DEF/RES/SPD debuffs −35%). New all-stats magic, named **Celestia's Blessing** in the mod's `magic.dat` (the changelog calls it "Celestia's Gift"; 7% → 25% over three turns), learnable by more than the Celestial Hostess [S30 A13]. Christo keeps Superlative Ally, his heals and an all-stat buff (only Tactician is gone), so he stays a support. Professor's Medical Insertion becomes Chemical Reaction. Treasures, the Trapezohedron included, lose their vanilla stats. Eryngi Fluid and the stat/damage squads are gone. Curses can reach 100% hit at +9.
- Multi-Attacker → Magic Syphon. Afternoon Tea → Stat Barrier. Ninja Art Darkness loses its hidden 10% instant kill.
- Most Evilities now cost 1–3 slots. About 60 are removed (the list is in the changelog). Generic Evilities moved into Chara World tiers (Demon / Demon Lord / Overlord; **no Super Overlord Evilities any more**). Quests that rewarded removed Evilities give nothing for them now.
- Eclipse Power becomes a unique Evility: master the Warrior subclass, then buy it for 500k Mana.
- Many characters get a new or swapped unique Evility (Fenrich, Asagi, Flonne, NISA, Raspberyl, Axel, Zetta, Petta, Rozalin, Majorita after reincarnating, and several generic classes). Christo, Usalia and Rozalin have **no Evilities until their story unlock point**.
- Nekomata has 3 innate counters. Angels learn Galahad's Shield at 80; Usalia learns Berserk Stream at 250.
- Squads: Flatty Squad, Asagi Fan Club, Foot Soldier Squad and Cyber Special Squad always have 0 slots. Giant Killer (renamed "The One") holds 1 member.

**Fixes worth knowing**: Logan's quest unlocks the right map (v1.2).

**Route impact**: a separate CD5E track from the start (new save). No Overload boss plans. No Land Decimator Item World plans. Lower stat targets. Different Evility builds. Curry steps are dropped. Every rate in rates.md is vanilla-only (CD5E notes at the end of that file).

### Overlord Edition V3 [S5][S6]
- **New playable classes**: Majin (from D1C; custom unique Evility plus 3 learnable), Battle Suit (D4; new specials, 10 palettes), Android (D4; switchable unique Evilities). **Unique characters**: Stella and Rutile (D3/D4). Special attacks have no special animations (they auto-skip).
- **Recruit bills** (Dark Assembly wishes) for: Berserk Usalia (after Toto Bunny Castle, Episode 11; flag 1199), Liezerota Dark (after the main story), Prinny Overlord (after beating him in the Carnage storyline, Overture of Downfall; flag 19117), Baal and 4 Baal Bits (after beating Baal), Proto Darkdeath (after beating it in the Item World), Battle Suit, Android, Stella, Rutile, Majin (progress-gated by internal flags; the config's comments give the plain-English conditions for the first set). The exact unlock point for Battle Suit/Android/Stella/Rutile/Majin needs an in-game check.
- **Semi-unique and unique rebalance**: new unique Evilities for Logan, Geese, Hedler, Erynder Z, Izuna, Drumdawn, Brave; many unique character specials changed (3×3s and single-target nukes); Void Dark, Goldion, Killia Evility buffs; NISA scaling 1→10% per 10 hours.
- **Changelog vs data** (the downloaded files, read by Codex [S30 A15]; the data wins until tested): Geese's Soul Drain 12% (changelog 15%); Izuna's native spells end at Omega Star (changelog: Tera); Killia's Bolster Spirit 30 (changelog 15); Chara World flat stats ×6 configured (changelog ×3); Unstable Power +20% losing 10% a turn (vanilla +50%); Power of Bowls 7% per unused slot; Ultimate growth Evilities +120% (vanilla +100%).
- **Imported units** [S30 roster]: Majin, Android and Battle Suit are single unique characters, not class families. Recruit bills cost 10 Mana. Flags: Majin and Android 1699 (story clear), Stella and Rutile 399 (Episode 3 clear), Battle Suit 17127 (Dark Knight rank 1 unlocked via Black Knight; mapped by [S76]). Majin keeps Revenge Mode up and can't Overload: a strong sustained attacker, but not the Item World unit. Android has switchable uniques (One-Woman Army only works solo). Stella's −25% aura hits allies too. Rutile is an easy flex attacker with heals.
- **Generic changes**: Dragon King, Horseman, Bear, Shroom specials; Sage's Land Decimator capped at 75% accuracy (matters for Item World and prisoner-farm plans); Gun/Spear/Bow weapon skills; about 60 Evility cost/effect buffs.
- **QoL/economy**:
  - The Skill Shop's Convert Evility can create scrolls for Mana.
  - "Return to Stage Select" (on the Give Up screen, owner check 2026-12-17), and Kill With Fire/Wind/Water now hits enemies only.
  - Innocent Shop: train Innocents for HL.
  - Subclasses can be switched from the class tab.
  - Facility hotkeys.
  - Premade curry reworked; custom curry ages past 100 days for HL.
  - Chara World: more aptitude (Super Overlord final 5→10%, mid-run cap 20%), flat stats ×3 (changelog; the ini configures ×6 [S30]), entry Mana cost stays at the first-run price.
  - Item World level fish/spheres ×3; Item Kings can drop unique Innocents.
  - Ability Squad from Ep 3 needing 75 battles; Skill Squad buff; Giant Squad buff.
  - Equip shop sells Muscles/Orbs/Emblems; item shop sells EXP/Mana potions.
  - Assembly relationship bills +15 instead of +3.
- **Caps**: base core stats 99,999,999 (vanilla 10,000,000); current core stats 199,999,999; enemy caps raised. This changes the "strongest state" targets. Full cap table and route impact: `endgame.md` → Overlord Edition V3 targets.
- **Fixes**: the opening movie plays (`MovieType=1`); Pram's voice.
- **Known V3 issues** (owner paste, reports): Killia's portrait can vanish in story dialogue (fixed for V4); Killia's colours 5/6 can crash in battle (avoid them); a scroll-creation button did nothing for one player (check the Evility isn't equipped and the exe is current); Hellfire Shot's 3×3 may have been reverted (the changelog says 3×3; treat as **verify**).
- Route impact: big. Separate recruit steps, Item World and Chara World pacing (faster), Land Decimator plans need a variant, endgame stat targets raised.

### D5 Mod Kit [S2]
- Default mods: **Thunderlady** (new playable character, recruited through a Quest Shop quest), **175 outfits** for 26 characters (mostly cosmetic), Girl Laharl outfits, new music. Everything else is opt-in editing.
- Route impact: small. One recruit step (`when: mod:d5-modkit`) plus an optional cosmetic note.

### Disgaea Unleashed [S1][S4]
- Raised caps: stats 99,999,999 → 199,999,999; most Innocents 50,000 → 200,000.
- Clearer English Evility text; weak Evilities buffed; cheaper slot costs; item stat changes (Revenge weapons get every attribute).
- Distribution: the Steam guide has reportedly been taken down, so the owner needs their own copy.
- Route impact: endgame targets (stat and Innocent caps), Evility advice variants.

## Achievements under mods

No source says. Steam achievements are awarded through the Steam API from inside the game process, which none of these mods claim to disable, so they **probably still unlock**. **verify** per mod by unlocking one early achievement with each mod active.

## Episode 11 bill check (2026-12-07)
Overlord V3 **Recruit Berserk Usalia** costs **5,000 Mana** (WishDataBase row1049). The author config gives level60 and the post-Toto Bunny Castle condition. Do not apply the10-Mana price of the other imported-unit bills to this recruit. Both mods retain the Second Trial bill at5,000 Mana. Source: [S62].
