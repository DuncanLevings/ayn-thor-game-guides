# Phase notes: hh-14-ch19xx

Research pass 2026-12-11. Sources: `../chapters.md`, `../to-confirm.md` (fog item), `../source-notes/rom-enemies.md` (0x19), `../source-notes/rom-events.md` §1, §4; ROM event read this pass (`rom-events.cjs ... 19`) and `bt-groups.json` (HH army 0x08CCE8D0, 27); Hard placement group 0x08CCE550 (8 tiles, west); `eh-13-ch19xx.md` notes; Legacy `phases/hh-14-ch19xx.md`; vanilla `research/phase-notes/hh-13-ch19xx.md` (S001, S005 thief behaviour). Chapter 0x19.

## Step evidence

- Goal: seize the throne (16,1). Turn list: turn-1 load only, **no reinforcements**. Deploy 8; Hector forced (mode lord).
- Chests: (20,15) Dragonshield, (19,15) Eclipse (door (19,12)); (3,0) Talisman (door (3,2)). Other doors (10,2), (3,9), (4,9).
- Army HH: Teodor Druid L17 promoted (16,1) **Eclipse + Nosferatu** (not Fenrir), AI 3/3. Wyvern Riders L11 (15,2) Steel Lance, (17,2) Javelin. Archers L9: Iron (12,8), Steel (18,8), Longbow (13,16) and Steel (8,16) (AI 28: move to a firing spot; vanilla notes one uses the eastern ballista); Sniper L2 promoted Steel Bow (11,16) (AI 28). Knights L9: Poison Lance (4,7), Javelin (6,7), Poison Lance + **Antitoxin** (10,3), Iron (13,6), **Horseslayer** (12,9), Steel (11,9), Iron (12,14). Troubadours L15: **Sleep + Mend** (10,4); **Silence + Physic** (18,14). Mages: Thunder (14,11), Fire (8,12), Thunder (20,14), Thunder (12,4) (AI 0/0: walks at you). Thieves: L10 **Lockpick** (18,6) AI 16/5 (loots); L15 **Door Key** (5,7) AI 16/5; L15 **Chest Key** (9,14) AI 0/5 (fights); L20 ×3 Iron Sword (10,0), (8,0), (6,11) AI 16/5 (run). No General, no Druid generic. HMB +7. 27 units, as rom-enemies.
- Lockpick Thief loots the south-east room on turns 2–3, Dragonshield first, then Eclipse (vanilla S005); only he loots.
- Sleep/Silence range half the user's Magic (vanilla rule; BT staves unchanged except rank renumber, rom-data).
- Fog: table 4, opening `VCWF 2` → open item "Fog in Dread Isle and 19xx" attached to `hh-14-ch19xx-prepare-a-glimpse-in-time` as `verify`.
- Coverage: `chapter-hector-19xx` on the clear step.

## Route decisions

- Team: lords + Matthew + Erk, Canas, Lucius, Priscilla (Kenneth feed; magic for Knights and Wyverns). Marcus, Sain, fliers left out (Horseslayer, bows).
- Branch tallies at this prep screen: lords ~40 after the map (planning figure: 50 needed at the end of Ch 23/23x, four or five maps later); casters lead the fighter group (Bartre included) by 5+ levels gained (planning margin, as vanilla hh-21 used).

## Gaps

- Fog vision (verify).
- Ballista tiles not read (map objects); the step keeps to "firing spots" and Select.
- Teodor's BT stats not computed; forecast-based plan.
