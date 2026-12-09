# Relay requests

Sources the agent couldn't read. Each request is a ready-made prompt for ChatGPT; see docs/research/relay-request-template.md.

| ID | Topic | Prompt file | Unblocks | Status |
|---|---|---|---|---|
| R01 | Sacred Stones Plus change list | R01-sacred-stones-plus.prompt.md | Mod definition and its effect on steps | answered 2026-12-09 (Codex read the readme in the owner's FE8.zip; agent re-read it directly). Version/date still unknown; folded into mods.md |
| R02 | RetroAchievements sets (vanilla and hacks), full vanilla achievement list, supported hashes | R02-retroachievements.prompt.md | 100% coverage for every version | partly answered 2026-12-09: game page is retroachievements.org/game/2482, 114 achievements / 1,000 points, only the European ROM registered. Full list NOT given (relay stopped at 20 entries, citing its quotation limit); hub page 2 unread. Full list then came from owner paste P10; R02 closed |
| R03 | Earliest Eirika–Cormag talk (turn 5 or 6) | R03-cormag-earliest-turn.prompt.md | Optional corroboration only; route uses separate full and timed clears because the Body Ring arrives on turn 9 | open 2026-12-09; Reddit bef myl / em7hag / de7udo inaccessible to web reader; no workaround attempted |

## Owner paste list (whole pages the agent couldn't read)

Each file below already exists in `research/source-notes/raw/` with the page link on its first line. Open the file, open the link in your browser, select all, copy, paste the whole page under the `AWAITING PASTE` line and save.

| # | Page | File name | Why | Status |
|---|---|---|---|---|
| P01 | https://serenesforest.net/the-sacred-stones/general/chapter-guide/main-story/prologue-chapter-8/ | S003-chapter-guide-p01.md | Second source for chapters Prologue–8 (S003 blocked after rate limit) | pasted 2026-12-09 |
| P02 | https://serenesforest.net/the-sacred-stones/general/chapter-guide/main-story/chapter-9-chapter-14-eirika/ | S003-chapter-guide-p02.md | Eirika route chapters 9–14 | pasted 2026-12-09 |
| P03 | https://serenesforest.net/the-sacred-stones/general/chapter-guide/main-story/chapter-9-chapter-14-ephraim/ | S003-chapter-guide-p03.md | Ephraim route chapters 9–14 | pasted 2026-12-09 |
| P04 | https://serenesforest.net/the-sacred-stones/general/chapter-guide/main-story/chapter-15-final/ | S003-chapter-guide-p04.md | Chapters 15–Final | pasted 2026-12-09 |
| P05 | https://serenesforest.net/the-sacred-stones/general/chapter-guide/miscellaneous/tower-of-valni/ | S003-chapter-guide-p05.md | Tower of Valni floors | pasted 2026-12-09 |
| P06 | https://serenesforest.net/the-sacred-stones/miscellaneous/skills/ | S003-skills.md | Skills list | pasted 2026-12-09 |
| P07 | https://serenesforest.net/the-sacred-stones/miscellaneous/super-trainees/ | S003-super-trainees.md | Trainee class paths | pasted 2026-12-09 |
| P08 | https://serenesforest.net/the-sacred-stones/miscellaneous/world-map/ | S003-world-map.md | Skirmish and world map rules | pasted 2026-12-09 |
| P09 | https://serenesforest.net/the-sacred-stones/miscellaneous/sound-room/ | S003-sound-room.md | Sound room unlocks (100% audit) | pasted 2026-12-09 |
| P10 | https://retroachievements.org/game/2482 | S007-ra-game-2482.md | Full list of all 114 achievements (titles, descriptions, points) for coverage.json; R02 stopped at 20 | pasted 2026-12-09; complete (114, 1,000 points) |

## Owner tasks (files ChatGPT can't open, e.g. a readme inside a download)

### P11–P13 — early Valni floor detail (2026-12-09)

Web reader could not access the three S001 floor pages. Automatic approval review rejected a normal HTTP fallback as contrary to the blocked-source rule; no fallback request was executed. Do not retry indirectly. Existing S003 p05 covers bosses/chest, but a detailed independent floor check is still useful before publishing e12. Paste in this order:

1. P11: `games/gba/fire-emblem-sacred-stones/research/source-notes/raw/S001-valni-floor-1.md`
2. P12: `games/gba/fire-emblem-sacred-stones/research/source-notes/raw/S001-valni-floor-2.md`
3. P13: `games/gba/fire-emblem-sacred-stones/research/source-notes/raw/S001-valni-floor-3.md`

All three files are awaiting paste. **No owner action required to continue:** independent game-code research subsequently settled the floor objectives, floor-2 trigger, floor-3 chest and exit rules (STG-VAL-05); S003 p05 supplies the fixed boss data. Keep these files only for optional corroboration of the inaccessible S001 pages. The source block remains recorded, but it no longer blocks e12.

| # | File | Why | Status |
|---|---|---|---|

### R04 — optional Taizel arena landmark (2026-12-09)
Web reader could not reopen S001 Landing_at_Taizel for a map inspection. No retry or alternate retrieval of that source. Existing private text settles the arena and chapter mechanics; the route uses the unique Arena terrain label, so no owner action is required to continue. Optional prompt: games/gba/fire-emblem-sacred-stones/research/relay/R04-taizel-arena.prompt.md; status: **settled from game data 2026-12-09** (Ch12B map: Arena terrain on the top rows, three tiles right of the Vendor, north of Ewan's village; matches the event file's Vendor/Village/House positions). Prompt no longer needed.
