# Phase research pass — 022-item-world-2 (2026-12-07)

Sources read today [S67]: Gamer Guides Item World Overview, Mystery Rooms (first ~40k chars verbatim, the tail via the fetch tool's summary), Maximizing the Item World, Item World Innocents, Netherworld Services, Trophy Guide 1–3 and the PSN trophy roadmap (verbatim for both trophies used here). Steam achievement pages for both achievements (condition and rarity only). Local [S68]: English strings decoded from the CD5E `database_0.dat` (string tables shared with the base game for UI text) and the CD5E `disgaea5.exe` (source path `itemworld\invader\itemworld_invader_management.cpp`).

Blocked / refused: GameFAQs (Draken70 72523, Item Maximization 78308) returned 403 to the web-fetch agent; Reddit's r/Disgaea wiki (Item World page) refused. Not worked around. No relay was needed: nothing the steps rely on is left open (below).

## Invaders ("Netherworld War Victory!")
- Achievement condition (coverage.json, GG Steam page): "Repel a Netherworld in the Item World."
- GG PSN roadmap (verbatim): invaders from another Netherworld sometimes appear while delving into an item; as early as floor 11 if the route is changed to **Invader Route** via the Rabbit NPC in Innocent Town; on a normal item they "tend to show up starting after floor 30". Defeat all the invaders for the trophy.
- GG Overview: invaders keep **normal stats** (ordinary Item World enemies are reduced; mods.md: vanilla 0.25× HP, 0.5× DEF/RES/SPD). So invaders are much tougher than the floor's other enemies → tactical note in the step.
- GG Overview / Maximizing: defeating every invader on a floor gives **Training Bonus**.
- Game strings [S68]: the result messages are "Defeated all enemy Netherworld characters!" (and a separate "Defeated the entire Stray Lost Army!"). The step uses the first as the done signal; both are invasion types.
- Mystery Room Cheat Shop option **Lure Invaders**: invaders appear on the next floor (GG Mystery Rooms, verbatim).
- Evility "Bring It On!": "When leader of the Item Adventure Squad, increase the Item World invasion rate." [S68]. The squad's unlock condition isn't sourced; not used.

## Routes (Innocent Town)
- Decoded route list [S68]: Normal Route, Item Enhance Route, Innocent Enhance Route, Treasure Chest Route, Mystery Room Route, Invader Route, Bonus Character Route. NPC label in the strings: "Route Administrator"; GG calls it the Rabbit NPC / item route NPC.
- GG Mystery Rooms (verbatim): the route is set "from the item route NPC in Innocent Town on any floor that's a multiple of 10".
- Not found anywhere: how long a route lasts, its cost, exact numeric effects. GG trophy guide 3 (summary only) says Item Enhance adds a level per 5 floors; a decoded string says "Increase Item Level by 1 for every 3 Item World floors cleared" but its owner (route, Evility or Innocent) is unclear. → The step states no numbers and tells the player to check the route at each Innocent Town visit. No `verify` needed: the instruction works whatever the duration.

## Mystery Rooms ("The Water Feels Nice")
- Achievement condition: "Experience the effects of the hot springs in an Item World Mystery Room."
- GG roadmap (verbatim): the Hot Springs is random; all rooms can appear from the start; Mystery Room Route raises the rate.
- GG Mystery Rooms: rooms are random after completing or skipping any floor, none floor-locked; Mystery Room Route and the **Explorer** Evility (Pirate class; unit must be on the map when the floor is cleared or skipped) raise the odds. Decoded Explorer text agrees [S68]. Explorer comes at Pirate Rank 4 (systems.md) — mentioned as optional.
- Hot Springs (GG, tail summary only): inspecting gives one of four outcomes: HP full, SP full, HP −50%, SP −50%; no battle. Game strings name the room **Prinny Hot Springs** and the news line "has many effects". Step: interact and accept the result; no outcome is required, so the summary-level detail is only flavour.
- Other rooms used in the handbook: Cheat Shop (one purchase), Item Worlder (one visit; Gency Exits, Divers), Fortune Teller (−5/+3/+5 item levels), Curry Shop, Legendary Weapon room (R40 weapon of the current type with weapon mastery 40+), Treasure Heaven and Duplication (need a maxed Life Support Squad's triple jump), Mr. Egg (Bottlemail, Lucky Board or Proto Darkdeath), battle rooms (Born Fighter, Commuting Prinnies, Catsabers, Bank, etc.).
- One-shot rooms: no reloading around them (difficulty.md, owner rule). Stated in the handbook.

## Weapons to 50
- Item level rises one per floor cleared (all enemies), skips don't count (handbook 10, GG). Enemies scale with the item's level, not floors skipped (GG Overview).
- No floors-per-hour source for this stage (rates.md). est is a budget.
- Enemy Strength: phase 005 used 3–5★ and difficulty.md [S12] suggests about 5★ for early runs; the team is now ~Lv 80 → 5★, dropping to 3★ if floors drag. Explicitly not 1★ (owner rule: Lv 99 trick excluded; irrelevant here but kept consistent).
- Plan order: Invader Route at the floor 10 town (invaders weaker at low item levels), Mystery Room Route afterwards until the hot springs appears, Item Enhance Route otherwise.

## Give Up
- Still unsourced (GG pages and trophy guides silent; GameFAQs and Reddit refused). Existing to-confirm entry 005-item-world-intro-gate-key stands; steps keep avoiding Give Up.

## Mods
- CD5E: Item World enemies 6× HP, 2.5× defences vs vanilla (mods.md); bosses and Mystery Rooms excluded from the multiplier. Whether invaders get it isn't stated; the variant advises 0–3★.
- Overlord V3: Item World level fish/spheres ×3 (mods.md) → faster levelling; nothing changes invaders or rooms.

## Audit fixes (2026-12-07) [S73]
- Invaders: RenamonFOX and the r/Disgaea trophy wiki say summoning your Netherworld (1 bar) repels the invasion; GG/MasterVG782 say beat them all. Both routes given.
- Hot springs: room name Heaven & Hell Hot Springs (Draken70); examine the sign, Go In; odds 4/19 HP full, 5/19 SP full, 4/19 HP half, 6/19 SP half (RenamonFOX).
