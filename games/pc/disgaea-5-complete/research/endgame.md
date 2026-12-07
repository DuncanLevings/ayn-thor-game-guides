# Endgame — the "strongest possible state" (vanilla)

## Concrete targets

| Target | Value | Source |
|---|---|---|
| Team | 5 attackers (every target below) + 5 supports (Celestial Host, Chimera, Professor, Maid, Christo: Lv 9999, one stat cycle, role Evilities) + a Lv 9999 bench for 20-unit fights. Owner decision 2026-12-06 | [S10][S22][S24] |
| Character level | 9999 (achievement "Where the Levels End") | [S9] |
| Base stats | 20M: training pool 10M + extract pool 10M (separate caps) | [S10][S12][S27] |
| Total stats | about 40M endgame-ready [S10]; up to about 99M with +100% Evilities and maxed gear at 300% equipment aptitude [S27] | [S10][S27] |
| Aptitude | 300% max; reincarnation gives up to +25% | [S10] |
| Common Evility slots | 12 from levelling plus Chara World slots (up to 5) plus the Evil God of Tyranny reward slot | [S10][S12] |
| Item level | 500 normally; up to 9999 after the Carnage quest line raises the Item Assembly cap | [S10] |
| Best item | Carnage Trapezohedron (all-stat), maxed Kill Bonus and Training Bonus, then duplicated | [S10] |
| Innocents | Statistician 900, Manager 1,900, Broker 300, Mentor/Instructor 1,900, single-stat stacks 50,000 each | [S10] |
| Classes | Every class with every tier at 5★ ("Class Master") | [S9] |
| Damage | 10B in one battle ("Damage-oholic") | [S9] |
| HL | 10B held ("One Percenter") | [S9] |

## Overlord Edition V3 targets (`when: mod:overlord-v3`)

From the mod's own `mods/_loader/stat_caps.ini` and `character_world_tweaks.ini` [S6] (re-read 2026-12-06). The file itself warns that some caps are "best guesses at what the cap is for", so every row is **verify in game**. With the mod on, the endgame phases use these targets instead of the vanilla ones above.

| Cap | Vanilla | Overlord V3 |
|---|---|---|
| Base stats (ATK, DEF, INT, RES, HIT, SPD) | 10,000,000 | **99,999,999** |
| Base SP | 10,000,000 | 99,999,999 |
| Base HP | 1,000,000,000 | unchanged |
| Current (total) stats | 99,999,999 | **199,999,999** |
| Current SP | 99,999,999 | 999,999,999 |
| Extract / shard gains | 10M stats, 1B HP | unchanged (the setting is commented out) |
| Item stats | 2,500,000 | 3,000,000 |
| Item HP | 2,500,000 (per the ini comment) | 25,000,000,000 |
| Enemy stats | 99,999,999 | 139,999,999 |
| Enemy HP | 99,999,999 | 99,999,999,999 |
| Innocent caps (Statistician 900 etc.), aptitude 300%, Evility stat boost | — | unchanged (commented out) |
| Chara World | Super Overlord final pick +5% aptitude, mid-run cap 5% | +10%, mid-run cap 20%. Flat stat rewards raised (changelog: ×3) |

**How stats are built (vanilla)** [S27] (Steam threads, 2018–2021, PC):
- A displayed stat comes from: **base stats** (two pools) × Evility % + equipment.
  - **Training pool**: level-up growth. Each level adds a share of the level-1 base. The level-1 base is raised by class-mastery stars (Prinny gives the most) and reincarnation bonus points from stored levels. Capped at 10M.
  - **Extract/shard pool**: extracts (Metallia's Overload or prisoners). Capped at 10M, separately. CD5E's changelog lists the two caps separately too [S18].
- Stat Evilities add up to +100%, and they multiply only the base stats, not equipment [S27].
- Equipment adds on top: a maxed item (about 2–2.5M) multiplied by equipment aptitude (about 300%), weapon/armour skill 100 [S27].
- Vanilla sequence players use [S27]: master every subclass → reincarnate → Lv 9999 in Elite Four (training pool 10M) → extracts 10M (base 20M) → +100% Evilities (about 40M) → maxed gear at 300% equipment aptitude (about +60M) → about 99M displayed cap. One player: 20M base alone, 45–61M with gear and Evilities.

**Additions (2026-12-06)**
- **Eclipse Power is a third stat pool** [S28][S27]. It absorbs 1/100,000 of the base stats of each Item World boss, Mystery Room enemy and invader the unit kills. The absorbed total is stored separately from training and extract stats, and stays if the Evility is unequipped. Only the unit that landed the killing blow on Carnage Dark in Evil God of Tyranny gets it.
  - Rate (derived): a 50M-stat boss gives +500; a 140M Overlord enemy gives +1,400. Adding 10M takes roughly 7,000–20,000 qualifying kills. Every source calls it very slow, so the route uses it passively during the Item World rounds, never as its own grind.
  - Its cap is unknown. One forum claim (a Chara World clone raises it) is unread and unverified.
  - The other AI's "5–15 h of Eclipse Power farming to 100M raw" doesn't fit this rate.
- **Gear: a weapon plus 3 armor slots** (owner; one Steam player equips 3 maxed items [S28]). Each attacker wears 3 copies of the hard-capped Trapezohedron, duplicated in the grassy Mystery Room (said to be guaranteed past floor 10,000) [S22]. SpeedBump prefers Carnage Hercules' Armor for armor slots (more HP, move and jump) [S22], so that's the alternative. Whether the Trapezohedron fits an armor slot: verify.
- **The Evility stat cap may be +200%.** The ini's commented (unmodded) value is , and the author isn't sure whether it means Evilities alone or Evilities plus buffs [S6]. [S27] players report +100%. If it's +200%, the Overlord target drops to about 47M base (199,999,999 = 3 × base + about 60M gear), and Overlord stat round 4 is skipped. The Overlord stat check tests it.

**The Overlord V3 late-game stat route**
The mod raises the **training-pool** cap (`base_core_stats`) to 99,999,999 and the **displayed** cap to 199,999,999. Extracts stay at 10M, and items rise only to 3M. So:
1. **Same as vanilla up to 20M base**: master all subclasses, reincarnate, Lv 9999, extracts 10M.
2. **Mod-only: grow the training pool past 10M.** Two levers, both from the mod's own files:
   - **More reincarnation cycles with stored levels**: a bigger level-1 base means more stats per level. Vanilla players stop at about 20k stored levels because the 10M cap makes more pointless [S27]. Under the mod, each extra cycle keeps paying until 99,999,999.
   - **Chara World flat-stat panels** (small, medium and large). The mod's Chara World editor confirms they add a difficulty-scaled amount to one stat "through the normal stat-cap helper" [S6], so they count toward the raised cap. The mod multiplies these rewards (×6 in the ini; the changelog says ×3), so Super Overlord runs become a real stat source.
3. **Evilities +100% and gear** as in vanilla. Items barely change (3M), so gear adds roughly the vanilla +60M.
4. **Target**: displayed **199,999,999**. With +100% Evilities and about 60M from gear, that needs roughly **70M base**, i.e. a training pool of about 60M (derived; Evility and gear figures from [S27]). Base stats can go to 99,999,999, but past about 70M the displayed cap stops it mattering. HP has its own higher caps.
5. **Enemies**: Carnage enemies go up to 140M stats and about 100B HP under the mod, so the extra power is needed.

**Not known (owner check early in the Overlord post-game)**: how much one extra reincarnation cycle or one Super Overlord Chara World run adds to the training pool. The phase will have a measuring step: note a base stat, do one reincarnation cycle and one Super Overlord run, note it again. The remaining time is then extrapolated. Until then the time estimate stays `verify`.

**Other mod effects on these phases**
- Land Decimator is capped at 75% accuracy under the mod (changelog), so the Item World plans need a variant.
- Chara World gives more aptitude per run, so the 300% aptitude grind takes fewer runs.
- Innocent Training (Innocent Shop, for HL) lets you buy Innocent stacks instead of breeding them. A single-stat stack from 0 to cap costs about 3B HL (ini). That may beat the Statistician breeding grind.

## Post-game order (Gamer Guides) [S10]

1. **Postgame prep**: Statisticians to 900 (Hunter Squad ×8 subdue), level in Martial Training 1 → MT4 once its Bears die in one turn.
2. **The Phantom Copies** (bill "Research a Strange Netherworld"; boss up to Lv 200; recommended Lv 250–300) → Asagi, +100 CP, Asagi Fan Club, Asagi class quest.
3. **The Cursed Witch** (bill "Restore Toto Bunny", 5,000 Mana; Majorita Lv 300 then Lv 500) → Majorita, +100 CP, Flatty Squad.
4. **Possessed By Heart** (bill "Pursue Powerful Energies!", 10,000 Mana; Void Dark Lv 800 then Lv 1000) → Void Dark, Elite Four squad, MT Final Trial bill, +100 CP.
5. **Four quests at 2.5M HL each**: defeat an Item God; clear Chara World at Overlord; find a Rank 35 Netherworld; clear the MT Final Trial.
6. **Four special battles** (4M HL quests; bosses Lv 1,200–1,500): Violent Challenger, Beautiful Assassin, Winners Only, Where It All Began.
7. **Carnage Dimension** (bill "Fight New Enemies!", 50,000 Mana): Fearless Laughter, Fight Gods Return (Goldion Lv 1,500), Overture of Downfall (Prinny Overlord Lv 2,000) → Goldion, +150 CP, Chara World Super Overlord quest, Carnage gear. Achievement "To Carnfinity and Beyond".
8. **Carnage Quest Lines 1–3**: Carnage versions of the challenge maps, ending with **Evil God of Tyranny** (Carnage Void Dark, about 50M per stat, about 3B HP *(summary)*). Achievement "Dimensional Devastation". Needs about 40M stats and a support core (Angel Song, Evil Eye, Professor, Afternoon Tea).
9. **Celestial Hell — Baal** (bill after the story; 4 Baals, Ultimate Force about 20M damage) → Axel Gear plus a harder repeat bill [S10]. Carnage Baal and Carnage Proto Darkdeath are the hardest fights reported [S12]. *Exact Carnage Baal unlock to research in Stage 4.*
10. **Remaining grinds**: level 9999, Class Master, Item Polisher (item level 500), Epic (rarity 100) item, Legendary weapon room, 10B damage, 10B HL, Chara World Super Overlord goal.

## Efficient legitimate methods (owner: legitimate only)

- **Levelling**: Martial Training 1–3 on their EXP panels (not at the Lv 99 star setting, which is excluded) → MT4 (Lv 300 Bears on EXP+100%) → MT5 (Lucky Boards, EXP+100%); Cheat Shop EXP up; Statisticians at 900; Squad EXP bonuses [S10][S12].
- **Mana**: Manager Innocents, Cheat Shop Mana, MT2 second visit (Mana panels) [S10].
- **HL**: Broker Innocents, Cheat Shop Money; *best legitimate HL farm to research*.
- **Stats**: prisoner Extracts (Sandcano Challenge stage: 76 Hitmen at 1 HP; Carnage Phantom Copies; Carnage MT4), Chara World [S10].
- **Item World**: Sage with Land Decimator plus Explorer supports, Enemy Strength 20 for Kill Bonus, then 0 with Boss Floor Forever for Training Bonus [S10][S11].
- **Flagged as cheese (tactics, not bugs)**: Land Decimator-centric builds, the undying Evility stacks, and the archer one-time-bonus trick [S12]. These are intended mechanics, so they're allowed under "legitimate only". None of the main sources lists a true exploit (glitch) for D5; if one turns up, exclude it.
- **Excluded by save discipline**: any method that reloads to reroll tiles or rooms (see `difficulty.md`).
