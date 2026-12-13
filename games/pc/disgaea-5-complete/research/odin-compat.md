# Device compatibility (deprecated target) — Disgaea 5 Complete on the AYN Odin 3 Portal

> Deprecated 2026-12-13: the Steam Deck is the only target. Kept as evidence; the current file is `device-compat.md`.

Researched 2026-12-08 after the target device changed from the Ayn Thor to the Odin 3 Portal (single 7" 1080p screen; the guide is reached by switching apps). Supersedes `thor-compat.md` for the target device; that file and `phase-notes/000-setup.md` stay as evidence about the same runtime on the older chip (Snapdragon 8 Gen 2, Adreno 740). `device.verified` stays `false`.

## Evidence

- **[S84]** GameNative compatibility list, Odin 3 rows (Adreno 830, Android 15). Two 5/5 (one at 62 FPS on GameNative 1.2.0), two 4/5 (63 FPS with graphics glitches; audio glitches on 0.8.0), one 3/5 with graphics glitches. About 30 "does not open" rows on 0.8–1.0 (April–June 2026), before GameNative shipped the Gen8 Turnip driver as the 8 Elite default. No rows yet at 1.3 or 1.4, and none tagged Odin 3 Portal. Private capture: `source-notes/S84-gamenative-odin3-reports.md`.
- **[S85]** GameNative source at v1.4.2 (released 2026-12-07), read through the GitHub API:
  - `ContainerUtils.kt`: on an Adreno 83x GPU, new containers default to bionic, `proton-11.0-3-arm64ec-2`, the Wrapper driver with **Turnip Gen8 V30**, DXVK 2.4.1-gplasync and VKD3D 2.14.1. `BestConfigService.kt` also swaps community configs to Gen8 V30 on 83x GPUs.
  - `GPUInformation.java`: "8 Elite" is detected from the renderer name (`Adreno … 83x/84x/85x`).
  - `arrays.xml`: `proton-9.0-x86_64` is still offered for bionic containers.
  - `GeneralTab.kt` / `strings.xml` / `MainActivity.kt`: **Suspend Behavior** has three options. *Suspend until Resume button* (default) pauses the game when GameNative loses focus and waits for a Resume tap. *Suspend and auto-resume* pauses and resumes on return. *Never suspend* keeps the game running in the background.
- **[S86]** Odin 3 button layout: Notebookcheck's Odin 3 first look says AYN chose a Nintendo-style ABXY layout, as on the Thor. RetroHandhelds' Portal pre-order article lists an "ABXY Buttons (NS Layout)" accessory. No source says the Portal differs from the Odin 3. https://www.notebookcheck.net/AYN-reveals-first-look-at-the-Odin-3-and-it-has-a-familiar-design.1099749.0.html ; https://retrohandhelds.gg/ayn-odin-3-portal-now-available-for-pre-order-shipping-begins-in-early-november/
- **[S87]** Turnip on the Adreno 830: Held Games says maintained community Gen8 builds exist (one developed on an Odin 3), while upstream Mesa support covers the Adreno 840 first. A Handheld Hideout Portal review Q&A says DXVK titles run well on the 830 but the 8 Elite Turnip drivers can still glitch or freeze. https://heldgames.com/guides/turnip-drivers-guide ; https://handheldhideout.neocities.org/articles/odin-3-portal-developer-qa

## Chip

The Portal uses the Qualcomm Dragonwing Q8, reported as Snapdragon 8 Elite class. The Odin 3 reports [S84] show `Adreno (TM) 830`. Whether the Portal reports the same renderer name, which triggers GameNative's 8 Elite defaults, isn't confirmed: **to be confirmed while playing** (GameNative's graphics-driver default on a fresh container shows it).

## Recommended setup (for 000-setup)

1. GameNative **1.4.1 or newer** (menu names in `000-setup` come from 1.4.1 [S38]). Its 8 Elite defaults already select Turnip Gen8 V30 and DXVK 2.4.1-gplasync [S85].
2. Container settings matching the working Odin 3 reports [S84]:
   - **Wine Version**: `proton-9.0-x86_64`. Both 60+ FPS Odin 3 reports used it with Box64; no Odin 3 report used the arm64ec builds. If it won't start, try the default arm64ec build as the alternative.
   - **Graphics driver**: Wrapper with **Turnip Gen8 V30**.
   - **DX Wrapper**: DXVK (2.4.1-gplasync).
   - **Steam Input**: off (unchanged from the Thor setup).
   - **Processor affinity**: all 8 cores (the 4/5 report; the 5/5 used 7).
   - **Exec arguments** `-windowed -noborder` (Thor finding [S31]; no Odin 3 report contradicts it).
3. **Intro movie off** (`SkipMovie=1`). Both 5/5 Thor configs needed it [S31]. The Odin 3 reports don't say whether the movie plays, and many Odin 3 failures are "does not open". Skipping it is cheap insurance.
4. **Suspend Behavior → Suspend and auto-resume** [S85]. Switching to the guide pauses the game and returning resumes it without an extra tap. Disgaea is turn-based, so nothing is lost while it's paused. Whether the game resumes cleanly after being paused under Wine isn't reported anywhere: **to be confirmed while playing**. The fallback is *Suspend until Resume button* (the default).

## Known issues

- "Graphics glitches" tags on two of the 1.2.1 reports, unspecified [S84]. Turnip on the 830 is still maturing [S87].
- Most Odin 3 failures predate the Gen8 default (0.8–1.0) [S84]. No 1.3/1.4 reports exist yet.

## Mods

- Overlord Edition V3 loads through `dinput8.dll` and needs the `WINEDLLOVERRIDES` override; CD5E replaces two game files. The install method is runtime-level (GameNative import/export [S36][S38]) and doesn't depend on the chip. No Odin 3 report covers either mod: unchanged `verify`.

## Controls

Nintendo-style ABXY by position [S86], the same as the Thor. With Steam Input off the game sees an Xbox pad, so the game's **X** (Xbox left button) is the button printed **Y** on the device, as the handbook already explains for the Thor.

## Remaining gaps (to-confirm)

- The Portal's GPU renderer name and whether GameNative applies its 8 Elite defaults.
- A clean pause and resume under Suspend and auto-resume.
- Whether the intro movie works on the Odin with these settings (only matters if the owner wants it).
