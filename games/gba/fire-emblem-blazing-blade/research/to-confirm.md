# To confirm — Fire Emblem (The Blazing Blade)

Facts research couldn't settle, each flagged `verify` in its step. The owner may give this list to another agent to settle before playing. See `docs/agents/research-and-sourcing.md` → Settle it before flagging it.

## Open

<!-- One entry per open question:
### <step-id>
- **Question**: what exactly is uncertain
- **Tried**: sources, game files and mod files checked
- **Blocked**: pages that refused access (with relay request, if any)
-->

### l1-02-ch3-ch4-ch5-cross-into-lycia
- **Question**: which moment fires "I See Lycia": the end of Chapter 5 or the opening of Chapter 6.
- **Tried**: V21 (RetroAchievements badge text only, no trigger logic), S001 Beyond the Borders and Blood of Pride, S002 part 7, S005 Update-05. The step covers both moments, so nothing is missed either way.
- **Blocked**: none. V22 (RetroAchievements game page) not pasted; it wouldn't show trigger logic either.

### l1-02-ch3-ch4-ch5-clear-beyond-the-borders
- **Question**: where the Chapter 5 armoury stands on the map.
- **Tried**: S001 Beyond the Borders (lists the stock only), S002 part 7 (shows a unit reaching it on turn 5 without naming the spot), S005 Update-05, S003 Shops.
- **Blocked**: none. Map images weren't captured as text.

### e1-03-ch14-ch15-villages
- **Question**: what the Chapter 15E south-west village gives in Eliwood's tale: Red Gem (S001 item table) or Energy Ring (S005, Hector Hard).
- **Tried**: S001 Noble Lady of Caelin item data (Red Gem, no tale split), S002 part 20 (Eliwood Normal; elder hands over savings, item not named), S005 Update-20, S003 item list (values only, no locations).
- **Blocked**: none. Probably a tale difference; read the item on screen.

### e1-03-ch14-ch15-clear-caelin-as-eliwood
- **Question**: whether "Crossed Paths with Eliwood" (RA text: liberate Castle Caelin as Eliwood) fires at the end of Ch15E (gate seize) or Ch16E (castle retaken).
- **Tried**: V21 RA list (description only, no trigger logic), S001 Noble Lady of Caelin, e1-03 phase notes. Not checked: the Ch16E (Whereabouts Unknown) chapter data. The step tells the owner to check after Ch15 and again after Ch16; if it fires after Ch16, move the coverage mapping to the Ch16E clear step.
- **Blocked**: none. V22 (RA game page) not pasted; it wouldn't show trigger logic either.

### e1-11-ch26-ch26x-recruit-nino
- **Question**: which wing Nino starts in on Ch26E (Battle before Dawn), Eliwood's tale. S001's strategy sends a unit "down the right" to her (east); S002 part 34's text says west for both Nino and Jaffar, but its moves carry Jaffar east to her.
- **Tried**: S001 Battle before Dawn (strategy, no map coordinates in text), S002 part 34, e1-11 phase notes. Not checked: S003 chapter map image (not captured as text). The step splits the army so either wing is covered, and tells Lyn to go west if the east group hasn't found her by turn 3.
- **Blocked**: none.

### e1-04-ch16-ch16x-defeat-fargus-method-checked-in-phase-re
- **Question**: what "What Mooncalves!" (RA text: "Defeat Captain Fargus in the chapter 'The Port of Badon'") actually checks. Fighting Fargus is a loss condition (Game Over win or lose), and a kill isn't realistic at this point on Normal. The step routes the superset: provoke the crew so Fargus says his "mooncalves" line, defeat every enemy except Fargus and Dart, then talk to him.
- **Tried**: V21 RA list (description only), decomp message table (MSG_B14 is Fargus's crew-trigger line), S001 The Port of Badon (loss condition, NPC data, strategy), S002 part 22, S005 Update-22, S003 NPC data. All agree that fighting Fargus ends in Game Over.
- **Blocked**: the RA achievement's trigger logic and comments page aren't captured. The owner can open the achievement on RetroAchievements and paste its comments/guide text. If a literal kill is required, it's a separate attempt from a save at the start of 16x.

### e1-07-ch20-ch21-get-niniss-grace
- **Question**: what fires "Ninis's Grace" (RA text: "Recover Ninian's stolen keepsake"): finishing Lyn's 7x (the story recovery), Ninian joining in 20E holding the ring, or the ring being used. The step covers all three (7x is already played on this file; Ninian joins; she uses the ring once in 20E).
- **Tried**: V21 RA list (description only), S001 The Black Shadow and New Resolve, S003 Item Locations (ring first exists as an item when Ninian joins in Ch20), FEU captures (only a hack changelog mentions the ring), FEW item list (15 uses, activated via Dance).
- **Blocked**: the RA achievement's trigger logic/code notes aren't captured. The owner can paste the achievement's RetroAchievements comments.

### e1-08-ch22-ch22x-dig-up-all-six-desert-items-with-a-thief
- **Question**: the exact spots of the Ocean Seal, Hero Crest and Light Brand in Living Legend (Eclipse, Filla's Might and Body Ring have text landmarks; Ocean Seal only "east/start side").
- **Tried**: S001 Living Legend, S002 part 29, S003 Hidden Treasure (its tile map is an image), S005 Update-31.
- **Blocked**: none refused; the map images (S003's FE7_Desert.png, S002's treasure map) weren't captured as text. The owner can paste the image or a text list of tiles.

## Resolved

<!-- Move entries here when settled: answer, source, date. -->
