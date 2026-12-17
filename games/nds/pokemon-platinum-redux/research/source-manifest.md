# Source manifest — Platinum Redux

Accessed 2026-12-14. Private folder source-notes/ is ignored. No backup configured. Restore D02 from the public folder below, check hashes and retain the owner dump separately. D01 and D02 share Hennus as origin.

## D01 — Hennus, DS v4.0 release

https://www.pokecommunity.com/threads/pok%C3%A9mon-platinum-redux.525725/ — post #1, reviewed release heading, difficulty, encounters, version comparison, new events, quality of life and patch links. Summary in delta.md RX-01–04. No full forum capture, replies unreviewed. The folder notes take precedence over general descriptions of trainer stats.

## D02 — Hennus, DS v4.0 distribution

https://drive.google.com/drive/folders/1SiWKcVzJWGw5oZMnLipSYz--gtKy7J9y — listing saved as drive.html. Complete local files below. Other editions and executable omitted.

- Different Versions.txt → versions.txt and How to Patch.txt → patch.txt, reviewed in full (RX-01/02). PlatinumRedux4.0HC.xdelta SHA-1 62e99c7d12d0093a268b6fe15aee35cbfba5da34. Decoder test in delta.md.
- Platinum Redux v4.0 docs.xlsx → docs.xlsx SHA-256 2eea17f0696ddfb82291a97a20d1fa96f9bc90ef92bb8e3f1c9525df53ef03c8. Indexed 18 sheets. Checked Pokémon A:B and O:P rows 3–495 for identity and presence, Forms A:B rows 3–144 against roster. Private dex-audit.csv contains these columns and form flag. Sampled Bosses, TC Change, Walkthrough and Encounters v3.3. Full mechanics, trainers, map and chart review pending.
- Platinum Redux encounters v4.0.docx → encounters.docx SHA-256 14767d4d970daf8df199913292259ddb5ebfeea7fa90e92a60594e196c4ee93e. Reviewed heading, rules, starter and opening locations. Reconcile all entries next (RX-03).

## Shared sources and discarded leads

- ../../pokemon-platinum/research/source-manifest.md S001 (pret, platinum.us/rom_rev0.sha1 and sbins_rev*.sha1), S005 (owner Rev 1, rehashed). See also ../../pokemon-platinum-renegade-platinum/research/delta.md RD-01 for release numbering.
- https://github.com/Welcome-to-NYC/platinum-redux-docs at 2c052ab8e151d061540f2b5e84ae69db3344ca3d cloned to redux-docs/. README, data/encounter_notes.json and sample boss records checked. Derived v3.3 reference with a v3.2 encounter heading. Excluded from v4 evidence.
- https://poketeca.com.br/hack/pokemon-platinum-redux/ linked D01. Catalogue version uncertain, no capture or gameplay claims used.

## D03 — local HC test copy (RX-05 to RX-07)

Derived from D02 and S005. Hashes and limitations in delta.md. Private extraction in source-notes/ using redux-audit.cjs and shared Renegade tools narc.cjs and msg.cjs. Compare D02 encounter paragraphs, Pokémon and Forms rows and Bosses rows 3–970. See encounters.md and bosses.md. No independent second source implied.

- Matching windows: pl_enc_data at 39035904, fld_trade at 55422464, pl_msg at 66785792 (banks 74, 412, 433 and boss references), trainer archives in RX-05. Galactic HQ script 347 in fielddata/script/scr_seq.narc.
- First window caveat: map headers at 958492, stride 24, encounter field +14, name index +18. Overlay 16 type triples at relative 211860 (absolute 2346900), checked against S005 and D02 TC Change. Treat these as provisional pending exact base verification.
- S001 layout references: include/map_header.h, generated/map_headers.txt, include/struct_defs/wild_encounters.h, src/overlay006/wild_encounters.c timed replacements and lines 824–848 for slot weights. Shared setup from the base 00-setup and PD series. Hardware verification pending.

## D04 — Standard comparison, 2026-12-14

D02 PlatinumRedux4.0.xdelta SHA-1 aaf84d639b13b746c650f85dee492ec32f8717ce on the same Rev 1 diagnostic base. The same first-window limitation applies. Never substitute the comparison build for HC.

## D05 — Achievement discovery, 2026-12-14

[RetroAchievements 33086](https://retroachievements.org/game/33086) search listing showed no achievements. Recheck set availability and supported hashes before enabling any integration. No vanilla achievements imported.
