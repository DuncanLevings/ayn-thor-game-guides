# Game data — Platinum Redux v4.0 Hardcore

2026-12-16. Written after the fact from delta.md, audit.md and the source manifest so this pack meets the "Game data first" rule. No new decoding was done for this file.

## Files

| Id | File (private, source-notes/) | Hash | Build match |
|---|---|---|---|
| D03 | Platinum Redux v4.0 Hardcore (Rev1 base).nds | SHA-1 b30793a6… (full value in delta.md RX-05) | Provisional. Patched onto the owner's Rev 1 dump (S005). The patch targets US Rev 0. See the caveat below |
| D04 | Redux4-normal-audit.nds | see source-manifest.md D04 | Standard edition, comparison only. Never used for HC facts |
| D02 | PlatinumRedux4.0HC.xdelta, docs.xlsx, encounters.docx | hashes in source-manifest.md D02 | Author's own patch and documentation |

**Build caveat.** 12 of 13 patch window checksums matched on Rev 1; the first window (map headers, type chart, machine list area) is provisional until an owner-supplied Rev 0 base gives a clean patch. Recheck listed in state.md.

## Tools

source-notes/redux-audit.cjs, audit-*.cjs and publish.cjs, calling the Renegade pack's narc.cjs and msg.cjs read-only. publish.cjs generates the phases, handbook tables and coverage. audit-main.cjs, audit-teams.cjs and audit-fix.cjs write and re-check the three databases.

## Decoded tables and validation

| Table (ROM path) | Used for | Validated against | Result |
|---|---|---|---|
| fielddata/encountdata/pl_enc_data.narc | Catch lists, odds, levels | D02 encounter document, all 73 grass lists; decomp slot weights (S001 wild_encounters.c) | 71 exact; 2 author-document errors recorded in delta.md RX-06, ROM used |
| poketool/trainer/trdata.narc + trpoke.narc | teams database, boss threats, caps | D02 Bosses rows 3–970 (species and level per slot) | All boss rows match; IV column differences listed in bosses.md |
| poketool/personal/pl_personal.narc | pokemon database (types, stats, abilities) | D02 Pokémon sheet A:B, O:P rows 3–495 | Identity and presence match; forms rows 3–144 checked |
| poketool/personal/wotbl.narc, evo.narc | Level-up moves, evolution topic | D02 Pokémon sheet, decomp layout | 211 catch-linked training examples pass |
| poketool/waza/pl_waza_tbl.narc | moves database | D02 All Moves, 439 id/name pairs | ROM values used; Sparks 20% vs 30% and Mystical Mist priority noted in audit.md |
| Overlay 16 type triples | Type chart | D02 TC Change sheet; vanilla overlay | Match; first-window caveat applies |
| msgdata/pl_msg.narc banks 74, 392, 412, 433, 610, 618, 647 | Names only | Cross-reference to D02 names | Names published; no description text shipped |
| fielddata/script/scr_seq.narc | Level-cap writes (0x4026), Egg and encounter draws | D02 Walkthrough cap order | 44 writes, one excluded (stages.md RX-08) |

## Not decoded

- Exact Rev 0 patch result (no Rev 0 dump on this machine).
- Runtime choices: AI move selection, which listed ability a trainer slot rolls, random Egg and Lodge draws. The databases say "listed" or "possible" for these.
