# Phase notes: eh-19-ch26x

Research pass 2026-12-12 (Stage 4), Run 1 Eliwood Hard, Chapter 26x Night of Farewells (hack chapter 0x26). Base: vanilla `eh-11-ch26-ch26x` (Ch 26x steps) and vanilla notes `eh-11` → Chapter 26x (seize, start, throne, bridge timetable, islands and chests, steals, reinforcement turns, Sonia). Lightning facts: chapters.md row "28x Night of Farewells", rom-enemies 0x26 (EH), the EH unit dump (chapter 0x26, read 2026-12-12), rom-data §3, §4, §5a, §5b, §6, rom-events §1 (28x rule), §4, §5 (deploy).

## Checked per step

- **jaffar-joins** (collects `recruit-jaffar`)
  - Deploy **12** on Hard (rom-events §5: 11 → 12), counting the forced Eliwood and Nino (vanilla), so 10 picks; Jaffar joins on turn 1 at the start (dump turn-1 group; the group's level byte is 5 in both ROMs, unchanged; vanilla says he keeps his Ch 26 unit). Merlinus can't deploy (vanilla).
  - Second **Heaven Seal** (given to Eliwood after Ch 26, eh-18 notes): used here on the other lord at Lv 10+ (rom-data §6).
  - Bridges: event commands identical (rom-events "Evidence"), so the vanilla timetable stands: changes on turns 2, 3, 5, 7, 8, 10, 12, 15, 20; most return for good on turn 22; the two north-west vertical bridges never return.
- **island-chests** (collect)
  - Chests unchanged ids (rom-events §4): Fenrir, Thor's Ire, Recover (north-east island), Speedwings (southern island).
  - North-east island (dump): **Sniper L8 Silver Bow**, Wizards Thunder ×2, Shaman Nosferatu, Pilgrim Divine; **Dracoknight** (Steel Lance) + two Wyverniers just south. Southern island: **Wayfarer** (Silver Bow, Steel Sword) on the Speedwings chest.
  - Steals (dump): Bishop **Angelic Robe** (also Divine, **Berserk**); Champion **Light Brand + Blue Gem**; Cavalier **Poison Sword + Antitoxin** (north edge; Cavalier is sword-only in this hack). Vanilla's Poison Lance became a Poison Sword.
  - Thief reinforcement (turns 10–12) carries only a Steel Knife: no key.
- **defeat-sonia** (boss, collects `chapter-eliwood-26x`)
  - Sonia: Sage L10 (+5 hidden), **Bolting, Fimbulvetr, Ocean Seal (drops)**, throne, never moves (dump). Mag base 15, growth 50 (rom-data §5b). Both tomes hit Res. Sage class Spd 5 base (rom-data §4) and heavy tomes: she's slow; R gives the numbers.
  - **Ocean Seal** (the old Fell Contract slot, renamed) promotes Barbarians, Pirates and both Thief classes (rom-data §6). Assassin keeps steal and the thief attribute (rom-data §4 attrs), so promoting Legault keeps his Steal and Lockpick use.
  - Army (dump): south of the start Wizard **Bolting + Elfire** and Sage Elfire + Physic; north-centre Druid Luna + Physic, Bishop (Berserk), Champions (Light Brand; **Armorslayer**), Pirate **Bolt Axe**; centre Generals ×2 Silver Lance; north edge Paladin Silver Lance, Cavalier Poison Sword, Pirates Swordreaver and Hand Axe; south-centre **Dracoknight Silver Lance** + two Wyverniers (move from turn 8, vanilla CHAI event, events unchanged); south-east Pirates **Compact Axe** and **Devil Axe**, Myrmidon Lancereaver, Mercenary Poison Sword, Wyverniers; throne flanked by two Wyverniers, two more south of it.
  - Reinforcements (dump, EH, same turns as vanilla): T2–3 north-west stairs by the start: Jouster **Ridersbane**, Nomad Steel Bow, Cavalier Slim Sword; T2–4 and T10–11 middle northern stairs: Jouster, Pirate, Pegasi; T8–9 Mercenary (Poison Sword) south stairs; T8–11 Nomad + Jouster south-west stairs; T10–12 Wyvernier + Thief north; T12–14 Pirates (**Hammer**, Iron Axe) south, Shaman + Nomad south-east. All stop when Sonia dies.
  - Bows ×3 against Wyverniers, Dracoknights, Pegasi (rom-data §3); enemy bows ×3 against your fliers; Ridersbane ×3 against horseback; Hammer and Armorslayer ×3 against armour, Great Lord included.

## Decisions

- Picks (10): Ninian, Legault, Fiora (Delphi Shield, carries Legault), Heath, Pent (Restore, Physic), Canas (Luna), Harken, Hector, Louise, Guy (Zanbato). Jaffar joins free.
- Ocean Seal user: Legault (he has been on every map and holds the Member Card; the seal doesn't touch his items). Matthew can take the Ocean Seal dug up in Ch 22 when he reaches Lv 10.

## Gaps

- None that change what the player does.
