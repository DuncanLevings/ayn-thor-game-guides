# Research state

Keep this short. Link to evidence and detailed task lists instead of repeating them.

- Scope / edition / patch / active mods: see ../intake.md (Reforged v1.0.4 on the US ROM, Lunatic, no mods, both routes + Creature Campaign, Iron Mode off)
- Current stage: **Stage 2, batch 7 done** (2026-12-09). Iron Mode off (owner). Working on 1.0.4. No owner tasks open. Batch 8 next.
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

## Batch 7 results (2026-12-09)

Details in delta.md RF-34 to RF-40; private dump source-notes/rom/gated-reinforcements.txt.

1. **Districts (RF-34, RF-35).** An access table gives each district a chapter number and a route: Serafew (Mina, Zenald) and Port Kiris (Lucan) and Rausten are Eirika's, Bethroen (Alice) Ephraim's, Jehanna (Vike) both. Halo Band shrine is once only; its prompt says 10,000 G but the script takes 1,000 G (check in play). Fishing odds decoded (6/14 Waterbass, rare stat fish 2/14 each). Open: the exact world-map visit that opens each district, the Serafew mystery-item branch.
2. **Gated reinforcements (RF-36).** Every flag-gated group is paired with its release: area triggers (some re-arming each turn), the Gerik–Marisa talk in Revolt at Carcino (Lunatic), fixed turns, objective flags, and permanent flags from earlier chapters (0x7A, 0x86, 0x88, 0xA6) whose setters are still to read.
3. **Skill drops (RF-37).** Command 0x34 sub 7 confirmed as the marker. Riev's two route scripts are identical, so RF-B9 has no event-side cause. Kill-side code and Aias's Frontline variant not found in budget.
4. **Supports (RF-38).** Gain runs once per finished action, from a hook in the post-action (Canto) function. Range and values still single-source.
5. **Saves (RF-39).** A stale Suspend (RF-B12) lasts only until the next chapter's first player phase (vanilla reasoning). Valni/Lagdou exit flow not traced; RF-DC3 workaround stands.
6. **Classes (RF-40).** Trainee chains for Ross, Amelia (Recruit → Knight or Wyvern Rider), Ewan, Mina (Fencer → Myrmidon or Thief); Zenald, Lucan, Vike, Alice classes.

## Next bounded tasks (batch 8)

1. Permanent flags 0x7A, 0x86, 0x88, 0xA6: find which earlier events set them and what each alternative enemy set means (route choices, recruits, Lucan/Alice as enemies).
2. Release of the turn-5 Sacred Stone monster (flag 0x23) and the Landing at Taizel groups (flag 8).
3. Serafew mystery-item branch (Balmthorn or Steel Blade) and which world-map visit opens each district (world-map event scripts for chapters 3, 7, 8, 10, 11).
4. Skill drop kill side: trace from the post-battle death handling (vanilla BattleApplyUnitUpdates / unit death paths that Reforged hooks) to the 0x20000000 test; then Aias's Frontline and the unit skill lists (RF-11).
5. Start the per-chapter full read for Stage 4 (maps, Lunatic enemies, chests, villages, shops) if 1–4 close early.

## Batch 6 results (2026-12-09)

Details and evidence in delta.md RF-25 to RF-32, RF-C4, RF-B12; device notes in device-compat.md.

1. **Lunatic skill carriers (RF-25), settled from code.** The marker is a Lunatic-only turn-1 event that flags one named unit. There are 9 carriers on Eirika's route and 8 on Ephraim's: Bone, Zonta, Novala, Tirado, Pablo (E), Aias (E), Selena (Ep), Caellach, the Two Faces of Evil Gorgon, and Riev. None in Valni, Lagdou or the Creature Campaign. Beran has an uncalled marker (RF-C4: no drop on 1.0.4). Aias's Frontline variant and the kill-side code are unread.
2. **Saves (RF-27).** ExModularSave keeps vanilla timing, Restart Chapter and Copy (SYS-51 and SYS-56 carry over; save type SRAM). New quirk: on Lunatic a slot save doesn't clear the Suspend (RF-B12, confirm in play). Black screens (RF-28) aren't found in code; mitigation and a device test are in device-compat.md RF-DC3. Lunatic EXP ×0.85 confirmed in code (RF-26).
3. **Untitled entries (RF-29).** 0x3F–0x4E are vanilla placeholders. The districts are 0x3B Serafew (Mina, Zenald), 0x3C Jehanna (Vike), 0x4F Port Kiris (fishing, Lucan), 0x50 Bethroen (fishing, Alice) and 0x51 Rausten (Halo Band shrine, Gilded reforge). From 0x55 on, the reads are past the table end, so 0x5A–0x5D are not chapters.
4. **Ch 4 Revenants (RF-30).** An area trigger clears the gating flag, so they come the phase after a unit enters the south area. The method for the other RF-22 cases is recorded.
5. **Promotions (RF-31)** from the ROM table, dumped privately. **Supports (RF-32):** no per-turn gain; action factors decoded. Range and point values are still single-source. **RF-B3 settled**: bug, excluded.
6. **RetroAchievements: settled, no set** (RF-33): the owner checked the site on 2026-12-09. Relay R02 closed unsent.

- Open gaps and consequences: final release pending (post-game may change; continue on 1.0.4 and re-check the post-game when it ships); skill assignment table not found (RF-11, relay R01); bugs RF-B1, RF-B2, RF-B4 to RF-B12 to check in play or flag.
- Sources or private captures unavailable: Reforged Discord (login); owner supplied R-S03 and R-S04 from it. Base pack blocks (romhacking.net, retroachievements.org) apply; Reforged has no RetroAchievements set (owner, RF-33).
- Gate / owner checkpoint status: Stage 1 intake approved 2026-12-09. Research gate not started.

When a budget is exhausted, preserve the gap and next action. Do not mark unsupported facts settled or silently reduce the 100% scope.
