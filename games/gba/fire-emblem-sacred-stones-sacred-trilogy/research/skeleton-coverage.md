# Skeleton coverage — Fire Emblem: The Sacred Stones, Sacred Trilogy

Written 2026-12-10 (Stage 3). Maps every `coverage-plan.md` category to planned phases and step IDs, and fixes the class plan (gate Q4 with the owner's team-first rule). Stage 4 writes `coverage.json` from this.

## Time totals (budgets: the vanilla pack's phase budgets for the same maps, rates.md for the grinds)

| Part | Phases | Budget |
|---|---|---|
| Setup | 00-setup | 40m |
| Eirika (E) | e01 to e30 | about 35h |
| Ephraim (P) | p01 to p20 | about 25h |
| Creature Campaign, required | cc01 to cc08 | about 10h |
| Creature Campaign, optional (build scrolls, strongest state) | cc09 to cc20 | about 14h30m |
| **Total** | 71 phases | **about 85h** (about 71h without the optional CC grinds) |

No phase is over 90 minutes. Per-phase budgets are in each stub's `est`.

## Class plan (gate Q4, team first)

The ROM and the author's sheet (T-S05) give **34 promoted classes** reachable by playable units (Great Lord counted once). Each is reached once across the two route files. **Ephraim's file (P) is the strongest file**, because the Creature Campaign continues it: its main team takes each unit's strongest class. **Eirika's file (E)** takes the lords' alternative classes and most coverage-only classes, using bench units where it can.

Main-team picks below are proposals from class caps (`source-notes/rom/class-caps.txt`) and class skills (T-S05). Stage 4 checks each against the unit's fixed-growth stats at Lv 20/20 before the promotion step is written.

| Class | Unit | File | Why |
|---|---|---|---|
| Great Lord (both twins) | Eirika, Ephraim | P | Mounted, Mov 8, Canto+; the best lord classes for the final team |
| Mage Lord | Eirika | E | Only Eirika can reach it (Lunar Brace) |
| Trooper Lord | Ephraim | E | Only Ephraim can reach it (Solar Brace) |
| Wyvern Knight | Cormag | P | Luna, Lancefaire, Crit+; Spd cap 28 |
| Wyvern Lord | Cormag | E | Only Cormag reaches it; costs E's Cormag a little speed |
| Dragoon | Amelia (Soldier) | P | Amelia is the second unit who can reach it, so Cormag keeps Wyvern Knight |
| Halberdier | Amelia (Soldier) | E | Only Amelia reaches it |
| Swordmaster | Joshua | P (and E) | Astra, Crit+, Spd cap 30 |
| Assassin | Marisa | P | Lethality |
| Dread Fighter | Marisa | E | |
| Hero | Gerik | P | Sol |
| Gladiator | Gerik | E | Only Gerik reaches it |
| Sage | Lute | P (and E) | Mag cap 30, Flare |
| Mage Knight | Ewan (Mage) | E | |
| Dark Knight | Ewan (Shaman) | P | |
| Summoner | Knoll | P | Ignis |
| Druid | Knoll | E | |
| Bishop | Natasha | P | Staff Savant, Corona; the main healer |
| War Cleric | Natasha | E | E's healing goes to Moulder as Bishop |
| Valkyrie | L'Arachel | P | |
| Jubilee | L'Arachel | E | Only L'Arachel reaches it |
| War Monk | Artur | P | |
| Falcoknight | Vanessa | P (and E) | Galeforce |
| Arbalest | Tana | P | |
| Sniper | Neimi | P | |
| Ranger | Franz | E | |
| Paladin | Franz | P | |
| Great Knight | Forde | P | |
| Praetor | Kyle | P | |
| General | Gilliam | P (and E) | Pavise |
| Trickster | Colm | P | Only Colm reaches it |
| Rogue | Colm | E | |
| Warrior | Garcia | P | |
| Berserker | Ross (Pirate) | P | |

Promotions sit in e15, e20, e21 (lords), e26 and p08, p10 (lords), p16. The class check is `p20-wrap-up-class-check`, with `cc08-catch-up-classes` as the fallback.

**Proposed final team (P file, strongest state, 12 units):** Ephraim, Eirika, Seth, Duessel, Myrrh, Cormag, Joshua, Lute, Natasha, Gerik, Vanessa, Tethys. Hayden, Saleh, Innes and Syrene are the first reserves. Stage 4 sets each unit's targets.

## Coverage by category

| Category | Phases (primary → fallback) |
|---|---|
| Story recruits (36) | E chapter phases (`*-recruits`); Anna and Jake `e25-ch19x-recruits`; Hayden `e28-ch20-recruits`. P repeats them on its own file |
| Creature Campaign recruits (10) | `cc02`/`cc03` (Tower), `cc05` to `cc07` (Ruins) |
| Ch 19x | `e25-ch19x`, `p15-ch19x` |
| Magvelian Ores (9 per route file) | E: e01, e07, e16, e19, e22, e24, e20 (Tower 8), e27 (smithy); the Champion Ore is CC only (`cc04-lagdou-1a-champion`). P: p01 (Prologue Ore is on the shared pre-split save), p02, p09, p11, p12, p14, p17, cc04 |
| Fixed skill scrolls | each chapter's named step (Nature Rush to Renewal), Tower first-clear steps (`*-valni-*-floors`), Ruins first-clear steps (cc04 to cc07) |
| Optional-objective rewards | TMIS steps in the chapter phases |
| Lagdou secrets (6 weapons, Champion, shops) | cc03, cc04, cc06, cc07 |
| Written supports (9) | built across E and P; Anna–Jake `e25-ch19x-support`; checked in `cc08-catch-up-supports` |
| Sound Room (69) | heard across all parts; `cc08-catch-up-sound-room` |
| Promotion classes (34) | class plan above |
| Build scrolls and Survey (optional) | `cc09-chance-scrolls` |

The shared pre-split save carries Prologue to Ch 8 rewards into both files, so P's Prologue, Ch 6 and early scrolls are already on its file.
