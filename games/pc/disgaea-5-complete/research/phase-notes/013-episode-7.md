# Phase research pass — 013-episode-7 (2026-12-07)

Sources read today [S10]: Gamer Guides Episode 7 walkthrough (two fetches, verbatim), Nine-Tails class page, Netherworld Services, Overlord Recruitment Maps ("The Dragon Overlord"), Armor (Treasures table), Weapons, Item Rank Chart, Battle Basics, Geo Effects, Thief class page. Local: stages.md, quests.md, R04 reply (F1.27, F1.53, F1.84, F1.117), decoded game strings (slall.txt, qe.txt).

## Start of episode
- Netherworld Edit Shop opens at the start of Ep 7 (GG, R04 F1.27); edits the base and NPC placement.
- Base chests (GG): stairs by the Interrogation Room; by the Data and Memories NPCs; by a bed behind the Hospital NPC.
- Strategy Assembly bill once per episode as before.

## Summoning your Netherworld
- Game string: "Summon your Netherworld and fight the enemy's. (Uses 1 Bonus Gauge bar.)". It sits among the unit-command help strings (next to Magichange and Overload) → step says pick a unit and choose the command.
- GG Ep 7: replaces the map's Effect with yours, or none if you have none equipped; GG tips use it on Bloody Quicksand (Accuracy −20%). Achievement "Netherworld in My Pocket" = first summon (coverage.json). Placed on 7-1 because that map has a harmful Effect.
- Handbook 17 previously said the Edit Shop picks an Effect and the summon covers part of the map: not sourced, rewritten.

## Nine-Tails ("Colla-tail-ral")
- Game text: requirement label "Secret Treasure" (French "Emblème"); R04: Secret Treasure (Emblem) ×1; GG: any Treasure-type equipment (example Testament).
- GG Armor page Treasures: Imperial Seal R4, Dark Rosary R8, Devil Ring R12, Feather Token R16 … Testament R32.
- No source says a base shop sells treasures (CD5E's shop adds Emblems, mods.md) → step checks the bag, else saves for later; Item World/Bonus Gauge drops per GG Item Rank Chart (equipment in general).
- Drumdawn holds a Feather Token (GG Overlord page). Thief's Snag Item at Lv 40 steals equipment; Thief Skills doubles steal rate (others max 50%, Thief up to 99%) (GG Thief page). Offered as an option, not required.

## Maps
- 7-1 to 7-5 rosters: GG matches stages.md (A). Strategy points from GG: Coral/Onyx Knights' guard (up to 3 hits a turn while defending), Snipers range 8, Mischief Stone 4 panels, Matango −20% to adjacent females, 7-3 Enemy Boost +50% / Recovery 20% panels and Messenger reinforcements, Logan/Wrestler throw chains, 7-4 fight order, 7-5 Overload after the rest fall.
- GG's 7-3 symbol table is internally odd (Null = Recovery 20%), so the step names only the effects, not colours.
- One Time Bonuses for Ep 7 maps: not in GG; left out (not a 100% item).
- 6-6: GG lists Chunin ×3, stages.md A ×4 → step says 4 (two sources earlier); Exorcists first, Feint Chunin from range, Drumdawn twin attacks if stationary, Feather Token +20%. Quest #004 after #003 (R04 F1.84). Placed after the boss: one-time map that stays until cleared (stages.md), so not missable.

## Episode12 follow-up (2026-12-07)
[S63] explicitly places Summon in the global battle menu (PS Triangle / Xbox Y). Replaced the earlier inference that it was a selected unit command; handbook17 updated too. The one-bar cost and effect replacement remain confirmed.

## Audit fixes (2026-12-07) [S73]
- OTBs (Draken70): 7-1 Dark Orb, 7-2 Bewitched Axe, 7-3 Target Lock, 7-4 Spirit Muscle, 7-5 Devil Ring. Secret Treasure OTBs for Colla-tail-ral: 1-5, 3-5, 7-5.
- 7-3: one Messenger a turn for five turns (RenamonFOX, godzillahomer); RenamonFOX geo puzzle added.
- 7-4: 2 Coral + 2 Onyx Knights; the Onyx Knights Magichange onto an Orc Captain and a Set (godzillahomer).
