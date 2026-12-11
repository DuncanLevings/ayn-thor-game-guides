# Phase notes: l1-01-prologue-ch1-ch2

Research pass 2026-12-10 (S001 chapter pages A Girl from the Plains, Footsteps of Fate, Sword of Spirits, plus Difficulty and Fire Emblem: The Blazing Blade; S002 parts 1–3; S003 Recruitment, Starting Items, The Tactician, Item Locations, inventory pages; S005 Update-01 and -02; V21 RetroAchievements paste). Local sources only.

## New game: tactician profile

- A tactician profile is made before the Prologue. It's compulsory for Lyn's tale; Eliwood's and Hector's tales can skip it (S003 The Tactician; S002 part 1).
- Name: no gameplay effect; default "Mark" (S003 The Tactician; S001 game page).
- Birth month sets the tactician's affinity (US chart): Jan Light, Feb Ice, Mar Wind, Apr Thunder, May Wind, Jun Anima, Jul Fire, Aug Dark, Sep Fire, Oct Anima, Nov Ice, Dec Thunder. The Japanese blood-type setting isn't in the US release (S003 The Tactician).
- Gender: only changes how characters address the tactician (S003 The Tactician).
- Tactician stars: chapter rank adds points at each chapter end (E 0, D 1, C 2, B 3, A 4, S 5); one star per 12 points, 10 max. Each star gives every playable unit +1 critical evade; units whose affinity matches the tactician's also get +1 hit and +1 avoid per star (S003 The Tactician).
- S003 says the claimed +5% growths for a matching affinity is a myth (S003 The Tactician).
- Tactician presence also matters later: Afa's Drops at the end of 22E/23H (or its side chapter), and the epilogue version (S003 The Tactician). Not a Lyn's-tale concern.

## New game, tactician and options (research 2026-12-10)

- Tactician profile fields: name (default "Mark", no gameplay effect), birth month (sets affinity), gender (only changes how characters address you) (S003 The Tactician). The msg table also has a blood-type label (JP leftover); the US game uses month only (S003 note; S014 msg.h).
- Month → affinity (US): Jan Light, Feb Ice, Mar Wind, Apr Thunder, May Wind, Jun Anima, Jul Fire, Aug Dark, Sep Fire, Oct Anima, Nov Ice, Dec Thunder (S003).
- Affinities (FEW character infobox `affin=`, fetched 2026-12-10): Hector thunder, Eliwood anima, Lyn wind, Oswin anima, Matthew wind, Serra thunder, Florina light, Marcus ice.
- Choice for the guide: Run 1 (Eliwood's tale) June → Anima (Eliwood, Oswin). Hector runs: April → Thunder (Hector, Serra). Lyn Hard S-rank run: March → Wind (Lyn, Matthew). Bonus is +1 hit/avoid per star for matching units (SYS-02); minor, so any month is fine.
- Options menu labels (S014 include/constants/msg.h): Animation, Terrain, Unit, Combat, Subtitle Help, Autocursor, Text Speed, Game Speed, Music, Sound Effects, Window Color, Autoend Turns (plus Unit Color / Show Objective / Controller labels). Values: ON/OFF, Slow/Norm/Fast/Max, Solo; Combat Info window basic/detail/off. Animation help texts: with/without backgrounds, off, per unit (Solo).
- Select toggles Subtitle Help only in Lyn's tale on Normal (S014 playerphase.c: chapterModeIndex 1 and not Hard).

## Prologue: A Girl from the Plains

- Objective: seize the gate. Loss: Lyn dies, which can't happen on Normal (S001). Map is 15×10 (S001).
- Units: Lyn only (Lord, Lv 1, 16 HP; Iron Sword, 2 Vulneraries), from the start (S001; S003 Starting Items).
- Enemies: 2 total. One Brigand (Lv 1, 20 HP, Iron Axe) and the boss (S001).
- Boss Batta: Brigand Lv 2, 21 HP, Str 5, Skl 1, Spd 3, Lck 2, Def 3, Res 0, Iron Axe. Doesn't move; stands on the gate, which is the seize tile (S001). S002 calls the seize tile a hut; S001 says gate.
- No villages, chests, shops or drops (S001).
- Normal: a fully scripted tutorial (movement, attacking, Vulnerary use, seizing). Every player gets the same result and Lyn can't die (S001). S002 part 1 shows the order: the Brigand comes to Lyn and dies on turn 2, Lyn uses a Vulnerary on turn 3, Batta is fought on turn 4 and dies to a scripted critical, then Lyn seizes. A seize tile or fort heals a little HP at the start of a turn (S002 part 1).
- **Freeze bug (Normal):** resetting during the player phase after Batta dies, while Lyn is starting to talk, freezes the game when it resumes and Lyn vanishes from the map (S001 Trivia). Matters for the zero-loss soft-reset rule: don't reset in that window.
- Hard: no tutorial; a loss is possible. The map is simple. After a hard power-on the GBA RNG always starts at the same point, and S001 gives a fixed sequence from that state that has Lyn dodge Batta and level from the kill (S001 Strategy). Whether that counts as an allowed method is an owner question (see Open questions).
- Hard enemy stats: Lyn's tale has no visible Hard stat boost; the hidden +3 level modifier only applies in Hector's tale (S001 Difficulty).
- Funds: none found. Lyn's starting items are worth 1,060 G (Iron Sword 460, Vulnerary 300 ×2; S003 inventory pages).

## Chapter 1: Footsteps of Fate

- Objective: rout the enemy. Loss: Lyn dies (S001). 15×10 map; 3 allies, 5 enemies (S001).
- Joins from the start: Sain (Cavalier Lv 1, 19 HP, Iron Lance) and Kent (Cavalier Lv 1, 20 HP, Iron Sword, Iron Lance, Vulnerary) (S001; S003 Recruitment, Starting Items).
- Enemies: 2 Lv 1 Brigands, 2 Lv 2 Brigands, boss. All Iron Axes. The southern Lv 1 Brigand attacks anything in range, otherwise steps into the forest just west of it on turn 1; the eastern Lv 2 Brigand attacks anything in range (S001).
- Boss Zugu: Brigand Lv 4, 23 HP, Str 6, Skl 2, Spd 4, Lck 0–1 (S001 table 0, boss box 1), Def 4, Iron Axe. Doesn't move (S001). Sits in the top-right corner of the map (S005 Update-01).
- No villages, chests or shops (S001).
- Normal: scripted for the first three turns (S001; S002 part 2). Turn 1: Sain lances the nearest Brigand and misses, then receives an Iron Sword; Kent attacks (weapon-triangle lesson); Lyn kills it. Turn 2: Sain misses a Brigand standing in a forest (terrain lesson); Kent wounds it; Lyn moves into a forest. Turn 3: Lyn trades Sain a Vulnerary and he uses it (trade lesson). Free play from there (S001).
- Normal item: Sain's Iron Sword arrives after his first attack (S001 Item data, "Normal mode only"). S002 part 2's dialogue has Kent hand over his spare blade. Whether it's a new item or Kent's own is unclear (see Open questions).
- Hard: no script, and Sain gets no Iron Sword. Kent can trade his Iron Sword to Sain. Expect 4–5 turns: Lyn takes the southern group; Sain and Kent take the northern Brigands and Zugu. At base stats Sain needs +1 Str to kill Brigands in two hits and Kent +1 Spd to double them (S001 Strategy).
- Funds: none to collect. Joining items are worth 1,480 G (Sain 360; Kent 460 + 360 + 300), plus 460 if Normal's sword is a new item (S003 inventory pages).
- S005 Update-01: Zugu never moves, so it's safe to clear his escorts first and then surround him.

## Chapter 2: Sword of Spirits

- Objective: seize the throne. Loss: Lyn dies (S001). 15×10 map; 3 allies (Lyn, Kent, Sain), 6 enemies (S001).
- No new units (S001; S003 Recruitment).
- Layout (S001; S002 part 3; S005 Update-02): the party starts west of a shrine. Three houses sit to the south, in the bottom-left corner. The shrine's main entrance is guarded. A cracked wall on the shrine's west side is the only way the cavaliers can reach the boss. Mountains and forts lie between, and cavaliers can't cross the mountains. Pillar and forest tiles help inside.
- Houses (no items): one says the cracked wall on the altar's west side can be broken with weapons; one explains mountains and says horses can't cross them; one tells the Mani Katti's lore (S002 part 3).
- Breakable wall: S002 took three turns of Kent's attacks to break it. Its HP isn't given in local sources.
- Enemies: 3 Lv 1 Brigands and 2 Lv 2 Brigands, all with Iron Axes; the Lv 2s attack anything in range. One Brigand stands north of the cracked wall. The Brigands south of the mountains walk toward you (S001).
- Boss Glass: Mercenary Lv 3, 20 HP, Str 5, Skl 4, Spd 5, Lck 0, Def 3, Res 0, Iron Sword, and a **Vulnerary that drops** on defeat. Doesn't move; sits on the throne, which is the seize tile (S001). S001: with base stats Sain's Iron Lance kills him in two rounds.
- Items: Vulnerary (Glass drop, 300 G); **Mani Katti, given automatically at the end of the chapter** (S001 Item data; S003 Item Locations "2 | End of chapter").
- Mani Katti: Prf sword, Lyn only; Mt 8, Hit 80, Crt 20, Wt 3, 45 uses, no sale value. Effective against cavalry and armoured units, despite the in-game text (S003 Swords; S005 Update-03).
- Normal: you must first visit the three houses, one unit each, then get a tutorial on forts and mountains, then play freely (S001). S002 part 3 visits them all on turn 1.
- Hard: no forced house visits; start on the wall immediately (S001).
- **Achievement `chosen-one`** (RA "Chosen One": the badge text says to save the Mani Katti from bandits; V21). The only Mani Katti event in these chapters is Chapter 2's end, when Lyn draws it, so the badge should fire there. coverage.json says "the Prologue's Mani Katti rescue", which is wrong: the Prologue has no Mani Katti. Unlock rate 88.9% (V21).
- Funds: Glass's Vulnerary, 300 G. No gold.

## Open questions

- **`chosen-one` exact trigger:** the RA text names the event but not the moment (seizing, Glass's defeat, or the end-of-chapter scene). The RA paste (V21) has no trigger logic; V22 is still an unpasted placeholder. Checked V21, S001, S002 part 3, S005 Update-02. To be confirmed while playing. coverage.json's desc says "Prologue"; the step map already points to l1-01 and l2-01, but the wording needs fixing (not touched here).
- **Normal Ch1 Iron Sword:** S001 lists it as an item gained, but S002's dialogue has Kent lending his spare. If Kent keeps his own sword, it's a new 460 G item for Lyn's-tale assets. Checked S001, S002 part 2, S003 Starting Items. Check Kent's inventory after turn 1 while playing.
- **Starting gold** for Lyn's tale isn't stated in any local source (S001, S003, S002 part 1, S005 Update-01). Read it off the prep or status screen while playing.
- **Hard Prologue RNG route (S001):** it depends on a hard power-on, and the owner's resets are soft resets or the core's Restart. Is a known power-on RNG sequence an intended system or an exploit? Owner decision; don't route it until settled. S001's route also uses tile counts that would need landmark wording.
  - **Owner decision (2026-12-10): not an exploit.** Usable in l2.
- **Boss Hard stats:** S003 Boss Data's tables didn't survive capture (JS-rendered; the text has headers only). S001 Difficulty says Lyn's tale gets no visible Hard boost, so Normal stats should stand.
- Ch2 wall HP: not in local sources. Only S002's three-hit observation.
