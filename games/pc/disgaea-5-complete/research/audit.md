# Data audit — Disgaea 5 Complete

2026-12-17. `source-notes/tools/audit.cjs` against the generated databases (data.md). Base-game values are provisional where data.md says so; mod-only text is checked against that mod's value.

## Databases

| Database | Entries | Built from |
|---|---|---|
| classes | 50 (47 generic families, 3 Overlord-only) | char.dat, six rank records each |
| characters | 55 (story, post-game, generic Overlords, DLC, mod recruits) | char.dat |
| evilities | 579 | Skill.dat (class, character, generic, Chara World and squad Evilities; unique-Innocent effects are in innocents) |
| innocents | 97 (46 ordinary types, 51 unique) | HABIT.dat |
| bills | 178 | WishDataBase.dat |

Compiled `data/` size: 350,782 bytes. Effect text exists for every Evility the guide names (156 names) and for every Innocent; other Evility cards show type, source, slots and Mana only.

## Checks

| Check | Count | Findings |
|---|---|---|
| Coverage class, character and Innocent names have a card of that name | 158 | 1 (Lover Therapist, fixed) |
| Bill costs stated in shared text ("<bill> … N Mana", Key bills table) | 42 | 0 |
| Bill costs stated in mod-only text, against that mod's table | 3 | 0 |
| Innocent caps in the handbook | 6 | 0 |
| Class Evilities named before the class unlocks | 124 mentions | 0 (5 are enemy descriptions in boss steps: Bushido 6-1, Twin Heads 12-1 and 12-4, Immortal Body 6-4 and 12-4) |
| Class rank, Mana and slots stated for a class Evility | 6 | 0 |
| Database links | 126 | 0 broken |

Validator: pass, no warnings for this pack.

## Fixes made (data plainly contradicts the text)

- coverage.json `innocent-lover-therapist`: display name "Lover Therapist" → **Love Therapist** (HABIT.dat 213). Id unchanged.
- 038-extracts-1-rewards: dropped "(also listed as Lover Therapist)"; the game has one name.
- 055-weapon-mastery-setup (CD5E variant): Softening Aura is a **Demon Chara World** offering (CD5E Skill.dat 2072, tier 1; tier field validated 213/220 against the CD5E changelog). `verify` removed: it asked exactly this.
- 057-carnage-line-3-castle (CD5E variant): Evade Danger is a **Demon Chara World** offering (CD5E Skill.dat 1093). `verify` kept, narrowed to the untested blast immunity.

## Linking

- 60 steps that collect a class, character or unique Innocent gained one "Cards:" line (names under `:spoiler[]` stay spoilered; steps with more than eight link the whole database). Mod-only cards are only linked from steps under the same mod.
- Handbook 05 (classes, characters), 07 (Evilities), 11 (Innocents) and 12 (bills) gained one line linking their database.
- Every card links back to the step that obtains it (`obtained`, or `used` for bills).
- Boss steps are not linked: no enemy table decodes (data.md, Not decoded).

## Data vs written sources (data used, nothing in the route changes)

- 16 generic Evilities where both mod tables agree with each other but not with the PS4-era wiki [S11g]: Bad Trip (Mana 200 vs 500), Piercing Shot, Ambush, Booster, Safety, Assassin's Soul, Physical Boost, Magical Boost, Handicap, Magical Mini Craft, Master's Gaze, Bonus Boost, the nine weapon Gurus and Armor Guru (fewer slots), Double Bladed and Cross Formation. Not stated in the pack's text.
- Exceed the Limit! costs 500,000 Mana in both tables (bills.md had the wiki's 50,000 with an Overlord note). The pack's steps don't state its price; bills.md is research, left as the record.
- Class rank: the table's rank field is one lower than the ranks written in guides (7/7). Cards show the written convention.

## For the owner

- **Professional Innocent**: handbook 11 and step 173-big-damage-prep say it adds critical **damage**; the record only says it causes critical hits, which reads like hit **chance**. 173's plan also uses a 100% crit-rate curry, so the step's build depends on the answer. Not changed. Check the Innocent's in-game description against a unit's crit stat (to-confirm data-02).
- **Base-game values are provisional** (no unmodified database on this PC): 337 Evility fields, 42 class/character fields and 1 bill approval fell back to the Overlord value. No step text depends on any of them (the audit found no stated number in conflict). To-confirm data-01.
- **CD5E unique-Innocent pool**: the CD5E table marks Caregiver's record removed and keeps the other 45 in the Item God block, which supports the expected 45. The live pool is a runtime question; 060/061 `verify` kept, evidence added to to-confirm.
