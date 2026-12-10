# Phase notes: e08-serafew (Serafew district) and handbook 14

Written 2026-12-10, Stage 4.

## Sources
- Dump R/3b (units, talk/village/shop lists), maps/3b, event group 203 talk list read from R-S02:
  - Villager pid 0x80 (centre road) → script 0x121C70C: gives item 0x06 **Steel Blade**, free, once (flag 0xB1). Texts 0x1061/0x1069.
  - Child pid 0x81 (bottom-left) → 0x11F9DD8: prompt 0x1198, checks and takes 1,000 G, gives item 0xEF **Balmthorn**, once (flag 0xB2). Confirms RF-44; the Steel Blade is the other villager's gift.
  - Mina (pid 0x36) prompt 0x11BA, free; Zenald (0x0C) prompt 0x11B3, 3,000 G, then tome choice (Shine/Thunder/Miasma, text 0x11B9). Eirika→Seth talk is text only.
  - House (village tile, left of centre) Pure Water; vendor top-right (Fire, Flash, Flux, Cure, Vulnerary); armory bottom-right (iron weapons).
- District controls: help text 0x1052 (D-Pad, A, L → Yes or the town gate), 0x1053 (Enter District).
- R-S03 Shops tab: "Serafew (World Map after 5x/5xx)", same district contents (Steel Blade villager, Balmthorn child 1,000 G, Pure Water, Mina, Zenald 3,000 G).
- FEU #485: a player past the window couldn't get Zenald → treated as missable before Ch 6.
- Zenald dark rank C (wr 71) → Miasma (rank C) usable at once. Balmthorn: item 0xEF, Mt field 15 (heal), 0 uses (never breaks); help texts 0x1191/0x1195 say it lowers Def/Res; duration not read, step tells the player to check after first use.

## Handbook 14
- Adapted from the base pack's world-map topic where Reforged is unchanged (skirmish bands, Retreat clears; RF-68 same groups). Reforged-specific: districts (RF-29, RF-34, RF-35, R-S03 opening points), Lunatic Valni timing (RF-14), fishing odds (RF-35), shrine/smith (RF-35, changelog). Party-leader off-screen report (RF-35) included as a habit.
