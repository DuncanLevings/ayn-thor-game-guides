# Delta map — The Princess's Lament v1.17 vs vanilla

Every area of the base pack (`../../fire-emblem-sacred-stones/research/`) is listed as **unchanged**, **changed**, **new**, **removed** or **open** (not yet checked), with Lament's own evidence. "Not in the changelog" is never evidence (research-and-sourcing.md → Version groups).

Sources: L-S01 (FEU thread, private capture `source-notes/cap/feu/`, post numbers given), L-S02 (patched ROM read in place, offsets are file offsets; the author's `Recruitment and Gaiden Guide.pdf`, cited as "PDF"). Claim IDs `LM-*`, bugs `LM-B*`.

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
- **LM-B2 Ch 13 softlock if the summoned dog (Bastion/"???") dies** before its scripted exit (#276, 2023; #356, Oct 2026, after 1.17, so unfixed). Route must protect it. Exact chapter ID to confirm (Ch 13 = Creeping Darkness in the flow).
- **LM-B3 Prep-screen unit list glitches after the armies merge** (Ch 21+), cosmetic (#1).
- **LM-B4 Brief screen glitch if Harriett or Elaine die**, cosmetic (#1); irrelevant under zero-loss.
- **LM-B5 Malig Knight EXP scaling** may be off (unconfirmed, #1).
- **LM-B6 Epilogue:** Mansel shows as a green Cavalier; both Carcino scenes play if Klimt was recruited (#1, #267). Cosmetic.
- **LM-B7 Convoy glitch between Ch 17 and 18**, one VBA report, persisted on mGBA, never reproduced (#1). Check on the device.
- **LM-B8 Fixed issues to keep in mind:** Fort Rigwald infinite money (fixed 1.11 → Blue Gem instead), Ch 21x softlocks (1.6, 1.13), Ch 27 early rout (1.14 workaround: a stationary enemy placed out of the way so routing the church's forces doesn't end the map early; read the objective before writing Ch 27), Last Hope Jude softlock (1.17, "hopefully").
