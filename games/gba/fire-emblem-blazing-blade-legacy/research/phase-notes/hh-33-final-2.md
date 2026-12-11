# Phase notes: hh-33-final-2

Research pass 2026-12-11. Sources: `../chapters.md` (Light part 2), `doc-hector.md` §Light part 2, handbook 16 (Sound Room rules), `coverage.json` track list, ROM events 0x2F (this pass), vanilla `phases/hh-32-final-2.md`.

## Step evidence

- Dragon: Hard max HP 126 (doc p.395, HMB +8). Def/Res and fire damage not read for Legacy, so the plan uses forecasts instead of vanilla's fixed numbers.
- Map has two chest entries ((6,18) item 0x0F, (18,18) Hammerne) in both ROMs; not routed (the map is meant to end fast and nothing later uses them).
- Sound Room: handbook 16 says Legacy keeps the original table and unlock rules. This step collects every track except: 079 (Eliwood–Ninian A support by Cog of Destiny: not planned in this run), 081 (collected in hh-29-ch31x by the Lyn–Hector talk), 095 (Eliwood's tale clear: left to the Eliwood run's final phase), 096 (collected by the dragon step: Hector's tale clear), 099/100 (excluded in coverage). Game Over trick for 91 uses an in-game chapter save only.

## Legacy changes applied

- Dragon HP 126; no achievement steps (vanilla's Hector Hard clear and full-roster achievement steps dropped).

## Gaps

- Dragon's other stats and fire damage on Legacy Hector Hard.
- Track 079 and 095 mapping belongs to other phases (coordinator).

## To-confirm entries

- **Sound Room track 90 (hh-33-final-2-sound-room):** whether a lord's fall in the deliberate Game Over attempt plays Within Sadness and unlocks track 90. Tried: vanilla note (same open question), handbook 16. Not checked: the death-quote music tables. Check track 90 after the Game Over attempt.
