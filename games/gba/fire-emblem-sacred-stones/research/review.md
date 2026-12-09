# Stage 5 review pass (2026-12-09)

Checklist from guide-authoring.md → Stage 5.

- [x] Research gate passed; every phase has a phase-notes pass (phase-notes/*.md through cc11-cc28.md).
- [x] No open relay a written step depends on. R04 settled from the ROM map (Ch12B Arena location now in p04-ch12b-arena). R03 (Cormag turn 5 vs 6) stays optional corroboration: e16-ch13a-recruit-cormag already says to wait for a safe adjacent tile, so it doesn't depend on it.
- [x] Coverage: validator passes with 0 errors (coverage mapping checked for vanilla and Plus MIX).
- [x] Every grind has est, grants and "Done when:". Fixed: e21-ch16-myrrh-15 had no grants.
- [x] Every boss (40) has prep, then :::threats, then :::plan; a scan of the prep text found no boss-behaviour leaks.
- [x] Skippable steps that affect others have ifSkipped/affects. Added affects: e26-lagdou-1-wexp → e25 legendary S steps; p08-valni-2-wexp and p15-lagdou-1-wexp → p14 Gleipnir/Ivaldi; cc13–cc27 boosters → cc28 final check; p13-ch19-copy-fallback → five-turn goal (plus ifSkipped). Optional collect/achievement fallbacks with no downstream effect need no ifSkipped.
- [x] Missables: added missable to e17-ch14a-secret-shop (story shop, before seizing). Other "before the last kill" chests in Creature Campaign floors are repeatable (Valni/Lagdou), so no missable.
- [x] Permadeath: every phase has deathRisk.
- [x] Every verify flag is listed in to-confirm.md (none open in steps).
- [x] Media: none beyond text; no video-only strategies.
- [x] Spoilers: late-game names scan found no leaks before the split outside :spoiler[]; late phases use spoilerTitle.
- [x] No text recommends save states, load states or rewind (only 00-setup's lockout mentions them).
- [x] Preview: all 25 pages with tables checked at odin-browser (731 × 355) with the largest font (28 px). Only the cc13 booster caps table overflowed (9 columns); it is now two 4-column tables (attack and defence caps), with HP 60 and Luck 30 in the text. No horizontal scroll anywhere checked.

Result: ready for status "complete" with the owner's OK.
