# Delta map — Reforged v1.0.4 vs vanilla

Every area of the base pack (`../../fire-emblem-sacred-stones/research/`) is listed as **unchanged**, **changed**, **new**, **removed** or **open** (not yet checked), with Reforged's own evidence. "Not in the changelog" is never evidence (research-and-sourcing.md → Version groups).

Sources: R-S01 (FEU thread, private capture `source-notes/cap/feu/`, post numbers given), R-S02 (patched ROM, read in place; offsets are file offsets). Claim IDs `RF-*`.

## Build and method (batch 1, 2026-12-09)

- **RF-01 Toolchain.** Built with FEBuilderGBA on FE8U, with Skill System 20191022, Anti-Huffman, ExModularSave, Lose Weapon Ranks on Promotion, Map Danger Zone (Select), Display Escape menu, Steal with full inventory, UnitActionRework and others (R-S01 #1, credits list). Consequences: tables are repointed; save layout differs from vanilla (ExModularSave), so base claims about save code (SYS-51, SYS-56) are **open** until checked; battle code is hooked by the skill system, so formula claims are **open**.
- **RF-02 Table locations** (R-S02, found through the vanilla code's literal pools): character table **unmoved** at 0x803D30 (0x34-byte entries, IDs to 0xFF); class table **0x1F953C8** (0x54-byte entries; bases 0x0B–0x12, caps 0x13–0x19 as vanilla); item table **0x1FBDF90** (0x24-byte entries); chapter data **0x1B8C694**; text pointer table **0x1FB7614**. The vanilla map/event pointer table (0x8B363C) is referenced through several new pointers; not resolved yet.
- **RF-03 Text.** Entries with the top pointer bit set are stored uncompressed (Anti-Huffman), so new dialogue and help text read as plain ASCII; unit, class and item names are still Huffman-compressed and need the vanilla decoder (next batch). No version string exists in the text; the difficulty/Iron Mode menu is a custom routine (`IMM_difficultySelectProc`), drawn from graphics. Version is taken from the patch file name and the thread's link label (v1.0.4).
- **RF-04 Patched ROM is 33,409,172 bytes** (expanded past 16 MiB). mGBA loads oversized ROMs; boot test on the device is part of `00-setup`.

## Areas

| Area | Base claims | Status | Reforged evidence |
|---|---|---|---|
| Emulator, lockdown, reset button, clean exit | DC-01 to DC-14 | **unchanged (runtime)** | Same ROM platform; author tests on mGBA and VBA (R-S01 #28, #80, #217); a maintainer recommends mGBA (#223). One report of saves vanishing after Ch 14 on mGBA 0.10.4 (#216), unreproduced. Check that the patched ROM boots and saves in RetroArch mGBA |
| Soft reset combo | DC-04 | **open** | Not documented; check the reset routine in R-S02 |
| Save, Suspend, Copy, Restart Chapter | SYS-51, SYS-56 | **open** | ExModularSave (RF-01); Iron Mode changes save rules (RF-10) |
| Weapon durability | END-07 etc. | **changed** | Weapons have 0 uses = unbreakable; staves keep uses (Cure 15) (R-S02 item table; R-S01 #70, #129, changelog 1.0.1) |
| Class bases, caps, promotions | SYS (classes), END caps | **changed** | Class table rewritten, new classes (Justicar, Savant, Sentinel, Seraph Knight, Rebel, Dark/Light Sage, Fencer, Veteran, Curseblade, Dullahan…) (R-S01 #1 credits, changelogs); full read next batch |
| Unit bases, growths, joining | stages.md recruits | **changed** | e.g. Eirika growths 90/55/60/60/35/40/60 vs vanilla 70/40/60/60/30/30/60 (R-S02 0x803D64). Recruit changes: Lute joins in Ch 4; Mina optional; Zenald, Lucan, Alice, Vike new (changelogs) |
| Skills | (none in vanilla) | **new** | Condition-based stacking skills, charges (R-S01 #1). **Lunatic only:** marked enemies pass their first skill to the unit that defeats them; a chapter-start animation marks them (R-S02 text at 0x17E3763; R-S01 changelog 1.0.3). This is collectible 100% content on Lunatic |
| Supports | SYS-57, support thresholds | **changed** | "5 partners instead of 5 conversations" patch (R-S01 #1); new written supports (Lucan, Alice) |
| Weapon ranks | weapon level rules | **changed** | Multiple S ranks allowed (1.0.1); ranks lost on promotion patch (RF-01) |
| Chapters | stages.md | **changed + new** | Two added chapters (5x/5xx, "Unbent Will", Bram), a Ch 16 "Beyond Escape" that isn't in vanilla (the author says the end-of-game turn list is off because of it, #80; numbering shift to confirm), many enemy/item edits (changelogs). Full map read pending |
| World map | SYS world map | **new** | Free-roam districts (Jehanna, Rausten, Bethroen, Port Kiris, Serafew…), fishing 800 G (Bethroen, Port Kiris), Rausten statue Halo Band 10,000 G, blacksmith repairs rare fished weapons 3,000 G (1.0.3) |
| Tower of Valni | STG-VAL-* | **changed** | **On Lunatic it opens only late in the game** (author, R-S01 #432); other modes as usual. Lunatic grinding plan changes |
| Lagdou, Creature Campaign | STG-LAG-*, STG-CC-* | **changed** | Riev joins with Slayer and Healer; new monster weapons; Melkaen Coast large skirmish (#357); post-game recruits include General, Deathgoyle, Wight (#511). Full read pending |
| Missables | MIS-* | **open** | New secret event "Save Glen" (Eirika route; Ch 5x in ≤10 turns, then defeat Valter on 5xx; Glen appears Ch 16 turn 5; Cormag gains Kinship) (1.0.3) |

## Known 1.0.4 bugs (R-S01)

| ID | Bug | Status | Route impact |
|---|---|---|---|
| RF-B1 | Viewing the Lagdou final boss's monster weapon crashes the game (#416) | Author: fix in next update (#417) | Guide must warn: don't open that weapon's info |
| RF-B2 | Colm's Shadowstep never triggers as Assassin; charge bar always shown (#418) | Unanswered | Affects Colm's Assassin promotion advice |
| RF-B3 | Lyon and Summoners can level past 20 by summoning Phantoms at level 20 (#509) | Unanswered | Bug → excluded by exploit policy |
| RF-B4 | Ch 14 Eirika mini-boss (Cleave Bow) may not spawn after Restart Chapter (#442) | Unanswered | Restart Chapter after a death could lose a skill/drop; check |
| RF-B5 | Credits turn-count screen freeze on reload (#79) | Author: emulator-related (#80) | Check on device |
| RF-B6 | Ruins softlock report with Myrrh solo and Stone (#511) | Unclear | Check |

## Pending release

The author is working on final updates "predominantly" for the post-game, aiming for the end of 2026 (#479, #508); the main story should stay largely the same. A full guide document exists only in the Reforged Discord (#433, #475). See state.md.
