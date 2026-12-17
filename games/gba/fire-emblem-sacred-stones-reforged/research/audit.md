# Data audit — Sacred Stones Reforged 1.0.4

2026-12-17. The pack was checked against the decoded ROM (data.md). The script is `source-notes/tools/audit-data.js` and its output is `source-notes/rom/audit-data.txt`. Hand spot checks are listed below the script counts.

## Counts

| Check | Checked | Agree |
|---|---|---|
| Recruit checklist items matched to a roster unit | 50 | 50 |
| Bold names in phases and handbook (unit / item / class / skill / other) | 5,192 | 820 / 1,072 / 381 / 31 / 2,888 other (places, commands, landmarks) |
| Bold item names in story phases, obtainable by that phase (chest, village, gift, shop, drop, or held by an enemy there) | 982 | 978. The 4 left are one data gap (Sieglinde and Siegmund, twice each; below) |
| Stat booster amounts ("**Item** (+N Stat") | 24 | 24 |
| Uses ("N uses") | 5 | 5 |
| Shop and sell prices next to an item | 7 | 7 (after one fix) |
| Gold found in chests, villages and gifts | 11 | 10 (the 11th is consistent, below) |
| Unit and enemy HP figures (spot check) | 8 | 6 (both others fixed) |
| Handbook cap claims (unpromoted 60 HP / 20, Sage vs Mage Knight Magic, General Defence 30) | 3 | 3 |
| Handbook promotion branch table | 17 rows | 17 |
| Unit levels written as "Class Lv N" | 0 | The guide doesn't state enemy levels in this form |

## Findings

- **Fixed:** `p05-ch12-recruits` said the Blue Gem sells for 5,000 G. The ROM price is 7,000 G, so it sells for 3,500 G, which matches handbook 12. The text now says 3,500 G.
- **Fixed:** handbook 08 said Eirika's growths were 60% in Skill, Speed and Resistance. The ROM (and R-S04) give Resistance 40% and Luck 60%. The text now says Skill, Speed and Luck.
- **Fixed:** `e04-ch4-rout` gave the Entombed about 37 HP. It is a Lv 1 Monster Entombed with +3 Lunatic levels: 35 class + 5 character + 3 × 85% ≈ 42 HP. The text now says about 42 HP.
- **Fixed:** `e09-ch6-civilians` gave the Bael about 35 HP. It is Lv 10 with +3: 25 + 5 + 9 × 60% + 3 × 82% ≈ 33 HP. The text now says about 33 HP.
- Checked and agreeing: Ch 4 Revenants about 30 HP (≈ 29–30), Franz 20 HP and Def 7, Ross about 15, Lute about 18, Colm about 18, Eirika 17.
- **Consistent, not a finding:** `e26-rausten-halo-band` says the prompt asks for 10,000 G but the script takes 1,000 G. The decoded village event has 1,000 G.
- **Data gap:** `e30-final-prep` and `p18-final-prep` name Sieglinde and Siegmund. The walker records no source for them, because they are handed over in story scenes (data.md → Not decoded). The guide never says where they arrive, so there is nothing to contradict.
- **False positives:** "Rescue" and "Dance" are commands in these steps, not the items with those names. They are on the script's ignore list.
- **Decoder fix found by this audit:** Last Hope's main army (both routes) loads through an event value computed by arithmetic. After `chread.js` learned that arithmetic, the card agrees with chapters.md and the guide: Riev Lv 16 with Aura (dropped), the Commander Hero's Wyrmslayer, and the Swiftsoles, Secret Book, Dragonshield and Goddess Icon steals. The same fix removed a junk load from Darkling Woods. It changed no other chapter.
- **Sheet differences** (no guide change): see data.md. The guide follows the ROM values.

## For the owner

Nothing in the data contradicts the route, step order, missable deadlines or strategies. The two HP corrections are descriptive and change no plan: the Entombed waits in a corner, and the Bael line's advice (magic, Vanessa caution) still holds.

## Database review

- 5 databases, 543 entries: units 50, classes 119, items 243, skills 62, chapters 64. Compiled `data/` is 316 KB.
- 114 link lines were added to 55 phase files: boss and chapter cards, recruit roster cards, skill-drop cards, and floor cards for Valni and Lagdou. 9 link lines were added to the handbook (topics 06 ×2, 07, 08 ×2, 09, 10, 12, 13). Each unit card links back to its recruit steps.
- Text on the cards is original: effects come from `gen-config.js` or are generated from numbers. No in-game description text is shipped. Every card a player can't see from the start has `firstSeen`.
- `npm run validate`: this pack passes.
