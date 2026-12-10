# Phase research pass — e01-prologue-ch1 (2026-12-10)

Budget: local only. chapters.md Prologue and Ch 1; ROM dumps chapters/R/00.txt and 01.txt, map 01; characters/classes/items dumps for forecast estimates; base pack e01 for structure (Ch 1 objective and post-Ch 1 Frelia scene unchanged in kind: RF-53 places the 5,000 G gift in the early Vanessa/Moulder branch).

- Prologue: Seth holds Steel Lance, Steel Sword, Vulnerary (R/00 load 0x183bc04); O'Neill Lv 4 and two Fighters Lv 1, +2 bonus (RF-46). The Valter/Wyvern load is the opening scene (as vanilla); the chapter reader can't tell scene loads from battle loads, so the step doesn't name Valter.
- Ch 1: Seth Steel Sword + Silver Lance; Franz and Gilliam turn 2 at the north edge; one-time area wave (SE corner) on first stop in columns 0–7 (RF-36). Landmark used: the two forts in column 7 (map 01).
- Forecast numbers are estimates from class bases + character bases + average bonus-level growth (enemy auto-levels are random within growth), so the text says "about" and tells the player to trust the forecast. Boss personal bases (O'Neill, Breguet) aren't dumped; their numbers are class-based estimates.
- Options labels from ROM text 0x90–0x9F; Growth Display help 0xAB.
- Iron Mode prompt text 0x1122/0x1123; menu order (difficulty vs Iron Mode) not read, so the step doesn't depend on order.
- RF-B12 resolved by RF-76 (2026-12-10): the actual slot writer clears both Suspend copies; the earlier trace had reversed writer/reader addresses. No stale Resume during Chapter 1's opening; fresh Chapter 1 Resume after the first phase checkpoint. `verify` removed from `e01-prologue-ch1-save-check`. Its separate RF-DC1 persistence and RF-DC4 latency checks remain.
