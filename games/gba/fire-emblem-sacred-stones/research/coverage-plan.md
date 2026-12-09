# Coverage plan — which playthrough covers what

Written 2026-12-09. Maps every `coverage.json` item to a playthrough before Stage 3 maps it to steps. The schema has no playthrough field (`content-schema.md` → coverage.json), so the split lives here and in the phase structure. Base pack: hack packs reuse the reasoning, not the IDs.

## Playthroughs

| Code | What | Notes |
|---|---|---|
| **E** | Eirika's route, Hard, new file, Prologue → Final | First run (intake). |
| **P** | Ephraim's route, Hard | Second run. Gate Q1: new file from the Prologue, or a copy of E's save made at the route split (after Ch 8). |
| **CC** | Creature Campaign | Continue P's Epilogue in slot2, as the approved Stage3 route specifies. Slot1's completed Eirika file remains a backup. Either Epilogue works mechanically, but this route's roster/training follows slot2. |

## Achievements (114)

- **E**: every Prologue–Ch 8 and Ch 16–Final clear; every 9A–15A clear; "A Knight's Oath", "The Dutiful Son", "The Sacred Stone"; recruits through Ch 8 and all A-route recruits; Syrene; "Mila's Favor" (P repeats it as a backup); both Great Lords; "Bonds of Trust"; "Veteran"; "The Real Easy Mode"; "RNG Superstar" (Ch 15); "For Your Troubles" I, II, III, V, VI; "Magvellian Gladiator" I and II; "Desert Discounter" (14A) and "Orthodoxy Outlet" (Ch 19); "Assaulting Aias" (13A in 5 turns).
- **P**: every 9B–15B clear; "Caveat Emperor"; B-route recruits ("The Orphan of Grado II", "Aloof Lanceman II", "Lance Instructor", "Princess and Axe of Rausten II", "Pupil of Saleh II", "The Crimson Flash II", "The Rich Merchant II"); "For Your Troubles IV" (10B); "Magvellian Gladiator III" (12B); "Empire Emporium" (14B); "Breaking Beran" (10B in 5 turns); **"Rushing Riev"** (Ch 19 in 5 turns: P is the second time through Ch 19, so E's Ch 19 can focus on the Light Brand and the secret shop).
- **CC**: the ten Creature Campaign recruit achievements; any S-rank or promotion achievement still missing.

### Promotion classes (20)

One run can't reach all 20: Berserker, Warrior, Hero, Ranger and Sniper share five units (Ross, Garcia, Gerik, Neimi; Innes is already a Sniper), so one of them is always short (S004's analysis, rechecked against the class list in `systems.md` SYS-17).

- **E (19)**: Paladin, Great Knight, General, Rogue (Colm), Assassin, Swordmaster, Sniper (Neimi), Ranger (Gerik), Hero (Garcia), Warrior (Ross as a Pirate), Falcoknight, Wyvern Knight, Wyvern Lord (Cormag), Mage Knight, Sage, Bishop, Valkyrie, Druid and Summoner (Knoll and Ewan as a Shaman, one each).
- **P (1)**: **Berserker** (Ross → Pirate → Berserker with an Ocean Seal).
- Stage 3 refinement (2026-12-09): Ross picks **Pirate** at level 10 in both saves. Pirate promotes to Warrior or Berserker (SYS-17), so E's Warrior and P's Berserker both come from Pirate Ross, and his level at the route split no longer matters.
- S004 also promoted, saw the class, then soft reset to try the other branch. That is a non-death reset, which the intake forbids, so it is excluded (`gate.md` EXP-12); the E/P split above needs no reset.

### S-rank legendary weapons (8)

Each needs a different unit (END-05). Proposed by when the weapon arrives and who uses that type every map:

- **E (6)**: Audhulma (Eirika), Excalibur (Lute or Saleh), Garm (Garcia or Ross), Nidhogg (Neimi or Innes), Vidofnir (Tana or Vanessa), Latona (the main healer).
- **P (2)**: **Gleipnir** (Knoll joins after14B, one chapter earlier than his Chapter15Eirika arrival, so the next training visit can start his dark rank) and **Ivaldi** (Artur or a promoted L'Arachel). Earlier "four chapters earlier" wording was incorrect.
- **CC**: any of the eight still missing, grinding WEXP in Valni (RATE-06).

### Five-turn clears (3)

13A(E),10B(P),Ch19(P). Stage4:13Arequirestwoclears(Q2):main1keepsCormag/turn9BodyRing,copy3earns≤5ine16b. 10Brequirestheprebattle2→3safeguard;main2securesrecruits/threeCavaliers/villages,thenp02-ch10b-timed-copyresolvestimedgoalonlyifnotnaturallyearned. No Warp/Rescue/Tethys assumed in10B. Ch19retainsfallbackpendingitsphasepass. Neverreplaceamainarmywiththetimed-onlycopy.

## Collectibles (117)

- **Recruits (33)**: all in **E**; P recruits them again (no new collectible, it's "Mila's Favor" backup).
- **Creature Campaign recruits (10)**: **CC** (3 Valni climbs and 3 Lagdou climbs, RATE-03).
- **Sound Room (69 tracks, unpatched)**: heard during E, P and CC. #61 Colosseum Defeat comes from the Link Arena's single-player Practice mode (SYS-49). Special cases for the gate: #64 Game Over and #65 In Sorrow's Shroud need a lord death and an ally death. The unlock is saved the moment the track plays and survives a reset (SYS-50), so under zero-loss the route can trigger each once on purpose at a safe moment and reset; that's an owner call (gate Q4). With the Plus patch the Sound Room is unlocked from the start (MOD-02): one item, ticked at setup.
- **Support log**: excluded by owner decision (gate Q3); "Bonds of Trust" and the routed pairs stay in scope.
- **Super trainees (3)**: need a **third file** started after both routes are cleared (SYS-41): excluded by owner decision (gate Q6).

## Stage 3 step mapping

Every item's planned step IDs (primary, then fallbacks) are in `skeleton-coverage.md`. Promotions are spread over E's phases e16, e19, e21 and e25; S ranks sit in e25 (E) and p14 (P), with `cc11-catch-up` as the fallback for anything missed.
