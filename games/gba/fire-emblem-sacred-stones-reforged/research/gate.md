# Research gate — Fire Emblem: The Sacred Stones Reforged

First check: 2026-12-09, after Stage 2 batch 17. This is a version pack (`research-and-sourcing.md` → Version groups): the vanilla pack owns the shared research, and this pack's evidence is `delta.md` (area table and RF claims) plus `chapters.md` (every map, read from the patched ROM). The gate **does not pass yet**. Items marked *open* list what's missing and the planned fix.

- [x] **Core sources in the manifest.** R-S01 FEU thread (full), R-S02 patched ROM (every chapter, dungeon, skirmish, shop and recruit table read), R-S03/R-S04/R-S06 community sheets, R-S05 Discord relay. Base sources stay in the base pack. Gap stated: no complete Reforged walkthrough exists; the ROM is the primary source, with the community loot sheet R-S03 as the second.
- [ ] **Every chapter and map, two sources agreeing.** *Open.* All maps are in `chapters.md` with Lunatic levels, bonuses, objectives, drops, chests, shops, recruits and reinforcements (story both routes, Valni 1–8, Lagdou 1–10, skirmishes, Melkaen Coast, Castle Frelia). The R-S03 cross-check was done for Ch 6 to Ch 10 only. Fix: cross-check R-S03's Loot and Shops tabs for the Prologue–Ch 5xx and Ch 11 onward, and log conflicts (current ROM wins).
- [ ] **Every system in scope with unlock, caps and use.** *Mostly.* The area table covers durability, classes and caps, promotions, supports, weapon ranks, skills, districts, fishing, shrine, saves. Open: which units hold which skills (RF-11: no assignment table found, no complete list exists per R-S05); support range and point values are single-source (R-S04).
- [x] **Every recruit and class: condition and timing.** Story recruits including Lucan, Alice, Mina, Zenald, Vike, Groth, Scylla, Glen/Kinship (RF-20, RF-41, RF-42); trainee and promotion branches (RF-31, RF-40); post-game ten (RF-67). Play-confirm: the world-map visit that opens each district (RF-34 gives the chapter).
- [ ] **Every coverage item has a method and phase.** *Open.* `coverage.json` is still empty. No RetroAchievements set (RF-33). Fix: fill it from the base pack's E/P/CC template adjusted for Reforged: recruits, supports (3 partners, one A), Lunatic skill drops (9 per route, RF-25/RF-54), Kinship, district items, Halo Band, the post-game ten, Valni/Lagdou clears and gem drops.
- [x] **Missables with deadlines.** Ch 5xx route, Glen (Unbent Will) and Fado swap, Lucan before Queen of White Dunes, Alice before Father and Son, Groth, Scylla, conditional rewards (RF-52), Lunatic skill drops per chapter, L'Arachel's weapon choice (Ch 4). Several need play confirmation (see below).
- [ ] **Every grind in rates with a rate or labelled budget.** *Open.* No Reforged `rates.md` yet. Changes to fold in: Lunatic EXP ×0.85 (RF-26), arena 5 uses per chapter on Lunatic, Valni only late on Lunatic (RF-14 / RF-C2), fishing as gold-to-stats (RF-35), boosters at 3,000 G with unlimited stock in the post-game (RF-69), generated-monster floors (RF-63, RF-65).
- [x] **Post-game mapped.** Valni 8 Dioltach and legendary heroes, Lagdou 10 Skulvacht, recruits, skirmishes, shops (RF-63 to RF-69). Strongest state: unlimited boosters including Swiftsoles at Rausten Court. Open but owner-level: the author's planned post-game update may change this (RF-16).
- [x] **Mod changes from its own changelog/files.** Changelogs 1.0.1–1.0.4 (R-S01) and the patched ROM compared with the clean ROM throughout.
- [x] **Exploit classification.** Summoner over-level 20 is a bug (RF-B3, excluded). Fishing, arena, boosters, Forge are intended. No other unclear case found.
- [x] **Device compatibility and `00-setup`.** Base DC-01 to DC-14 carry over; Reforged notes in `device-compat.md` (black-screen workaround RF-DC3, saves). Device tests still pending on the owner's hardware.
- [x] **Relays.** R01 answered (R-S05), R02 closed (no set). Owner tasks T1 done, T2 partly (sheets supplied), T3 closed.
- [x] **Source registry.** FEU and the community sheets are recorded; no new blocked sites this stage.

## Left for play confirmation (planned as `verify` steps, listed in `to-confirm.md` when steps are written)

- When Valni and Lagdou open on Lunatic (RF-C2, RF-19).
- Which world-map visit opens each district (RF-34).
- Halo Band shrine price, 1,000 G vs the 10,000 G prompt (RF-35).
- Lunatic skill-drop transfer code not read; Riev's drop on Ephraim's route (RF-45, RF-B9); Aias's Frontline variant.
- Valni 8: the chest's custom script and which legendary heroes spawn (RF-64); randomized dungeon chests (RF-66).
- Phantom Ship's ghost-ship layout (RF-56); placeholder "Bandit" units and the "Great Lord" trio (RF-C5).
- Bugs to test on the device: black screens leaving Valni/Lagdou (RF-B7, RF-B8), Lunatic slot save vs Suspend (RF-B12), epilogue freeze (RF-B5), Melkaen debuffs (RF-B14).

## Plan to pass

One more research batch (18): R-S03 cross-check for the remaining chapters, fill `coverage.json`, write `rates.md` for the Reforged grinds. Then re-present this file; the remaining open items (RF-11 skill list, single-source support values, the play-confirmation list) need the owner's acceptance as gaps.
