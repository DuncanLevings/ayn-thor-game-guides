# Phase notes — p05-contests

Follow-up pass 2026-12-16 on `p05-contests-condition` only.

## Evidence used

- Base Platinum pack: `games/nds/pokemon-platinum/research/contest-digest.md` (Q1 to Q3) already settled the vanilla rules from the decomp: flavour order Spicy, Dry, Sweet, Bitter, Sour raises Cool, Beauty, Cute, Smart, Tough; liked flavour x1.1, disliked x0.9, rounded down; each condition and sheen capped at 255; sheen gains the Poffin's smoothness; the summary screen refuses a Poffin only when sheen is already 255; vendor Poffins are 32 + 32 with smoothness 20 for ₽6,400.
- Decomp `src/applications/poffin_case/main.c` `PoffinCase_UpdateMonContestStats` re-read: sheen is the sixth stat in the same loop, also +1 friendship per Poffin.
- Redux ROM checks against the vanilla Rev 1 ROM:
  - The nature flavour-preference table (`sFlavorPreferences`, 50 bytes) is at the same arm9 offset (1009756) in both ROMs, identical.
  - The feeding function, found by its 1.1f / 0.9f literal pool (arm9 626676), is byte-identical in the 400 bytes before the pool.
  - The Veilstone Store B1F script (scr_seq 148, Poffin vendor) is byte-identical to vanilla, so vendor flavours, smoothness and price are unchanged.
  - Not byte-checked: the summary screen's sheen-255 refusal (overlay code). The Contest Hall lobby script (119) differs from vanilla, so the free Mild Poffin was not relied on.

## Decisions

- `verify` removed from `p05-contests-condition`; the step now states the feeding rules plainly and drops the "save before testing" advice.
