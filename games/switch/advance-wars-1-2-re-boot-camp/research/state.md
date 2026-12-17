# Research state

- Scope: Switch US 1.0.0, full 100% with S ranks on the hardest mode (Challenge). See [intake](../intake.md).
- Stage: **Stage 4 complete (owner-approved 2026-12-17).** Next: Stage 5, verification while playing. Written through `end-02-records`, every phase (2026-12-17): the two closing phases, all 80 War Room phases, both Challenge campaigns (aw1x-01..27, aw2x-01..42) on top of `00-setup`, `01-field-training`, all 16 AW1 Classic and all 23 AW2 Classic phases. Next: owner review, then the Challenge and War Room phases.**
- The phase and handbook stubs come from the earlier draft skeleton. Stage 3 revises them after the research gate.

## Done

- `data.md`: no game data decoded; written sources only.
- `device-compat.md`: Eden recommended; relay R01 folded in.
- `stages.md` → `stages-aw1.md`, `stages-aw2.md`: every mission in both modes from S052, checked against S010.
- `systems.md` (SYS-01…), `difficulty.md`, `missables.md` (nothing permanently missable), `coverage-items.md` (357 offline items, candidate exclusions listed).

## Open

- **Second sources.** Owner pastes S053–S057 (GBA guides by other authors) are pending. Most S-rank day limits are S010 only, and most Challenge mission details are S052 only.
- **Conflicts that change the route:** AW1 Challenge scoring (S010 says Power and Technique are automatically 100; S052's mission text scores them); speed limits for Cleanup, Toy Box, Hot Pursuit, Final Front, Max Strikes (Max), Challenge It's War; Olaf's Sea Strike unlock; Rivals' limit (S010 only).
- **Unknown:** coins per campaign map; the damage chart (no source has it); whether cleared missions can be replayed; whether Nell's and Hachi's "every stage" unlocks include Rivals and the hidden missions; whether missions 15–17 and Field Training are mandatory.
- **Scope decisions for the gate:** six online or sharing medals; easter egg EGG-01 (wipes save data) and EGG-05 to EGG-13 (trivia); War Room counted as 60 S ranks (30 maps × 2 styles).

## Second pass (2026-12-17)

S060 to S074 and S090 to S093 folded in: [to-confirm.md](to-confirm.md) updated (resolved TC-08, TC-19, TC-21; narrowed TC-02, 03, 09, 10, 11, 12, 13, 15, 16, 22, 23), systems.md section 12, warroom.md section 8, missables and coverage notes. The Day 1 Extra Funds glitch is excluded (SYS-130). Still conflicting: TC-04, TC-05, TC-06. WWN pages S065 to S069 and S090 to S091 are the same origin as S010.

## Next

1. Owner reviews `gate.md`: accept the open gaps, decide War Room 30 or 60, online medals and easter eggs.
2. Write a relay or `to-confirm` list for what's left: per-map coin payouts, replay rules, Challenge scoring.
3. `rates.md` (time per mission and S-rank retries as budgets, coin totals versus shop costs), `endgame.md`, `coverage.json`.
4. `gate.md`, then the owner checkpoint.

## Open-item evidence pass (2026-12-17)

- Re-checked the owner-pasted RBC walkthrough S052 against the WWN RBC captures S010/S069.
- Narrowed TC-04, TC-05 and TC-06 using the explicit RBC scoring tables; GBA-only differences remain labeled as cross-version conflicts.
- Narrowed TC-17 with the RBC shop/map table: individual maps generally cost 100, the Classic and Bonus Cases cost 1,200, and Dossier/Alt. Colors/Free Play have the listed unlocks.
- Narrowed TC-25 and TC-26 with S052's RBC mission text, and TC-27/TC-30 for the explicitly stated Duty & Honor timing and Hot Pursuit Black Cannon objective.
- No new source was added. Exact in-game menu behavior, War Room availability/opponents, fog flags, damage values, payout/replay behavior, and the remaining formal win/loss triggers still require gameplay or a new authoritative source.

## Stage 3 route skeleton (approved by the owner 2026-12-17)

- 192 phases in `game.json`, generated from the `rates.md` budgets; `route-table.tsv` lists id, minutes and title. Phase files hold the intro and the planned steps as a comment; no `:::step` blocks yet.
- Order: setup, Field Training, AW1 Classic (main path, Final Battle, alternates, Rivals), AW2 Classic (Classic-only missions, labs, hidden missions), then the AW1 and AW2 Challenge campaigns with the 60 War Room S-rank runs interleaved about one-to-one, then the shop and records audit.
- Phase estimates are clean-run budgets (213 h). The retry allowance in `rates.md` (about 110 h more) is carried by each S-rank step's fallback, not the phase estimate.
- Maps over 100 minutes are split into two phases at a day boundary with Exit Map; the parts are never separated. Exit Map behaviour is TC-03, so those steps carry `verify`.
- Handbook: 8 topic stubs (basics, units and damage, terrain and fog, COs, scoring, campaigns, War Room, shop and medals).
- Validator: 0 errors, 434 warnings (unmapped coverage items and empty handbook sections, expected before Stage 4).

## Stage 4, first batch (2026-12-17)

- Written: `00-setup` (9 steps: Eden install, own keys and firmware, game, 360p mod as a link, Vulkan and handheld, lockdown, reset and clean-exit routine, guide switching, new Classic campaign), `01-field-training` (3), `aw1c-01` to `aw1c-16` (44 steps covering all 37 AW1 Classic maps, Kanbei and Challenge Campaign purchases). Phase notes for each in `phase-notes/`. `game.json`: status in-progress, writtenThrough `aw1c-16-rivals`.
- Handbook filled: `01-basics`, `02-units`, `03-terrain-and-fog`, `04-commanders` (Advance Wars rules COs only; Black Hole Rising COs and Super powers to add with the AW2 phases), `05-scoring`, `06-campaigns`, `08-shop-and-medals`. `07-war-room` is still headings only (3 validator warnings), to fill with the first War Room phase.
- Route choices made in the text: Olaf's Navy! is won by rout (TC-24 and its egg); Copter Tactics' rout egg is an optional replay; Kanbei bought before The Final Battle (Sami if coins are short); Challenge Campaign bought straight after.
- New open items: TC-24 to TC-26, an Eden menu-names device item, TC-18 fog flags on 9M, 18M, 18S, 21S. `stages-aw1.md` 19M fog corrected to "likely yes".
- Validator: 0 errors for the pack (56 steps). Remaining warnings are unmapped coverage for later phases and the empty `07-war-room` sections.
- Coverage mapped so far: the 37 AW1 clears, ID Tag, AW Bronze and Silver, Shop Bronze, Kanbei, Challenge Campaign, Reward Artwork 1, Andy's Anthem, Gallery music, three easter eggs (Tank Ops, Copter Tactics, Olaf's Navy).

## Stage 4, second batch: Black Hole Rising Classic (2026-12-17)

- Owner approved the AW1 Classic content and asked for AW2 Classic.
- Written: `aw2c-01` (by hand, the exemplar) and `aw2c-02` to `aw2c-23` (three writers from one brief, then reviewed): all 34 AW2 Classic maps, the three lab-city steps plus Flak Attack's, the four hidden missions, Final Front split in two with Great Sea Battle, the Challenge Campaign 2 purchase. Optional egg steps: Cleanup fuel, Andy's Time Neotank replay; the Test of Time (rout) and Silo Scramble (HQ) eggs ride on the clears. Phase notes for each in `phase-notes/`.
- Handbook: 03 `black-hole-structures`; 04 the eight AW2 COs and `black-hole-rising-powers`; 05 `missions-with-several-armies`; 06 `black-hole-rising-mission-map`; 08 softened the "bought COs only" claim.
- Decision: campaign CO lists may not need shop purchases (S052/S053/S054 pick Colin and Sensei before they go on sale). Steps give a same-army fallback CO; `aw1c-10-the-final-battle-buy-kanbei` now carries a verify flag; TC-13 extended.
- Corrections: Nature Walk's win (stand a unit on your own HQ) fixed in stages-aw2. New open items TC-27, TC-28, TC-18 additions.

## Stage 4, third batch: both Challenge campaigns (2026-12-17)

- Owner approved AW2 Classic and asked for Challenge. Owner decision: **War Room deferred**. The 60 `wr-*` phases now sit after `aw2x-42-final-front-2` in `game.json`, and relay request **R02** (`research/relay/R02-war-room-plans.prompt.md`) asks for per-map War Room S-rank plans. War Room is written once R02 comes back.
- Written: aw1x-01 (exemplar, by hand); aw1x-02..27 and aw2x-01..42 by six writers from one brief, then reviewed. All 71 Challenge maps map to their `-ch` coverage ID exactly once; Gold medals and Reward Artwork 3 and 4 map to The Final Battle and Final Front part 2.
- Planning rules: strict Power and Technique (TC-04, TC-05 left open), the stricter limit where sources disagree (TC-29), Yield as the only retry, Exit Map only at split points (TC-03).
- Speed lines faster than S052 come from GBA-era sources (S057, S054); each is labelled in its phase note only.
- Handbook: `01-basics` notes Challenge Save and Exit Map are unconfirmed.
- Validator: 0 errors; warnings are War Room coverage and the empty `07-war-room` topic.
- Owner approved both Challenge campaigns (2026-12-17).
- R02 answered thin (no per-map War Room plans; see warroom.md section 9). Codex also re-checked to-confirm.md: TC-04, TC-05, TC-06, TC-17, TC-25, TC-26, TC-27 and TC-30 narrowed; the Hot Pursuit Challenge flag was dropped on that basis.
- Owner decision (2026-12-17): write War Room from what exists ("Write from what we have").

## Stage 4, fourth batch: War Room (2026-12-17)

- Handbook `07-war-room` filled (maps and unlocks, styles, the S-rank routine every map follows).
- `wr-01-spann-island-s1` written by hand as the pattern; the other 79 phases by four writers from one brief, then checked. All 60 War Room scores (`wr-NN-s1/s2`) collected once; Bronze, Silver, Gold medals on wr-01-s1, wr-07-s1-2, wr-15-s1-2; the 10 Black Hole Rising shop maps' buy steps collect `shop-map-*`.
- Evidence: real day-by-day plans only where GBA guides had them (S056 for 9 AW1 maps, S053 strategies for The Trident, Banker Hills, Missile Plains, Strong Land, Egg Islands); everything else is the handbook routine with a CO pick, the map's day limit and the RBC playthrough link (TC-31). Enemy COs written as the original game's (TC-16).
- New open items: TC-31 (layouts from the original games), TC-32 (two-enemy maps).
- Validator: 0 errors.
- Owner approved the War Room phases (2026-12-17).

## Stage 4, fifth batch: closing phases (2026-12-17)

- `end-01-shop-and-gallery`: design map (Design Maps Bronze, and the tutorial that opens Extra Parts), optional coin top-up by War Room replays, then every remaining shop item in four buy steps (about 29,550 coins), Silver and Gold shop medals on the last, then a Gallery check.
- `end-02-records`: ID Tag medal check (15 medals), Challenge and War Room S-rank check (71 + 60), optional easter eggs.
- Gaps fixed on the way: the War Room plans use Grit, Eagle and Sensei, which nothing bought; `wr-01-spann-island-s1-buy-cos` now buys them before the first War Room map. Neotank unlocks neo-01..04 now map to the Test of Time, Neotanks?!, Sea of Hope and Danger Times Nine clears.
- Coverage: every item maps to a step or an exclusion; the validator shows 0 errors and no warnings for this pack.
- Owner approved the closing phases (2026-12-17); `status` set to complete.
- Next: Stage 5, verification while playing, working through to-confirm.md.

## Help-ladder pass (2026-12-17)

- Owner rule, now in `writing-style.md` (Boss & encounter steps), `content-schema.md` (Help ladder) and the `guide-authoring.md` checklist: any step that spells out an exact solution hides it in `:::plan` (dangers in `:::threats`); important notes (win and loss conditions, limits, budgets, required units, missables, when to stop, retry checkpoints) stay visible.
- Converted every map step in Field Training, both Classic campaigns, both Challenge campaigns and the War Room: 255 laddered steps, 113 plain (start, buy, prep and info steps). IDs and attributes unchanged.
- Boss steps written earlier now show their Reset Turn, Yield and Exit Map stop lines outside the plan too.
- Checked by script: no day-by-day line outside a plan, no `Done when:`, Yield or Reset Turn line inside a tier. Validator: 0 errors.
