# Research gate — Fire Emblem: The Sacred Stones Reforged

Checked 2026-12-09: first after batch 17, again after batch 18. This is a version pack (`research-and-sourcing.md` → Version groups): the vanilla pack owns the shared research, and this pack's evidence is `delta.md` (area table and RF claims), `chapters.md` (every map, read from the patched ROM), `rates.md` and `coverage.json`. **Gate passed 2026-12-09:** the owner accepted all four gaps under "Owner decisions".

- [x] **Core sources in the manifest.** R-S01 FEU thread (full), R-S02 patched ROM (every chapter, dungeon, skirmish, shop, recruit and Sound Room table read), R-S03/R-S04/R-S06 community sheets, R-S05 Discord relay. Base sources stay in the base pack. No complete Reforged walkthrough exists; the ROM is the primary source and the R-S03 loot sheet the second.
- [x] **Every chapter and map, two sources agreeing.** All maps are in `chapters.md` with Lunatic levels and bonuses, objectives, drops, chests, shops, recruits and reinforcements. R-S03 was checked against every story chapter and the Creature Campaign shops (RF-70): it agrees except five items and one shop entry that 1.0.3/1.0.4 changed (ROM wins, logged). Valni, Lagdou and the skirmishes have one source (the ROM; R-S03 leaves them out); their monsters are random per visit anyway (RF-63, RF-65).
- [x] **Every system in scope with unlock, caps and use.** Area table in `delta.md` (durability, classes and caps, promotions, supports, weapon ranks, skills, districts, fishing, shrine, saves, Sound Room). Two single-source items go to the owner below.
- [x] **Every recruit and class: condition and timing.** Story recruits including Lucan, Alice, Mina, Zenald, Vike, Groth, Scylla, plus Save Glen and Kinship (RF-20, RF-41, RF-42); trainee and promotion branches (RF-31, RF-40); post-game ten (RF-67).
- [x] **Every coverage item has a method and phase.** `coverage.json`: 158 items, each with the condition that earns it: 40 recruits, 10 post-game recruits, 9 Lunatic skill drops per route, 5 secrets, 2 district items, 2 post-game bosses, 80 Sound Room tracks (RF-71), support log excluded (owner to confirm). No RetroAchievements set (RF-33). Steps are mapped in Stage 4, as in the base pack.
- [x] **Missables with deadlines.** Ch 5xx route, Glen and the Fado swap, Lucan before Queen of White Dunes, Alice before Father and Son, Groth, Scylla, conditional rewards (RF-52), the Lunatic skill drops per chapter, L'Arachel's weapon choice (Ch 4), Memento (RF-24).
- [x] **Every grind in rates with a rate or labelled budget.** `rates.md` RR-01 to RR-14: Valni and Lagdou climbs, recruit runs, arenas (5 uses per chapter on Lunatic), fishing (about 2,800 G per stat point), Lunatic EXP ×0.85, boosters at 3,000 G and Swiftsoles at 5,000 G in the post-game, the strongest-state budget (about 11 extra Lagdou climbs, about 30 h, optional).
- [x] **Post-game mapped.** Valni 8 Dioltach and the legendary heroes, Lagdou 10 Skulvacht, recruits, skirmishes, shops (RF-63 to RF-69). The author's planned post-game update may change this (RF-16).
- [x] **Mod changes from its own changelog and files.** Changelogs 1.0.1–1.0.4 (R-S01) and the patched ROM compared with the clean ROM throughout.
- [x] **Exploit classification.** Summoners passing level 20 is a bug (RF-B3, excluded). Fishing, arenas, boosters, Forge and dungeon farming are intended systems.
- [x] **Device compatibility and `00-setup`.** Base DC-01 to DC-14 carry over; Reforged notes in `device-compat.md`. Device tests wait for the owner's hardware.
- [x] **Relays.** R01 answered (R-S05), R02 closed (no set). Owner tasks T1 done, T2 partly (sheets supplied), T3 closed.
- [x] **Source registry.** FEU and the community sheets are recorded; no new blocked sites.

## Owner decisions (all accepted 2026-12-09)

1. **Which units hold which skills (RF-11).** No assignment table was found in the ROM and the community says no complete list exists (R-S05). The route will name skills from R-S04/R-S06 and the in-game skill screen. **Accepted.**
2. **Support numbers (RR-10).** Partner limits and how points are earned come from the game code; each pair's start value and the thresholds come from one community sheet (R-S04). **Accepted.**
3. **Support log.** The vanilla guide excludes "every support conversation" (owner decision, 2026-12-09). Carry that over to Reforged? Reforged also limits each unit to three partners. **Accepted: excluded, as vanilla.**
4. **Super trainees.** The vanilla guide excludes them (they need a third playthrough). Reforged changed the trainee classes (RF-40) and it isn't confirmed that super trainees still exist, so they're left out of `coverage.json`. **Accepted: left out.**

## Left for play confirmation (become `verify` steps, listed in `to-confirm.md` when steps are written)

- When Valni and Lagdou open on Lunatic (RF-C2, RF-19).
- Which world-map visit opens each district (RF-34).
- Halo Band shrine price, 1,000 G taken vs the 10,000 G prompt (RF-35).
- **Resolved after gate, RF-75 (2026-12-10):** both-phase Lunatic skill transfer and the full-slot replacement menu traced; Aias gives +10 Avoid Frontline. Riev's Ephraim-route grant is broken by an inverted branch (RF-B9), excluded under the bug policy. See `phase-notes/marked-skill-transfer.md`.
- Valni 8's chest script and which legendary heroes appear (RF-64); randomized dungeon chests (RF-66).
- Phantom Ship's ghost-ship layout (RF-56); placeholder "Bandit" units and the "Great Lord" trio (RF-C5).
- Where five new Sound Room tracks play (RF-71).
- Bugs to test on the device: black screens leaving Valni or Lagdou (RF-B7, RF-B8), epilogue freeze (RF-B5), Melkaen debuffs (RF-B14). RF-B12 withdrawn by RF-76: slot saves clear both Suspend copies; the original trace had reversed save/read entry points.
