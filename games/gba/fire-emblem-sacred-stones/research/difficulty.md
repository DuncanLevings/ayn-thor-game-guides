# Difficulty — Fire Emblem: The Sacred Stones (vanilla base pack)

Original summary, written 2026-12-09. The pack plays **Difficult** (the game's name for Hard) on both routes. Enemy rosters per map are in `stages.md`. Base pack: **never renumber a claim ID**.

## Hard mode in the US game

- DIFF-01 **Effective-level bonus.** The game builds each generic enemy's stats as if it had extra levels on top of its displayed level. The bonus depends on difficulty and chapter band:

  | Band | US Hard | Japanese Hard (= Plus MIX) | MIX − US |
  |---|---|---|---|
  | Prologue–Ch 1 | +1 | +3 | +2 |
  | Ch 2–3 | +2 | +4 | +2 |
  | Ch 4–14, Tower of Valni | +3 | +5 | +2 |
  | Ch 15, Eirika's route | +3 | +6 | +3 |
  | Ch 15, Ephraim's route | +4 | +5 | +1 |
  | Ch 16–Final, Lagdou Ruins | +4 | +6 | +2 |

  Displayed levels don't change; stats do. [S001 Difficulty, version differences; confirmed for every chapter from the ROM chapter data, US and MIX, data.md D01/D03]
- DIFF-02 **Promoted enemies.** On Hard, promoted enemies whose stats are auto-levelled get a **+19** effective-level bonus (Easy/Normal: +9). The US release's "promoted-enemy bug" (low-level promoted enemies get no bonus at all) affects **Easy and Normal only**. [S001 Difficulty]
- DIFF-03 **More enemies.** Most chapters after the split, and some before, have extra enemies and Hard-only reinforcements (marked in `stages.md`, e.g. 9B Cavaliers, 10A Pegasus Knights, Ch 18 Baels/Gargoyles). [S001]
- DIFF-04 **Smarter targeting.** Enemy AI on Hard favours weaker targets more often. Fragile units (healers, Myrrh early, trainees, green NPCs) draw attacks; plan formations around it. [S001 Difficulty]
- DIFF-05 **Less EXP.** Kill EXP is reduced on Hard, most of all for promoted units killing unpromoted enemies. Promote-early plans cost more EXP than on Normal. Exact formula: conflict X-10 (`systems.md` SYS-13). [S001 Difficulty]
- DIFF-06 **Available from the start.** All three difficulties can be chosen on a new file; Hard needs no unlock. [S001 Difficulty]
- DIFF-07 **Ephraim's route is harder** overall (S001). It also starts with fewer units at the split and gets some recruits later (Saleh, Innes at Ch 15). [S001, stages.md]
- DIFF-08 **Hard-only RA achievements**: "A Knight's Oath" (Ch 8), "The Dutiful Son" (14A), "Caveat Emperor" (9B–14B), "The Sacred Stone" (finish). All come from playing on Hard; no extra steps. [coverage.json, S007]

## Plus MIX on top of Hard

- DIFF-09 **What changes.** MIX uses the Japanese effective-level bonuses (DIFF-01) and the promoted-enemy fix. On Hard the fix changes nothing (DIFF-02), so **MIX on Hard = US Hard enemies about 2 effective levels stronger** (3 on Eirika's Ch 15, 1 on Ephraim's Ch 15, 2 in Valni and Lagdou). Inventories, positions and AI stay US (those belong to the JPN patch, MOD-04). [MOD-03, S001]
- DIFF-10 **Size of the shift.** Two effective levels add each stat's class growth twice in expectation: for most classes about +1 to +2 HP and +1 to most other stats. It's noticeable early, when the margins are small (Ch 2–5), and in doubling thresholds (SYS-05). Strategies that keep a 1-point margin on US Hard may fail on MIX; the route uses margins of at least 2 or a MIX variant. [derived from DIFF-01 and class growths, S003]
- DIFF-11 **Plus quality of life** (Danger Radius, HP bars, faster enemy phase) makes the harder MIX enemies easier to read. [MOD-02]
- DIFF-12 **Not stated for MIX:** whether Valni, Lagdou, skirmish and Creature Campaign generation change (MOD-06). Default assumption: same random tables, with the Japanese level bonus (S001 lists Valni and Lagdou in the bonus table). Steps that depend on it carry `verifyWhen` for MIX. [MOD-06] **Update 2026-12-17:** the MIX ROM's chapter data gives Valni floors +5 and Lagdou floors +6 (US +3/+4), so the level-bonus part is settled from data; the random monster tables were not decoded (data.md).

## Readiness

- DIFF-13 Whether a party is strong enough for a fight is **never a `verify` flag** (AGENTS.md rule 4). Each step gives a target (levels, a stat check such as "doubles a 13 Spd Mercenary", or item counts) and a fallback (grind Valni floor N, reposition, use a Warp/Rescue plan). [owner rule]
