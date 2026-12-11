# Delta map — Sacred Trilogy 2.1.3 (Full) vs vanilla

Every area of the base pack (`../../fire-emblem-sacred-stones/research/`) is listed as **unchanged**, **changed**, **new**, **removed** or **open** (not yet checked), with Sacred Trilogy's own evidence. "Not in the changelog" is never evidence (research-and-sourcing.md → Version groups).

Sources: T-S01 (FEU thread, private capture `source-notes/cap/feu/`, post numbers given; "OP" = first post as edited 2023-12-12), T-S02 (patched 2.1.3 Full ROM read in place; offsets are file offsets). Claim IDs `TM-*`, bugs `TM-B*`. Private ROM dumps: `source-notes/rom/chapter-summary.txt` (one block per map) and `source-notes/rom/ch-<id>.txt` (every unit load, gift, talk, chest and shop per chapter).

## Area table (batch 1, 2026-12-10)

Base claims live in `../../fire-emblem-sacred-stones/research/` (systems.md SYS-*, stages.md STG-*, missables.md MIS-*, endgame.md END-*, rates.md RATE-*, device-compat.md DC-*, difficulty.md DIFF-*).

| Area | Base claims | Status | Sacred Trilogy evidence |
|---|---|---|---|
| Emulator, lockdown, reset button, clean exit | DC-01 to DC-14 | **unchanged (runtime)**, device check open | Same platform; author recommends mGBA (#478, #878). Patched ROM is 33,291,636 bytes (TM-02): boot check on the device |
| Soft reset combo | DC-04 | **unchanged** | TM-04: routine byte-identical |
| Save, Suspend, Resume, Restart Chapter | SYS-51, SYS-56 | **changed code, same save type**; open | TM-05: save type string still SRAM; 20 of 80 save-code blocks changed. Saving inside the Tower and Ruins added in 1.0 (#846) |
| Difficulty modes | DIFF-01 to DIFF-03 | **changed** | TM-06: Easy/Normal/Hard × Classic/Casual; Hard level bonus raised (TM-07) |
| Growth mode | SYS-13 (levels) | **new** | Fixed growths chosen in the Prologue (#748, OP); method open (TM-15) |
| EXP | SYS-13 | **changed**; numbers open | Vanilla formula, lower yield (#748); 2021 build used an FE14-like formula (#286, superseded) |
| Route split | STG-08 onward | **unchanged** | Both route chapter sets present at vanilla IDs (TM-08) |
| Chapters | stages.md | **changed + new** | TM-08: all vanilla maps kept with new enemies and loot; new Ch 19x "Coastal Clash" in vanilla's Melkaen Coast slot (TM-09); optional objectives with rewards (TM-11) |
| Units: bases, growths, joining | stages.md recruits, MIS-* | **changed**; open | "Allies join at appropriate levels" (OP); Hayden joins Ch 20 turn 3; Anna and Jake (TM-10) |
| Classes, caps, promotions | SYS-17, END caps | **changed**; open | Third promotion option for every class, many custom classes, HP caps up to 80, alternative lord promotions via Solar/Lunar Brace (OP); class table moved (TM-03) |
| Skills | SYS-85 (vanilla class skills) | **new (Full build)** | Community skill system: personal skill + class skills + 4 free slots, 6 in all (#1012, #1177); skill scrolls (item ID FF, skill set by durability, #1733); level-learned skills (OP sheet). Open: full skill list and learnsets (OP Google Sheets) |
| Items, weapons, prices | SYS items, END-07 | **changed** | Item table moved, many new weapons and tomes (TM-03); anima triangle; poison scales with progress; sacred weapons stricter effectiveness and limited uses, unbreakable with a Magvelian Ore (#748); awakening-style durability display (#1221); item combining in the convoy (OP) |
| Magic split | SYS-14 | **new** | Strength and Magic are separate stats (Serenes OP; FEU OP stat colours) — details open |
| Shops, armories, secret shops | stages.md shops | **changed** | Better stock; the preparation shop's stock improves with progress (OP); two secret shops in Lagdou 5 and 9, reached with Warp (OP) |
| Supports | SYS-22, RATE-07 | **changed** | Points within 3 tiles (OP); new conversations (Hayden and his children, Knoll + Ewan with paired ending, more by adalvar in 2.0; #768, #846, #1219); multiple S weapon ranks (OP). Pair list open |
| Arena | SYS-42 | **changed** | Payout by difficulty: Easy 200%, Normal 250%, Hard 300% (#775); wider opponent pool; extra arena in Lagdou 1 (#775) |
| Tower of Valni | STG-VAL, RATE-01 | **changed** | 8 floors kept (TM-08); first-clear skill scroll rewards; Creature Campaign unit unlocks on floors 3, 5, 6, 7, 8 (OP) |
| Lagdou Ruins | STG-LAG | **changed** | 10 floors, high-level enemies with exclusive weapons; first-clear legendary weapons and scrolls; chance-scroll chests; smithy, Champion duel, Wishblade (OP, #1725, #1726) |
| Creature Campaign recruits | STG-CC, MIS post-game | **changed** | Unlock by clearing a floor once instead of kill counts (#1177, OP); Selena after the Tower, Lyon after the Ruins (OP); Hector, Lyn, Eliwood, Roy, Lilina in the character table (TM-10): role open |
| Monster skirmishes | STG-SKM-01 to -07 | **changed**; open | Melkaen Coast's skirmish chapter slot now holds Ch 19x (TM-09) |
| Dragonstones | — | **changed** | Three dragonstones, all repairable with Hammerne (OP) |
| Treasure hunting (Anna's Survey) | — | **new (Full build)** | Survey learned at Lv 10 uses Surveying Kits on adjacent tiles; odds table in OP, 2.1.3 moved 5% from boosters to scrolls (#1726) |
| QoL | — | **new** | Danger zone on Select, HP bars, heal preview, drop/steal icons, growth display on Select in the status screen, support screen on L, hold R to speed animations, act after talking, staff/dance animations toggle (OP) |
| Sound Room | SYS-50 | **open** | Music from all three GBA games (OP) |
| Link Arena | SYS-49 | **open** | — |
| RetroAchievements | coverage achievements | **none** | Set 22463 announced with about 112 achievements (#1242), but the owner found no achievements on the page (2026-12-10, owner task O1). Coverage comes from the 100% audit alone |
| Bugs | — | **new** | TM-B1 to TM-B3 |

## Claims

- **TM-01 Toolchain.** Built with FEBuilderGBA on FE8U (#1733 and throughout). Full build adds the community skill system (OP; the author rejected moving to the newer C skill system, #1737). "Flashy mode" boss-kill crit animation removed (#1177). The 0-damage AI tweak was removed in 1.0 because it broke ballista AI (#852, #1177).
- **TM-02 Patch and ROM.** 2.1.3 Full UPS, 18,946,687 bytes, over the clean US ROM; output 33,291,636 bytes (T-S02). The author says the ROM is at its memory limit (#1177). 2.0 was a rebuild: saves from 1.x don't carry over (#1219); later updates are save-compatible unless stated.
- **TM-03 Table locations** (vanilla literal pools, `source-notes/tools/locate.js`): character table **unmoved** (0x803D30); class table **0x122D848**; item table **0x10711E4** (57 of 61 vanilla references repointed); chapter data **unmoved** (0x8B0890); chapter event-group table **unmoved** (0x8B363C); text pointer table **0x1000DE0**. Text is partly uncompressed with a narrow-font byte set (decoder in `tools/fe8.js`; a few capital glyphs still unmapped).
- **TM-04 Soft reset unchanged.** `SoftResetIfKeyComboPressed` (0x1C70–0x1CAF) is byte-identical to vanilla: A + B + Start + Select or L + R + A + B, as base DC-04. 127 of 208 vanilla 4 KB code blocks changed elsewhere.
- **TM-05 Save type.** The SRAM_F library string is at the vanilla offset (0x5876C8); no FLASH or EEPROM string. 20 of 80 256-byte blocks in the save-code range 0xA2000–0xA6FFF changed, so Suspend/Resume behaviour stays **open** until the device check.
- **TM-06 Difficulty options.** New game offers Easy, Normal and Hard, each in Classic or Casual; Casual returns fallen units at the next chapter (#286, player reports "Difficult/Classic" #1439 and "Normal/Classic" #1521, OP "six difficulty options"). Hard is "quite nasty"; Normal is slightly harder than vanilla (#1095). Exact menu labels: confirm on screen (setup step).
- **TM-07 Hard effective-level bonus raised.** Chapter data +0x14 high nibble is the Hard bonus for generic enemies (character ID 0x3C and up; base decomp `eventscr.c`), low nibble the Easy malus; +0x15 is the Normal malus. Sacred Trilogy values vs vanilla (base DIFF-01): Ch 2–3 **+2** (same); Ch 4–8 and Ch 5x **+3** (same); Ch 9–15 both routes, Ephraim's Ch 15–16 slot 0x1C, Tower of Valni **+4** (vanilla +3); Ch 16–Final (both routes) and Ch 19x **+5** (vanilla +4); Lagdou Ruins **+5** (floor 1), **+6** (2–3), **+7** (4–5), **+8** (6–7), **+9** (8–10) (vanilla +4 throughout). The Normal malus rises from 2 to 3–7 in the same chapters, so Normal changed too. Displayed levels don't change. The vanilla level-application code (0xF700–0xF8A8) is byte-identical. Open: the promoted-enemy bonus (vanilla +19 on Hard, DIFF-02).
- **TM-08 Chapter list.** Chapter IDs 0x00–0x23, 0x3D, 0x3E (both routes) and 0x24–0x2B (Tower 1–8), 0x2E–0x37 (Ruins 1–10) keep their vanilla titles and maps; every map's data differs from vanilla (new enemy loads, items, events). Per-map units, loot, villages, shops and reinforcement turns are in the private dumps.
- **TM-09 Chapter 19x "Coastal Clash".** Uses vanilla's chapter slot 0x39 (Melkaen Coast skirmish map, base STG-SKM-07), map 200, order byte 39 (19x), both routes. Survive 10 turns. Follows Ch 19 directly with no world-map visit in between (#1177: memory limits). Allies: Anna (turn 1), Jake (Knight Errant), Melkaen ballistae, a sniper and a hero as green units. Bosses: Fiend (Ogre), Warren (Pack Alpha), Cassandra (Occultist). Rewards per OP guide: recruit Anna (lord talks to her holding the Parchment), Jake talk → Opulary, north village → Blue Flame scroll, first boss → Fury scroll, all NPCs alive and every village visited → Nihil scroll, Jake joins at the end if Anna was recruited and both survive (#1012). Nerfed in 2.0 and 2.1.1 (#1219, #1315).
- **TM-10 New and changed units.** Character table: 0x2C Hayden, 0x2E Anna, 0x2F Jake (playable), 0x30–0x34 Hector, Lyn, Eliwood, Roy, Lilina (role open: likely Lagdou bosses, #104 mentions FE6/FE7 bosses there). Hayden joins automatically on Ch 20 turn 3 (OP). Anna appears in Ch 10 (Eirika) or Ch 9 (Ephraim); talking to her with the lord and keeping her alive gives the Parchment and a Watchful scroll; she spawns when 10 or fewer enemies remain (Eirika Ch 10, #768).
- **TM-11 Optional rewards (OP guide, current for 2.1+).** Nine Magvelian Ores: Prologue (Seth never fights), Ch 6 (wait on the lone plain among mountains, #1007), Eirika Ch 13 (Pablo) or Ephraim Ch 10 (Beran), Ch 15 (clear in 16 turns or fewer), Ch 17 (riddle house: Konami code input), Ch 19 (Riev), Tower 8 first clear, Lagdou 1 smithy (Anna buys one for 10,000 G), Lagdou 1 Champion duel (post-credits, promoted Lv 20 unit with 100+ kills wins an arena round). Fixed skill scrolls by chapter, Tower and Ruins first-clear rewards, and secret weapons are listed in the OP guide; each is checked against the ROM dump in Stage 2 batch 2.
- **TM-12 Ephraim and Eirika alternative promotions.** Decline the automatic promotion at the end of Ch 16, then use the Solar/Lunar Brace for extra class options (OP). Options open.
- **TM-13 Arena payout.** Easy 200%, Normal 250%, Hard 300% of vanilla (#775).
- **TM-14 Creature Campaign unlocks (OP).** Caellach (Tower 3), Riev (Tower 5), Orson (Tower 6), Ismaire (Tower 7), Selena (Tower 8), Glen (Ruins 5), Mansel (Ruins 6), Valter (Ruins 7), Fado (Ruins 9), Lyon (Ruins 10), each on clearing that floor during the Creature Campaign.
- **TM-15 Fixed growths.** Offered in the Prologue (#748, OP), patch by TR143 (OP credits). Algorithm open (Stage 2: read the patch code or find its documentation).

## Bugs and pitfalls

- **TM-B1 Wishblade flag (fixed in 2.1.3).** Before 2.1.3 the Ruins 10 check needed Morva killed before Frelia (#1725); the author moved the flag (#1726).
- **TM-B2 Held-item growth bug (fixed in 2.1.2).** 2.0–2.1.1 held items gave huge growth boosts (#1384, #1387).
- **TM-B3 Skill limit.** A unit holds at most 6 skills; a scroll used on a full unit is lost unless taught from the convoy/prep menu correctly (#1012, #1718–#1720). Exact safe method open.

## Open for batch 2

Units and classes table diff; promotion options; skill list and learnsets (OP Google Sheets); item stats; supports list; every OP-guide reward checked against the ROM; Sound Room; skirmish status; arena; Hector/Lyn/Eliwood/Roy/Lilina role; fixed-growth algorithm; promoted-enemy bonus; a second walkthrough source.
