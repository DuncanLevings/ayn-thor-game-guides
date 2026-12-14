# Phase notes — s23-lakes

Research pass 2026-12-13. Vanilla from `pokemon-platinum/phases/s22-lakes-valor-verity.md`; RP from S200 (TP Lake Valor and Lake Verity, WP:686-697) and the ROM (`mapcheck.cjs` lake maps; hidden-item table) plus the vanilla decomp map header.

- **Saturn (TP):** Alakazam @Wise Glasses (Calm Mind, Recover), Octillery @Expert Belt, Bronzong @Bright Powder (Explosion), Rhydon @Muscle Band, Toxicroak L53 @Life Orb (Fake Out, Sucker Punch). Lake Valor grunts Purugly, Houndoom, Skuntank Lv 50.
- **Mars (TP):** Crobat @Bright Powder (Hypnosis, Double Team), Yanmega @Wise Glasses (Speed Boost, Detect), Bronzong @Leftovers (Stealth Rock, Explosion), Kangaskhan @Muscle Band (Scrappy, Fake Out), Purugly L53 @Sitrus (Fake Out, Hypnosis). Verity grunts Lv 49-50 in pairs.
- **Items:** drained-lake hidden HP Up (missable, flag LAKE_VALOR_DRAINED_HP_UP). TM38 Fire Blast at Lake Verity (Surf) unchanged. TM25 Thunder sits on Lake Valor at the same spot in both drained and full maps; vanilla collects it in the lake-trio phase, so it's left to x01.
- **Wobbuffet:** the drained lake's header has no wild-encounter table (vanilla decomp `lake_valor_drained/header.json`), so Lake Valor's table applies only after the refill. Skeleton: Lake Valor → x01 (new `x01-lake-trio-catch`); Wobbuffet's earliest source is now Lake Acuity's Radar (s26). The s23 stub's catch step was replaced by `s23-lakes-hp-up`.
