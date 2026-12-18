# To confirm — Fire Emblem: Legacy

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

"Open" holds questions from the research gate that no single step depends on; "Open (written phases)" names the step each one affects.

## Open

### 00-setup-app-switching (device test only)
- **Question**: Does the game survive the Deck sleeping and waking with RetroArch running, and does RetroArch resume cleanly after the Game Guides Switcher freezes it while the guide is up?
- **Settled 2026-12-17**: R4 brings the guide up and returns, with the game frozen and resumed by the plugin in Gaming Mode (owner check on the Deck with Disgaea 5 Complete; not yet with RetroArch).
- **Tried**: RetroArch source (`pause_nonactive` defaults to true on every platform); Steam and libretro forum threads. See the Sacred Stones pack's research/device-compat.md SD-12. No report covers the Steam overlay or a Decky tab over RetroArch.
- **Blocked**: none. Only a run on the device can answer this.

None.

## Open (written phases)

### Recover staff range (data audit 2026-12-17; settled 2026-12-17, in-play check optional)
- **Settled**: the item table gives Recover range 1-3 (Heal and Mend stay 1; Physic uses the Mag/2 flag), and Legacy's patch list includes a "Staff range fix" (FEBuilderGBA), the patch that makes staff ranges above 1 work. A deliberate edit plus that fix means Recover reaches three tiles. Handbook 06 now says so; no step text relied on adjacent-only Recover.
- **Unchecked**: the staff-targeting code was not traced and it was not tried in play. Quick check: select Recover with a hurt ally two or three tiles away.

## Set aside by the owner (2026-12-11)

The owner chose not to have these checked. The steps keep their `verify` notes so the uncertainty stays visible in play.

### Eliwood's tale difficulty after Lyn's tale
- **Step**: `eh-01-ch11-ch12-continue-file-1`.
- **Question**: where does Legacy let you choose Eliwood's tale's difficulty after Lyn's tale (end-of-tale prompt or on Continue), and does file 1 go on to Hard?
- **Tried**: vanilla stages (difficulty can change at the hand-off); P02/P03 (silent); l1-06 notes.
- **Not tried**: the ROM's end-of-Lyn's-tale menu code.
- **Check**: Chapter 11 on Hard has two Brigands in the north-west corner and one in the centre.


### Lyn's tale rank targets
- **Step**: `l1-01-prologue-ch1-ch2-rank-rules` (optional).
- **Question**: does Legacy keep the original game's Lyn's-tale rank targets (85 turns, 4,150 EXP, 35,008 G funds, 40% combat)?
- **Tried**: P02 and P03 (silent on rankings except the Hector-tale ranking fix); gate decision 2 (follow vanilla, check in play).
- **Not tried**: the ROM's ranking tables.
- **Check**: after Chapter 10, Extras → Battle History → Lyn's tale, Hard: compare the stars with the totals you reached.


## Resolved

- Emblem Seal: no bonus. Its item data has no use effect or bonuses, the hit and avoid routines are byte-identical to the original, and no new code checks its id; only the description claims +10 hit and avoid (Stage 5 review 2026-12-11).
- Link Arena on one device (track 89): yes. Practice battles the computer after a team is built in Edit Teams; the results screen plays track 89 after a short delay on a win (menu and results code, identical to the original). `hh-33-final-2-link-arena` verify removed (2026-12-11).
- Track 90 (Within Sadness): unlocked the moment it plays (Sound Room bit written to global save at once, kept through a reset). A lord's or Game Over death plays track 91 instead and mutes music, so the throwaway attempt lets an ordinary recruit fall first. `hh-33-final-2-sound-room` verify removed (2026-12-11).
- Lyn's tale and Hector's tale starting gold: 0 G on every difficulty. New-game setup zero-fills the play state and Legacy adds no gold setter; only Eliwood's Chapter 11 event sets 10,000 G (ROM and decomp, Stage 5 review 2026-12-11).
- Lyn's gem thresholds: unchanged from the original (33,000 G White, 30,000 Blue, 20,000 Red, under 20,000 none); the gem routine and its constants are byte-identical; items count at full value for uses left, convoy included, dead units' items excluded. `l1-06-ch10-lyns-gem` verify removed (2026-12-11).
- Final chapter part 1 chests (Elixir, Fortify, Barrier, Boots): leftover entries on walls, a blank tile and one off the map, the same in the clean ROM; none can be opened in either tale. `hh-32-final-1-room-chests` deprecated (ROM terrain decode of map 196 and its room overlays, Stage 5 review 2026-12-11).
- Pale Flower (25E) Talisman and Guiding Ring chests: a small room in the fortress's north, just west of the throne, not a town building (ROM chapter 0x24 location list, Stage 5 review 2026-12-11). `eh-15-ch25-town-chests` covers the four town chests; the two fortress chests are in `eh-15-ch25-seize-the-throne`.
- Sound Room track 85 (fortune-teller reading, Normal only): excluded by the owner 2026-12-11; track 97 excluded with it (needs 1–94).

- Third Heaven Seal: none. Two seals (the Athos scene after Genesis or Living Legend, and Unfulfilled Heart turn 1); the ROM replaces vanilla's Battle Before Dawn seal with the main lord's automatic promotion at the end of that chapter (eh-16 notes, 2026-12-11).
- New Resolve's villages: Restore, Light Rune, Pure Water (new), Elysian Whip, Wyrmslayer (moved), Antitoxin (new) (ROM, eh-10 and hh-16 notes, 2026-12-11).

- Lyn Ch 3 north-west village: gives 2,000 G and no item in v1.1 (ROM event `MONE 2000`, no item give; no Ch 3 enemy carries a Red Gem). The doc's Red Gem is v1.0 (2026-12-11, l1-02 phase notes).
- Lyn Ch 4 Dorcas: still starts as an enemy (loaded green, switched to red in the opening) and joins by Lyn's talk; the ROM read's "14 to 13 enemies" was Dorcas counted as green (2026-12-11).

- Karel and Harken in one run: yes (LG-07, 2026-12-11).
- Kishuna's leave turn in 19xH: turn 12 enemy phase, or after his first combat (LG-07).
- Karla's recruitment: she appears only if Bartre is deployed as a Warrior Lv 2+ (corrected 2026-12-11); then Karel's talk works, or Bartre's talk-fight (LG-07).
- Linus chapter: Yes/No prompt at lord total 50+ (LG-07).
- Pent in Living Legend: still a loss condition (LG-07).
- Eliwood start gold: 10,000 G (LG-07).
