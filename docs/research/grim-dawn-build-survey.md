# Grim Dawn build-progression survey

Date: 2026-12-17. The survey checks how a build changes a character's route through Grim Dawn, so the app can merge a shared campaign route with a chosen build. It covers 8 build guides (starter, self-found, gear-dependent and Hardcore), 2 general guides and a pass on the game's progression structure.

**Evidence quality.** Every page was read through a fetch tool that returns a summary, not the full text. Levels, areas and item names below are approximate. They are good enough to settle the design question, not to write steps from. The Grim Dawn Fandom wiki was blocked (HTTP 402) and steamdb.info returned 403, so most structural facts are unconfirmed (see Gaps).

## Guides surveyed

| Guide (Crate forums) | Kind | Patch |
|---|---|---|
| [Bleed4me Bleeding Reaver](https://forums.crateentertainment.com/t/1-3-0-5-player-scaled-pets-caster-hc-ssf-bleed4me-beginner-bleeding-reaver-strong-and-fast-option-to-start-your-foa-adventure-leveling-guide-endgame-build/158017) | Hardcore SSF, levelling 1–100 plus crafted set endgame | 1.3.0.5 |
| [Bloodbound Hunter](https://forums.crateentertainment.com/t/1-2-1-6-player-scaled-pets-caster-hcssf-the-bloodbound-hunter-beginner-bleeding-witch-hunter-leveling-guide-easy-and-fast-choice-for-first-char/155275) | Hardcore SSF, levelling plus endgame | 1.2.1.6 |
| [Eye of Reckoning Warlord](https://forums.crateentertainment.com/t/1-1-9-7-ssf-physical-eye-of-reckoning-warlord-leveling-and-beginner-build-hc-friendly/124405) | SSF levelling build, endgame linked out | 1.1.9.7 |
| [Storm Box + Stun Jacks Purifier](https://forums.crateentertainment.com/t/1-1-9-0-beginner-storm-box-stun-jacks-purifier-from-scratch/106770) | Self-found, set from monster totems | 1.1.9.0 |
| [Retaliation Warder](https://forums.crateentertainment.com/t/retaliation-warder-leveling-guide-and-endgame-setup-rank-1-build-1-3-0-8-update/152990) | Separate levelling build until 35, three endgame tiers | 1.3.0.8 |
| [Lobao Sangrento Runekeeper](https://forums.crateentertainment.com/t/1-3-0-8-melee-lobao-sangrento-hcssf-beginner-pierce-runekeeper-fast-endgame-farming-with-budget-setup-leveling-guide-endgame-build/160728) | Hardcore SSF, budget then final setup | 1.3.0.8 |
| [The Wight's Bane Shaman](https://forums.crateentertainment.com/t/1-3-0-8-hcssf-the-wights-bane-beginner-vitality-warder-leveling-guide-endgame-build/159283) | Hardcore SSF, levels in the final skills | 1.3.0.8 |
| [New Player Knowledge Compendium](https://forums.crateentertainment.com/t/new-player-knowledge-compendium/40322) | General rules and levelling advice | n/a |
| [End game farming & General tips](https://forums.crateentertainment.com/t/end-game-farming-general-tips/122357) | Generic post-campaign order | n/a |

## How builds change the route

Each type lists how often it appeared across the 7 guides that had route detail.

1. **Detours (7/7).** Every guide has 6–10 trips to a named boss, monster group or vendor for a named item, tied to a place and a level band. Examples: the Scarab Shell near the Korvan riftgate at 10–20, Ol' Bloodbriar's amulet in Pine Barrens at 30–40, Cronley's gang for a helm. One item can unlock a skill the build needs. Drops are targeted but still random. One author's planned amulet never dropped, so a detour needs "farm until it drops, or use the fallback".
2. **Campaign reorder across expansions (4/7).** The most important finding. Four guides leave the base game right after Warden Krieg (end of Act 1, about level 10–20). They play Forgotten Gods to about level 30 for early items, then return to the base game. One also defers Malmouth (Ashes of Malmouth) on Normal and Elite and plays Forgotten Gods only on Ultimate. So a build can leave the campaign mid-act, play an expansion, and come back. It can also skip a whole expansion on one difficulty and play it on another.
3. **Pacing by level bracket (7/7).** Each guide has 10-level brackets: skill points, Devotion picks, attribute rules and a gear check. The difficulty change is gated by readiness rather than a step (Elite at about 50–70, Ultimate at 75–90, check resists on entry). Respecs happen at set points, sometimes because an item arrived. Some guides hold back the last attribute points.
4. **Build stages (4/7).** A build isn't one fixed plan. Several examples:
   - Retaliation Warder plays a different levelling build until 35, then switches.
   - Storm Box Purifier adds its second mastery only once an off-hand drops, so a drop gates the mastery choice.
   - Most endgame sections have a budget setup and a final setup, with fallbacks.
5. **Reputation goals (7/7).** Each guide has a target like "faction X at tier Y by about level Z, to buy item W", with writs to speed it up. Reputation builds up in the background while the route goes on, so a checkbox at one point in the route doesn't fit it.
6. **Choices (7/7).** Most choices are made for a build reason:
   - which Forgotten Gods cult to join
   - Kymon's Chosen vs the Order of Death's Vigil
   - Barrowholm
   - the Act 1 blacksmith
   - a quest where lying gives a relic

   Kymon vs Order is exclusive but can apparently differ by difficulty (one guide switches on Ultimate). One choice (joining Dreeg) opens a farming area.
7. **Item goals with several steps (3/7).** Final sets can be a chain: blueprint, then craft, then transmute, then a currency count (for example 38 Ashes of Awakening). Some items come from re-rolling a vendor's stock by changing zones.
8. **Endgame order (2/7 builds, plus the farming guide).** Builds mostly list what to farm, not in what order. The farming guide gives a generic ladder:
   - reach level 100 on Ultimate
   - monster totems and Skeleton Key dungeons
   - targeted monster-infrequent (MI) items
   - Crucible 130–150 with Shattered Realm 65–66
   - higher tiers of both

   Builds would add their own targets to that shared order.
9. **Hardcore notes (4/7).** Some guides warn about specific dangerous fights. These belong in Hardcore-only variant text.
10. **Not seen.** No guide assumes items from another character, but blueprints are account-wide. The compendium also describes a faster route for second characters: kill only bosses and heroes, take only main quests, and level in the Crucible early. That's a different route for the same build, chosen per character.

## What the design needs

The approved design is in `content-schema.md` → Characters, passes and builds, with the app side in `app-architecture.md` and `ui-guidelines.md`.

The earlier proposal of build checkpoints tied to campaign steps covers detours and part of the pacing. That's under half of what the survey found. The design needs these parts:

| Need | Design element |
|---|---|
| Reorder across expansions, skip per difficulty (2) | The route is made of **segments**: each act or expansion chunk, once per difficulty. Each segment has entry conditions ("Forgotten Gods opens after Krieg"), and segments follow a default order. A build gives its own order and can move a segment to a later difficulty. Steps keep one permanent ID per difficulty copy. |
| Detours with drop chance (1) | Build-inserted steps with "after A, before B" placement. Done means "it dropped, or I'm using the fallback". |
| Brackets, readiness gates, respecs (3) | A **build sheet** organised by level bracket (skills, Devotion, attributes, gear check). The route shows the bracket for the player's current level. Difficulty changes become readiness checkpoints with the build's criteria. |
| Levelling vs final, drop-gated mastery (4) | A build is a list of **stages**. Each stage starts at a level or once an item is in hand, and has its own bracket plan and gear. |
| Reputation in the background (5) | **Goal trackers** that stay visible alongside the route: tier, target level, what it unlocks. Ticked when reached, not tied to one step. |
| Choices (6) | Choice steps per difficulty. The build picks a branch, and the other branch's steps are hidden for that difficulty. |
| Item chains, budget vs final gear (4, 7) | A **gear plan**: one goal per slot in tiers (levelling, budget, final). Each tier lists its source, its fallback and any steps in a chain. Gear goals that need a trip produce detours. |
| Endgame (8) | A free-order pool with the generic farming order as the default. A build adds priorities and targets. |
| Hardcore, fast second characters (9, 10) | New `when` terms: `hardcore`, `build:x`, `mastery:x`, plus a per-character route style (full clear vs fast). |
| Account scope (10) | **Per-character progress** plus an account checklist (achievements, blueprints, shared stash goals; the Hardcore and Softcore stashes are separate). |

The route-merging logic belongs in the shared app, not per game. Segments, stages, goal trackers and gear plans would serve any action RPG with builds, not only Grim Dawn.

## Progression facts gathered (unconfirmed unless sourced)

- **Version:** three expansions, all required by the last. Fangs of Asterkarn (the final one) released 2026-07-23 ([Steam](https://store.steampowered.com/app/2699230/)) with patch 1.3 and adds the Berserker mastery, Ascendant mode (level 100 only), 3 factions and more Crucible waves (needs the Crucible DLC). The latest patch found was 1.3.1.2; later hotfixes weren't checked.
- **Difficulties:** Normal (with an optional Veteran toggle), Elite and Ultimate. Killing Loghorrean on Normal reportedly unlocks both Elite and Ultimate for that character. The level cap is 100 with Ashes of Malmouth. Level and reputation reportedly carry over between difficulties; quests and rifts don't. Merits can reportedly skip difficulties.
- **Respec:** masteries are permanent. Skill respec costs gold and the cost rises with each respec. Attribute points are effectively permanent, apart from a Tonic of Reshaping. Unlearning Devotion costs gold plus Aether Crystals at the Spirit Guide.
- **Devotion:** 1 point per restored shrine, cap 55 with Ashes of Malmouth. Shrine counts per difficulty conflict between sources.
- **Saving:** sources conflict on whether there's a mid-session autosave. Hardcore death is permanent, and the official guide says gear on the character is lost. This matters for the zero-loss permadeath policy.

## Gaps and next steps

- **Fandom wiki blocked (402).** It would give the act and area structure, optional areas, faction list and reputation scope, the Forgotten Gods and Fangs of Asterkarn choices, endgame unlock gates, and achievements. It needs a relay request, or the game's own files can answer most of it (the game's database and text archives can be extracted with the tools shipped with the game).
- **Fangs of Asterkarn structure** (where it starts, its choices) and whether any build reorders it.
- **Exact Forgotten Gods entry trigger** (players say "after Krieg").
- **Saving model after 1.3**, needed before deciding the Hardcore policy.
- This sample is all Crate forum guides. Grimtools build links and Steam guides weren't surveyed. The pattern was consistent across all 7 builds, so more guides are unlikely to add a new type of deviation.
