# Data audit — Fire Emblem: The Sacred Stones

2026-12-17. `source-notes/tools/audit.cjs` checks the written phases and handbook against the generated databases (data.md). Re-run after edits.

## Counts

| Check | Checked | Findings |
|---|---|---|
| Bolded names that are a unit, class or item exist under that name (plurals allowed) | 838 matched | 0 real (15 near-name hits are the Dance command, "Store", "light") |
| Boss Hard stats stated in boss steps fall inside the chapter card's range | 83 numbers | 5 fixed (below) |
| Recruit steps: class named next to the unit and join level | 5 classes, 1 level | 0 |
| Items named in collect, prep and grind steps are obtainable by that phase (chest, village, shop, drop, steal, gift, or carried by a unit on that map) | 216 mentions | 0 real (Ballista is a map object; Chapter 15's Silence is a desert search tile, not decoded) |

## Fixes made

Each was a Hard boss range whose maximum the decomp formula can't reach (S001's looser upper bound):

- e07-ch6-clear: Novala Resistance 9–11 → 9–10.
- e14-ch12a-rout: Maelduin Strength 14–16 → 14–15.
- e17-ch14a-seize: Carlyle HP 42–45 → 42–44, Speed 18–20 → 18–19.
- p07-ch14b-seize: Vigarde Strength 21–23 → 21–22.

## Confirmed by the data

- DIFF-01/DIFF-09 Hard bonus levels per chapter band, both US and MIX (MIX − US is +2, +3 on Eirika's Ch 15, +1 on Ephraim's).
- DIFF-12: MIX raises Valni floors to +5 and Lagdou floors to +6 (US +3/+4). Random monster tables still unread.
- Cormag joins at level 11 on Hard (e19-ch15 text) and Duessel at 10.
- Riev's Chapter 19 numbers (50–52 HP, 19–20 Speed, 16–17 Defence, 19–20 Resistance) and every other checked boss figure.

## Links added

82 one-line links: every boss step to its chapter card, every recruit step to its unit card, the first step of each Valni and Lagdou phase to its floor cards. Handbook 01, 05, 06, 07, 08, 10, 11 and 13 each got one line to the database they describe.

## For the owner

Nothing in this pass changes the route, a step order, a missable deadline or a strategy.
