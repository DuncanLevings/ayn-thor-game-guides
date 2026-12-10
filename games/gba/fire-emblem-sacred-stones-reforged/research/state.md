# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (Reforged v1.0.4 on the US ROM, Lunatic, no mods, both routes + Creature Campaign, Iron Mode off)
- Current stage: **Stage 2, batch 4 done; Discord relay R01 answered and folded in** (2026-12-09). Iron Mode off (owner). Working on 1.0.4. No owner tasks open. Batch 5 next.
- Last updated: 2026-12-09
- Completed: Stage 0 scaffold; versions survey (../../fire-emblem-sacred-stones/research/versions.md); Stage 1 intake approved 2026-12-09 (../intake.md); patch applied and checksummed (source-manifest R-S02); **batch 1**: FEU thread captured in full and swept (R-S01), table locator pass on the patched ROM, first delta map (./delta.md, RF-01 to RF-04, bugs RF-B1 to RF-B6).

## Findings for the owner (batch 1)

- **Iron Mode** (R-S01 #289, #316, implementer and author): it keeps vanilla rules except that you **can't reset to undo a death**. While an Iron Mode file has a suspend, no new save file can be started, and the only ways to clear the suspend are finishing the map or erasing the file. The owner who tried it couldn't make a second save at the route split. So Iron Mode conflicts with zero-loss and with the base pack's route-split save copy (two routes from one file). Recommendation: **off**; owner chose off (2026-12-09). Exact behaviour of Restart Chapter under Iron Mode is still unread in the ROM; not needed if off.
- **Final release pending**: the author aims to finish the final updates by the end of 2026, mostly post-game (#479, #508). Main story expected to stay largely the same. A post-game written on 1.0.4 may need changes.
- **Author's guide document** is only in the Reforged Discord (owner task T2).
- **Lunatic changes the route**: Tower of Valni opens only late in the game (#432); marked enemies give a rare skill to their killer (ROM help text), a new missable class of collectible.
- **No weapon durability** (staves excepted). Big simplification of base economy claims.

## Reuse plan for the base pack

Rule (research-and-sourcing.md → Version groups): the base pack owns shared research; this pack records every area as unchanged / changed / new / removed in `delta.md`, each with Reforged's own evidence. "Not in the changelog" is not evidence. Adapted text is allowed only where delta.md marks content unchanged.

**Carries over as-is (cite base claim IDs, no re-research):**
- Device and emulator setup: RetroArch + mGBA, lockdown, Reset Content on R3, Close Content exit, UPS soft-patching naming (base DC-01 to DC-14). Re-check only that the patched ROM (33.4 MB, RF-04) boots and saves, and that Reforged keeps the vanilla soft-reset combo and Suspend/Copy/Restart behaviour (ExModularSave, RF-01).
- Engine mechanics *pending a code check*: the skill system hooks battle calc (RF-01), so each formula claim is "unchanged" only after checking the patched ROM's routines against the decomp.
- Method: the fireemblem8u decomp (base S014) and read-only scratch decoders. Table addresses are in RF-02 (character table unmoved; class, item, chapter data and text tables repointed). Entry layouts match vanilla so far.
- Coverage scaffolding: the base pack's E / P / CC playthrough split and Q1–Q6 decisions as the template, re-confirmed at the gate (Q1's save copy needs Iron Mode off).

**Re-read from the patched ROM (never assumed):** class and unit data, items, every chapter (maps, Lunatic enemies, reinforcements, events, chests, villages, shops), recruit conditions, skills and Lunatic skill carriers, promotions, supports, districts and fishing, Valni (Lunatic timing), Lagdou, Creature Campaign.

**Files:** clean ROM and patch in Downloads; patched copy `Downloads/reforged-work/FE8-Reforged-1.0.4.gba`. Never copied into the repo.

- Handbook: `02-reforged-changes` stub added 2026-12-09 (owner rule: version differences topic, content-schema.md → Handbook). Write it from delta.md once Stage 2 settles the areas.

## Next bounded tasks (batch 5)

Batch 4 done 2026-12-09: Lunatic = vanilla Difficult flag; Lunatic enemy levels = chapter field 0x14 bonus nibble on generic enemies (RF-09, RF-13, RF-14); Valni opens on Lunatic before Darkling Woods (RF-14); Iron Mode text read (RF-15); skill table search stopped (RF-11), moved to relay R01.

1. Chapter contents from the event tables: units (with Lunatic CHECK_HARD branches: Lunatic-only enemies and reinforcements, RF-17; skill-drop markers, RF-18), turn/area events, chests, villages, shops; untitled chapter entries (districts?); cross-check R-S03 loot/shops; stages.md skeleton.
2. Lunatic skill carriers: no list exists anywhere (RF-18), so build it from the ROM (drop-marker events plus boss skill lists); skill holders from R-S04 plus the 1.0.4 changelog until the ROM table is found (the +Calc sheet R-S06 is older; don't use). Also read the L'Arachel WIP event and the Phantom Ship Scylla trigger (RF-20, RF-C3), and settle RF-B3 from the 1.0.4 changelog.
3. Save/Suspend/Restart and Copy under ExModularSave (code; R01 found nothing); Valni/Lagdou exit black-screen reports RF-B7/B8; mGBA vs VBA lag report; device-compat delta.
4. Promotion branches; support gain rule (RF-C1 single-source part).
5. RetroAchievements: no Reforged set seen (#441); confirm via the base pack's R02 route.

- Open gaps and consequences: final release pending (post-game may change; continue on 1.0.4 and re-check the post-game when it ships); skill assignment table not found (RF-11, relay R01); bugs RF-B1 to RF-B6 to check in the ROM or flag.
- Sources or private captures unavailable: Reforged Discord (login); owner supplied R-S03 and R-S04 from it. Base pack blocks (romhacking.net, retroachievements.org) apply.
- Gate / owner checkpoint status: Stage 1 intake approved 2026-12-09. Research gate not started.

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.
