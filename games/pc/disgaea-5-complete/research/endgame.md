# Endgame — the "strongest possible state" (vanilla)

## Concrete targets

| Target | Value | Source |
|---|---|---|
| Team | 5 attackers (every target below) + 5 supports (Celestial Host, Chimera, Professor, Maid, Christo: Lv 9999, one stat cycle, role Evilities) + a Lv 9999 bench for 20-unit fights. Owner decision 2026-12-06 | [S10][S22][S24] |
| Character level | 9999 (achievement "Where the Levels End") | [S9] |
| Base stats | 20M: training pool 10M + extract pool 10M (separate caps) | [S10][S12][S27] |
| Total stats | about 40M endgame-ready [S10]; the 99,999,999 display cap with 20M base + 3 accessories at about 2M + Evilities/squads (+100%), see the stat model below | [S10][S27] |
| Aptitude | 300% max; reincarnation gives up to +25% | [S10] |
| Common Evility slots | **20**: 5 at start + 7 from levelling (12 at Lv 9999) + 5 Chara World bonus-room rewards + 3 from Miss Evil [S29] | [S10][S12][S29] |
| Unique Evility slots | The Evil God of Tyranny killing blow (one unit) and the "Equip Unique Evility" bill (10,000 Mana, once per unit) | [S11d][S19][S29] |
| Item level | 500 normally; up to 9999 after the Carnage quest line raises the Item Assembly cap | [S10] |
| Best item | Carnage Trapezohedron (all-stat accessory, Rank 40 [S11]), maxed Kill Bonus and Training Bonus, then duplicated. Easiest to max; Carnage Hercules' Armor gives more HP plus move/jump [S22] | [S10][S22] |
| Innocents | Statistician 900, Manager 1,900 (stacks cap at 300, so it takes several), Broker 300, Mentor/Instructor 1,900, single-stat stacks 50,000 each | [S10] |
| Classes | "Class Master": every class tier unlocked. Five filled stars unlock the sixth tier; six filled stars are full mastery of a subclass [S29] | [S9][S29] |
| Damage | Over 10B to one target in a single attack ("Damage-oholic") | [S9][S29] |
| HL | More than 10B held ("One Percenter") | [S9][S29] |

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
| Item HP | about 500M hard cap (400M soft) [S22][S29]; the ini comment belongs to item_sp | 25,000,000,000 |
| Enemy stats | 99,999,999 | 139,999,999 |
| Enemy HP | no general 99,999,999 ceiling (Carnage Dark has about 3B HP) [S29] | 99,999,999,999 |
| Innocent caps (Statistician 900 etc.), aptitude 300%, Evility stat boost | — | unchanged (commented out) |
| Chara World | Super Overlord final pick +5% aptitude, mid-run cap 5% | +10%, mid-run cap 20%. Flat stat rewards raised (changelog: ×3) |

**How stats are built (revised 2026-12-06 after the Codex audit [S29])**

Working model for the six combat stats. HP and SP follow separate rules.

```text
unboosted = level-up pool (cap 10M) + extract/shard/Chara World pool (cap 10M)
          + Eclipse Power pool (cap 30M, gated) + equipment contribution
displayed = min(display cap, unboosted × (1 + Evility/squad bonus + spell bonus))
```

- **Level-up pool**: growth from level-1 stats. Class-mastery stars and reincarnation bonus points (bought with stored levels) raise the level-1 stats, which have their own limit of 1,500 per stat [S29]. Reincarnation resets the level-up stats, so repeating cycles doesn't add up: relevelling the same level-1 stats gives about the same level-9999 result [S29].
- **Extract/shard pool**: extracts (prisoners, Metallia's Overload). **Chara World flat-stat rewards count as extract stats and share the 10M cap** [S10] (Gamer Guides Chara World page, read 2026-12-06).
- **Eclipse Power pool**: 1/100,000 of the base stats of each qualifying kill (Item World bosses, Mystery Room enemies, invaders) [S28]. The cap starts at 300,000 and rises in 300,000 steps through Chara World Unlimiters, up to 30M (HP 1B) [S29 via GameFAQs].
- **Equipment** counts *inside* the percentage boosts [S29, which quotes a GameFAQs thread that corrects an earlier multiplier]. At 300% aptitude and mastery 100, an item gives about 5× its listed stats; same-rarity bonuses add a little more. This **conflicts with [S27]**, where one Steam poster says Evilities multiply base stats only. The audit's source is more explicit, so it's the working model, and an in-game check settles it.
- **Percentage caps**: Evilities and squads together cap at **+100%** [S11 "Statistics"][S29]. Spell buffs have a separate +100% cap [S29 via Reddit], so in battle a unit can reach 3× its unboosted stat. The Overlord ini's commented `evility_stat_boost=200` most likely means the 200% total (2×), not +200%.

**What reaches the cap (vanilla, 99,999,999)**
- 10M level-up + 10M extracts + gear (weapon plus 3 accessories at about 2M each, ×5 ≈ 40M) ≈ 60M unboosted. ×2 with Evilities and squads ≈ 120M, which is over the cap.
- **So the vanilla display cap needs neither hard-capped gear nor Eclipse Power** [S29]. Hard-capping items still raises HP (item HP soft cap about 400M, hard cap about 500M [S29][S22]) and stats past the cap that debuffs would remove.

**Overlord V3 (199,999,999 display cap)**
- The level-up and extract pools stay at 10M in practice:
  - Reincarnation cycles don't stack (above).
  - Chara World panels feed the extract pool, whose cap the mod leaves at 10M.
  - The raised `base_core_stats` ceiling has no known way to be reached. **The earlier route (more cycles plus flat panels toward about 70M base) is withdrawn.**
- Gear: the 3M item cap is configured, but items may still top out near 2.5M, so the plan doesn't rely on 3M [S30]. The planned gear: 3 hard-capped Trapezohedrons (about 2.5M) + a soft-capped weapon (about 2M), ×5 ≈ 47.5M.
- Unboosted ≈ 67.5M. ×3 with +100% Evility/squad and +100% spell buffs ≈ 202M, which reaches the cap [S30 route 3].
- Other routes to the same cap [S30]: (1) one focused growth run (maxed Elite Four +100%, Secret Trainer +10%, Super +80% and Ultimate +120% growth for the main stat) predicts about 21M level-up stats, *if* the raised level-up cap works; soft-capped gear then suffices. (2) Double Bladed + Double Bladed Plus (5 common slots) counts a soft-capped subweapon in full. Route 1 gets a one-unit test phase (Overlord stat checks); the route keeps route 3 because the hard Trapezohedron is required anyway.
- A +100% passive example under the mod: Violence +50% + Greedy Disposition +30% (10+ digits of HL) + a maxed Foot Soldier squad +20%.
- **So 199,999,999 is reached in battle with spell buffs, without an extra grind.** Without spell buffs it needs about 20M more unboosted, and Eclipse Power is the only known source: about 14,000+ qualifying kills, plus Unlimiter gates. That's a ridiculous grind, so the route doesn't take it unless the owner chooses it.
- Enemies: Carnage enemies can reach 140M stats and 100B HP under the mod (configured ceilings; actual encounters untested).

**In-game checks (from the audit; on a spare save slot, recording each stat component)**
1. Evility/squad bonuses stop at +100%, and a buff spell adds on top.
2. Equip and unequip a known item with and without stat Evilities: is equipment boosted?
3. With extracts capped, finish a Chara World run with flat panels: which component changes?
4. Compare level-1 stats and level-9999 results over two reincarnations.
5. Check the effective item maximum under Overlord (is 3M reachable?).
6. Growth-hook test: level one attacker with the growth preset; does the level-up component pass 10M?

**Other mod effects on these phases**
- Land Decimator is capped at 75% accuracy under the mod (changelog). **Correction 2026-12-07 (phase 066):** the changelog presents this as a buff ("maybe a bit more even with comet disaster/murmur of rage builds"), and SpeedBump [S22] §4.3 says the vanilla cap is **50%**. So Overlord's Land Decimator is *more* accurate, and the 1.33× slowdown behind the Overlord catch-up rounds is unfounded. Those phases are written as "only if still short of target"; owner told.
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
