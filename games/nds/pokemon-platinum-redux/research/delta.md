# Differences from Platinum US — v4.0 Hardcore

## RX-01 — Edition and base (D01 release, D02 patch instructions)

The creator lists four builds but the folder contains standard, TC6 and HC. Standard changes type matchups. TC6 uses a later chart. HC is the selected standalone edition. No additional patches selected.

The specified US 3541 dump corresponds to Rev 0 (S001 SHA-1 ce81046eda7d232513069519cb2085349896dec7). S005 is Rev 1 (0862ec35b24de5c7e2dcb88c9eea0873110d755c). On Dec 14 the existing Renegade research VCDIFF reader rejected window 0. A read-only diagnostic found 12 of 13 checksums matched. An in-memory header revision and CRC change still failed. S001 also identifies a changed GTS overlay. The author suggests disabling validation, which cannot establish an exact match. The initial diagnostic saved no output. See RX-05 for the subsequent owner-approved Rev 1 test.

## RX-02 — Combat (D01 version comparison, D02 versions.txt and Bosses)

Changed. See difficulty.md. No EV training. Use the HC matchup matrix for every role, move and switch recommendation. TC Change rows 3–17 contain 15 entries while the post counts 13 changes. See difficulty.md for all 22 changes.

## RX-03 — Collection (D01 encounters, D02 Pokémon, Forms and encounter document)

Changed. 493 distinct roster names with both location fields populated. All 142 form rows match existing slots by number and name. Do not add 142 extra captures. Check separate registrations in game. Slot 490 is Diancie, so vanilla species IDs cannot be copied by number. The v4.0 document gives Chikorita, Squirtle and Torchic as starters. It describes grass and special sources, no fishing or surfing encounters and no time split. Use the standalone document over the older-labelled workbook encounter sheet until reconciled.

## RX-04 — Progression (D01 new events and quality of life, D02 Walkthrough)

Broad story order retained per creator. Events, gifts, eggs and opponents changed. Cross-check ../../pokemon-platinum/research/stages.md area by area. Walkthrough column B mixes items with trainer IDs, including paired IDs. Bosses includes 164 numbered variants across groups 1–41, ending with level 100 Cynthia rematch entries. Verify accessibility and branch conditions. Early repeatable candy, money items and repels, portable move services and field healing change grind assumptions. Locate each unlock before budgeting. See endgame.md for the access audit.

## RX-05 — Rev 1 test copy, 2026-12-14

D02 patch on S005 using the local decoder with checksum logging. Original SHA-1 unchanged. Private source-notes/Redux4HC-Rev1.nds (SHA-1 ae91991202f49bf3f3bf19dc162339c030ae30f9) retained revision byte 1 despite a stored header CRC of 18921 for revision 0. The separate test file Platinum Redux v4.0 Hardcore (Rev1 base).nds differs only at offset 0x1E (1 → 0), SHA-1 b30793a66ae65251767f086868c9bad71d08ecd8. Header CRC now matches. Both files are 106302020 bytes. All 965 allocation entries have valid bounds.

Window 0 (first 8 MiB) still fails Adler-32, expected 8d357ea4, observed c6ecd09f raw and bf8ad09e after header correction. Overlay 94 at 3834368 matches the entire 47488-byte Rev 1 GTS overlay. The precise cause of the full difference remains unproven. The remaining 12 windows passed. No boot, save or hardware testing. Keep this copy provisional.

The following archives are entirely in matching windows. Compared with D02 docs.xlsx using Pokémon A:J and Bosses A:F, K and S.

- pl_personal.narc at 73227264. All 493 type combinations agree ignoring order. 18 have reversed order. Six base stats agree for 483 slots. Differences for Raticate, Meowth, Persian, Meganium, Quagsire, Roselia, Tropius, Obstagoon, Glalie and Roserade. Use ROM values when deriving stats.
- trdata.narc at 99058176 and trpoke.narc at 99084288. 962 of 968 boss slots match species and level at listed IDs. Bosses S665 reuses 689 (Cyrus 1 D) for Cyrus 2 D. Trainer 687 matches the latter six species and levels. With this substitution, 964 of 968 IV values match floor(raw × 31 / 255). Verify encounter script and four IV discrepancies before publishing.

## RX-06 — Encounter audit

See encounters.md for all 493 slots, with 142 Forms markers. Used D02 standalone v4 encounter document (103 area/method pairs), Pokémon columns A:B and O:P and Forms A:B. Match by roster number, using ROM bank 412 names. Normalized the document’s eight spelling variants for slots corresponding to Corvisqire, Sandslash, Slowking, Palossand, Honchkrow, Moltres, Annihilape and Giratina. Preserve Redux display spellings. The document lists 492 distinct grass species and 492 alternate sources. The two omissions differ.

- Compared all 73 grass lists against RX-05 pl_enc_data. 71 match species and base percentages exactly. Coronet Cavern omits Regirock (table 15, level 73, 5%). Coronet Summit lists Palkia but table 13 has Raikou (level 74, 5%). Raikou also occurs in table 15. Only table 174 has Palkia in a base slot (30%, levels 50–52). Map header 406 points there with label Route 228. The route excludes that table. D02 also places Palkia in the postgame Creator Lodge Palmer pool. See RX-09 in endgame.md for the repeatable event.
- Alternate source missing from the document: trade Lopunny for Torkoal, Oreburgh north house 1F. Header 54, bank 74 messages 0–3 and fld_trade record 0 agree (428 → 324). All four trade records checked. Trainers School is labelled a gift in the document and an egg in the workbook. Verify delivery method. Fossil source routes remain in Pokémon column P.
- Time caveat: Route 202 swaps equal-weight slots. Route 212 north table 160 changes slot 2 from Flygon to Jolteon in both timed lists. Under S001 logic that means Flygon 15% and Jolteon 20% in the morning, 5% and 30% otherwise. D02 claims no timed changes. Check Redux runtime before promising adjusted odds. Other matched document tables have identical timed slot species. The table lists base odds only.
- The other active records outside the 73 area groups are not evidence of accessible postgame maps. See RX-10 for terrain checks.

## RX-07 — Trainer and chart audit

See bosses.md and difficulty.md. Species and levels matched all 968 slots across 164 teams after resolving Cyrus 2 D to 687. Galactic HQ control room script 347 at byte 604 assigns 687 to variable 0x8004 among branches for 658, 686, 687 and 409. Trainer 689 belongs to Cyrus 1 D. This resolves the lookup, not how to predict the branch.

Shared reference policy: use ../../pokemon-platinum/research/stages.md for the S002/S003 map comparison and its systems and device notes for shared mechanics. Follow ../../pokemon-platinum-renegade-platinum/research/dex-methods.md for the per-species audit structure. Renegade trainer, evolution, achievement and encounter assumptions are not imported.

## RX-08 — Progression

D03 vs D04 shows distinct ARM9 bytes around 615768–615805, overlay 16 and data/weather_sys.narc member 9. LevelCaps_start at 592 through LevelCaps_end at 720 includes 0x4026 at 716. no_items_start follows at 736. Event scripts match. Scanning scr_seq for SetVar (0x28) to 0x4026 gave 44 writes. See stages.md for the route. Exclude the Resort Area write of 17 (1104, entry 4, byte 205). Script 31 byte 1257 belongs to the Trophy Garden event. Script 236 near 1511 selects partner 607/619/620 and pairs Mars 528/652 with Jupiter 407/654. See endgame.md for RX-09.

## RX-10 — Terrain and cards

Followed map headers into map_matrix and land_data for all 73 encounter groups. Twinleaf has a single tile at (102,868), one west of the clown. Canalave has four and Sandgem eight. Terrain does not establish walkability at every flag state.

All 100 move IDs at 1002492 match D02, as do 49,300 compatibility bits starting at personal byte 28. Move priority uses signed byte 10. Checked Quick Attack, Protect and Trick Room. Level evolution records include 227 standard species and eight gender branches. Eevee's seven stones correspond to item IDs 81–85, 107 and 109 in message bank 391.
