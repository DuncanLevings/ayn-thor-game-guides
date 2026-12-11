# Mods — Fire Emblem: The Blazing Blade (vanilla pack)

Original summary. Source IDs are in `source-manifest.md`.

## FE7 Plus (Mkol103)

Evidence: the mod's own readme `FE7/readme.txt`, plus `READme.txt` and `Changelog.txt`, from the owner's download `FE6 + FE7 + FE8.zip` (V25, read directly 2026-12-10). Latest changelog entry: **V3.2 (2023-02-16)**. FE7 patch files are dated 2021-06-22; the Fixed patches 2022-10-05.

- **MOD-01 Patch base: US ROM only.** Every patch is a UPS file whose source CRC32 is `2a524221`, the clean US ROM (SHA-1 `c735fdbb9e8abe19e0c6a44708df19acc962e204`, same as Legacy's required ROM). The owner's ROM `Fire Emblem (USA, Australia).gba` matches (checked 2026-12-10).
- **MOD-02 Four patches:** `FE7.ups` ("Original"), `FE7 (JP).ups`, and a "Fixed" growth version of each (`Fixed/FE7 (Fixed).ups`, `Fixed/FE7 (JP + Fixed).ups`). There's no separate MIX patch like FE8's: FE7's JP patch plays the role of FE8's MIX/JPN.
- **MOD-03 Changes in every patch** (quality of life and bug fixes, credited to 7743, Tequila, Brendor, Gryz):
  - Fixes: Fimbulvetr glitch, AI healing error, Hector Mode rankings bug, enemy-control glitch, translation issues, weapon descriptions switched to the European text to fix graphical glitches.
  - Unlocks: every mode and difficulty from the start; Sound Room and Support Viewer fully unlocked; Lyn Mode tutorials disabled.
  - Adds Casual Mode.
  - Interface: danger zone on Select, Move and Con shown, staff heal amount shown, animations toggled by holding L, HP bars with -slayer/killer weapon warnings, battle stats with animations off, growths on the stat screen with Select.
  - Default settings changed (fast text, fast movement and others). Holding A to speed up map movement no longer needs a cleared game.
  - Changelog V2: Nils's augury now says Light Brands, matching the US swords.
- **MOD-04 JP patch adds** (author's own edits):
  - Late bosses restored to Japanese stats: most bosses from chapter 23 on get +2 Skl, +3 Spd and +1 Str/Def/Res.
  - Japanese terrain bonuses (throne and gate stronger; see S1 in versions.md).
  - Effectiveness back to ×3 (US and EU use ×2).
  - Lloyd and Linus use Runeswords in Cog of Destiny.
  - Final-chapter doors open at the Japanese rate (two doors every other turn).
  - Guy/Priscilla paired ending restored to the Japanese version.
  - Net effect: harder late bosses and stronger defensive terrain for whoever holds it. ×3 effectiveness cuts both ways: player bows and rapiers hit harder, and so do enemy weapons that are effective against the player's fliers, cavalry and armour.
- **MOD-05 Fixed patches** replace random level-ups with fixed growth: each stat starts at 50 growth points, adds its growth rate per level, and gains 1 each time the total passes a multiple of 100. The readme recommends this for veterans.
- **MOD-06 Not stated:** whether unpatched saves carry over, the exact default-setting list, Casual Mode rules beyond the thread's "units return next chapter". "Not stated" doesn't mean unchanged.

**Owner decision (2026-12-10): the supported Plus patch is `FE7 (JP).ups`** (no Fixed growths). It's the FE7 equivalent of the MIX choice for Sacred Stones Plus. The guide supports unpatched US and Plus JP; Plus research covers MOD-03 and MOD-04, not MOD-05.
