# Phase notes: e27-valni (optional Valni before Darkling Woods)

Written 2026-12-10, Stage 4.

## Sources
- RF-14 (tower opens on Lunatic in the scene before Darkling Woods), RF-C2 (author's "final chapter" wording; consistent), RF-63 (random monster rows, Valni 1 armory Windshear + vendor Master Seal), RF-64 (Valni 8 Dioltach, Black Gem, two Lv 20 legendary heroes on turn 1), RF-66 (chests randomized), RF-B7/B8 + RF-28 + device-compat RF-DC3 (black screens; save, copy, test).
- `source-notes/rom/valni-floors.txt`: fixed units per floor (Elder Bael F3, Gwyllgi F4, two Chest Key Entombed F5, Chest Key Bonewalker F6, Deathgoyle/Arch Mogall/Gargoyle pairs F7, two Cyclopes and a Shadowshot Gorgon F8).
- Slot plan: slot 2 = Ephraim-route copy (e11), so the spare copy goes to slot 3. R3 = Reset Content (00-setup).

## Decisions
- Done condition is a planning target (every final-map unit promoted, promoted level 10+), or floor 8 cleared. Dioltach's coverage stays with cc03 (boss-valni-dioltach); floor 8 here is optional.
- RF-C2 (timing) stays a play check in to-confirm; the phase text states the code's timing.
- No verify flags.
