# Phase notes: aw1c-04-kanbeis-error (AW1 Classic 14, 15)

Stage 4 research pass, 2026-12-17. Local evidence only.

## Sources used
- S052: 14 lines 2617-2650, 15 lines 2651-2698. Plans written in my own words.
- stages-aw1.md AW1-C-18, -19; Conflicts 6 and 16; Gap 7.
- S057 (GBA) 11 Kanbei's Error? (capture race, Max, kill 3 units in a turn for Power) and 12 Divide and Capture! (HQ capture by day 6 or clear the hidden guns): cross-check only.
- systems.md SYS-78 (Sonja vision, Enhanced Vision).

## Decisions
- 14: Max (S052 and S057 agree). Win: own 15 properties before Kanbei. S052 also says you "need to wipe out" Kanbei's air force and a tank on the far NE island; S057 treats kills as Power fuel only. The step tells the player to kill the air force anyway (it's what threatens the capturers and the T-Copters) and to read Intel Terms; a verify flag covers whether those kills are part of the win.
- Second T-Copter: S052 says build one; whether you own an airport at the start is not stated, so the text says build it at an airport you own (the NE island has one to capture).
- 15: Max forced, Sonja (spoiler-wrapped: the mission name doesn't reveal her). S052's plan: reveal each hidden Rocket/Artillery with one unit and kill it with a second, tanks and Rocket on forests, an APC and Mech held back for the Infantry from the SE corner. RBC has no fast-clear gate on 15-17 (Conflict 6). S057's GBA HQ capture by day 6 left out (no RBC source; avoids a verify); the step points to Intel Terms instead.

## Conflicts
- Gap 7 (14 win terms): verify flag, safer reading written.
- Conflict 16 (15 win type): HQ option left out; S052's clear-the-guns plan written.

## Verify flags added
- `aw1c-04-kanbeis-error-kanbeis-error-clear`: whether destroying Kanbei's air force and the tank on the far north-east island is part of the win, or only helps (S052 says you need to; S057 GBA treats the kills as CO Power fuel).
