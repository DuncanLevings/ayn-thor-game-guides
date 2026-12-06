# Mods — what each changes, and how they combine

> **Owner decision (2026-12-06):** the guide supports **vanilla, Overlord V3 and CD5E**. Overlord and CD5E are never combined. D5 Mod Kit and Unleashed are dropped (notes on them below are kept for reference only). Steam achievements still unlock under these mods (owner-confirmed).

Owner wants the content to work with **none, one, two or all** of the four mods (intake). The guide does this with `when` conditions (one step ID when the outcome is the same, `:::variant` for how-to differences). But some combinations **can't be installed together**, because the mods replace or hook the same files. Those pairs get `conflictsWith` in `game.json`, so the app warns when they're toggled together.

## How each installs (the deciding factor)

| Mod | Install mechanism | Files touched | Source |
|---|---|---|---|
| **Classic Disgaea 5 Enhanced** (iHaku) v1.2, May 2019 | Replacement files from a Google Drive zip; the author describes changes as "hardcoded" | The thread doesn't list them; almost certainly `disgaea5.exe` and the `Database` data *verify* | [S3] |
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

**Working assumption**: the valid setups are vanilla, each mod alone, and Overlord + Mod Kit. Content still supports any combination of conditions (the owner asked for that). `conflictsWith` marks the ✗ pairs so the app warns instead of blocking. **Owner test request**: on the PC, install Overlord + Mod Kit together and report whether both load. Also, does Unleashed's exe still accept the Overlord proxy?

## Changes by mod, mapped to systems and route

### Classic Disgaea 5 Enhanced [S3][S1]
- **Removes Overloads for everyone.** Affects the Revenge/Overload handbook topic, every boss plan that relies on an Overload, and possibly the "Switching to Overload!" achievement (may become impossible → excluded under this mod *verify*).
- Rebalanced Evilities; stronger status ailments; generic classes made more distinct.
- **Much stronger Item World enemies**; the author says the Item World scaling feature was not added; more grinding by design and fewer exploits; limits mechanics that let veterans skip post-game.
- Treasure items and Hercules armour toned down (seen as overpowered).
- New permanent units: Tyrant Valvatorez, Rozalin, Pure Flonne, awakened Killia, Usalia variant (Special Content characters; some skill restrictions), plus **Pricurry playable**. v1.1 fixed a softlock with the new characters.
- Route impact: higher level targets in the Item World; boss plans without Overloads; extra recruit steps (`when: mod:classic-enhanced`).

### Overlord Edition V3 [S5][S6]
- **New playable classes**: Majin (from D1C; custom unique Evility plus 3 learnable), Battle Suit (D4; new specials, 10 palettes), Android (D4; switchable unique Evilities). **Unique characters**: Stella and Rutile (D3/D4). Special attacks have no special animations (they auto-skip).
- **Recruit bills** (Dark Assembly wishes) for: Berserk Usalia (after the Toto Bunny storyline), Liezerota Dark (after the main story), Prinny Overlord (any Carnage stage), Baal and 4 Baal Bits (after beating Baal), Proto Darkdeath (after beating it in the Item World), Battle Suit, Android, Stella, Rutile, Majin (progress-gated by internal flags; the config's comments give the plain-English conditions for the first set). The exact unlock point for Battle Suit/Android/Stella/Rutile/Majin needs an in-game check.
- **Semi-unique and unique rebalance**: new unique Evilities for Logan, Geese, Hedler, Erynder Z, Izuna, Drumdawn, Brave; many unique character specials changed (3×3s and single-target nukes); Void Dark, Goldion, Killia Evility buffs; NISA scaling 1→10% per 10 hours.
- **Generic changes**: Dragon King, Horseman, Bear, Shroom specials; Sage's Land Decimator capped at 75% accuracy (matters for Item World and prisoner-farm plans); Gun/Spear/Bow weapon skills; about 60 Evility cost/effect buffs.
- **QoL/economy**:
  - The Skill Shop's Convert Evility can create scrolls for Mana.
  - "Return to Stage Select" in the battle menu, and Kill With Fire/Wind/Water now hits enemies only.
  - Innocent Shop: train Innocents for HL.
  - Subclasses can be switched from the class tab.
  - Facility hotkeys.
  - Premade curry reworked; custom curry ages past 100 days for HL.
  - Chara World: more aptitude (Super Overlord final 5→10%, mid-run cap 20%), flat stats ×3, entry Mana cost stays at the first-run price.
  - Item World level fish/spheres ×3; Item Kings can drop unique Innocents.
  - Ability Squad from Ep 3 needing 75 battles; Skill Squad buff; Giant Squad buff.
  - Equip shop sells Muscles/Orbs/Emblems; item shop sells EXP/Mana potions.
  - Assembly relationship bills +15 instead of +3.
- **Caps**: base core stats 99,999,999 (vanilla 10,000,000); current core stats 199,999,999; enemy caps raised. This changes the "strongest state" targets.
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
