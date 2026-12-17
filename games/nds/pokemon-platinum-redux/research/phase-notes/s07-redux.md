# Phase notes — s07-redux

Research pass 2026-12-16. Same ROM evidence and method as `s01-redux.md`. Drafted by an earlier pass that left no notes; checked and finished in this pass.

## Evidence used

- **Old Chateau** item balls, decoded through the visible-item script table: dining area (5,3) Poké Ball and (37,6) Big Pearl; side rooms (4,6) TM34; back west room (3,4) Quick Ball and back middle-west room (3,4) Dusk Ball, sharing flag 1261; back middle-east (20,4) and back east (10,4) Poké Balls, sharing flag 1262. Palmer (gfx 169) is in the back middle-west room, which the handbook calls "just left of center".
- **Galactic building**: 2F (3,12) Star Piece, 3F (10,8) Great Ball, 4F (9,6) Poké Ball, (8,6) Great Ball and (21,5) TM38. Trainers 412, 421, 410, 422, 423, 831; Jupiter teams 406, 653, 698, 699.
- **Platinum Eterna script**: Cynthia's Egg offer outside the Cycle Shop starts after the Galactic building is cleared.

## Decisions

- New steps: `s07-redux-chateau-path`, `s07-redux-upper`.
- The Chateau comes first because its Ghost and Dark catches answer Jupiter's Psychic types.
- `s07-redux-supplies`: `verify` removed in the follow-up below. The step tells the player to take the Quick Ball and that the Dusk Ball and the second Poké Ball vanish.

## Gaps

- Send-out order within Jupiter's teams was not checked.

## Follow-up: shared pickup flags settled

- Vanilla engine (decomp): `visible_items.s` `GiveItem` runs `RemoveObject VAR_LAST_TALKED` before `AddItem`. `ScrCmd_RemoveObject` (`src/scrcmd.c`) calls `MapObject_SetFlagAndDeleteObject` (`src/map_object.c`), which sets the object's hidden flag and deletes only that one object. When a map loads, an object event is created only if its hidden flag is clear (`src/map_object.c`, the `FieldSystem_CheckFlag(..., hiddenFlag)` tests when objects are added from the map's event data).
- Redux ROM: script file 404 (visible items) is byte-identical to the vanilla Rev 1 ROM; its `GiveItem` sequence is `CallCommonScript 2001`, `RemoveObject 0x800D` (VAR_LAST_TALKED), `AddItem 0x8004 0x8005`. The engine functions were not byte-compared; nothing suggests Redux touches them.
- Each upstairs room is its own map (headers 299 to 303), so a partner ball is never created once its flag is set: taking the Quick Ball (flag 1261) means no Dusk Ball, and the two Poké Balls (flag 1262) give one Poké Ball in total. Quick Ball recommended as the more useful of the pair (works best on turn one).
