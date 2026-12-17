# 100% coverage items

The checklist behind `coverage.json`, built from the owner's scope in [../intake.md](../intake.md) (100% scope) and the library, 2026-12-17. Sources: S010 unlockables and speed-limit tables, S052 m14, m15, S036-S038, S040. Prices agree between S010 and S052 wherever both give one (SYS-43); unlock conditions agree across five sources (SYS-46). Claim IDs `SYS-nn` are in [systems.md](systems.md); one-way items are in [missables.md](missables.md). Mission lists live in the stages files, so only counts and ID patterns are here.

## Totals

| Group | Items | Notes |
|---|---|---|
| Campaign clears, Casual or Classic (gate for shop and Challenge) | 71 | AW1 37 + AW2 34 |
| Campaign S ranks on Challenge (the hardest mode) | 71 | AW1 37 + AW2 34 |
| War Room S ranks | 60 | 30 maps x 2 rule styles (the owner's "every map" read as both styles; 30 if one style is enough) |
| Lab-map captures that open hidden AW2 missions | 8 | 4 on Classic, 4 on Challenge; inside the campaign counts above |
| Neotank-per-army unlocks | 4 | |
| Hachi's Shop purchases | 131 | 16 COs, 5 modes and extras, 20 wallpapers, 67 music tracks, 21 maps, 2 map cases |
| Free unlocks (no purchase) | 6 | 4 reward artworks, 2 music tracks |
| ID tag and medals | 20 | 14 offline, 6 online |
| Easter eggs | 13 | optional |

Unlocked-by-default items (the four starter COs, the AW2 campaign, Style 2) have no checklist entry.

## Campaign (counts only)

ID pattern: `C-AW1-<slot>-CL` for the Casual or Classic clear and `C-AW1-<slot>-CH` for the Challenge S rank; `C-AW2-<slot>-CL` and `-CH` likewise. Slots follow S052's numbering (AW1 1-25 with 7A/7M, 8A/8M, 9A/9M, 10A/10M and 18A/M/S to 21A/M/S; AW2 1-34). The stages files define the slot lists.

| Group | Count | Reference | Notes |
|---|---|---|---|
| `C-AW1-*-CL` | 37 | stages-aw1.md | every mission including all alternates, per-CO versions and Rivals; no rank needed |
| `C-AW1-*-CH` | 37 | stages-aw1.md | S rank each (280 of 300); unlocked by beating The Final Battle (SYS-07) |
| `C-AW2-*-CL` | 34 | stages-aw2.md | includes Cleanup, Flak Attack, Lash Out (Classic only) and the four hidden missions |
| `C-AW2-*-CH` | 34 | stages-aw2.md | includes Mountain Ops, Sea For All, POW Rescue (Challenge only); Two Week Test is automatically 100/100/100 |

Hidden AW2 missions and the lab city that opens each (SYS-17, SYS-18):

| ID | Host mission | Opens | Mode |
|---|---|---|---|
| LAB-C1 | Flak Attack | Test of Time | Classic |
| LAB-C2 | Toy Box | Neotanks?! | Classic |
| LAB-C3 | Showstopper | Sea of Hope | Classic |
| LAB-C4 | Sinking Feeling | Danger Times Nine | Classic |
| LAB-H1 | Andy's Time | Test of Time | Challenge |
| LAB-H2 | Toy Box | Neotanks?! | Challenge |
| LAB-H3 | Showstopper | Sea of Hope | Challenge |
| LAB-H4 | Sinking Feeling | Danger Times Nine | Challenge |

| ID | Unlock | Condition |
|---|---|---|
| NEO-01 | Neotanks for Orange Star | clear Test of Time (which one, Classic or Challenge, is open) |
| NEO-02 | Neotanks for Blue Moon | clear Neotanks?! |
| NEO-03 | Neotanks for Gold Comet | clear Sea of Hope |
| NEO-04 | Neotanks for Green Earth | clear Danger Times Nine |

Campaign medals (Bronze, Silver, Gold for each campaign) are in the medal table below. "Free Play" in the AW campaign opens after The Final Battle (SYS-14); what it does is unknown, so it has no checklist entry yet.

## War Room (60 S ranks)

ID pattern: `WR-nn-S1` and `WR-nn-S2` (Style 1 = AW1 rules, Style 2 = AW2 rules; each keeps its own scores, SYS-32). Limits in days for full Speed (S010); the S rank needs 280 of 300. Shop-sold maps must be bought first (listed in the map table). Maps not sold in the shop are assumed open from the start (inference; S035 only says "more" maps need the shop).

| nn | Map | S1 limit | S2 limit | Unlock |
|---|---|---|---|---|
| 01 | Spann Island | 10 | 12 | start (assumed) |
| 02 | Moji Island | 14 | 14 | start (assumed) |
| 03 | Duo Falls | 18 | 18 | start (assumed) |
| 04 | Sole Harbor | 19 | 19 | start (assumed) |
| 05 | Pivot Isle | 16 | 16 | start (assumed) |
| 06 | Land's End | 18 | 18 | start (assumed) |
| 07 | Kita Straight | 25 | 25 | start (assumed) |
| 08 | Point Stormy | 17 | 17 | start (assumed) |
| 09 | Ridge Island | 18 | 18 | start (assumed) |
| 10 | Mial's Hope | 22 | 22 | start (assumed) |
| 11 | Bounty River | 35* | 35* | start (assumed) |
| 12 | Toil Ferry | 21 | 21 | start (assumed) |
| 13 | Twin Isle | 23 | 23 | start (assumed); absent from S052's video lists (E-13) |
| 14 | Dire Range | 33 | 33 | start (assumed) |
| 15 | Egg Islands | 29 | 29 | start (assumed) |
| 16 | Terra Maw | 40* | 40* | start (assumed) |
| 17 | Stamp Islands | 23 | 23 | start (assumed) |
| 18 | Rivers Four | 27 | 27 | start (assumed) |
| 19 | Ring Islands | 28 | 28 | start (assumed) |
| 20 | Last Mission | 30 | 30 | start (assumed) |
| 21 | Pay Dirt | 27 | 27 | shop MAP-01, Factory Blues |
| 22 | Long Road | 24 | 24 | shop MAP-02, Great Sea Battle |
| 23 | Nest Egg | 20 | 21 | shop MAP-03, The Hunt's End |
| 24 | The Trident | 20 | 20 | shop MAP-04, Great Sea Battle |
| 25 | Banker Hills | 21 | 21 | shop MAP-05, Factory Blues |
| 26 | Missile Plains | 18 | 18 | shop MAP-10, AW2 campaign cleared |
| 27 | Lost Basin | 35* | 21 | shop MAP-06, The Hunt's End |
| 28 | Risky Vale | 21 | 21 | shop MAP-07, The Hunt's End |
| 29 | The Ring | 28 | 26 | shop MAP-08, Hot Pursuit (or AW2 cleared) |
| 30 | Strong Land | 30 | 30 | shop MAP-09, Hot Pursuit (or AW2 cleared) |

`*` marks limits of 34 or more days, which get one extra day (SYS-28, SYS-29). War Room Gold medal needs only 15 S ranks (MED-11).

## Hachi's Shop

All prices in coins (SYS-42). Order of the lists follows S010.

### Commanding Officers (16 purchases)

| ID | CO | Price | Unlock condition |
|---|---|---|---|
| CO-01 | Nell | 1000 | Complete every stage in AW campaign |
| CO-02 | Hachi | 1000 | Complete every stage in AW2 campaign |
| CO-03 | Grit | 900 | Complete Olaf's Sea Strike or History Lesson (AW) |
| CO-04 | Colin | 900 | Complete Two Week Test (AW2) |
| CO-05 | Kanbei | 900 | Complete Kanbei's Error (AW) |
| CO-06 | Sonja | 900 | Complete Sonja's Goal (AW) |
| CO-07 | Sensei | 900 | Complete Foul Play (AW2) |
| CO-08 | Eagle | 900 | Complete Wings of Victory (AW) |
| CO-09 | Drake | 900 | Complete Battle Mystery (AW) |
| CO-10 | Jess | 900 | Complete Rain of Fire (AW2) |
| CO-11 | Flak | 900 | Complete Liberation (AW2) |
| CO-12 | Lash | 900 | Complete Factory Blues (AW2) |
| CO-13 | Adder | 900 | Complete The Hunt's End (AW2) |
| CO-14 | Hawke | 900 | Complete Great Sea Battle (AW2) |
| CO-15 | Sturm | 1000 | Complete the AW2 campaign |
| CO-16 | Clone Andy | 900 | Complete the AW campaign |


### Modes and extras (5 purchases)

| ID | Item | Price | Unlock condition |
|---|---|---|---|
| MODE-01 | Challenge Campaign (AW1) | 1 | beat The Final Battle (SYS-07) |
| MODE-02 | Challenge Campaign 2 (AW2) | 2 | beat the AW2 campaign (SYS-08) |
| MODE-03 | Dossier | 300 | beat The Final Battle (S052); S010 says clear the AW campaign on Casual or Classic. Effect unknown |
| MODE-04 | Alt. Colors | 300 | clear Enigma. Effect unknown |
| MODE-05 | Extra Parts for Design Maps | 300 | beat the AW2 campaign and view the Style 1/Style 2 tutorial in Design Maps |

### Maps (21 individual purchases at 100, 2 cases)

| ID | Map | Price | Unlock condition |
|---|---|---|---|
| MAP-01 | Pay Dirt | 100 | Factory Blues |
| MAP-02 | Long Road | 100 | Great Sea Battle |
| MAP-03 | Nest Egg | 100 | The Hunt's End |
| MAP-04 | The Trident | 100 | Great Sea Battle |
| MAP-05 | Banker Hills | 100 | Factory Blues |
| MAP-06 | Lost Basin | 100 | The Hunt's End |
| MAP-07 | Risky Vale | 100 | The Hunt's End |
| MAP-08 | The Ring | 100 | Hot Pursuit (S010 also lists "AW2 campaign cleared"; E-01) |
| MAP-09 | Strong Land | 100 | Hot Pursuit (same note) |
| MAP-10 | Missile Plains | 100 | AW2 campaign cleared |
| MAP-11 | Big Daddy | 100 | Factory Blues |
| MAP-12 | Grid Assault | 100 | AW2 campaign cleared |
| MAP-13 | Crossroad | 100 | Great Sea Battle |
| MAP-14 | Thorn Islands | 100 | AW2 campaign cleared |
| MAP-15 | Portsmouth | 100 | AW2 campaign cleared |
| MAP-16 | Wyrm's Eye | 100 | Hot Pursuit |
| MAP-17 | Knotted Keys | 100 | Great Sea Battle |
| MAP-18 | Pipe Maze | 100 | The Hunt's End |
| MAP-19 | Lock Ridge | 100 | Factory Blues |
| MAP-20 | Heartland | 100 | Hot Pursuit |
| MAP-21 | Badlands | 100 | AW2 campaign cleared |
| CASE-01 | Classic Case (S052 "Special Case"): 17 maps | 1,200 (S052 only) | price and unlock condition not listed in S010; check in the shop. Maps: Bean Island, Crater Isle, Triangles, Ball Islands, Coral Lagoon, Puzzle Trio, Fist Peninsula, Deer Harbor, Alara Range, Lost River, Volcano Isle, Turtle Atoll, Squash Island, Cube Keys, Mirror Islands, Shark Strait, Royal Channel |
| CASE-02 | Bonus Case: 21 maps | 1,200 (S052 only) | as above. Maps: Little Island, Sun Canal, Beaker River, Star Islands, Eon Springs, Portal Bridge, Sabre Range, Asphalt Maze, Cog Isle, Zero Wood, Switchback, Ruby Keys, Rainy Haven, Rail Strait, Tribe Islands, Vision Bridge, Piston Dam, Go Islands, Hat Harbor, Swan Cove, Hourglass Isle |

Shark Strait, Royal Channel, Hat Harbor, Swan Cove and Hourglass Isle show a price of 100 in S010; whether they are sold alone as well as inside the cases is unknown (SYS-44).

### Wallpapers and artworks (20 purchases, 4 free)

Purchases cost 200. S052 m14: "artwork 200 each".

| ID | Item | Price | Unlock condition |
|---|---|---|---|
| ART-01 | Nell wallpaper | 200 | Complete Field Training |
| ART-02 | Andy wallpaper | 200 | Tank Ops (AW) |
| ART-03 | Max wallpaper | 200 | Max Strikes (Andy) or (Max) (AW) |
| ART-04 | Sami wallpaper | 200 | Sami's Debut (AW) |
| ART-05 | Hachi wallpaper | 200 | Clear every stage in AW2 |
| ART-06 | Olaf wallpaper | 200 | It's War (AW) |
| ART-07 | Grit wallpaper | 200 | Gunfighter (AW) |
| ART-08 | Colin wallpaper | 200 | Reclamation (AW2) |
| ART-09 | Kanbei wallpaper | 200 | Kanbei Arrives (AW) |
| ART-10 | Sonja wallpaper | 200 | Divide and Conquer (AW) |
| ART-11 | Sensei wallpaper | 200 | Sensei's Return (AW2) |
| ART-12 | Eagle wallpaper | 200 | Air Ace (AW) |
| ART-13 | Drake wallpaper | 200 | Captain Drake (AW) |
| ART-14 | Jess wallpaper | 200 | Sinking Feeling (AW2) |
| ART-15 | Flak wallpaper | 200 | Flak Attack (AW2) |
| ART-16 | Lash wallpaper | 200 | Lash Out (AW2) |
| ART-17 | Adder wallpaper | 200 | Tanks! (AW2) |
| ART-18 | Hawke wallpaper | 200 | Sea For All in the AW2 CHALLENGE campaign |
| ART-19 | Sturm wallpaper | 200 | Enigma (AW) |
| ART-20 | Clone Andy wallpaper | 200 | Andy Times Two (AW) |
| ART-F1 | Bonus Artwork 1 / Reward Artwork 1 | free | Complete AW campaign Casual or Classic (price N/A) |
| ART-F2 | Bonus Artwork 2 / Reward Artwork 2 | free | Complete AW2 campaign Casual or Classic (N/A) |
| ART-F3 | Reward Artwork 3 | free | Complete AW campaign on Challenge (N/A; S073: the Challenge-only Gallery images include an ending image) |
| ART-F4 | Reward Artwork 4 | free | Complete AW2 campaign on Challenge (N/A; S073: the Challenge-only Gallery images include an ending image) |

### Music (67 purchases at 150, 2 free)

| ID | Track | Price | Unlock condition |
|---|---|---|---|
| MUS-01 | Orange Star National Anthem | 150 | Liberation (AW2) |
| MUS-02 | Orange Star Theme | 150 | Orange Dawn (AW2) |
| MUS-03 | Nell's Theme | 150 | Tank Ops (AW) |
| MUS-04 | Andy's Anthem | free | Complete Field Training |
| MUS-05 | Max's Theme | 150 | Max's Folly (AW) |
| MUS-06 | Sami's Theme | 150 | Sami Marches On (AW) |
| MUS-07 | Hachi's Theme | 150 | Final Front (AW2) |
| MUS-08 | Blue Moon National Anthem | 150 | Factory Blues (AW2) |
| MUS-09 | Blue Moon Theme | 150 | Toy Box (AW2) |
| MUS-10 | Olaf's Theme | 150 | Olaf's Sea Strike (AW) |
| MUS-11 | Grit's Theme | 150 | Sniper (AW) |
| MUS-12 | Colin's Theme | 150 | Reclamation (AW2) |
| MUS-13 | Green Earth National Anthem | 150 | Great Sea Battle (AW2) |
| MUS-14 | Green Earth's Theme | 150 | Drake's Dilemma (AW2) |
| MUS-15 | Eagle's Theme | 150 | Sami's Debut (AW) |
| MUS-16 | Drake's Theme | 150 | Naval Clash (Andy)/(Max)/(Sami) (AW) |
| MUS-17 | Jess' Theme | 150 | Sinking Feeling (AW2) |
| MUS-18 | Gold Comet National Anthem | 150 | The Hunt's End (AW2) |
| MUS-19 | Gold Comet Theme | 150 | Duty & Honor (AW2) |
| MUS-20 | Kanbei's Theme | 150 | Mighty Kanbei (AW) |
| MUS-21 | Sonja's Theme | 150 | Sami Marches On (AW) |
| MUS-22 | Sensei's Theme | 150 | Sensei's Return (AW2) |
| MUS-23 | Black Hole National Anthem | 150 | Hot Pursuit (AW2) |
| MUS-24 | Black Hole's Theme | 150 | Final Front (AW2) |
| MUS-25 | Flak's Theme | 150 | T Minus 15 (AW2) |
| MUS-26 | Lash's Theme | 150 | Nature Walk (AW2) |
| MUS-27 | Adder's Theme | 150 | Showstopper (AW2) |
| MUS-28 | Hawke's Theme | 150 | Sea Fortress (AW2) |
| MUS-29 | Clone's Theme | 150 | Andy Times Two (AW) |
| MUS-30 | Sturm's Theme | 150 | The Final Battle (AW) |
| MUS-31 | Fanfare | 150 | Tank Ops (AW) |
| MUS-32 | Fanfare 2 | 150 | Orange Dawn (AW2) |
| MUS-33 | Wars World News | 150 | Tank Ops (AW) |
| MUS-34 | Wars World News 2 | 150 | Orange Dawn (AW2) |
| MUS-35 | Prologue | 150 | Tank Ops (AW) |
| MUS-36 | The World of Macro Land | 150 | Orange Dawn (AW2) |
| MUS-37 | Cosmo Land Map | 150 | Tank Ops (AW) |
| MUS-38 | Macro Land Map | 150 | Orange Dawn (AW2) |
| MUS-39 | Mission Start | 150 | Tank Ops (AW) |
| MUS-40 | Battle Success | 150 | Tank Ops (AW) |
| MUS-41 | Battle Success 2 | 150 | Orange Dawn (AW2) |
| MUS-42 | Defeat | 150 | Tank Ops (AW) |
| MUS-43 | Count Up | 150 | Tank Ops (AW) |
| MUS-44 | Reinforcements | 150 | T Minus 15 (AW2) |
| MUS-45 | Move Out! | 150 | Tank Ops (AW) |
| MUS-46 | It's War! | 150 | It's War (AW) |
| MUS-47 | Sniper! | 150 | Sniper (AW) |
| MUS-48 | Air Ace! | 150 | Air Ace (AW) |
| MUS-49 | Mighty Kanbei! | 150 | Mighty Kanbei (AW) |
| MUS-50 | Captain Drake! | 150 | Captain Drake (AW) |
| MUS-51 | Sonja's Goal! | 150 | Sonja's Goal (AW) |
| MUS-52 | Enigma! | 150 | Enigma (AW) |
| MUS-53 | Resolve | 150 | Rivals (AW) |
| MUS-54 | Victory | 150 | Complete AW campaign |
| MUS-55 | To the Last Stage | 150 | Complete AW2 campaign |
| MUS-56 | Last Stage Theme | 150 | Complete AW2 campaign |
| MUS-57 | Epilogue | 150 | Complete AW campaign |
| MUS-58 | Final Front! | 150 | Complete AW2 campaign |
| MUS-59 | Victory Fanfare | 150 | Complete AW2 campaign |
| MUS-60 | CO Power! | 150 | The Hunt's End (AW2) |
| MUS-61 | Super CO Power! | 150 | Great Sea Battle (AW2) |
| MUS-62 | Black Hole CO Power! | 150 | Factory Blues (AW2) |
| MUS-63 | Black Hole Super CO Power! | 150 | Liberation (AW2) |
| MUS-64 | Factory Domination | 150 | Liberation (AW2) |
| MUS-65 | Staff Roll | 150 | Complete AW campaign |
| MUS-66 | Staff Roll 2 | 150 | Complete AW2 campaign |
| MUS-67 | Changing Hands | 150 | Tank Ops (AW) |
| MUS-68 | Design Time | 150 | Tank Ops (AW) |
| MUS-69 | Gallery | free | Complete Field Training |

### ID tags and medals (20)

| ID | Medal | Condition | Online? |
|---|---|---|---|
| MED-01 | ID Tag  | Complete Field Training | no |
| MED-02 | ID Tag Color Select  | Connect online first time, set from Online menu | **yes, candidate exclusion** |
| MED-03 | AW Campaign Bronze | Complete AW on Casual/Classic | no |
| MED-04 | AW Campaign Silver | Complete every mission in AW | no |
| MED-05 | AW Campaign Gold | Complete AW on Challenge | no |
| MED-06 | AW2 Campaign Bronze | Complete AW2 on Casual/Classic | no |
| MED-07 | AW2 Campaign Silver | Complete every mission in AW2 | no |
| MED-08 | AW2 Campaign Gold | Complete AW2 on Challenge | no |
| MED-09 | War Room Bronze | Complete a War Room map with A or better | no |
| MED-10 | War Room Silver | 7 War Room maps with A or better | no |
| MED-11 | War Room Gold | 15 War Room maps with S rank | no |
| MED-12 | Design Maps Bronze | Create a design map | no |
| MED-13 | Design Maps Silver | Share a design map | **yes, candidate exclusion** |
| MED-14 | Design Maps Gold | Share 5 design maps | **yes, candidate exclusion** |
| MED-15 | Hachi's Shop Bronze | Purchase an item (S071: buy a CO Ticket) | no |
| MED-16 | Hachi's Shop Silver | Purchase 3 of each item type (CO, Map, Music, Art) | no |
| MED-17 | Hachi's Shop Gold | Purchase all shop items | no |
| MED-18 | Online Bronze | Complete 1 online match | **yes, candidate exclusion** |
| MED-19 | Online Silver | 3 online matches (S071 says 5) | **yes, candidate exclusion** |
| MED-20 | Online Gold | 10 online matches | **yes, candidate exclusion** |

### Easter eggs (13, optional)

| ID | Egg | How | Note |
|---|---|---|---|
| EGG-01 | Deleting Data Tutorial | At startup hold L, minus, right arrow when the Nintendo Switch logo appears | **exclude: wipes save data** |
| EGG-02 | Secret Design Map | In design maps menu hold minus, then press plus to create new map | trivia |
| EGG-03 | Hachi Alt Costume | Purchase every item from the "Battle Maps" shop, then re-enter it | falls out of buying every Battle Maps item |
| EGG-04 | View Hachi's Hints again | Enter "Battle Maps" shop when nothing to sell; say yes to chat | by-product of the shop |
| EGG-05 | Unit placement messages 1-4 | Illegally place a unit in Design Maps 50 / 100 / 150 / 200 times | exclude: 50 to 200 illegal placements for a message |
| EGG-06 | Shop/Combat music arrangements | In Gallery press R3 while a song plays | trivia |
| EGG-07 | "Tank Ops" extra dialogue | Win by HQ capture | needs that win condition (missables M-11) |
| EGG-08 | "Copter Tactics" extra dialogue | Win by rout | needs that win condition (missables M-11) |
| EGG-09 | "Olaf's Navy" extra dialogue | Win by rout | needs that win condition (missables M-11) |
| EGG-10 | "Cleanup" extra dialogue | Run out of fuel with every unit in your army | needs that win condition (missables M-11) |
| EGG-11 | "Andy's Time" extra dialogue | Build a Neotank | needs that win condition (missables M-11) |
| EGG-12 | "Test of Time" extra dialogue | Win by rout | needs that win condition (missables M-11) |
| EGG-13 | "Silo Scramble" extra dialogue | Win by HQ capture | needs that win condition (missables M-11) |

## Candidate exclusions (owner decision)

| IDs | Item | Reason |
|---|---|---|
| MED-02, MED-18, MED-19, MED-20 | ID Tag Color Select; Online medals (1, 3, 10 online matches) | Need Nintendo Switch Online, which an emulator cannot use; S010 states the conditions, S052 m06 the NSO requirement |
| MED-13, MED-14 | Design Maps Silver and Gold (share 1 and 5 maps) | Sharing uses the online service (S052 m06) |
| EGG-01 | Deleting-data tutorial | Wipes save data; never do it |
| EGG-05 to EGG-13 | Easter eggs with no reward | Optional trivia: the unit-placement messages (50 to 200 illegal placements), win-condition dialogue (missables M-11) and the Gallery R3 arrangements; keep only if they fall out of normal play |
| (none) | Casual and Classic S ranks, Versus, online play | Outside the owner's scope (hardest-mode S ranks only; online and local multiplayer out unless an unlock needs them) |

Everything else in the tables above is in scope. Open scope questions: whether Nell and Hachi need Rivals and the hidden missions (SYS-47), whether MED-04 and MED-07 (Silver, "every mission") count the per-CO versions, and whether the five case maps priced at 100 are sold separately.

## Counts to carry into `coverage.json`

Offline total: 71 clears + 71 Challenge S ranks + 60 War Room S ranks + 131 purchases + 6 free unlocks + 4 Neotank unlocks + 14 offline medals = 357, with the 8 lab captures inside the clears and the 13 easter eggs optional. Candidate exclusions remove 6 medals (online and sharing) and up to 10 easter eggs. If the owner takes "every War Room map" as one style, subtract 30.
