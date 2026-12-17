# Data audit: the written pack against the v2.3 ROM

Run 2026-12-17 with `source-notes/tools/audit-pack.cjs` after `gen-data.cjs` (method and limits: data.md). The script flags leads; each was read in context by hand.

## Counts

| Check | Checked | Findings | Real |
|---|---|---|---|
| Item-like bold names exist in the ROM (item, class or unit) | 97 distinct | 4 | 0 ("Drops" the command, "Lance" users, "Reaver" the weapon family, "Torch staff" for the Torch staff) |
| Boss class and level next to the boss's name, in the 82 boss steps | 384 mentions | 21 class, 3 level | 0: every hit is another word in the same sentence (Knight Crest, Hero Crest, "kill the Troubadour first", Nils's level for 19xx, "a unit below level 20") |
| Boss weapon after "with/carries/holds" | 45 | 6 | 0: the weapon belongs to the player's unit or another enemy in the sentence |
| Recruit class and level next to the recruit's name | 504 mentions | 3 class, 1 level | 0: Lucius's class in the same sentence as Nils; "Hector starts at level 1" is right, the hit was a later clause |
| Prices ("item … N G") | 27 | 16 | 0: gold targets, chest gold and lists that end in a gold amount |
| Items in a "buy" sentence sold in that chapter | 7 | 1 | 0 ("gold", not an item) |
| Enemy counts ("all nine enemies") | 2 | 0 | |
| Chest and village rewards named in the chapter's phase text | 79 | 0 | (final-map chest entries skipped as unused leftovers, data.md) |
| Recruit coverage items ↔ units entries | 45 ↔ 51 | 0 | 6 extra entries are the Lyn's-tale copies of Lyn, Sain, Kent, Florina, Wil and Rath, mapped to the same coverage items |
| Units and chapters entries linked from a step, topic or entry | 51 + 76 | 0 | |

Also hand-checked against the data: handbook 07's Hard bonus table (all 15 rows match ChapterInfo +0x14), Kishuna's "more than 50 HP" (50 base before the +7 bonus), Natalie's "about 10 HP" (10), Linus's Runesword and Iron Rune in Cog of Destiny, the Battle Before Dawn and Night of Farewells chest lists, Wallace's Knight Lv 12 in Lyn's Chapter 9, and the steal rule in the chapter cards (rom-code §5).

## Fixes made

None needed. The pack was written from ROM reads (rom-*.md, 2026-12-11), and no stated fact contradicted the data.

## Links added

- 172 one-line card links: 97 "Enemy data" lines (every boss step, plus the first step of chapters with no boss step) and 75 "Unit card" lines (98 unit links, on every step that collects a recruit). Added by `link-pack.cjs`, no step rewritten, no id changed.
- 7 handbook lines: 06 (items), 07 (units, chapter cards for the Hard bonus), 08 (classes), 09 (units, supports), 11 (items), 12 (chapter cards for reinforcements).

## For the owner

Nothing that would change the route, a step's order, a missable or a strategy.

Leads only, no step depends on them:
- Wallace in Lyn's Chapter 9 is read as a red-faction load on turn 1 before an event moves him to your side. If so, he carries that chapter's Hard bonus (+5 level-ups) when he joins. His card says so; check his stats against the card when he joins.
- Lyn Hard Chapter 4 lists its waves for both the player and the enemy phase; the step's "they attack in the same enemy phase" stands.
