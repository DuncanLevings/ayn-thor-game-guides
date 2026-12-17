# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (Sacred Trilogy 2.1.3 Full on the US ROM, Hard / Classic, fixed growths, no mods, both routes + Creature Campaign)
- **Steam Deck retarget (2026-12-13):** target is now the Steam Deck; Odin research kept in odin-compat.md (vanilla packs) or the device-compat.md history. 00-setup rewritten for RetroArch on Steam + mGBA DLC: Menu Toggle on L3, Reset Content on R3, new step 00-setup-keyboard-lockdown (keyboard keys cleared in retroarch.cfg), clean exit via Close Content + Quit RetroArch (never Exit Game), app-switching rewritten (verify; to-confirm.md). Shared findings SD-01 to SD-14 in ../../fire-emblem-sacred-stones/research/device-compat.md. game.json device filled, unverified.
- Current stage: **Stage 4 writing** (skeleton approved by the owner 2026-12-10); written through **e01-prologue-ch1**
- Last updated: 2026-12-10
- Completed: Stage 0 scaffold; versions survey (../../fire-emblem-sacred-stones/research/versions.md); Stage 1 intake; FEU thread captured in full (T-S01); 2.1.3 Full patch downloaded and applied (T-S02); source conflict on added chapters settled (FEU first post: one new chapter, 19x; the Serenes text is the outdated 2021 one). **Batch 1** (2026-12-10): FEU release notes extracted (private release-notes-raw.md); ROM tables located; text decoder; chapter list and per-map dumps (private rom/); Hard level bonus, soft reset and save type read; author Google Sheets captured (T-S05); delta.md area table and TM-01 to TM-15. **Batch 2** (2026-12-10): units, Magic split, classes and promotions, skill table and scroll encoding, supports, items, Ore and scroll locations checked (delta TM-16 to TM-23). **Batch 3** (2026-12-10): Tower/Ruins/Creature Campaign, Sound Room, written supports, fixed growths, Survey, missables TMIS-01 to -21, rates.md (TR-01 to TR-10); no second source exists (TM-29). **Batch 4** (2026-12-10): promoted-enemy bonus (TM-30), learnsets (TM-31), secret-weapon retries (TM-32), device-compat.md, coverage-plan.md, gate.md.
- Relevant research files / claim IDs:
  - Group: one of four Sacred Stones packs sharing `variant.of = fire-emblem-sacred-stones`.
  - Shared research: the vanilla pack owns it. Record only differences in `delta.md` (research-and-sourcing.md → Version groups).
  - Models: the Lament pack's `research/` (delta.md, chapters.md, gate.md, private `source-notes/tools/` ROM readers, copied here).
- Open gaps and consequences:
  - RetroAchievements: none exist (owner, 2026-12-10, O1 closed); coverage from the 100% audit alone.
  - Theme family is `fire-emblem`, shared by all four packs.
  - The patched ROM is 33.3 MB: Stage 2 checks it boots in mGBA on the device.
- Sources or private captures unavailable: none blocking (RA page T-S04 checked by the owner).
- Next: **e02-ch2** phase research pass (phase-notes/e02.md), then write; handbook topics 05, 06, 07, 02 as the early phases need them. Written so far: 00-setup, handbook 01, 03, 04, 08, e01.
- Gate / owner checkpoint status: intake approved; research complete, gate awaiting owner.

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.

## Resume here (2026-12-10, end of session)
Written and pushed: 00-setup, handbook 01/03/04/08, every Eirika phase e01–e30 and every Ephraim phase p01–p20. Next: the Creature Campaign cc01–cc20 (stubs only), then handbook topics 02, 05–07, 09–19, then game.json writtenThrough and the handover note.

Revised CC plan from today's ROM reads (TM-32 to TM-38), replacing the skeleton order where they differ:
- cc01 start: load slot 2 (Ephraim Epilogue, Extras → Map as vanilla), overview, team, Warp for the secret shops.
- cc02 Tower 1–4 (Caellach at 3); cc03 Tower 5–8 (Riev, Orson, Ismaire, Selena). **Binding Blade moves to cc08**: it needs Eckesachs from Ruins 8.
- cc04 Ruins 1–3: first-clear gifts (Mulagir + Adept; Rex Hasta, Mjolnir + Luna; Blue Flame chest), Sol Katti (Ismaire kills Uhai). **Champion moves to cc20.**
- cc05 Ruins 4–6: Luce, Aureola + Sol; Basilikos, Regal Blade, Axefaith + Shadowgift; Rienfleche, Gespenst, Aegis + Pavise; Hammerne and Surveying Kit chests; Glen, Mansel; Ruins 5 secret shop by Warp.
- cc06 Ruins 7–8: Ereshkigal, Apocalypse, Pass; Eckesachs, Astra; Durandal (Orson kills Nergal), Armads (Caellach kills the Fire Dragon); Valter; Ruins 7 Survey Kit chest.
- cc07 Ruins 9–10: Dragonstone + Galeforce; Forblaze (all five fire tomes on the west ledge tile); Ruins 9 secret shop; Peerless Tactician; Juna Fruit chest; Fado, Lyon. **Wishblade moves to cc20** (needs Lyon, who joins after this clear, and the Champion).
- cc08 catch-up: Binding Blade (Tower 8 revisit, Eckesachs holder on the tile just south of the centre room), supports, Sound Room (collect the remaining tracks with vanilla ids; 52 verify; 61 Link Arena Practice; 66 Records), class check.
- cc09 chance scrolls (optional). cc10–cc19 strongest state (optional): replay Ruins floors for boss booster drops, a Cursed Orb per Ruins 10 clear (+2 all), EXP; set unit targets from fixed growths.
- cc20 retitle "Champion and the Wishblade": required. Champion (ore-champion) then a Ruins 10 clear with the six killing blows (Lyon→Grado, Ephraim→Renais, L'Arachel→Latona, Innes/Tana/Hayden→Frelia, Myrrh→Morva, Joshua/Ismaire→Jehanna). Readiness fallback: forecast; if the team can't take him, the strongest-state rounds are what fixes it (ifSkipped on cc10–19 says so).
- Supports: the GBA limit of 5 support levels per unit means Hayden can't reach A with all five partners on one file. Plan each Hayden pair across the E file (Ch 20 and Final) and P/CC, and state which levels are reachable. Handbook 10-supports needs the limit explained.
- Collect ids: ccr-<name> for CC recruits, scroll-p-<skill> for Ruins scrolls, secret-<weapon>, secret-shop-ruins-5/9, ore-champion.

## Stage 4 complete (2026-12-11)
Every phase is written: 00-setup, e01–e30, p01–p20, cc01–cc20, and all 19 handbook topics. CC choices made while writing: Champion and Wishblade moved to cc20 (retitled "The Champion and the Wishblade"); Champion plan uses fixed scrolls on Ephraim (Peerless Tactician + Luna + Pavise + Nihil), so the optional rounds cc10–cc19 stay skippable; Binding Blade in cc08; supports on the P file: Hayden–Innes A, Hayden–Tana C, Hayden–Moulder C, Moulder–Dozla A, Garcia–Gerik A, Ewan–Knoll A; Hayden–Gilliam and Hayden–Syrene excluded (five-level limit). Booster names mapped to stats by item slot (vanilla 0x5B–0x63 order). Next: owner play-testing; open checks in to-confirm.md.

Owner marked the guide complete (2026-12-11). Remaining work is play-testing and the checks in to-confirm.md.

## Game-data retrofit (2026-12-17)
Hard rule 16 pass done: `data.md` (files, hashes, tables, validation), five generated databases in `data/` (units 46, classes 186, items 254, skills 231, chapters 57; generator `source-notes/tools/gen-data.js`), one-line data links in 57 phase and handbook files, `audit.md` (counts, fixes, For the owner). Boss stat numbers in 20 phases corrected to the validated load model; cap behaviour, boss damage figures and Morva's defences are open in `to-confirm.md` (boss-stats-data-pass). Skill tables located (TM-39), settling TM-31.
Event-arithmetic follow-up: `chread.js` now follows event value arithmetic; Chapter 19 army recovered, false Chapter 20 boss/recruits and Chapter 14 talk gold removed, p14-ch19 drop list corrected; Chapter 19 Sniper steal open in `to-confirm.md` (e24-ch19-sniper-steal).
