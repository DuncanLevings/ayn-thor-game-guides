# Delta map — The Princess's Lament v1.17 vs vanilla

Every area of the base pack (`../../fire-emblem-sacred-stones/research/`) is listed as **unchanged**, **changed**, **new**, **removed** or **open** (not yet checked), with Lament's own evidence. "Not in the changelog" is never evidence (research-and-sourcing.md → Version groups).

Sources: L-S01 (FEU thread, private capture `source-notes/cap/feu/`, post numbers given), L-S02 (patched ROM read in place, offsets are file offsets; the author's `Recruitment and Gaiden Guide.pdf`, cited as "PDF"). Claim IDs `LM-*`, bugs `LM-B*`.

## Area table (batch 5, 2026-12-10)

Every area of the base pack, with Lament's status. Base claims live in `../../fire-emblem-sacred-stones/research/` (systems.md SYS-*, stages.md STG-*, missables.md MIS-*, endgame.md END-*, rates.md RATE-*, device-compat.md DC-*).

| Area | Base claims | Status | Lament evidence |
|---|---|---|---|
| Emulator, lockdown, reset button, clean exit | DC-01 to DC-14 | **unchanged (runtime)** | Same platform; author recommends mGBA (L-S01 #1); LDC-01 to LDC-05 |
| Soft reset combo | DC-04 | **unchanged** | LM-04: routine byte-identical |
| Save, Suspend, Resume, Restart Chapter | SYS-51, SYS-56 | **changed code, same save type** | LM-36: save routines are hooked into new code (save-data expansion), save type still SRAM. Menus and timing not reported changed; patching a newer version over an old save keeps it (L-S01 #1803, #2608). One VBA convoy-corruption report (LM-B7). Device check: save, core reset, Resume, Restart Chapter |
| Difficulty modes | DIFF-* | **changed** | Easy removed; Normal and Hard remain; Hard still adds enemy levels (LM-20); author tested on Hard only (intake) |
| Route split | STG-08 onward | **removed** | One playthrough covers both twins' chapters (LM-07, LM-17) |
| Chapters | stages.md | **changed + new** | 34 maps in chapters.md with objective, bosses, loot, rewards, reinforcements; new maps Castle Frelia, 6x Night Break, 13 Creeping Darkness, 14 Phantom Ship, 21x The Price of Betrayal, 26 The Ghosts of Grado, 27 A Knight's Pride (LM-17) |
| Units: bases, growths, joining | stages.md recruits, MIS-01 to MIS-33 | **changed** | LM-26 table; recruit conditions LM-09, LM-18, LM-27 |
| Classes, caps, promotions | SYS-17, END caps | **changed** | LM-25; trainee paths LM-30 |
| Items, weapons, prices | SYS items, END-07 | **changed** | LM-24 (119 entries); Master Seal 1,000 G |
| Shops and secret shops | stages.md shops | **changed** | chapters.md per map; Member Card from Rennac (LM-27); Ch 28 secret shop sells all nine boosters at 8,000 G |
| Supports | SYS-57, RATE-07 | **changed** | New pairs and growth values (LM-28); points build within 3 tiles; cap unchanged (LM-31); 8 new written conversations |
| Stat-raising talks | (none in vanilla) | **new** | LM-21 |
| Fog of war | stages.md | **removed** | No fog (LM-13) |
| Arena, Tower of Valni, Lagdou Ruins, skirmishes | SYS-42 to SYS-47, STG-VAL, STG-LAG, RATE-01 to RATE-05 | **removed** | Author (L-S01 #13, #138, #6112); no arena location in any chapter (LM-10) |
| Creature Campaign and post-game recruits | STG-CC, MIS post-game | **removed (content)** | Post-game recruit table zeroed (LM-19); author could not restore Tower/Ruins for the Creature Campaign (L-S01 #3609). Whether the empty world map opens after the credits is a play check (LM-33) |
| Sound Room | SYS-50 | **changed** | 80 tracks, the 69 vanilla ones plus 11 new (LM-34) |
| Link Arena | SYS-49 | **unchanged (not modified)** | Not mentioned anywhere; track 61 route as vanilla |
| Super trainees | SYS-41 | **unchanged mechanism, out of scope** | They need a cleared file and a new game; vanilla excluded them (owner); Lament's trainee table changes in LM-30 |
| RetroAchievements | coverage achievements | **none** | No Lament set found (relay O1) |
| Bugs | — | **new** | LM-B1 to LM-B8, LM-35 |

## Missables (batch 5, 2026-12-10)

Lament's own deadlines, beyond the base pack's generic rules (zero-loss covers every death lock). Each item becomes a step or a step warning in Stage 3.

| ID | What | Deadline / condition | Claim |
|---|---|---|---|
| LMIS-01 | Ross and Garcia, Neimi and Colm, Joshua, Lute | As vanilla (MIS-04 to MIS-11) | LM-09 "same as vanilla" |
| LMIS-02 | Harold | Ch 5, Colm or Neimi talks | LM-09, LM-18 |
| LMIS-03 | Harriett and Elaine | Ch 5x, Ephraim → Harriett, Harriett → Elaine, both alive | LM-18 |
| LMIS-04 | Ch 6x Night Break and Novala, Melville | Ch 6: Natasha talks to Novala and survives | LM-18 |
| LMIS-05 | Ch 5 Master Seal | Visit all four villages | LM-27 |
| LMIS-06 | Ch 6 Master Seal | Renais citizen survives | LM-27 |
| LMIS-07 | Ch 6x Red Gem | Rescue all four prisoners | LM-27 |
| LMIS-08 | D'Erica | Ch 7: let her escape unharmed | LM-09 |
| LMIS-09 | Ch 9 Angelic Robe | Save both villages | LM-27, LM-29 |
| LMIS-10 | Ramón | Ch 10: Mia talks to him or he survives | LM-18 |
| LMIS-11 | Secret character, step 1 | Ch 10: recruit Amelia; **Amelia defeats Gheb** | LM-27 |
| LMIS-12 | Salvador | Ch 11 ending dialogue: pick Salvador | LM-22, LM-27 |
| LMIS-13 | L'Arachel, Dozla, Cormag | Ch 12 talks (Cormag only by Duessel) | LM-09 |
| LMIS-14 | Afrira, Na'amah, Qastimon | Ch 14 talks, all three alive | LM-18 |
| LMIS-15 | Dara | Saleh alive at the end of Ch 17 | LM-18 |
| LMIS-16 | Ch 13 and Ch 18 dog ("???") | Must not die (softlock) | LM-B2 |
| LMIS-17 | Rennac (paid) and the Member Card | Ch 20: Ephraim pays 9,980 G | LM-09, LM-27 |
| LMIS-18 | Ismaire | Ch 21: Joshua, then Moulder/Natasha/Saleh by the end of turn 8, then Joshua | LM-09 |
| LMIS-19 | Ch 21x The Price of Betrayal | Margaret and Na'amah alive at the end of Ch 21 | LM-18 |
| LMIS-20 | Lorell | Ch 21x: talk and pay 8,000 G | LM-09, LM-22 |
| LMIS-21 | Secret character, step 2 | Amelia a **General** by the end of Ch 23; Amelia talks to the soldier; nobody talks to Drau (the ending clears green units before checking him, phase-notes/l26.md; was "Drau defeated") | LM-18, LM-27, LM-30 |
| LMIS-22 | Ch 25 Swiftsole | At least six allied (green) units alive at the end | LM-27, LM-32 |
| LMIS-23 | Ch 28 Elaine/Harriett talk | A support by Ch 28 | LM-27 |
| LMIS-24 | Stat-raising talks | Each in its own chapter only | LM-21 |
| LMIS-25 | Chests, villages, drops | Per chapter (chapters.md) | — |

## Batch 5 (2026-12-10)

### LM-30 Trainee promotion paths (settles LM-25's open item)

From the promotion branch table (0x95DFA4, unmoved): **Amelia** (Recruit, class 0x47) promotes at level 10 to **Knight** or **Soldier** (vanilla: Knight or Cavalier). Knight then promotes to **General** or Great Knight with a Knight Crest or Master Seal. So the secret character's General condition is: Knight at level 10, then promote. **Ewan** (Pupil) → Mage or **Dark Rider** (vanilla: Mage or Shaman). **Ross** (Journeyman) → Fighter or Pirate, as vanilla. Soldier (new for players) → Halberdier or Paladin.

### LM-31 Support cap and range (settles LM-28's open item)

The cap check that follows the gain routine (`bl 0x8028264; cmp r0,#4`) is byte-identical to vanilla, so the per-unit limit is vanilla's. The changed comparison at 0x284E4 is in the routine that decides which units build support points each turn: vanilla accepts distance 0 (rescued) or 1 (adjacent); Lament accepts distance 0 or **up to 3** (`cmp r0,#3; ble`). So **support points build between partners within 3 tiles**, not only when adjacent. The other changed bytes (0x288BC–0x288E8) are a jump table whose cases now share one target; its purpose is not identified and it does not touch the cap or gain logic.

### LM-32 Ch 25 allied units (partly open)

The Swiftsole needs CHECK_NPCS ≥ 6 at the end of Ch 25 (LM-27). The chapter's opening loads Mansel, a Rausten General and a Frelian Cavalier as green, and Rausten Knights through a group the reader shows once but loads twice; the default load list ("LOAD -1") isn't decoded by the tools. So the number of allied units on the map is not read. Tried: opening/ending scripts, chapter dump, turn events. Remaining: count the green units on the map at the start. **Play check.** 2026-12-17: with the slot-arithmetic reader fix the opening reads Mansel, the General, the Frelian Cavalier (scene messenger) and a group of eight green Rausten Knights (L20, Slim Lance, Vulnerary), consistent with l28's ten.

### LM-33 Post-game

The author never restored the Tower and Ruins for the Creature Campaign and had nothing planned for it beyond an idea (L-S01 #389, #3607, #3609); the post-game recruit table is zeroed (LM-19); skirmishes are disabled. So nothing in the 100% scope sits in a post-game. Whether the world map opens after the credits is irrelevant to coverage; the guide's last step saves the cleared file and notes this.

### LM-34 Sound Room

Table at 0x1617700 (vanilla 0xA20E74): **80 tracks**, all 69 vanilla tracks kept, **11 new**: For The Commanders, Frontier, Attack!, Revenge!, Battle For Tomorrow, The Last Dragon, Priestess in the Dark (FE6); A Knight's Oath, Blessing of the 8 Generals II (FE7); The Path to Greatness (FE6); Strong One (Mother 3). Unlock is the vanilla "heard once" rule (no condition field set). Where seven play, from the chapter music fields: For The Commanders and Frontier (player and enemy phase, Ch 2–7 incl. 6x), Attack! and Revenge! (Ch 5x, 10, 12, 14, 16, 18, 20, 21x), The Last Dragon (Ch 8, Ch 22, Ch 27), Blessing of the 8 Generals II (Ch 13, 18, 27, 28), The Path to Greatness (Ch 27). The other four (Battle For Tomorrow, Priestess in the Dark, A Knight's Oath, Strong One) are not in any chapter's music fields; they come from cutscenes or boss themes (not traced). Vanilla tracks whose only source was the Tower, Ruins, arena or Creature Campaign may now be unreachable; which ones is a play check at the final Sound Room review.

### LM-36 Save code

The save/load region (0xA0000–0xA8000) differs from vanilla in about 20 places, almost all the 16-byte FEBuilder jump-to-hack stub (`bx pc; ldr r12,[pc]; bx r12; .word 0x08B8xxxx`) at the start of save, load and suspend routines (e.g. 0xA2FB0, 0xA4E08, 0xA5010 → 0x8B8A735, 0x8B8A531, 0x8B8A5A5). The ROM still declares SRAM (`SRAM_F_V`), as vanilla. So the game saves to the same 32 KB SRAM in a modified layout. The hook targets were not disassembled (budget); nothing in the thread reports changed save menus or Suspend behaviour. The 00-setup device check confirms save → core reset → Resume and Restart Chapter.

### LM-35 Bug status additions

- Ch 22 repeating after a clear, and the final battle auto-skipping to the epilogue: both fixed in early patches (release notes #35 and later, L-S01). Not present in 1.17.
- Ch 29: a crash when Gorgons use Shadowshot was reported and never reproduced by the author (release notes). Play check; zero-loss reset covers it.

## Batch 4 (2026-12-10)

Tools: `itemdiff.js`, class diff (inline), `units.js`, `giftctx.js`, plus `thumb.js` and `cond.js`. Private outputs: `source-notes/rom/items-diff.txt`, `classes-diff.txt`, `units.md`, `supports.txt`, `reinforcements.txt`.

### LM-24 Items (settles part of LM-13)

119 item entries differ from vanilla (full list private). What matters for the route:

- **Prices**: stat boosters still 8,000 G each, so a full set of nine from the Ch 28 secret shop is 72,000 G. **Master Seal is 1,000 G** (vanilla 20,000), so promotion is cheap wherever a secret shop sells it (Ch 19, 20, 25). Fell Seal (was Ocean Seal) 5,000 G. Promotion crests 10,000 G.
- **Weapon changes**: slim weapons lose crit and gain a bonus effect; every bow gets +2 Mt (Iron 8, Steel 11, Silver 15, Killer 11) and better hit; Javelin and Hand Axe are weaker (Mt 4/5, heavier); light tomes are lighter and longer-lasting (Lightning Wt 2, Shine Wt 4, Divine Wt 7, Aura Mt 14 Wt 10); Luna hits 75%; Eclipse 75%; Fenrir Mt 18; Fimbulvetr Mt 15; Restore reaches 1–3 range; Rescue has 5 uses, Warp 3; Light Brand is now an E-rank 1–2 range sword (Mt 3); Wind Sword is C rank; the monster weapons (Shadowkiller, Bright Lance, Fiendcleaver, Beacon Bow) are D rank with 15 uses and sell for 100.
- **New items**: Crimson Javelin (Seth's personal lance, Wt 25), Corrupt Knight (S-rank light), Fauchard, Nocturne (2–3 range dark), Compact Axe (E-rank, cheap), Flame Spear (C lance, 1–2), Dark Bow, Bolt Axe (C axe, 1–2), Arbalest (C bow, 2–4), Demon's Arrow (S bow, 1–4), Moonlight Waltz (Tethys), Bloom Festal (D staff, 1–2), Dark Pearl, and gold items worth 500 and 1,000 G. Effects encoded in the bonus/effectiveness fields (slim weapons, Nocturne, Fauchard, Demon's Arrow, Dark Pearl) are not decoded yet; the in-game item descriptions will name them (handbook step to read them).

### LM-25 Classes and promotions (settles part of LM-13)

111 class entries differ (full list private).

- **Promotions**: Soldier now promotes (Halberdier or Paladin); Knight/Cavalier branches unchanged. Amelia is a **Recruit**. Reaching **General** (needed for the secret character) means taking Knight at her trainee promotion and General at the next. That is the vanilla trainee path; Lament's trainee promotion table has not been re-read (open, batch 5).
- **Class skills** (author, L-S03 #5, #6): no skill system; vanilla skills were moved around and a few added, and every class description in game says what its class does. Knights (and Generals) use bows and ignore most terrain movement penalties. The handbook should tell the player to read class descriptions.
- **Enemy growths**: every generic class's growth row is about +15 per stat over vanilla, which is why enemies hit harder at the same level (LP: a Ch 1 soldier has 16 Mt vs 11 in vanilla Hard, L-S03 #4).
- **Lord** base Lck +1 and Great Lord caps raised; Assassin Mov 7 and higher caps; Dancer Mov 6 and can use a weapon rank; Great Knight Mov 7; new classes: Halberdier, Wrangler, Holy Rider, Mage Rider, Malig Knight, Psychopomp, Wyvern Knight (D), Dark Rider.

### LM-26 Playable units (settles LM-08's open data)

Join-time bases (class + personal), personal growths and starting weapon ranks for every player-side entry (enemy and cutscene-only entries removed):

| Unit | Class | Lv | HP/Str/Skl/Spd/Def/Res/Lck/Con | Growths HP/Str/Skl/Spd/Def/Res/Lck (total) | Weapons | vs vanilla |
|---|---|---|---|---|---|---|
| Eirika | Lord | 1 | 18/5/10/10/4/6/5/7 | 75/50/60/65/30/40/60 (380) | Sword E | bases changed; growths 350→380 |
| Seth | Paladin | 1 | 30/14/10/9/11/8/13/11 | 90/50/45/45/40/30/25 (325) | Sword A, Lance A | bases changed;  |
| Gilliam | Knight | 4 | 27/12/10/4/11/3/4/14 | 90/55/45/30/55/20/30 (325) | Lance C, Bow E | bases changed; growths 305→325 |
| Franz | Cavalier | 2 | 21/8/6/8/7/2/3/9 | 80/40/40/45/25/20/40 (290) | Sword D | class Cavalier→Cavalier; bases changed; growths 295→290 |
| Moulder | Priest | 4 | 23/4/6/10/5/5/1/9 | 80/40/45/50/30/25/20 (290) | Staff D | bases changed; growths 270→290 |
| Vanessa | Pegasus Kn. | 1 | 17/5/10/12/6/5/6/5 | 50/35/55/60/20/30/50 (300) | Lance D | bases changed;  |
| Ross | Journeyman | 1 | 15/5/2/4/3/0/8/8 | 70/50/35/40/25/20/40 (280) | Axe E | bases changed; growths 270→280 |
| Neimi | Archer | 1 | 18/7/12/9/3/2/4/7 | 50/45/75/80/15/25/50 (340) | Bow D | bases changed; growths 310→340 |
| Colm | Thief | 2 | 18/4/4/12/3/1/8/6 | 75/40/40/65/25/20/45 (310) | Sword E | bases changed;  |
| Garcia | Fighter | 6 | 28/11/10/9/6/1/7/14 | 80/65/60/20/35/15/60 (335) | Axe C | bases changed; growths 285→335 |
| Innes | Sniper | 1 | 31/16/15/17/10/9/14/9 | 75/40/40/45/20/25/45 (290) | Bow A | bases changed;  |
| Lute | Mage | 1 | 17/9/8/8/3/5/8/4 | 45/70/30/35/15/40/65 (300) | Anima C | bases changed; growths 285→300 |
| Natasha | Cleric | 1 | 18/2/4/8/0/6/10/5 | 35/65/20/60/10/35/80 (305) | Staff C | bases changed; growths 305→305 |
| Cormag | Wyvern Rider | 9 | 30/12/9/11/10/2/4/11 | 85/45/40/45/25/15/35 (290) | Lance C | bases changed; growths 300→290 |
| Ephraim | Lord | 4 | 23/8/9/11/7/2/8/9 | 80/55/55/45/35/25/50 (345) | Lance D | bases changed;  |
| Forde | Cavalier | 5 | 25/8/10/9/8/8/7/9 | 85/45/50/55/20/45/35 (335) | Lance C | class Cavalier→Cavalier; bases changed; growths 300→335 |
| Kyle | Cavalier | 6 | 26/9/7/8/9/1/6/10 | 90/50/40/45/30/15/20 (290) | Lance C | class Cavalier→Cavalier; bases changed; growths 285→290 |
| Amelia | Recruit | 1 | 16/4/3/4/2/3/6/6 | 70/40/45/50/35/20/50 (310) | Lance E | growths 270→310 |
| Artur | Holy Rider | 2 | 18/8/6/8/3/6/2/6 | 55/50/50/45/15/60/25 (300) | Light E | class Monk→Holy Rider; bases changed; growths 290→300 |
| Gerik | Mercenary | 10 | 32/14/13/13/10/4/8/13 | 90/45/40/30/35/25/30 (295) | Sword C | unchanged |
| Tethys | Dancer | 1 | 18/4/6/15/5/4/10/6 | 85/30/35/70/30/75/80 (405) | Dark D | bases changed; growths 355→405 |
| Marisa | Myrmidon | 7 | 29/9/13/13/12/9/9/8 | 90/30/55/50/45/35/50 (355) | Sword D | bases changed; growths 310→355 |
| Saleh | Sage | 2 | 32/16/18/15/8/13/11/9 | 50/30/25/40/30/35/40 (250) | Staff C, Anima A, Light B | bases changed;  |
| Ewan | Pupil | 4 | 17/6/3/5/1/5/5/5 | 50/45/40/40/15/40/50 (280) | Anima E | bases changed; growths 275→280 |
| L'Arachel | Troubadour | 5 | 19/8/8/11/5/8/13/5 | 45/70/70/75/15/50/65 (390) | Staff C | bases changed; growths 315→390 |
| Dozla | Berserker | 1 | 43/18/11/17/8/5/4/16 | 85/50/35/50/20/15/30 (285) | Axe B | bases changed; growths 295→285 |
| Rennac | Rogue | 1 | 28/13/18/18/11/17/5/11 | 65/25/45/60/25/30/25 (275) | Sword B | bases changed;  |
| Duessel | Great Knight | 8 | 41/17/14/12/17/9/8/15 | 85/55/40/30/45/30/20 (305) | Sword D, Lance C, Axe A | bases changed;  |
| Myrrh | Manakete | 1 | 18/3/3/3/2/7/10/5 | 130/90/85/65/150/30/30 (580) |  | bases changed;  |
| Knoll | Malig Knight | 1 | 31/15/12/15/10/13/0/10 | 70/50/35/40/20/45/2 (262) | Dark C | class Shaman→Malig Knight; bases changed; growths 270→262 |
| Joshua | Myrmidon | 5 | 24/8/13/14/5/2/7/8 | 80/35/55/55/20/20/30 (295) | Sword C | unchanged |
| Syrene | Falcoknight | 1 | 27/13/14/17/8/10/12/8 | 70/40/50/60/20/50/30 (320) | Sword B, Lance C | bases changed;  |
| Tana | Pegasus Kn. | 5 | 20/9/9/12/6/7/8/6 | 65/45/40/55/20/25/60 (310) | Lance D | bases changed; growths 320→310 |
| Margaret | Ranger | 1 | 26/9/10/9/6/3/4/9 | 110/80/105/85/55/50/40 (525) | Sword C, Bow D | new / repurposed slot |
| Ramón | Soldier | 7 | 29/9/15/9/9/9/9/9 | 70/40/99/40/17/77/40 (383) | Lance B | new / repurposed slot |
| Glen | Wyvern Lord | 12 | 38/16/17/17/14/6/9/12 | 85/30/50/50/35/40/20 (310) | Lance C, Axe S | bases changed; growths 320→310 |
| Albertus | Cavalier | 9 | 32/11/13/8/12/4/4/11 | 85/50/55/45/20/10/15 (280) | Axe C | new / repurposed slot |
| Drau | Halberdier | 13 | 49/19/21/17/17/7/8/14 | 70/25/35/25/15/10/25 (205) | Lance S | new / repurposed slot |
| Lorell | Wrangler | 2 | 41/19/13/14/12/7/9/13 | 90/40/35/55/20/30/45 (315) | Axe C, Bow A | new / repurposed slot |
| Avery | Hero | 3 | 34/17/19/18/11/6/8/12 | 65/45/55/45/20/25/35 (290) | Sword B, Axe A | new / repurposed slot |
| Fado | General | 12 | 46/23/21/17/20/12/8/18 | 85/65/50/45/45/25/15 (330) | Sword A, Lance D, Axe D, Bow A | bases changed; growths 305→330 |
| Ismaire | Swordmaster | 4 | 35/15/20/21/9/6/12/8 | 75/35/60/55/20/25/30 (300) | Sword S | bases changed; growths 295→300 |
| Salvador | Bishop | 1 | 27/13/12/15/9/11/7/8 | 60/50/45/50/20/25/40 (290) | Staff E, Light A | new / repurposed slot |
| Harold | Brigand | 4 | 26/10/8/9/7/5/3/13 | 60/40/50/45/35/45/25 (300) | Axe D | new / repurposed slot |
| Elaine | Fighter | 4 | 26/8/7/12/5/4/4/13 | 75/45/40/60/20/30/40 (310) | Axe C | new / repurposed slot |
| Harriett | Archer | 3 | 27/10/9/7/5/3/5/8 | 60/70/55/40/20/15/40 (300) | Bow C | new / repurposed slot |
| Aristobulus | Priest | 12 | 25/13/15/12/5/14/7/6 | 50/35/25/30/10/40/25 (215) | Staff A | new / repurposed slot |
| Melville | Bael | 1 | 30/15/9/5/6/1/0/12 | 100/80/55/35/40/10/125 (445) |  | new / repurposed slot |
| Afrira | Revenant | 3 | 33/7/10/15/7/1/5/9 | 70/50/30/75/20/10/30 (285) |  | new / repurposed slot |
| Qastimon | Mogall | 6 | 24/11/12/10/4/12/10/7 | 30/55/60/50/10/50/0 (255) |  | new / repurposed slot |
| Novala | Shaman | 5 | 26/9/10/12/5/7/4/8 | 70/35/45/60/25/20/15 (270) | Dark D | new / repurposed slot |
| Na'amah | Shaman | 13 | 26/16/13/9/6/6/6/8 | 60/85/20/40/20/55/25 (305) | Dark B | new / repurposed slot |
| D'Erica | Knight | 3 | 30/6/14/4/12/0/17/18 | 100/40/25/70/80/5/25 (345) | Axe D | new / repurposed slot |
| Susana | Pegasus Kn. | 6 | 30/13/11/9/10/5/3/10 | 75/60/60/35/25/25/20 (300) | Lance D | new / repurposed slot |
| Klimt | Valkyrie | 5 | 24/16/14/10/5/7/3/5 | 40/45/35/25/10/25/20 (200) | Staff A, Light D | new / repurposed slot |
| Dara | Psychopomp | 14 | 25/23/21/16/5/11/4/6 | 10/25/20/15/0/15/5 (90) | Axe C | new / repurposed slot |
| Mia | Mage Rider | 6 | 23/10/9/11/5/8/5/6 | 55/45/35/55/15/35/50 (290) | Anima C | new / repurposed slot |
| Valent | Mage | 8 | 24/10/7/10/7/7/10/7 | 80/45/40/45/35/40/50 (335) | Anima C | new / repurposed slot |
| Liselotte | Thief | 8 | 26/14/10/11/4/1/10/9 | 90/70/35/45/15/5/45 (305) | Sword A | new / repurposed slot |
| Secret character | Soldier | 16 | 34/15/13/11/7/4/12/8 | 60/20/30/35/15/15/25 (200) | Lance C | new / repurposed slot |

Notes: values are as stored in the character table (Myrrh 580 and Margaret 525 growth totals included). Bastion (Gwyllgi, 0 growths) joins automatically in Ch 28: the opening (0x96E21B4) clears all units, then loads him blue at L20 (0x96E24E0); the author and players treat him as a playable prepromote (L-S01). Corrected in the l31 pass (phase-notes/l31.md).

### LM-27 Recruit and reward conditions traced (settles LM-18's open items)

- **Secret character, Gheb condition (flag 0xA1)**: Gheb's death quote event checks whether **Amelia** is the unit that defeated him; if so she gets a scene. The Ch 10 (Fort Rigwald) ending then branches on that: if Amelia lived and did it, the soldier who gave her the spear thanks her and flag 0xA1 is set; otherwise a different line plays and the flag stays clear. So **Amelia must land the killing blow on Gheb in Ch 10**. The hand-off is traced in phase-notes/l12.md: the death event sets 0x17 only when Amelia is the acting unit; an AFEV on 0x17 gives Amelia +1 Move and sets 0x18, which the ending reads.
- **Salvador or Klimt**: a dialogue at the end of Ch 11 (Revolt at Carcino) where Eirika is asked which of the two joins. Not a talk, not a kill.
- **Member Card**: carried by Rennac in Ch 20 (vanilla behaviour). Recruiting him with Ephraim's paid talk brings it. Earlier secret shops (Ch 19) need a card the route will not have yet.
- **Ch 28 Elaine/Harriett talk** (+3 Lck each) needs them at **A support** (L-S01 #4588 list). Their pair is the fastest-building support in the game (LM-28).
- **Scripted gifts in openings and endings** (chsum missed these; now in chapters.md):
  - Castle Frelia: **corrected at the l01 phase pass (2026-12-10)**: the first visit (after Ch 1) gives 5,000 G whether or not Gilliam lives (his check only changes dialogue); the same scene runs again before Ch 9 (flag 0x88 set) and gives 10,000 G, then moves to Ch 9 Distant Blade. Neither is conditional.
  - Prologue: Rapier to Eirika.
  - Ch 5: Master Seal if **all four villages** are visited (flags 8–B).
  - Ch 6: Master Seal if the Renais citizen survives.
  - Ch 6x: Red Gem if **all four prisoners** are rescued (flags 12–15).
  - Ch 9: Angelic Robe if **both villages** are saved (LP agrees, L-S03).
  - Ch 12: Master Seal (Duessel), Flame Spear (Cormag).
  - Ch 15: Moonlight Waltz (Tethys, if alive).
  - Ch 19: Audhulma and Excalibur (Joshua if alive, else Eirika).
  - Ch 20: Gleipnir, Garm. Ch 21x: Dark Pearl (Na'amah, if Aristobulus alive). Ch 22: Siegmund, Sieglinde.
  - Ch 23: Nidhogg, Vidofnir, Rescue staff.
  - Ch 25: Ivaldi, Latona, and a **Swiftsole if at least six allied (green) units survive** (CHECK_NPCS ≥ 6).
  - Ch 27: 5,000 G.

### LM-28 Supports

Support data for every unit is read (`source-notes/rom/supports.txt`: partner, starting points, points per turn adjacent). Vanilla support pairs and conversations are unchanged (author, L-S01 #1, #4307). New pairs exist for the new cast and many have no written conversation (a placeholder text shows instead, L-S01 #4344). Author's list of **written new supports** (eight, L-S01 #1, as LM-11): Dozla–Ramón, Qastimon–Na'amah, Qastimon–Afrira, Elaine–Harriett, Ramón–Elaine, Ismaire–Fado, Amelia–secret character, Novala–Melville. (Batch 4 briefly said seven; that misread the list and is withdrawn.)

Cap and range: settled in LM-31.

### LM-29 Serenes LP cross-check, Prologue to Ch 9 (L-S03)

Agrees with the ROM reads: Hard keeps Normal/Hard only; the Prologue has an optional boss to the south with a reward; knights use bows; Ch 1 adds an archer and a wyvern; Ch 3 chests include the monster weapons; Ch 4's turn 2–3 undead waves; Ch 5's boss carries a battle axe; Ch 6 has an optional village objective; Ch 6x has prisoners to rescue for a reward and reinforcements every turn after a point (ROM: two waves from T4 and T14 onward); Ch 9 saving both houses gives an Angelic Robe. The LP's ironman run reports nothing that contradicts the per-chapter data. It adds design context only: the author says Ch 6x's reinforcements were deliberately increased (L-S03 #16) and that a 1–2 range critting boss in Ch 6x was a bug later fixed.

### LM-10 / LM-16 status

- Arena, Tower, Ruins: not available to the player (author, L-S01 #6112); no arena location event in any chapter. Settled.
- Sound Room: not in the intake's 100% scope; not checked. Recorded as out of scope.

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
3. **Secret character over Drau.** It is the hack's hidden recruit, it has one of the eight new support conversations the author actually wrote (with Amelia, L-S01 #1), and its chain (Amelia recruited in Ch 10 and kills Gheb, promoted to General by Ch 23, the Ch 23 talk, Drau defeated) is exactly the kind of thing a guide is for. Drau is the much stronger unit, so the cost is combat power plus Drau's Ch 27 talk with Fado (+1 Str/Mag each). Under 1.17 Drau joins automatically if he survives Ch 23, so the route has to **defeat** him there. (Corrected in the l26 pass: the ending clears green units first, so leaving him un-recruited is enough; phase-notes/l26.md.)

### LM-23 Loot findings that shape the route

- **Member Card:** an enemy in Ch 20 Father and Son drops it. Secret shops appear in Ch 19, Ch 20, Ch 25 and **Ch 28 Darkling Woods**; the Ch 28 one sells all nine stat boosters (Angelic Robe, Energy Ring, Secret Book, Speedwing, Goddess Icon, Dragonshield, Talisman, Body Ring, Swiftsole), the main strongest-state lever before the finale. The Ch 19 secret shop comes before the card drop, so it is only usable with a card from an earlier source (open: whether one exists). Prices: open.
- **Ch 21x chests:** three hold **1 gold** (decoys); the real ones are Reginleif, Shadowshot and a Dragonshield.
- **Ch 19 Queen of White Dunes** chests hold four dances for Tethys (Set's Litany +Spd, Thor's Ire +Skl, Ninis's Grace +Def, Filla's Might +Str; item type 12, 10 uses, each a one-turn ally buff) plus Hammerne and a Master Seal. Corrected 2026-12-10 (l21 pass): an earlier note called them tomes and a staff.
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
  - **Ch 23 secret character:** the unit loads only if **Drau is not alive**, Drau's flag 0x1F is unset, **Amelia is alive**, the Amelia→Soldier talk flag (0x23) is set, permanent flag 0xA1 is set (the Ch 10 Gheb condition per the PDF; flag writer not yet traced), and **Amelia's class is General** (0x0B). If Drau is alive at the end, he is made a player unit instead (1.17 change). **Drau and the secret character are mutually exclusive in code.** *Correction (l26 pass):* the ending runs CLEN (clear green units) before both Drau checks, so an un-recruited green Drau always reads as not alive; only recruiting him (blue) blocks the secret character, and the 1.17 CUSA can't reach a green Drau. Detail in phase-notes/l26.md.
  - **Ch 20:** Fado arrives green on turn 5. **Ch 6x:** Novala and Melville start blue.
- **LM-19 Post-game recruits removed.** The vanilla post-game recruit table at 0xD801C (pointers to the Valni/Lagdou recruit groups) is **all zeros** in Lament. With the tower and ruins removed (#13, #138) and world-map skirmishes disabled (patch list), no post-game content is known. Not traced: whether loading a cleared save opens a post-game world map at all (vanilla sets the post-game flag from the save menu, S014 `savemenu.c`, and the world-map code reads it; Lament's "Skip World Map Fix (Disable Skirmishes & World Map)" patch touches that path). Route plan: the guide ends at the ending, with one check step after it.
- **LM-20 Enemy difficulty bonus unchanged.** Chapter data byte +0x14 (vanilla's per-mode level adjustments) is identical to vanilla for every story chapter (new chapters use 0x34 or 0x44 like their neighbours). So Hard mode keeps vanilla's enemy level bonus (base pack's difficulty research applies). The author's "no hard-mode bonuses" (#20) refers to **recruitable enemies** not getting bonus stats, not to generic enemies. LM-05 is read in that sense.
- **LM-B2 corrected.** The summoned dog ("???", Gwyllgi Lv 18, green, Hellfang) is in **Ch 18 Fluorspar's Oath** (0x1A), vanilla Ephraim's Ch 13, which is the number the reports used. Creeping Darkness (Ch 13) has no dog. **Corrected again 2026-12-10 (l15 pass):** Ch 13 (0x3D) also has a dog: char 0xD5 "???" (Gwyllgi L18, same stats as Bastion 0x1B) loads red at (12,10), turns green on turn 1 player phase (0x9415b3c, CUSN) and warps out on turn 5 (0x9410390 calls the warp-out helper on it by character). Which chapter the reports meant is unsettled; the route protects the dog in both.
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
| 24 | Secret character | Ch 10: recruit Amelia and have her defeat Gheb; promote Amelia to General before the end of Ch 23; Ch 23: Amelia talks to "the soldier"; clear Ch 23 with Amelia alive and **Drau not recruited** (l26 correction; was "Drau dead") |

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
