# Delta map — The Princess's Lament v1.17 vs vanilla

Every area of the base pack (`../../fire-emblem-sacred-stones/research/`) is listed as **unchanged**, **changed**, **new**, **removed** or **open** (not yet checked), with Lament's own evidence. "Not in the changelog" is never evidence (research-and-sourcing.md → Version groups).

Sources: L-S01 (FEU thread, private capture `source-notes/cap/feu/`, post numbers given), L-S02 (patched ROM read in place, offsets are file offsets; the author's `Recruitment and Gaiden Guide.pdf`, cited as "PDF"). Claim IDs `LM-*`, bugs `LM-B*`.

## Batch 3 (2026-12-10)

Tools: `source-notes/tools/stattalks.js`, `talkscan.js`, `chsum.js`, `thumb.js` (Thumb disassembler from the Reforged pack). Private outputs `source-notes/rom/stat-talks.txt`, `chapter-summary.txt`. Per-chapter objectives, bosses and loot are in chapters.md → Per-chapter data.

### LM-21 Stat-raising talks (settles LM-12)

Mechanism: the talk script reads a unit's stat with the Set Unit Status patch's getter (ASMC 0x815E0DD, unit ID and unit-struct offset in the argument), sets slot 2 to N, adds the read value (event 0x06 SADD), and writes it back with the setter (ASMC 0x815DFB9; disassembly at 0x15DFB8 stores slot 2 into the field). So every entry is a **permanent +N**. Fields: +0x12 HP, +0x14 Str/Mag, +0x15 Skl, +0x16 Spd, +0x17 Def, +0x18 Res, +0x19 Lck, +0x1D Mov. Writes to +0x1F, +0x40 and +0x41 on recruit talks (Novala, Tethys, Duessel, Na'amah/Qastimon, Ismaire, Drau) are not stat gains and are left out; their purpose is open. Paired talks share one flag, so each conversation happens once whichever unit starts it. Where the gain depends on state the script branches (Moulder, below); caps still apply (game rule, not checked per unit). Talks with no stat gain (pure recruit or story talks) are in the chapter dumps.

| Ch | Talk (either speaker) | Gains |
|---|---|---|
| 1 | Seth / Franz | Franz +1 Lck |
| 1 | Eirika / Franz | Franz +1 Lck |
| 5 | Seth / Garcia | Seth +2 Skl, Garcia +2 Skl, Garcia +1 Spd, Garcia +2 Def |
| 7 | Ross / Garcia | Ross +2 Spd |
| 9 | Joshua / Tana | Tana +2 Def, Joshua +1 Def |
| 11 | Neimi / Innes | Neimi +1 Str/Mag |
| 11 | Colm / Gerik | Colm +2 Str/Mag |
| 13 | Novala / Harold | Harold +2 Def |
| 14 | Ramón / L'Arachel | Ramón +2 Spd, L'Arachel +2 Spd |
| 15 | Marisa / Tethys | Marisa +1 Str/Mag, Tethys +3 Skl |
| 15 | Salvador / Saleh | Salvador +3 Lck |
| 15 | Klimt / Saleh | Klimt +3 Lck |
| 16 | Elaine / Harriett | Harriett +1 Spd, Elaine +1 Str/Mag |
| 17 | Saleh / Ewan | Ewan +1 Str/Mag, Ewan +1 Spd |
| 18 | D'Erica / Susana | Susana +2 Spd, D'Erica +2 Res |
| 19 | Artur / Natasha | Artur +3 HP, Natasha +3 HP |
| 19 | Gilliam / Tana | Gilliam +1 Mov, Gilliam +3 Def |
| 20 | Ephraim / Rennac | Rennac +3 to HP, Str, Skl, Spd, Def, Res and Lck (paid recruitment, 9,980 G) |
| 20 | Ephraim / Fado | Ephraim +1 Str/Mag |
| 20 | Fado / Franz | Franz +1 Str/Mag |
| 20 | Valent / Liselotte | Valent +2 Skl, Liselotte +2 Spd |
| 21 | Ephraim / Forde | Forde +1 Def |
| 21 | Ephraim / Kyle | Kyle +1 Spd |
| 21 | Ephraim / Innes | Innes +1 Str/Mag |
| 21 | Glen / Cormag | Cormag +1 Spd |
| 21 | Syrene / Moulder | Syrene +3 HP, Moulder +3 HP |
| 21 | Duessel / Glen | Glen +2 Skl, Duessel +2 Skl |
| 21 | Saleh / Dara | Saleh +3 Lck |
| 21 | Syrene / Vanessa | Vanessa +1 Str/Mag, Vanessa +1 Def, Syrene +1 Str/Mag, Syrene +1 Def |
| 21x | Margaret / Aristobulus | Aristobulus +1 Def, Aristobulus +3 HP |
| 22 | Myrrh / Dara | Dara +2 Res |
| 22 | Myrrh / Saleh | Myrrh +2 Lck |
| 22 | Mia / Kyle | Mia +2 Str/Mag, Kyle +1 Str/Mag |
| 23 | Amelia / Soldier | Amelia +2 Str/Mag, Amelia +2 Skl, Amelia +1 Spd |
| 23 | Melville / Afrira | Afrira +1 Str/Mag, Afrira +1 Def, Melville +1 Spd, Melville +1 Def |
| 24 | Moulder / Na'amah | Moulder +2 Res if already a Druid, otherwise +2 Mag, Na'amah +2 Spd |
| 24 | Qastimon / Lute | Qastimon +1 Str/Mag, Qastimon +1 Spd, Lute +2 Skl |
| 25 | Dozla / Mansel | Dozla +2 Def |
| 25 | Rennac / Mansel | Rennac +2 Str/Mag |
| 25 | Fado / Ismaire | Ismaire +1 Res, Fado +1 Res |
| 26 | Knoll / Glen | Knoll +1 Str/Mag, Knoll +1 Spd |
| 26 | Lorell / Marisa | Lorell +1 Def |
| 26 | Avery / Neimi | Avery +1 Def |
| 27 | Drau / Fado | Fado +1 Str/Mag, Drau +1 Str/Mag |
| 28 | Elaine / Harriett | Elaine +3 Lck, Harriett +3 Lck |

Ch 1's two Franz talks have different flags, so both can be seen (+2 Lck in total). Ch 15's Salvador/Klimt talk only exists for whichever of the two was recruited. Ch 26's Lorell/Avery talks likewise.

### LM-22 Exclusive recruits: data and recommendation

Owner decision (2026-12-10): one run; the guide takes the agent's recommended side of each choice. Bases are class + personal (signed), from the character and class tables at join data level; growths are personal.

| Choice | Unit | Class (join level) | HP/Str/Skl/Spd/Def/Res/Lck/Con | Growth total | Weapons |
|---|---|---|---|---|---|
| Ch 11 | **Salvador** | Bishop L1, Mov 6 | 27/13/12/15/9/11/7/8 | 290 (HP 60, Str 50, Spd 50) | Light A, Staff E |
| | Klimt | Valkyrie L5, Mov 7 | 24/16/14/10/5/7/3/5 | 200 | Staff A, Light D |
| Ch 21x | **Lorell** | Wrangler L2, Mov 7 | 41/19/13/14/12/7/9/13 | 315 (HP 90, Spd 55) | Bow A, Axe C |
| | Avery | Hero L3, Mov 6 | 34/17/19/18/11/6/8/12 | 290 | Axe A, Sword B |
| Ch 23 | **Secret character** | Soldier L16, Mov 5 | 34/15/13/11/7/4/12/8 | 200 (caps 20) | Lance C |
| | Drau | Halberdier L13, Mov 6 | 49/19/21/17/17/7/8/14 | 205 | Lance S |

Recommendations (the route follows these; the skipped side gets a one-line note, not steps):

1. **Salvador over Klimt.** Far better growths and Speed for a magic attacker with A Light; Klimt's Valkyrie bases are low and the army already has several healers (Moulder, Natasha, L'Arachel, Aristobulus, Saleh). Nothing exclusive is lost: both get the same Ch 15 talk (+3 Lck with Saleh), and Ismaire's chain has three other helpers (Moulder, Natasha, Saleh).
2. **Lorell over Avery.** Mounted (Mov 7) with A bows plus axes gives 1–2 range and Canto for the last eight maps, and the bulkiest bases of the pair. Avery is the faster fighter (Spd 18, Skl 19) and a fine alternative; their exclusive content is symmetric (one Ch 26 talk each, +1 Def). Both cost 8,000 G. The author called Lorell the more distinctive character (L-S01 #138).
3. **Secret character over Drau.** It is the hack's hidden recruit, it has one of the eight support conversations the author actually wrote (with Amelia, L-S01 #1), and its chain (Amelia recruited in Ch 10 and kills Gheb, promoted to General by Ch 23, the Ch 23 talk, Drau defeated) is exactly the kind of thing a guide is for. Drau is the much stronger unit, so the cost is combat power plus Drau's Ch 27 talk with Fado (+1 Str/Mag each). Under 1.17 Drau joins automatically if he survives Ch 23, so the route has to **defeat** him there.

### LM-23 Loot findings that shape the route

- **Member Card:** an enemy in Ch 20 Father and Son drops it. Secret shops appear in Ch 19, Ch 20, Ch 25 and **Ch 28 Darkling Woods**; the Ch 28 one sells all nine stat boosters (Angelic Robe, Energy Ring, Secret Book, Speedwing, Goddess Icon, Dragonshield, Talisman, Body Ring, Swiftsole), the main strongest-state lever before the finale. The Ch 19 secret shop comes before the card drop, so it is only usable with a card from an earlier source (open: whether one exists). Prices: open.
- **Ch 21x chests:** three hold **1 gold** (decoys); the real ones are Reginleif, Shadowshot and a Dragonshield.
- **Ch 19 Queen of White Dunes** chests hold the sacred tomes and staff (Set's Litany, Thor's Ire, Ninis's Grace, Filla's Might) plus Hammerne and a Master Seal.
- Gold chests: Ch 10 2,500 G, Ch 20 10,000 G, Ch 22 5,000 G, Ch 25 5,000 G (budget for the 8,000 G Lorell fee and the 9,980 G Rennac option).
- No arena or world-map shops were found in the chapter events; arena status remains open (LM-10).

## Batch 2 (2026-12-10)

Tools: `source-notes/tools/chread.js` (now lists every talk pair), `cond.js` (condition listing of opening/ending scripts and their calls), `fe8.js` with NarrowFont names (LM-03). Private dumps `source-notes/rom/ch-<id>.txt` for all 35 story chapter IDs.

- **LM-17 In-game chapter numbers settled (supersedes the inference in batch 1).** Chapter data byte +0x80 holds the number shown in game (×2, +1 for an "x" chapter), as vanilla. Lament's values give exactly the numbering in chapters.md: Ch 5x shares 5's slot value as vanilla; Night Break 6x (0x0D), Price of Betrayal 21x (0x2B); Ghosts of Grado 26, A Knight's Pride 27, Sacred Stone 29 (parts 0x3A/0x3B). Player reports that use vanilla numbers (e.g. "Ch 13" for Fluorspar's Oath) are converted below.
- **LM-18 Recruit conditions checked in the scripts.** Every talk recruit in the PDF (LM-09) is in the chapter's talk list with the stated speakers: Harold (Neimi/Colm), Harriett (Ephraim), Elaine (Harriett), Novala (Natasha, Ch 6), Amelia (Ephraim/Franz), Ramón (Mia), L'Arachel (Ephraim/Syrene), Dozla (L'Arachel), Cormag (Duessel), Afrira and Na'amah (Aristobulus), Rennac (L'Arachel/Ephraim), Ismaire (Joshua, then Moulder/Natasha/Saleh/Klimt, then Joshua), Dara (Saleh), Drau (Tana/Innes/Syrene), the secret character (Amelia → a Soldier). Ending-script conditions read with cond.js:
  - **Ch 5x:** both talk flags (Ephraim→Harriett, Harriett→Elaine) **and** both alive, otherwise both leave.
  - **Ch 6 → 6x:** Natasha→Novala talk flag and Natasha alive sends the game to Night Break; otherwise straight to Ch 7.
  - **Ch 10:** Ramón alive, or Mia alive (branches at the end); Mia joins as a blue unit on turn 4; Ramón is a green NPC until then.
  - **Ch 14:** Na'amah, Qastimon and Afrira all alive (and Aristobulus checked) at the end.
  - **Ch 17:** Saleh alive sets the Dara branch.
  - **Ch 21 → 21x:** Margaret and Na'amah both alive sends the game to The Price of Betrayal; otherwise straight to Ch 22. Glen and Dara arrive as green units on turn 3.
  - **Ch 21x:** **Margaret or Na'amah** talks to Lorell or Avery (the PDF's "talk to Avery" means talk as one of these two); the ending checks which of Lorell/Avery is alive.
  - **Ch 23 secret character:** the unit loads only if **Drau is not alive**, Drau's flag 0x1F is unset, **Amelia is alive**, the Amelia→Soldier talk flag (0x23) is set, permanent flag 0xA1 is set (the Ch 10 Gheb condition per the PDF; flag writer not yet traced), and **Amelia's class is General** (0x0B). If Drau is alive at the end, he is made a player unit instead (1.17 change). **Drau and the secret character are mutually exclusive in code.**
  - **Ch 20:** Fado arrives green on turn 5. **Ch 6x:** Novala and Melville start blue.
- **LM-19 Post-game recruits removed.** The vanilla post-game recruit table at 0xD801C (pointers to the Valni/Lagdou recruit groups) is **all zeros** in Lament. With the tower and ruins removed (#13, #138) and world-map skirmishes disabled (patch list), no post-game content is known. Not traced: whether loading a cleared save opens a post-game world map at all (vanilla sets the post-game flag from the save menu, S014 `savemenu.c`, and the world-map code reads it; Lament's "Skip World Map Fix (Disable Skirmishes & World Map)" patch touches that path). Route plan: the guide ends at the ending, with one check step after it.
- **LM-20 Enemy difficulty bonus unchanged.** Chapter data byte +0x14 (vanilla's per-mode level adjustments) is identical to vanilla for every story chapter (new chapters use 0x34 or 0x44 like their neighbours). So Hard mode keeps vanilla's enemy level bonus (base pack's difficulty research applies). The author's "no hard-mode bonuses" (#20) refers to **recruitable enemies** not getting bonus stats, not to generic enemies. LM-05 is read in that sense.
- **LM-B2 corrected.** The summoned dog ("???", Gwyllgi Lv 18, green, Hellfang) is in **Ch 18 Fluorspar's Oath** (0x1A), vanilla Ephraim's Ch 13, which is the number the reports used. Creeping Darkness (Ch 13) has no dog.
- **Talk pairs beyond recruits** (likely the stat-raising "Kaga" talks, LM-12) are listed in each dump: e.g. Ch 1 Seth/Franz and Eirika/Franz, Ch 6 Seth/Garcia, Ch 8 Ross/Garcia, Ch 9 Franz/Forde, Ch 14 Ramón/L'Arachel, Ch 18 D'Erica/Susana, Ch 20 Fado/Franz and Valent/Liselotte, Ch 21 nine pairs, Ch 26 Knoll/Glen, Lorell/Marisa, Avery/Neimi, Ch 27 Drau/Fado. Which ones raise stats, and by how much, needs the talk scripts (stat-change commands) read: **open**.

## Batch 1 (2026-12-10)

### Build and method

- **LM-01 Toolchain.** Built with FEBuilderGBA on FE8U. Notable patches (L-S01 #1 patch list): Anti-Huffman, NarrowFont, Remove Easy Mode, Unit Growths Display, Enemy Range Display, hold L to skip animations, Lose Weapon Ranks on Promotion, Staff Range Fix, healing formula Mag/2 + staff might, Toggle World Map Monster Skirmishes, Skip World Map Fix (Disable Skirmishes & World Map), multiple seize units, action after talk/support, Adjust Mode Coefficient Experience Gain (added 1.14). **No skill system and no ExModularSave** in the list, unlike Reforged. Battle formulas and save code are therefore expected to be closer to vanilla; still **open** until read.
- **LM-02 Table locations** (L-S02, found through the vanilla code's literal pools with `source-notes/tools/locate.js`): character, class and item tables **unmoved** (0x803D30, 0x807110, 0x809B10); chapter data **0x113DBC0**; text pointer table **0x114B9D0**; chapter event-group table **0x15B7108** (the literal at vanilla 0x346DC; FEBuilder split the other vanilla 0x8B363C references into separate tables, the same pattern as Reforged). Patched ROM is 24,379,604 bytes.
- **LM-03 Text.** Uncompressed (Anti-Huffman) entries read as bytes; names with lowercase letters often use NarrowFont codes (e.g. a 0x81, b 0x82, e 0x85, g 0x87, h 0x88, o 0x8C, r 0x8F, s 0x90, t 0x95, u 0x96, capitals A 0x9B, B 0x9C; i, l, m, w stay plain ASCII). Names decoded by hand where the reader dropped them; a full decoder is a next-batch task.
- **LM-04 Soft reset unchanged.** `SoftResetIfKeyComboPressed` (0x1C70–0x1CAF) is byte-identical to vanilla: A + B + Start + Select or L + R + A + B, as base DC-04. 80 of 208 vanilla 4 KB code blocks changed elsewhere; 14 of 80 256-byte blocks in the save-code range 0xA2000–0xA6FFF changed, so save/suspend behaviour (base SYS-51, SYS-56) stays **open**.

### Difficulty

- **LM-05 Modes: Normal and Hard; Easy removed** (patch list "Remove Easy Mode by Nintenlord", L-S01 #1). The author tested only on Hard (#42). **No hard-mode bonus levels by design** (#20); the chapter-data bonus nibbles are **open** (to read, as Reforged RF-09).
- **LM-06 Enemies** hit much harder than vanilla but are only slightly tougher (author, #1). Many 5-crit weapons set to 0 crit (1.1, #7).

### Chapters and flow (LM-07)

Read from each chapter's ending scripts (`tools/flow.js`, change-chapter commands 0x2A21–0x2A24). Order and numbers in `chapters.md`. Summary:

- **Changed title:** 0x09 vanilla "It's a Trap!" is now **"Sacrifice"** (Ch 8, story changes start here, #1).
- **New (5 chapter IDs):** 0x3B **Night Break** (Ch 6x, optional), 0x3C **The Price of Betrayal** (Ch 21x, optional), 0x39 **The Ghosts of Grado** (reuses the Melkaen Coast slot) and 0x4D **A Knight's Pride** (the two mandatory late-game maps, Ch 26 and 27 in the flow). Matches "four brand-new chapters, two missable sidequests and two mandatory lategame maps" (#1).
- **No route split.** The story runs Eirika's early chapters, then Ephraim's Ch 9–10 maps (Distant Blade, Fort Rigwald), then alternates between the two routes' chapter IDs (Carcino 0x0B → Turning Traitor 0x18 → Creeping Darkness/Phantom Ship → …), merging the armies after Ch 21 (#1 notes).
- **Unchanged slot reuse:** Castle Frelia (0x38) still follows Ch 1.
- **Removed from play:** Tower of Valni and Lagdou Ruins (#13, #138). Their chapter entries 0x24–0x37 remain in the table with world-map style endings, so whether any world-map node still opens them is **open** (expected not).
- **Post-game: open.** The final chapter's part 2 (0x16) ends with the game-ending command, as vanilla. Whether a Creature Campaign world map exists afterwards, and what it holds, is unread. The author removed the tower/ruins and planned at most "a little easter egg boss fight" (#202).

### Units (LM-08)

Character table diff vs vanilla (L-S02). New or repurposed player-side entries: Harold (Brigand, 0x2D), Elaine (Fighter, 0x2E), Harriett (Archer, 0x2F), Aristobulus (Priest, 0x30), Melville (Bael, 0x31), Afrira (Revenant, 0x32), Qastimon (Mogall, 0x33), Novala (Shaman, 0x34), Na'amah (Shaman, 0x35), D'Erica (Knight, 0x36), Susana (Pegasus Knight, 0x37), Klimt (Valkyrie, 0x38), Dara (Psychopomp, 0x39), Mia (Mage Rider, 0x3A), Valent (Mage, 0x3C), Liselotte (Thief, 0x3D), Margaret (Ranger, 0x23), Ramón (Soldier, 0x24), Albertus (Cavalier, 0x26), Drau (Halberdier, 0x27), Lorell (Wrangler, 0x28), Avery (Hero, 0x29), Salvador (Bishop, 0x2C), Bastion (Gwyllgi, 0x1B, likely the Ch 13 dog), Bartholomew (Paladin, 0xD6, likely the secret character). Vanilla units with changed classes: Artur (Holy Rider), Knoll (Malig Knight), Ismaire (Swordmaster), Mansel (Bishop). Villains moved to 0x6E–0x73 (Lyon, Selena, Valter, Caellach, Seth, Eirika variants), freeing their slots. New named enemies include Einar, Pratau, Vilmorin, Ruben, Jude, Bertilak. Stats, growths and classes per unit are **open**.

### Recruitment (LM-09, PDF; cross-check in ROM is open)

The author's PDF (dated 2022-12-27, so written for 1.0/1.1) lists every new or changed recruitment; others are "the same as vanilla":

| Ch | Unit | Condition |
|---|---|---|
| 5 | Harold | Talk with Colm or Neimi |
| 5x | Harriett, Elaine | Ephraim talks to Harriett, Harriett talks to Elaine; **both must survive** or neither joins |
| 6 | (unlock 6x) | Natasha talks to Novala and Natasha survives |
| 6x | Novala, Melville | Join at the start |
| 7 | D'Erica | Let her escape unharmed; joins Ephraim in Ch 10 |
| 10 | Syrene, Margaret, Aristobulus, Albertus, Liselotte, Valent, Susana | Join at the start |
| 10 | Mia | Joins at the start of turn 4 |
| 10 | Ramón | Mia talks to him, or he survives the chapter |
| 11 | Salvador **or** Klimt | Pick one at the end of Ch 11; joins at the start of Ch 13 |
| 12 | L'Arachel, Dozla, Cormag | L'Arachel by Ephraim or Syrene; Dozla by L'Arachel; Cormag by Duessel only |
| 13 | Ewan | Joins at the start |
| 14 | Afrira, Na'amah, Qastimon | Aristobulus talks to Afrira, then Na'amah (Qastimon joins with her); **all three must survive** |
| 18 | Myrrh | Joins at the start; Selena drops her dragonstone |
| 20 | Rennac, Fado | Rennac by L'Arachel, or Ephraim pays 9,980 G for +3 to every stat but Move and Con; Fado joins at the start of turn 5 |
| 21 | Ismaire | Joshua talks to her, then one of Moulder, Natasha, Saleh or Klimt talks to her by the end of turn 8, then Joshua again |
| 21 | Dara | Turn 3, if Saleh was alive at the end of Ch 17 |
| 21 | Glen | Turn 3 |
| 21 | (unlock 21x) | Margaret and Na'amah alive at the end of Ch 21 |
| 21x | Lorell **or** Avery | Talk to one and pay the other 8,000 G (wording in PDF: "Lorell: talk to Avery and pay her"; exact mechanics open) |
| 23 | Drau | Tana, Innes or Syrene talks to him; since 1.17 he also joins if he survives the chapter (#271) |
| 24 | Secret character | Ch 10: recruit Amelia and have her defeat Gheb; promote Amelia to General before the end of Ch 23; Ch 23: Amelia talks to "the soldier"; clear Ch 23 with the soldier and Amelia alive and **Drau dead** |

**Exclusive choices that affect 100%:** Salvador vs Klimt (Ch 11), Lorell vs Avery (Ch 21x), and **Drau vs the secret character** (Ch 23). An owner decision is needed at the research gate.

### Systems

- **LM-10 No grinding.** Tower and ruins removed (#13, #138); world-map skirmishes disabled (patch list); arena closes (player report #336, community #338). Exact arena behaviour **open**.
- **LM-11 Supports mostly unwritten.** Vanilla supports untouched; new supports written only for Dozla–Ramón, Qastimon–Na'amah, Qastimon–Afrira, Elaine–Harriett, Ramón–Elaine, Ismaire–Fado, Amelia–secret character, Novala–Melville (#1). Other pairs have "gameplay supports" (bonuses work, conversation is a placeholder; placeholder text changed in 1.14, #222). Support rules in code **open**.
- **LM-12 Stat-raising talks** ("Kaga-style" conversations). Sometimes both units gain, sometimes one (#42). Full list **open**.
- **LM-13 No fog** (#1). QoL: danger display, growth display, stationary enemies show no movement, hold L to skip animations (#1).
- **LM-14 Weapons.** "Slim" weapons in all four physical types (+2 Skl/Spd per #20, player); personal weapons (Seth's Crimson Javelin, Eirika can use the crimson spear after promotion, 1.17); Bolt Axe patch. Item table diff **open**.
- **LM-15 Healing formula** Mag/2 + staff might (patch list). Staff EXP set by patch.
- **LM-16 Sound.** Added music from other GBA games plus one custom import (#1). Sound Room table moved (literal now 0x1617700); track list **open**.

### Known bugs (for the route and 00-setup)

- **LM-B1 Early turn end.** Waiting with some units can end the player phase; author's workaround: **Autoend Turns off** (#1, #92). Owner adopted it (intake).
- **LM-B2 Softlock if the summoned dog ("???") dies** before its scripted exit (#276, 2023; #356, Oct 2026, after 1.17, so unfixed). Route must protect it. **Ch 18 Fluorspar's Oath** (batch 2 correction above; the reports used vanilla numbering).
- **LM-B3 Prep-screen unit list glitches after the armies merge** (Ch 21+), cosmetic (#1).
- **LM-B4 Brief screen glitch if Harriett or Elaine die**, cosmetic (#1); irrelevant under zero-loss.
- **LM-B5 Malig Knight EXP scaling** may be off (unconfirmed, #1).
- **LM-B6 Epilogue:** Mansel shows as a green Cavalier; both Carcino scenes play if Klimt was recruited (#1, #267). Cosmetic.
- **LM-B7 Convoy glitch between Ch 17 and 18**, one VBA report, persisted on mGBA, never reproduced (#1). Check on the device.
- **LM-B8 Fixed issues to keep in mind:** Fort Rigwald infinite money (fixed 1.11 → Blue Gem instead), Ch 21x softlocks (1.6, 1.13), Ch 27 early rout (1.14 workaround: a stationary enemy placed out of the way so routing the church's forces doesn't end the map early; read the objective before writing Ch 27), Last Hope Jude softlock (1.17, "hopefully").
