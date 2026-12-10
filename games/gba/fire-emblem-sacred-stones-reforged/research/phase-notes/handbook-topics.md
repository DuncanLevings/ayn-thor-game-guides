# Handbook topics 02, 05, 07–12, 16 (Stage 4, 2026-12-10)

Written from existing evidence; no new fetches.

## New ROM reads (R-S02, read-only tools)
- **Weapon triangle table** at 0x59BA90 (same address as vanilla, referenced from 0x2C7CC). Reforged: physical (sword/lance/axe) winner +20 hit +3 damage, loser −20/−3; magic (anima/light/dark, types 5–7) +15 hit +4 damage, loser −15/−4. Vanilla: ±15 hit, ±1 damage for both. Matches R-S04 FAQ ("3 Damage/20 Hit physical, 4 Damage/15 Hit magical").
- **Item stat bonuses** (item +0x0C pointer): Dragonstone +12 Str, +12 Skl, +15 Def, +20 Res (same as vanilla); Soulstone none. Accessories (Fili Shield, Hoplon Guard, Plate Shield, Halo Band, Fale Amulet, Saint Amulet) have no vanilla bonus pointer: their effects come from the skill/accessory system, so the topic tells the player to read the status screen rather than stating amounts.
- Battle code blocks 0x2A000–0x2C800 differ widely from vanilla (Skill System), so vanilla formulas aren't asserted for Reforged; the combat topic gives vanilla's doubling gap as the original game's and points at the forecast.
- Fale Amulet and Saint Amulet: no source (chests, drops, shops, loot sheet) found; left out of the accessories table.

## Sources used
- delta.md RF-01 (patch list: danger zone, Lose Weapon Ranks on Promotion, Steal with full inventory), RF-06, RF-08, RF-12, RF-14, RF-17, RF-26, RF-31, RF-32, RF-38, RF-40, RF-46, RF-49–RF-69, RF-77, impact table (multiple S ranks, 1.0.1).
- items.txt (booster amounts and prices, gem prices, weapon descriptions), worldmap-shops.txt (Rausten Court lists; Swiftcaps not sold), classes.txt and characters.txt (Manakete caps, Myrrh growths), promotions.txt.
- R-S04 Skilldex FAQ (support build rate, 3-tile range: single source, worded "about"), Promoted caps tab.
- Base pack handbook topics (own text) for vanilla mechanics, rewritten for Reforged.

## Wording decisions
- Support gain from dancing written as "appears to count double" (RF-32 action type 4 is probably Dance).
- Weapon-rank changes on promotion (patch name only, behaviour unread): the topics tell the player to check ranks after promoting instead of describing the rule.
