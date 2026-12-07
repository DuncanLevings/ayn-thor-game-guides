# Phase research pass — 001-episode-1 (2026-12-06)

Sources re-read: stages.md Ep 1 (A + B), Gamer Guides Episode 1 page [S10] and Ludo Episode 1 page [S16], both read in full again today; Fandom List of Disgaea 5 Endings [S11f]; Gamer Guides achievements list [S10]; relay R01; mods.md.

## Agreed by both walkthroughs

- **Base chests**: 3 per episode, gone when the episode ends (random item or HL suited to the point in the story). Locations: by the Weapon and Item shops; between the Data and Memories NPCs; near the Dimensional Prinny / Item Worlder (A says "behind the Dimensional Prinny", B "near the Item Worlder and Dimension Guide"). → missable step.
- Skits: "!" over a base character means a skit; usually after each battle. 20 skits = achievement Netherworld Night Live (tracked in final-prep).
- 1-1 tutorial; the Recruiter opens after 1-1 and you **must** create at least one unit (A); the first generic is **free** (B). A: make a Magician/Witch and a Cleric/Clergy; never pick the **Good-for-Nothing** capability (−5 bonus points).
- 1-2: Logan; lift/throw tutorial; the Quest Shop opens after it. B suggests the Thief quest "Stealing Specialist" first.
- 1-3, 1-4: straightforward; Imps know Fire.
- 1-5: Red Magnus is **neutral**, in Revenge Mode with his Overload active; stay away. The battle **ends when the regular enemies are all defeated** (A).
- One Time Bonus items per map (B; full Bonus Gauge, stays until earned): 1-1 Super Jump scroll, 1-2 Brawny Muscle, 1-3 Dress Gloves, 1-4 Wood Cutter's Axe, 1-5 Imperial Seal. Not needed by the route → no step.

## Ending 1

- Fandom: "lose in Stage 1-5". B: lose to Red Magnus; it's a game over, the ending plays, you return to the pre-stage screen and redo the map. A: losing (10 characters killed) gives a Bad Ending and sends you back.
- B says "after defeating all other enemies", but A says beating them ends the battle. So the step keeps **one regular enemy alive** and lets Red Magnus wipe the team.
- A game over also gives **"A Minor Set Back"** (Gamer Guides achievements: "Get a Game Over"), so it's earned here; Ep 4's mapping stays as a backup.

## Achievements in this phase

- The First Alliance: clear Ep 1.
- Plip Plip: jump 1,000 times at the base. Optional, any time; done here because it's free.
- **Love With an Iron Fist** (hit allies in the base 100 times): needs the **Squad Shop** first (search snippet from a trophy guide), i.e. Episode 3. **Moved to the Episode 3 stub.** The button isn't confirmed (one snippet mentions Square) → verify there.
- Switching to Overload: first Overload use. Killia has one; Revenge Mode comes from taking damage. Left as an any-time step here.

## DLC units

- Complete includes all DLC. Girl Laharl, Metallia and Nisa (plus 5 Prinnies) are immediate joins (R01 F1.1, PS4-era guide: "apply them" from the DLC shop). The base NPC is the **Special Content Shop** (CD5E's changelog names it). Whether it costs HL and the exact menu wording aren't sourced → `verify`.
- Kunoichi, Sorcerer, Celestial Hostess: R01 F1.2 says creatable at the Recruiter; systems.md says "at the DLC NPC". → step checks the Recruiter list, `verify`.
- Scenarios are in phase 003 (route choice), not here.

## Mods

- Overlord: nothing in Ep 1 beyond the Return to Stage Select option (not used here).
- CD5E: 6 Special Content Shop characters; unequip their monster weapons (softlock). Price and condition not stated → `verify`. Overload achievement hidden.

## Result

Written. `verify`: Special Content Shop wording/cost, DLC classes location, CD5E shop. Route change: Iron Fist moves to Episode 3 (no owner decision needed; it's forced by the unlock).

## Follow-up research, 2026-12-06 (resolving the verify flags)

- Decoded the game database from the CD5E zip [S35]. The Special Content Shop list is a free claim list ("Receive special content that you can use right away"; entries are Received or Not Received). Entries: weapon starter set, 8 scenarios (each "adds a Netherworld at the Dimension Guide"), Girl Laharl, Nisa, Metallia, Pleinair ("Complete DLC Bonus"), Kunoichi, Sorcerer and Celestial Hostess ("can now be recruited"), 9 Prinny slots (vanilla: Magical Prinny plus 8 Helper Prinnys), and Gift of Hell (1,000,000 HL). TV Tropes [S37] also gives the 1M HL bag. Pleinair's bills finish with "You are now able to make Pleinair an ally at the Special Content Shop".
- CD5E: slot 1 is relabelled Pure Flonne; the other Prinny slots keep their labels, so the guide says to claim every character entry.
- The handbook said "five Prinny variants"; the data shows nine. Fixed.
- Options order from the string table: Text speed, Auto-Scroll, Auto-Scroll Speed, **Voice Language**, BGM, SFX, Event, Voice Volume, Save Icon, **Autosave** (saves when returning to base), Network.
- GameNative file access: PR 1992 [S36] adds Export Files and Import Files with folder shortcuts and Replace existing files; it can't copy folders. This is a single source, so those steps stay `verify` and are listed in `research/to-confirm.md`.
- Blocked during this pass: Neoseeker DLC FAQ (403), Disgaea Fandom (402). Not needed after the data decode, so no relay was written.

## Audit fixes (2026-12-07) [S73]
- One Time Bonuses from Draken70's stage list: 1-1 Super Jump scroll, 1-2 Brawny Muscle, 1-3 Dress Gloves, 1-4 Wood Cutter's Axe, 1-5 Imperial Seal (RenamonFOX: worth getting; chain weak units' attacks).
- 1-2 has a treasure chest; RenamonFOX's Love Treasures quest (kill a treasure box) points to it.
- Quest Shop: 10 quests at once, abandon allowed (Draken70 Quest Shop).
- Ending 1: Draken70 says get defeated by the boss (Game Over); step wording tightened.
