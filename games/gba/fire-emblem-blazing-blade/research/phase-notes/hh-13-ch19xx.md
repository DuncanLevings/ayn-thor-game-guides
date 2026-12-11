# Phase notes: hh-13-ch19xx

Research pass 2026-12-11 (local only). Sources: S001 A Glimpse in Time (Hector Hard tabs, boss data, item data); S005 Update-26 (Hector Hard 19xx); decomp `src/events/ch19.c` (`Units_Ch19_InitialHectorHard`, `EvList_Ch19_Location`, player lists). New chapter for the route (no earlier phase played it).

## Chapter 19xxH (Hector Hard)

- Opens only if Kishuna was killed in 19xH and Nils reached Lv 7 in Lyn's tale (S001 Side quest). Hector's tale only. Objective: defeat Teodor. **Deploy 1–8; 27 enemies; no reinforcements** (S001 HH; S005 "no enemy reinforcements whatsoever"). **Fog of war.** Decomp Hard player list pre-places Eliwood, Hector, Canas, Sain, Priscilla, Florina, Matthew, Guy (the player chooses in preparations).
- **Teodor HH:** Druid Lv 17, HP 31–33, Mag 18–20, Skl 16–17, Spd 13–14, Lck 3, Def 9–10, Res 19–20; **Eclipse** (range 3–10, halves the target's current HP, hit 30; Wt 20) + **Nosferatu** (S001; decomp `DARK_ECLIPSE, DARK_NOSFERATU`). On the throne at the room in the north (decomp (16,1) area). With Eclipse equipped his attack speed drops to about 1 (S005: "slows him to speed 1 and dodge 5 (plus his throne)"). He switches to Nosferatu for 1–2 range: Nosferatu Mt 10 + Mag 20 vs low Res can kill and heals him. S005: hit him while he has Eclipse equipped (i.e. after he's used it on the enemy phase), kill in one round.
- **Enemies HH (decomp + S001):** 2 Wyvern Riders Lv 11 (Steel Lance; Javelin) in Teodor's room; Archers Lv 7 (Iron, Steel, Longbow, Steel), one goes to the eastern ballista; Sniper Lv 2 Steel Bow; Knights Lv 7: Iron Lance ×2, **Horseslayer**, **Poison Lance** ×2 (one with **Antitoxin**, steal), Steel Lance, Javelin; Mages Lv 7 Thunder ×3, Fire; **Troubadour Lv 15 Sleep + Mend**; **Troubadour Lv 15 Silence + Physic** (south-east); **Thieves Lv 20** (Spd ~20) ×3 with only Iron Swords; Thief Lv 10 **Lockpick** (Spd ~13–17); Thief Lv 15 **Chest Key**; Thief Lv 15 **Door Key**.
- **Chests (decomp CHES):** **Dragonshield** (Def booster) and **Eclipse** side by side in the south-east room; **Talisman** (Res booster) alone in the north-west. Doors: several (decomp DOOR list).
- Thief behaviour (S005): only the Lockpick thief loots — he opens the south-east chests on turns 2 and 3, **Dragonshield first**, then Eclipse; Matthew is faster, so steal the Dragonshield from him, then kill him for the Eclipse (drop). The Chest Key thief fights instead of looting. The Lv 20 thieves in the top room carry no keys and leave by the north-east stairs; they don't attack. Matthew is the only way to the Talisman (S005).
- Sleep staff Troubadour: S005's main danger ("could take out one of your best soldiers"); no Restore in hh yet (Restore comes from a 21H village). Kill her early. Silence only matters to magic users.
- Don't carry Vulneraries into thief reach: S005 deliberately gave no one items the thieves could steal.
- S005 team: Hector, Matthew, Sain, Florina, Fiora, Canas, Raven, Dorcas (Hammer); Sain down the southern hallway with a Javelin; Florina's Heavy Spear for Knights; Hector killed Teodor. Torches: thief + Torch.
- Achievement `nulmag`: clear A Glimpse in Time (V21). Hector-Hard only content → full required step regardless of earlier runs.

## Branch notes

- Lords take Teodor and the Wyverns where possible (Linus). Canas isn't counted by Kenneth; Erk/Serra/Priscilla are.

## Open questions

- Exact landmarks of the start (S005: "bottom hallway", troops "come through the left door"). Plan uses room-level landmarks only.
