# Phase research pass — 015-growth-2 (2026-12-07)

Sources read today [S51]: Gamer Guides Martial Training page (whole page, two reads), the seven humanoid class pages (Ninja, Lady Samurai, Professor, Pirate, Wrestler, Sage, Dark Knight) and the Unlockables page. Local: R04 (F1.89–F1.98 green quests; F9.2–F9.13 Early Leveling), R11 (mastery thresholds), difficulty.md, gate.md (Lv 99 trick excluded), phase 008 and its notes. Tried: decoding the quest requirements from `Quest.dat` (record stride 0x1604; class-unlock id at +0x15bc); the requirement fields weren't found, so the conflicts were settled by sources instead.

## Route change vs the stub (flag to owner)
- The stub said "MT1 on its EXP panels at the story star setting". At 1★ MT1's enemies are Lv 99 (the excluded trick), so at 5★ they are well above that; a Lv 50 team can't clear it. The phase uses **0★** in MT1 (Lv 81, GG's base number) and keeps 1★ forbidden, with "2★ or more once out-levelled" for more EXP.
- A pre-level on 2-1 at high stars comes first: Draken70 (R04 F9.7) levels on 2-1 with Cheat Shop strength, enemies Lv 5–65, and moves on around Lv 60. GG asks Lv 70–80 for MT1's first visit; the route asks 65 because the plan stands on the ATK +50% panels and uses the water weakness.

## Martial Training First Trial (GG verbatim; Draken70 via R04)
- First visit: three Lv 81 enemies on ATK +50% panels; "plant" your units on those panels too; weak to water; a cross-shaped magic skill hits all three; skills named: Victory Bullet, Two-Handed Draw (Seraphina), Purgatory Palm, Hellfire Shot (Killia), Vacuum Slice X. Recommended Lv 70–80.
- Repeat visits: the three **Humbabas** on an extra EXP +100% panel (GG) vs two EXP +50% symbols (R04 F9.10) → the step says "an EXP bonus panel". GG: Lv 99 at 1★ (excluded).
- "Water" isn't one of D5's elements (Fire, Ice, Wind, Star); the step writes "water (Ice)". Low risk: the in-game enemy info shows resistances.
- Where MT is picked: GG "unlocks the Martial Training area with one map" → Dimension Guide area list, like other areas.

## Towers
- R04 F9.3: tower levelling trains 9–10 characters together, slower (one target per turn). GG Ep 2 / phase 008: tower with the beefiest at the base. Handbook 02 gets a Towers bullet.

## Class chain (quests and ranks)
- Ninja "Assassinations": Thief 2 + Brawler 3 (GG class, GG Unlockables, Draken70 all agree).
- Lady Samurai "Valuing Loyalty": Archer 2 + Fighter 3 (GG class page, Draken70). GG Unlockables gives Maid 3 + Gunner 2 + Archer 2 — Pirate's requirement; its Lady Samurai and Pirate rows are swapped.
- Professor "Samples Wanted!": Maid 2 + Gunner 2 (Unlockables, Draken70) vs Gunner 3 (class page) → train Gunner 3.
- Wrestler "Star of the Ring!": Armor Knight 2 + Fighter 3 (all agree).
- Pirate "Space Pirates": Maid 3 + Gunner 2 + Archer 2 (GG class page; Unlockables swapped) vs Archer 3 (Draken70) → train Archer 3.
- Sage "Clandestine Child": Magic Knight 4 + Professor 2 (all agree).
- Dark Knight "Black Knight": Wrestler, Lady Samurai, Ninja each 2 (all agree).
- Training the higher rank satisfies every source, so no `verify`.
- Mastery thresholds (R11 [S43]): Thief/Archer/Gunner 96/384; Armor/Magic Knight, Ninja, Lady Samurai, Professor, Wrestler 128/512/2,024; Pirate, Sage, Dark Knight 256/1,024.

## Reincarnation
- Handbook 09 (R11 follow-up [S44]): +5% aptitude per reincarnation for uniques, Genius keeps mastery and skill levels, cost 100 doubling. Ep 9 recommended Lv 45–50 (stub) → reincarnated units climb back to Lv 50 in the MT1 tower; at most 2–3 so the team isn't weakened.

## Mods
- CD5E: Geo-symbol EXP removed (mods.md) → variant on the 2-1 step, as in 008. CD5E's author says MT and reincarnation stat grinds cap out quickly (mods.md), which doesn't change levelling.
- Overlord: no change found for MT or the class quests.
- No time source for any of these grinds (rates.md gap); estimates are allocations.

## Audit fixes (2026-12-07) [S73]
- First Trial One Time Bonus: Pravda Pendant (Draken70).
