# Stage 5 review pass (2026-12-09)

Checklist from guide-authoring.md → Stage 5. 176 phases, 498 steps, 28 handbook topics; vanilla, Overlord V3 and CD5E.

- [x] Research gate passed (gate.md, route-skeleton.md, 2026-12-06). Every phase has a phase-notes pass; 029–037 use combined files (029-031, 032-035, 036-037).
- [x] No open relay a written step depends on. T2 (Carnage Baal 20★) pasted 2026-12-08 and applied to 170.
- [x] Coverage: validator 0 errors, 0 warnings for this pack; every achievement and collectible mapped or excluded with a reason under each mod setup.
- [x] Grinds: every optional/recommended grind has est, grants and "Done when:". Added "Done when" placement fixes to 022-item-world-2-prep and 109-trapezohedron-1-setup (below).
- [x] Bosses (70): every one has prep, then :::threats, then :::plan. A scan of prep text for boss behaviour found only prerequisites and resistances, no behaviour leaks.
- [x] Skips: checked every non-required step that a later required step links to. Only 009-episode-5-curry was a real dependency (169-carnage-baal-prep-old-curry); added ifSkipped/affects, and 169 gained a fallback. The other nine already handle the skip in the later step's text.
- [x] Missables: 21 steps carry missable=, matching research/missables.md; each sits in its own episode before the deadline.
- [x] Mechanics: every step link resolves (validator). Level Fish/Level Spheres were only explained on the Overlord page; added to hb:10-item-world. Stats and Magichange stubs, and the empty mod-page sections, were written 2026-12-09; the validator now warns on empty handbook sections.
- [x] Verify: 27 flags, all in to-confirm.md (added 060/061 and 165; 053/054/055/057 are under combined headings). None is about time or readiness. 165's text updated for the recovered joke-weapon sources.
- [x] Media: one video (002 Geo puzzle) with a full text strategy beside it.
- [x] Spoilers: late-game names scanned; 092's Overlord recruit bill now spoilers Proto Darkdeath. CD5E shop names (Awakened forms) are shown by the game itself from Episode 1.
- [x] No text recommends save states, load states or rewind outside 00-setup's lockout.
- [x] Preview: every phase and handbook page rendered with the app CSS at the floor width (731 px) and the largest font (28 px): no element overflows (the test catches a 14-column table). Live app checked at odin, odin-dense and odin-browser on 159, 170, Overlord and Stats handbook, Progress and Route: no horizontal scroll.

Fixed during review:
- 022-item-world-2-prep and 109-trapezohedron-1-setup used 3-colon fences around a :::variant, so "Done when" rendered outside the card with a stray ":::". Same bug fixed in Sacred Stones e25/p14. The validator now errors on any fence that reaches the page as text.

Result: status set to "complete" (2026-12-09). Open verify flags remain for play-time confirmation.
