# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (Reforged v1.0.4 on the US ROM, Lunatic, no mods, both routes + Creature Campaign, Iron Mode off)
- Current stage: **Stage 2, batch 6 done** (2026-12-09). Iron Mode off (owner). Working on 1.0.4. Owner task: relay R02 (RetroAchievements). Batch 7 next.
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

## Batch 6 results (2026-12-09)

Details and evidence in delta.md RF-25 to RF-32, RF-C4, RF-B12; device notes in device-compat.md.

1. **Lunatic skill carriers (RF-25), settled from code.** The marker is a Lunatic-only turn-1 event that flags one named unit. There are 9 carriers on Eirika's route and 8 on Ephraim's: Bone, Zonta, Novala, Tirado, Pablo (E), Aias (E), Selena (Ep), Caellach, the Two Faces of Evil Gorgon, and Riev. None in Valni, Lagdou or the Creature Campaign. Beran has an uncalled marker (RF-C4: no drop on 1.0.4). Aias's Frontline variant and the kill-side code are unread.
2. **Saves (RF-27).** ExModularSave keeps vanilla timing, Restart Chapter and Copy (SYS-51 and SYS-56 carry over; save type SRAM). New quirk: on Lunatic a slot save doesn't clear the Suspend (RF-B12, confirm in play). Black screens (RF-28) aren't found in code; mitigation and a device test are in device-compat.md RF-DC3. Lunatic EXP ×0.85 confirmed in code (RF-26).
3. **Untitled entries (RF-29).** 0x3F–0x4E are vanilla placeholders. The districts are 0x3B Serafew (Mina, Zenald), 0x3C Jehanna (Vike), 0x4F Port Kiris (fishing, Lucan), 0x50 Bethroen (fishing, Alice) and 0x51 Rausten (Halo Band shrine, Gilded reforge). From 0x55 on, the reads are past the table end, so 0x5A–0x5D are not chapters.
4. **Ch 4 Revenants (RF-30).** An area trigger clears the gating flag, so they come the phase after a unit enters the south area. The method for the other RF-22 cases is recorded.
5. **Promotions (RF-31)** from the ROM table, dumped privately. **Supports (RF-32):** no per-turn gain; action factors decoded. Range and point values are still single-source. **RF-B3 settled**: bug, excluded.
6. **RetroAchievements: open.** FEU #441 (Oct 2025) only wishes for a set. The base relay R02 read 50 hub rows and found no Reforged entry, which doesn't settle it, and the site is blocked. Relay R02 for this pack: `relay/R02-retroachievements-reforged.prompt.md`.

## Next bounded tasks (batch 7)

1. Districts: when each one opens (world-map event table, RF-14 entries), the recruit conditions for the other lord (Mina, Zenald and Lucan talks are Eirika-only, Alice's Ephraim-only; Lucan and Alice are also enemies in Queen of White Dunes and Father and Son), whether the Halo Band can be bought twice, the mystery item's branch, fishing odds (ASMC code).
2. RF-22 pass over all chapters: pair each flag-gated turn event with the area or flag event that clears its flag (the Ch 4 pattern) and record the trigger areas by landmark for Stage 4.
3. Skill drops: disassemble the command 0x34 sub 7 handler and the consumer of state bit 0x20000000 (kill side); check RF-B9 (Riev, Ephraim route); which Frontline Aias holds; unit skill lists (RF-11).
4. Supports: find the new caller of the gain routine (0x28290) and the per-pair gain values; confirm or replace the 3-tile range.
5. Saves: trace when the Suspend is otherwise cleared at chapter transitions (settles RF-B12's visible effect); trace the Valni and Lagdou exit flow for RF-B7/B8 within a fixed budget.
6. Per-unit class IDs mapped onto RF-31 branches (trainee tiers for Ross, Amelia, Ewan and Mina).
7. Owner: run relay R02 and fold the reply in.

- Open gaps and consequences: final release pending (post-game may change; continue on 1.0.4 and re-check the post-game when it ships); skill assignment table not found (RF-11, relay R01); bugs RF-B1, RF-B2, RF-B4 to RF-B12 to check in play or flag.
- Sources or private captures unavailable: Reforged Discord (login); owner supplied R-S03 and R-S04 from it. Base pack blocks (romhacking.net, retroachievements.org) apply; retroachievements.org for Reforged goes through relay R02 (open).
- Gate / owner checkpoint status: Stage 1 intake approved 2026-12-09. Research gate not started.

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.
