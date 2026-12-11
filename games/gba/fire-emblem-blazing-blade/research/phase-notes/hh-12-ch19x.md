# Phase notes: hh-12-ch19x

Research pass 2026-12-11 (local only). Sources: S001 Imprisoner of Magic (Hector Hard tabs, boss data, Kishuna section); S001 Side quest / A Glimpse in Time (19xx condition); S005 Update-25 (Hector Hard 19x, Kishuna killed on turn 11 by a Sain crit after ~10 restarts); decomp `src/events/ch18.c` (unit lists, TURN/AFEV events), `src/eventcall.c` (`sub_0807A0BC` = Kishuna-dead check), `include/constants/characters.h`. **Reuse:** `h1-06-ch19-ch19x.md` (19xH Normal: map, ruin, fort mages, Kishuna's guard layout) holds unless listed here.

## Chapter 19xH (Hector Hard)

- Objective: Hector seizes Aion's gate (far west). **Deploy 1–8**; Hector forced (S005 lists him as the only required unit). **30 enemies + 16 reinforcements** (S001 HH).
- **Aion HH:** Sage Lv 4, HP 33–35, Mag 13–15, Spd 13–14, Lck 9, Def 6–7, Res 17–19; Elfire, **Bolting** (3–10 range), **Silver Card (steal, Hard only)** (S001; sf item locations: the game's only Silver Card). On the gate (avoid +20, Def +3). While Kishuna is on the map Aion has **no usable weapon**: no counter, and he dodges with full Spd (S005). After Kishuna dies or leaves, Bolting works again.
- **Kishuna HH:** Magic Seal Lv 1, **HP 51–53**, Str 1–3, Skl 1–2, **Spd 25**, **Lck 0**, **Def 13–14**, Res 1–2, no weapon (S001). S005: "avoid of 50", "14 def and 52 HP", "nothing and no one can double him". No counter. Lck 0 → crit chance against him = weapon crit + Skl/2 (+15 for Swordmaster), nothing subtracted.
  - Appears on the **turn-3 enemy phase** (or at once if Aion dies first), at the north-west fort area a few tiles north-east of Aion's gate, with four guards: **Morph Knights Lv 15** north and south (HP 29–35, Str 10–15, Def 13–16, Res 2–6, Silver Lance + Javelin) and **Morph Snipers Lv 15** east and west (HP 40–50, Str 15–21, Spd 10–16, Def 8–13, Silver Bow, range 2 only). Guards don't move while Kishuna stays; they attack what's in reach (S001; S005 "a huge level knight with a javelin and a silver axe [sic]" — S001 says Silver Lance).
  - Seal: no magic or staves inside it, for either side (S005 "Kishuna makes healing impossible in a big area").
  - **Leaves:** decomp ch18.c `TURN(0xC, …, mode 4)` → on Hector Hard he leaves on the **turn-12 enemy phase** whether or not Aion is alive (S001's "if Aion is not defeated" doesn't match the script; the leave script only checks whether Kishuna is dead). He also leaves on the enemy phase after he's attacked and survives (flag 0xB). So the kill must happen in **one player phase, turn 12 at the latest**.
  - Killing him + Nils Lv 7 in Lyn's tale (l3) opens 19xxH (S001 Side quest). After the clear the game asks whether to go on; answer Yes.
- **Guard-safe tiles (geometry from the guard layout):** the tile directly beyond each Sniper (in line, away from Kishuna) is 1 from that Sniper (a Silver Bow can't hit at 1) and 3 from every other guard → nothing hits back or attacks there. The tile directly beyond each Knight is in reach of that Knight only. Snipers can be killed for free; Knights one at a time. Check red ranges in game before stepping in (terrain around the fort may block some tiles).
- Effective vs the Morph Knights (armour): Heavy Spear (16H), Hammer, Rapier (Eliwood), Armorslayer. Not the Wolf Beil (horseback only). Under FE7 Plus effective weapons triple.
- **Other enemies HH (S001):** Pegasus Knights ×6 **Axereaver** from the north-west/north; Knights (Iron/Steel Lance, Javelin), Mages (Fire/Thunder/Elfire), Shaman Lv 10 Nosferatu; Brigand reinforcement (Swordreaver; drops it) walks to the ruin (Goddess Icon; decomp ITGV ITEM_BOOSTER_LCK); more Brigands from the south-west corner turns 1–2; Fire + Thunder Mages at the two north-east forts by the start turns 8–12. All except Kishuna's group stop when Aion dies. Drops: Fire (a Mage), Swordreaver (Brigand).
- S005 team: Hector, Eliwood, Lyn, Matthew, Canas, Sain, Florina, Fiora; fliers ferry sword users over the central mountains; Canas handles the eastern Knights and Mages; it took until turn 11 because Kishuna's guards and Aion were slow. Bring the heaviest weapons. S005 lost Eliwood on a mountain to Aion + mages turn 1 (0.01% case): stay out of Bolting range until the seal is up.

## Kishuna one-turn kill: numbers

Assumed stats at 19xH (base stats + average growths for the levels S005's team had; the forecast in game replaces these): Marcus Str 16 Skl 16 Lck 10; Hector Lv ~15 Str 15 Skl 10 Lck 7; Sain (Paladin via the 17H Knight Crest) Str 15 Skl 10; Lyn Lv ~15 Str 11 Skl 20; Eliwood Lv ~14 Str 11 Skl 12 Lck 12; Oswin Str 15 Skl 9.

Against Def 14, avoid 50 (no terrain bonus per S005's "avoid of 50"):
- Marcus, Silver Lance: 16 damage, 62 shown hit, 8% crit.
- Hector, Silver Axe (needs axe A): 16, ~43%; or Wolf Beil: 11, ~48%, 10% crit.
- Sain, Silver Lance (lance A) 15, ~50%; Steel Lance 11, ~45%.
- Lyn, Killing Edge (17H thief): 6 (18 on a crit), ~60%, ~40% crit.
- Eliwood, Steel Sword 5, ~55% (Silver Sword if sword A: 10).
- Oswin, Steel Lance 11, ~40%.
- Guy as Swordmaster (Hero Crest) with the Killing Edge: 7 (21 crit), ~62%, ~55% crit.
- Fliers' Javelins: 1–3 damage — worthless; use Florina/Fiora as **rescuers** instead: after a melee attacker strikes from an adjacent tile, a flier Rescues him and flies off (mounted units keep moving after Rescue), freeing the tile for the next attacker. Four adjacent tiles + two rescues = six melee strikes.

Monte Carlo (2RN true hit, crits ×3; scratch script, 300k trials) on 52 HP: baseline six (Oswin, Sain Steel, Eliwood Steel, Hector Wolf Beil, Marcus Silver, Lyn Killing Edge) ≈ **20%**; with Hector Silver Axe ≈ 22%; with Sain Silver Lance ≈ 28%; Guy Swordmaster in place of Eliwood ≈ 37%. All eight attacking with no rescues ≈ 22%. **Honest expectation: one try in three to five.** Each failure = Restart Chapter (no mid-map saves on GBA; the suspend is rewritten after every action, so it can't undo the strike). S005 needed ~10 restarts in total on this map.
- Plan therefore keeps the pre-strike turns quick and repeatable: Aion killed while sealed (no counter), guards from safe tiles, strike as soon as the four guards are dead.
- Kill EXP: Kishuna and the guards are big EXP; lords/Lyn/Marcus/Sain/Oswin don't affect the Kenneth check (Guy does).

## Coverage

- `aion-of-aeons` (earned Runs 1–2 without Plus). Kishuna step opens 19xx (`nulmag`, required HHM).

## Open questions

- Kishuna's exact tile terrain: S005 reports avoid 50 (= Spd ×2 + Lck), so no terrain bonus; the forecast confirms in play. Not a verify.
- Whether every tile around Kishuna is walkable: unknown from sources; the plan uses rescue to free tiles and tells the player to check.
