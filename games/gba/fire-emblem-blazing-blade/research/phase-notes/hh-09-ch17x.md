# Phase notes: hh-09-ch17x

Research pass 2026-12-11 (local only). Sources: S001 The Port of Badon (Hector Hard tabs: chapter data, enemy list, reinforcements); S005 Update-22 (Hector Hard 17x); decomp `src/events/ch15.c` via h1-05/e1-04 notes; decomp `src/playerphase.c` (local capture `cap/decomp/src_playerphase.c`). **Reuse:** `h1-05-ch17x-ch18.md` (Chapter 17xH section) and `e1-04-ch16-ch16x.md` (16xE map, trigger zone, villages, the settled "What Mooncalves!" section) hold unless listed here. Only Hector Hard differences are recorded.

Run 3 context: branch set B (Linus at 24H: lords' combined level ≥ 50; Kenneth at 27H: Erk + Serra + Priscilla + Lucius EXP earned in this tale ≥ Guy + Dorcas + Bartre + Raven). Canas, Marcus, Oswin, Sain, Kent, Florina, Dart etc. are not counted by either check.

## Chapter 17xH (Hector Hard)

- Objective/loss as Normal: talk to Fargus (or end an enemy phase on the tile right of him); loss if a lord dies **or Fargus is fought** (S001 HH tab).
- **Deploy 1–6** (+1 Canas after recruit). **21 enemies + 4 reinforcements** (S001 HH chapter data). S005: "Units Allowed: 6".
- Villages, vendor, inn, arena, north path and the south-west trigger zone: as h1-05/e1-04 (S001; S005 Update-22 lists the same five villages: Canas top-near, Devil Axe bottom-near, Short Bow top-middle, Lancereaver top-left, Sleep staff above the pirate formation).
- **Fargus HH: Berserker Lv 18, HP 61–63, Str 26–27, Skl 16–17, Spd 15–16, Lck 15, Def 18–19, Res 17–18, Silver Axe**; doesn't act; Game Over if fought or defeated (S001 HH).
- **Dart HH:** Pirate Lv 8, 38 HP, Steel Axe, Hand Axe; doesn't act (S001). Never attack him (retreats, never joins; needed for Geitz).
- **Enemies HH (S001):**
  - Pirate Lv 17 ×1 Killer Axe + Vulnerary; Pirate Lv 17 Devil Axe + Vulnerary; Pirate Lv 17 Hammer (all: HP 32–38, Str 13–16, Spd 10–13, Def 4–6, Res 1–4). Wait for the trigger.
  - Pirate Lv 17 **Swordslayer** and Pirate Lv 17 **Halberd**: attack anyone in range without the trigger.
  - **Archer Lv 17, Killer Bow** (HP 30–35, Str 9–13) — Hector Normal had Lv 8. Wait for the trigger.
  - Mage Lv 15 Elfire + Vulnerary (Res 7–10); Shaman Lv 17 Nosferatu (Res 9–12).
  - Weak pirates: Lv 5 Iron Axe ×1; Lv 4 Iron Axe ×9; Lv 4 Hand Axe ×1.
  - Reinforcements: Damian (Paladin Lv 5, HP 37–38, Str 13–14, Def 14–15, Res 13–15, Steel Sword + Steel Lance), Cavalier Lv 5 (Iron Lance), Troubadour (Heal), Nomad Lv 5 (Iron Bow) from the south (S001). S005: they spawn-move one turn after you trigger the crew, not on a fixed turn ("I did not know that he spawn-moves").
  - Steals: Vulneraries from two Pirates and the Mage (S001 item data).
- Pirates' Res 1–4: Canas (Flux) is the natural killer (S005: "damage per hit for an un-leveled guy fighting a massively leveled one"; 67% hit on a forest pirate). S005 lost Lowen to a crit on turn 1 of attempt 1: keep weaker units out of the elite pirates' reach.
- S005's opening: aggro immediately from a position of strength (Sain on the forest by the elite pirates), Raven cleans the weak north pirates, Canas + Eliwood kill the Swordslayer pirate; Lyn's Mani Katti vs Damian.

## "What Mooncalves!" on Hector Hard

- Settled method (e1-04 notes, V26): a literal kill; Game Over follows. Fargus doesn't move; Silver Axe range 1; chip from 2 tiles with Javelins/Hand Axes.
- HH numbers: Def 18–19, HP 61–63. Marcus (Str ~15–16) + Javelin (Mt 6) = 2–3 per hit → about 21–31 hits. Hector (Str ~13) + Hand Axe (Mt 7) = 1–2. Many turns: Fargus's tile never changes and nothing else is alive, so it's safe, just slow.
- **Suspend behaviour (decomp `src_playerphase.c`, lines 8–11 and 518–523):** the game writes the suspend save at the start of each player phase (`PlayerPhase_Suspend`) **and after every action** (`WriteSuspendSave` when an action other than Wait completes). So "Suspend, then Resume later to undo the attempt" does **not** work: Resume continues from the last action. The only way to undo the attempt is to reload the chapter (Restart Chapter on the run's file). Coordinator rule (2026-12-11): after a death or this Game Over, Restart Chapter on the run's file; h1-05 now ends its Fargus step the same way.
- hh plan: clear the crew, visit the villages, then do the chip attempt; when Fargus falls the Game Over returns to the title; choose **Restart Chapter** on the run's file and replay 17x (second time: no attempt, talk to Fargus). Skippable without Plus if Run 1 or 2 already unlocked it. With FE7 Plus, Run 3 (Run B) is the first file that reaches 17x before Run C (eh), so it's required there.

## Coverage

- `recruit-canas` + `dark-scholar`, `commander-of-the-pirate-armada`, `what-mooncalves`. All three earned in Runs 1 and 2 without Plus.

## Open questions

- None that change the plan. Damian's arrival is tied to the trigger in S005 (HH); plan assumes "the enemy phase after the trigger" and keeps everyone ready either way.
