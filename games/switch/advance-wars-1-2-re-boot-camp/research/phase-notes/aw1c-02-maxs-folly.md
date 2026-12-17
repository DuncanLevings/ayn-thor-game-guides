# Phase notes: aw1c-02-maxs-folly (AW1 Classic 8A, 9A, 10A)

Stage 4 research pass, 2026-12-17. Local evidence only, no web fetches.

## Sources used
- S052 (YoyoYoshi RBC walkthrough v3.6): 8A lines 2298-2328, 9A lines 2363-2410, 10A lines 2446-2475. Core plan for all three, written in my own words.
- stages-aw1.md blocks AW1-C-09, AW1-C-11, AW1-C-13; Conflict 7; Gap 7.
- S057 (fatgamecat, GBA AW1) lines 826-960: cross-check only. 8A confirms the win (stop Grit's infantry taking your property) and 6 days. 9A says HQ capture or rout both win, a rout opens Olaf's Sea Strike in the GBA, and lists the navy as Battleships, Cruisers and Subs. 10A confirms the hidden reef Battleship and the forest Rocket.
- systems.md SYS-67 (Grit +1 range, Snipe Attack), SYS-73 (Max: indirects -1 range, Max Force), SYS-78.

## Decisions
- 8A: Max forced, Grit. S052's plan (tanks lead because Max's guns are short; kill the two Rockets, three Artillery and the two Infantry; then hang back until day 6 ends). Player checks **Intel Terms** on day 1 for the exact term. S052 says HQ, S057 (GBA) says "city"/property; text says HQ and points to Intel Terms.
- 9A: written as a **rout**, per the owner's route: in the GBA only a rout opened 10A (Conflict 7), and a rout also plays the extra dialogue, so the step collects `c-aw1-9a-cl` and `egg-olaf-s-navy-extra-dialogue`. Opening moves (lander, southern bridge, ships to the reef, sub dived, Medium Tank on the bridge tank, mech reveals the forest Rocket) follow S052. S052 warns the RBC naval AI is smarter than the GBA one and advises not chasing the whole navy; for a rout we must, so the text sinks ships patiently with the dived sub and Battleship and lets indirects hit ships that come in range. Cruisers and Subs in his navy come from S057 (GBA) only; text names them as possible, not certain. Max recommended (S052 "Use Max"; S057 Max too).
- 9A fallback: if the rout stalls, an HQ capture still clears the map; then check the mission list for 10A and replay 9A for a rout if it's missing.
- 10A: S052 plan (north Battleship + Cruiser sink the sub day 1, subs east and dived, south Battleship into the reef, naval triangle, Battleships shell the island, reveal by adjacency, Mech/Infantry captures). Clear unlocks Olaf's Theme and Grit (900): the step tells the player not to buy Grit (route saves coins for Kanbei and the Challenge campaign). S057's extra Recon/SE Artillery left out (GBA only, S052 silent); text says "a few other hidden units".

## Conflicts
- Conflict 7 (does an HQ capture also open 10A in RBC?): unresolved; verify flag on the 9A step, stricter reading (rout) written.

## Verify flags added
- `aw1c-02-maxs-folly-olafs-navy-clear`: whether an HQ capture of Olaf's Navy also opens Olaf's Sea Strike in Re-Boot Camp (GBA needed a rout; S010 says the Andy branch opens 8A-10A; no RBC source states the rule).
