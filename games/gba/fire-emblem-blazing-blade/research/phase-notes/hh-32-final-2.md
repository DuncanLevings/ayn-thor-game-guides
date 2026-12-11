# Phase notes: hh-32-final-2

Research pass 2026-12-11 (S001 raw-Light_(part_2).wiki: plot, enemy data, boss data with Hector Hard tab, Strategy; S005 Update-56 (dragon), Update-57 (epilogue); S003 miscellaneous__sound-room; research/systems.md SYS-17/18; research/missables.md MS-04; research/coverage-notes.md CV-04; V21 RA list). Reused: h1-16 and e1-15 notes (dragon, Sound Room step, track 91 method).

## Final chapter part 2: Light (HHM)

- Objective: defeat the **Fire Dragon**. No preparations screen; the units from part 1 carry over (h1-16; S001).
- **Fire Dragon, Hector Hard**: L20, HP **120**, Str 18–20 (+10 Flametongue), Skl 26–27 (+10), Spd 15–17, Lck 24, **Def 20+20, Res 30+10**, Mov 8, never moves (S001 HHM boss tab). Normal/Eliwood Hard: Str 17+10, Skl 25+10, Spd 15.
- **Flametongue ignores Def**, supports and Ninis's Grace: **37 fixed damage** on Normal/Eliwood Hard; **up to 40 on HHM** from the random Str, "exactly enough to one-shot Athos" (S001 Strategy). Anyone it can reach needs **HP > 40**, and ideally **19+ crit evade** (dodge) on HHM so a crit can't kill (S001 Strategy: 18 most modes, 19 HHM).
- Reach: treat as three tiles (h1-16; S002 part 42 via e1-15 notes says 1–3; S001 gives no range).
- Ramp enemies (S001 enemy data, all difficulties): Druids L10 (Fenrir + **Sleep**; Nosferatu + **Berserk**), Sages L10 (Bolting + **Silence**; Bolting), Bishop L10 (Purge). They move only to attack units in range; S001: the Bolting + Silence Sage in the upper left matters only to low-Res units or casters in his staff range.
- Legendary weapons are effective against the dragon; morph weapons from part 1 aren't (S001 Strategy). Plus: effectiveness ×3 (mods.md MOD-04), so the lords' weapons hit even harder.
- Hector with Armads did about 70 in Run 1/2 notes (e1-15: S002 part 42); Athos Forblaze about 90.

## Ending, A True Legend, World Savior (as Hector)
- Clearing HHM: a-true-legend ("Clear Hector Hard Mode"); world-savior-as-hector (Run 2 earned it on Normal unless it needs Hard; its wording is "clear Hector's tale").
- After the dragon: Athos dies; Ninian scenes depend on Eliwood–Ninian A (S001 plot; in Hector's tale Ninian is already gone, so the Nils/Ninian return plays); coronation one year later (Hector's scene changes with an A support with Lyn, Florina or Farina); Ostia 15 years later; Bern Keep (S001 plot; S005 part 57).
- **Extended epilogue (SYS-18; MS-04)**: an extra picture (a caped man and an ice dragon) appears only if **19xxH A Glimpse in Time** was played (S005 part 57). S005 part 8 says HHM's "true ending" needs 19xxH, 23xH and 32xH. Track **98 "Avoided Fate"** plays only in the extended epilogue (S003 Sound Room). The route plays all three side chapters, so both readings are met.
- Character endings in recruitment order, with fights/wins/losses per unit (S005 part 57).

## Nobody Left Behind (nobody-left-behind)
- "Finish … Hector's [tale] with all 42 recruited and alive" (coverage.json). CV-04: 39 fixed recruits + one per branch pair + Athos = 42 in Hector's tale; one run with every conditional recruit qualifies (S003 Recruitment). This run takes Karel (not Harken) and Linus's branch per the brief.
- Zero-loss keeps everyone alive; the check is that every recruit step was done.

## Sound Room (SYS-17)
- Track names show once heard (S003). 95 = clear Eliwood's story; **96 "The Path to Greatness" = clear Hector's story**; **97 "In the Name of Bern" = all of 1–94**; **98 "Avoided Fate" = extended epilogue**; 99–100 need the GameCube bonus disc (excluded) (S003).
- 79 (Eliwood–Ninian A before 27E/29H end) and 81 (Lyn–Hector A + talk in 29xE/31xH) are mapped to Run 1 steps (skeleton-coverage).
- 90 "Within Sadness" (character dies) and 91 "Game Over" (Game Over music) are the zero-loss gaps; h1-16/e1-15 give the safe Game Over method for 91. Track 90 is in the same collects list in e1-15 and h1-16 and in the skeleton for hh; it plays when a unit dies. The same Game Over method hears it first if the lord's death plays the death quote music: not documented. The step mentions both in the same safe method: a lord falling plays the death scene, then Game Over.
- Plus: Sound Room fully unlocked from the start (mods.md MOD-03), and the track items are `!mod:fe7-plus` in coverage.json → the Sound Room step carries `when="!mod:fe7-plus"`.
- Skeleton mapping for hh: the check step collects 001–078, 080, 082–094, 097, 098; **096 → `hh-32-final-2-clear-light-part-2`**.
- S002 (via e1-15 notes): the Sound Room is in Extras on the title screen, shown after a clear.

## Open questions
- Whether track 90 is heard on the Game Over route (a lord's death): plays "Within Sadness"? Not documented locally. Low impact: the step tells the player to tick it if shown, and Run 1/2 checks already ran. Not flagged verify; carried from e1-15/h1-16 which list it the same way.
- Extended-epilogue trigger (SYS-18) stays open but moot: the route does all three side chapters.
